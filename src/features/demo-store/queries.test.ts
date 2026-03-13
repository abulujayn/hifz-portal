import assert from "node:assert/strict";
import test from "node:test";
import {
  getChildrenForParent,
  getCurrentHomework,
  getLatestAttendanceState,
  getRecentPerformanceForParent,
  getStudentsForTeacher,
  getUnreadMessageSummary,
  upsertStudentProgress,
} from "@/features/demo-store/queries";
import { getState } from "@/features/demo-store/store";
import { resetDemoState } from "@/test/helpers";

test.beforeEach(() => {
  resetDemoState();
});

test("getStudentsForTeacher returns assigned students, including secondary assignments", () => {
  const students = getStudentsForTeacher("teacher-safiyyah");

  assert.deepEqual(
    students.map((student) => student.id),
    ["student-abdullah", "student-maryam", "student-hafsah"],
  );
});

test("getChildrenForParent returns all children linked to the parent profile", () => {
  const children = getChildrenForParent("parent-khadijah");

  assert.deepEqual(
    children.map((student) => student.id),
    ["student-abdullah", "student-maryam"],
  );
});

test("getCurrentHomework returns the latest homework item for a learning type", () => {
  const currentHomework = getCurrentHomework("student-abdullah", "memorisation");

  assert.equal(currentHomework?.id, "homework-1");
  assert.equal(currentHomework?.assignedRange.end.ayahNumber, 14);
});

test("getUnreadMessageSummary reports the seeded unread thread count for each participant", () => {
  assert.equal(getUnreadMessageSummary("parent-khadijah"), "1 unread thread");
  assert.equal(getUnreadMessageSummary("teacher-safiyyah"), "1 unread thread");
});

test("getRecentPerformanceForParent only includes the parent's children", () => {
  const entries = getRecentPerformanceForParent("parent-khadijah");

  assert.ok(entries.length > 0);
  assert.ok(entries.every((entry) => ["student-abdullah", "student-maryam"].includes(entry.studentId)));
});

test("getLatestAttendanceState reflects newly inserted performance entries", () => {
  assert.equal(getLatestAttendanceState("student-abdullah"), "present");

  getState().performanceEntries.unshift({
    id: "performance-new",
    studentId: "student-abdullah",
    teacherId: "teacher-profile-safiyyah",
    date: "2026-03-13T08:30:00.000Z",
    attendanceStatus: "absent",
    type: "memorisation",
    comments: "Was unwell.",
    createdAt: "2026-03-13T08:30:00.000Z",
  });

  assert.equal(getLatestAttendanceState("student-abdullah"), "absent");
});

test("upsertStudentProgress updates existing progress instead of duplicating it", () => {
  upsertStudentProgress({
    id: "progress-replacement",
    studentId: "student-abdullah",
    type: "memorisation",
    currentRange: {
      start: {
        surahNumber: 87,
        surahNameArabic: "الأعلى",
        surahNameLatin: "Al-A'la",
        ayahNumber: 9,
        pageNumber: 591,
        juz: 30,
      },
      end: {
        surahNumber: 87,
        surahNameArabic: "الأعلى",
        surahNameLatin: "Al-A'la",
        ayahNumber: 14,
        pageNumber: 591,
        juz: 30,
      },
    },
    updatedByTeacherId: "teacher-profile-safiyyah",
    updatedAt: "2026-03-13T08:30:00.000Z",
  });

  const memorisationProgress = getState().progress.filter(
    (entry) => entry.studentId === "student-abdullah" && entry.type === "memorisation",
  );

  assert.equal(memorisationProgress.length, 1);
  assert.equal(memorisationProgress[0]?.id, "progress-replacement");
  assert.equal(memorisationProgress[0]?.currentRange.end.ayahNumber, 14);
});
