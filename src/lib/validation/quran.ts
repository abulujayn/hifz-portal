import { z } from "zod";
import { getSurahMetadata } from "@/features/quran/metadata";
import type { QuranPoint, QuranRange } from "@/types/domain";

export const quranPointInputSchema = z
  .object({
    surahNumber: z.coerce.number().int().positive(),
    ayahNumber: z.coerce.number().int().positive(),
  })
  .transform<QuranPoint>((value, ctx) => {
    const surah = getSurahMetadata(value.surahNumber);

    if (!surah) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Select a supported surah from the local metadata set.",
        path: ["surahNumber"],
      });

      return z.NEVER;
    }

    if (value.ayahNumber > surah.ayahCount) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Ayah exceeds the maximum for ${surah.surahNameLatin}.`,
        path: ["ayahNumber"],
      });

      return z.NEVER;
    }

    return {
      surahNumber: surah.surahNumber,
      surahNameArabic: surah.surahNameArabic,
      surahNameLatin: surah.surahNameLatin,
      ayahNumber: value.ayahNumber,
      pageNumber: surah.pageNumber,
      juz: surah.juz,
    };
  });

export const quranRangeInputSchema = z
  .object({
    start: quranPointInputSchema,
    end: quranPointInputSchema,
  })
  .superRefine((value, ctx) => {
    if (comparePoints(value.start, value.end) > 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "End point cannot come before the start point.",
        path: ["end"],
      });
    }
  })
  .transform<QuranRange>((value) => value);

export function comparePoints(a: QuranPoint, b: QuranPoint) {
  if (a.surahNumber !== b.surahNumber) {
    return a.surahNumber - b.surahNumber;
  }

  return a.ayahNumber - b.ayahNumber;
}
