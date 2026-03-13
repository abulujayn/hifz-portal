import { z } from "zod";
import { quranRangeInputSchema } from "@/lib/validation/quran";

function forwardIssues(
  ctx: z.RefinementCtx,
  issues: { message: string; path?: PropertyKey[] }[],
) {
  issues.forEach((issue) => {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: issue.message,
      path: issue.path,
    });
  });
}

export const performanceFormSchema = z
  .object({
    studentId: z.string().min(1),
    type: z.enum(["memorisation", "revision"]),
    attendanceStatus: z.enum(["present", "absent", "late", "excused"]),
    sessionDate: z.string().min(1),
    expectedStartSurahNumber: z.string().min(1),
    expectedStartAyahNumber: z.string().min(1),
    expectedEndSurahNumber: z.string().min(1),
    expectedEndAyahNumber: z.string().min(1),
    actualStartSurahNumber: z.string().optional(),
    actualStartAyahNumber: z.string().optional(),
    actualEndSurahNumber: z.string().optional(),
    actualEndAyahNumber: z.string().optional(),
    rating: z.enum(["excellent", "good", "average", "weak", "poor"]).optional(),
    comments: z.string().trim().max(500).optional(),
  })
  .transform((value, ctx) => {
    const expectedRange = quranRangeInputSchema.safeParse({
      start: {
        surahNumber: value.expectedStartSurahNumber,
        ayahNumber: value.expectedStartAyahNumber,
      },
      end: {
        surahNumber: value.expectedEndSurahNumber,
        ayahNumber: value.expectedEndAyahNumber,
      },
    });

    if (!expectedRange.success) {
      forwardIssues(ctx, expectedRange.error.issues);
      return z.NEVER;
    }

    const needsActualRange = value.attendanceStatus !== "absent";
    const hasActualRange =
      value.actualStartSurahNumber &&
      value.actualStartAyahNumber &&
      value.actualEndSurahNumber &&
      value.actualEndAyahNumber;

    if (needsActualRange && !hasActualRange) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Actual reading range is required unless the student is absent.",
        path: ["actualStartSurahNumber"],
      });

      return z.NEVER;
    }

    const actualRange =
      hasActualRange && needsActualRange
        ? quranRangeInputSchema.safeParse({
            start: {
              surahNumber: value.actualStartSurahNumber,
              ayahNumber: value.actualStartAyahNumber,
            },
            end: {
              surahNumber: value.actualEndSurahNumber,
              ayahNumber: value.actualEndAyahNumber,
            },
          })
        : null;

    if (actualRange && !actualRange.success) {
      forwardIssues(ctx, actualRange.error.issues);
      return z.NEVER;
    }

    if (value.attendanceStatus === "absent" && !value.comments) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Add a note when marking a student absent.",
        path: ["comments"],
      });
      return z.NEVER;
    }

    return {
      studentId: value.studentId,
      type: value.type,
      attendanceStatus: value.attendanceStatus,
      date: value.sessionDate,
      expectedRange: expectedRange.data,
      actualRange: actualRange?.success ? actualRange.data : undefined,
      rating: value.rating,
      comments: value.comments,
    };
  });

export const homeworkFormSchema = z
  .object({
    studentId: z.string().min(1),
    type: z.enum(["memorisation", "revision"]),
    assignedAt: z.string().min(1),
    dueAt: z.string().optional(),
    notes: z.string().trim().max(500).optional(),
    startSurahNumber: z.string().min(1),
    startAyahNumber: z.string().min(1),
    endSurahNumber: z.string().min(1),
    endAyahNumber: z.string().min(1),
  })
  .transform((value, ctx) => {
    const assignedRange = quranRangeInputSchema.safeParse({
      start: {
        surahNumber: value.startSurahNumber,
        ayahNumber: value.startAyahNumber,
      },
      end: {
        surahNumber: value.endSurahNumber,
        ayahNumber: value.endAyahNumber,
      },
    });

    if (!assignedRange.success) {
      forwardIssues(ctx, assignedRange.error.issues);
      return z.NEVER;
    }

    return {
      studentId: value.studentId,
      type: value.type,
      assignedAt: value.assignedAt,
      dueAt: value.dueAt || undefined,
      notes: value.notes,
      assignedRange: assignedRange.data,
    };
  });

export const messageFormSchema = z.object({
  threadId: z.string().min(1),
  body: z.string().trim().min(1).max(1000),
});
