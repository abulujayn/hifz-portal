import assert from "node:assert/strict";
import test from "node:test";
import { comparePoints, quranPointInputSchema, quranRangeInputSchema } from "@/lib/validation/quran";

test("quranPointInputSchema hydrates canonical surah metadata", () => {
  const parsed = quranPointInputSchema.parse({
    surahNumber: "112",
    ayahNumber: "3",
  });

  assert.deepEqual(parsed, {
    surahNumber: 112,
    surahNameArabic: "الإخلاص",
    surahNameLatin: "Al-Ikhlas",
    ayahNumber: 3,
    pageNumber: 604,
    juz: 30,
  });
});

test("quranPointInputSchema rejects ayahs beyond the supported surah limit", () => {
  const parsed = quranPointInputSchema.safeParse({
    surahNumber: 112,
    ayahNumber: 5,
  });

  assert.equal(parsed.success, false);
  assert.match(parsed.error.issues[0]?.message ?? "", /Ayah exceeds the maximum/);
});

test("quranRangeInputSchema rejects ranges where the end precedes the start", () => {
  const parsed = quranRangeInputSchema.safeParse({
    start: { surahNumber: 114, ayahNumber: 2 },
    end: { surahNumber: 112, ayahNumber: 4 },
  });

  assert.equal(parsed.success, false);
  assert.equal(parsed.error.issues[0]?.path.join("."), "end");
});

test("comparePoints orders by surah first and ayah second", () => {
  assert.equal(
    comparePoints(
      {
        surahNumber: 112,
        surahNameArabic: "الإخلاص",
        surahNameLatin: "Al-Ikhlas",
        ayahNumber: 4,
        pageNumber: 604,
        juz: 30,
      },
      {
        surahNumber: 113,
        surahNameArabic: "الفلق",
        surahNameLatin: "Al-Falaq",
        ayahNumber: 1,
        pageNumber: 604,
        juz: 30,
      },
    ),
    -1,
  );

  assert.equal(
    comparePoints(
      {
        surahNumber: 112,
        surahNameArabic: "الإخلاص",
        surahNameLatin: "Al-Ikhlas",
        ayahNumber: 4,
        pageNumber: 604,
        juz: 30,
      },
      {
        surahNumber: 112,
        surahNameArabic: "الإخلاص",
        surahNameLatin: "Al-Ikhlas",
        ayahNumber: 2,
        pageNumber: 604,
        juz: 30,
      },
    ),
    2,
  );
});
