import assert from "node:assert/strict";
import test from "node:test";
import {
  homeworkFormSchema,
  messageFormSchema,
  performanceFormSchema,
} from "@/lib/validation/domain";

test("performanceFormSchema requires an actual range when the student is present", () => {
  const parsed = performanceFormSchema.safeParse({
    studentId: "student-abdullah",
    type: "memorisation",
    attendanceStatus: "present",
    sessionDate: "2026-03-13T08:30:00.000Z",
    expectedStartSurahNumber: "87",
    expectedStartAyahNumber: "1",
    expectedEndSurahNumber: "87",
    expectedEndAyahNumber: "10",
    comments: "Strong start.",
  });

  assert.equal(parsed.success, false);
  assert.match(parsed.error.issues[0]?.message ?? "", /Actual reading range is required/);
});

test("performanceFormSchema allows absent entries without actual range but requires a comment", () => {
  const withoutComment = performanceFormSchema.safeParse({
    studentId: "student-abdullah",
    type: "memorisation",
    attendanceStatus: "absent",
    sessionDate: "2026-03-13T08:30:00.000Z",
    expectedStartSurahNumber: "87",
    expectedStartAyahNumber: "1",
    expectedEndSurahNumber: "87",
    expectedEndAyahNumber: "10",
  });

  assert.equal(withoutComment.success, false);
  assert.match(withoutComment.error.issues[0]?.message ?? "", /Add a note/);

  const withComment = performanceFormSchema.parse({
    studentId: "student-abdullah",
    type: "memorisation",
    attendanceStatus: "absent",
    sessionDate: "2026-03-13T08:30:00.000Z",
    expectedStartSurahNumber: "87",
    expectedStartAyahNumber: "1",
    expectedEndSurahNumber: "87",
    expectedEndAyahNumber: "10",
    comments: "Family informed the school before class.",
  });

  assert.equal(withComment.actualRange, undefined);
  assert.equal(withComment.comments, "Family informed the school before class.");
});

test("performanceFormSchema returns hydrated expected and actual ranges for valid submissions", () => {
  const parsed = performanceFormSchema.parse({
    studentId: "student-abdullah",
    type: "revision",
    attendanceStatus: "late",
    sessionDate: "2026-03-13T08:30:00.000Z",
    expectedStartSurahNumber: "112",
    expectedStartAyahNumber: "1",
    expectedEndSurahNumber: "114",
    expectedEndAyahNumber: "6",
    actualStartSurahNumber: "112",
    actualStartAyahNumber: "2",
    actualEndSurahNumber: "114",
    actualEndAyahNumber: "6",
    rating: "good",
    comments: "Recovered well after arriving late.",
  });

  assert.equal(parsed.expectedRange.start.surahNameLatin, "Al-Ikhlas");
  assert.equal(parsed.actualRange?.start.ayahNumber, 2);
  assert.equal(parsed.rating, "good");
});

test("homeworkFormSchema transforms valid inputs into a canonical assigned range", () => {
  const parsed = homeworkFormSchema.parse({
    studentId: "student-maryam",
    type: "memorisation",
    assignedAt: "2026-03-13T08:30:00.000Z",
    dueAt: "",
    notes: "Read slowly with clear stops.",
    startSurahNumber: "88",
    startAyahNumber: "13",
    endSurahNumber: "88",
    endAyahNumber: "20",
  });

  assert.equal(parsed.assignedRange.start.surahNameLatin, "Al-Ghashiyah");
  assert.equal(parsed.dueAt, undefined);
});

test("messageFormSchema trims message bodies and rejects empty content", () => {
  const parsed = messageFormSchema.parse({
    threadId: "thread-1",
    body: "  Please review the new homework tonight.  ",
  });

  assert.equal(parsed.body, "Please review the new homework tonight.");
  assert.equal(
    messageFormSchema.safeParse({ threadId: "thread-1", body: "   " }).success,
    false,
  );
});
