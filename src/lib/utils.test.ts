import assert from "node:assert/strict";
import test from "node:test";
import type { QuranRange } from "@/types/domain";
import { formatQuranRange, formatQuranRangeArabic } from "@/lib/utils";

const fullCrossSurahRange: QuranRange = {
  start: {
    surahNumber: 112,
    surahNameArabic: "الإخلاص",
    surahNameLatin: "Al-Ikhlas",
    ayahNumber: 1,
    pageNumber: 604,
    juz: 30,
  },
  end: {
    surahNumber: 114,
    surahNameArabic: "الناس",
    surahNameLatin: "An-Nas",
    ayahNumber: 6,
    pageNumber: 604,
    juz: 30,
  },
};

const fullSingleSurahRange: QuranRange = {
  start: {
    surahNumber: 109,
    surahNameArabic: "الكافرون",
    surahNameLatin: "Al-Kafirun",
    ayahNumber: 1,
    pageNumber: 603,
    juz: 30,
  },
  end: {
    surahNumber: 109,
    surahNameArabic: "الكافرون",
    surahNameLatin: "Al-Kafirun",
    ayahNumber: 6,
    pageNumber: 603,
    juz: 30,
  },
};

const partialRange: QuranRange = {
  start: {
    surahNumber: 112,
    surahNameArabic: "الإخلاص",
    surahNameLatin: "Al-Ikhlas",
    ayahNumber: 2,
    pageNumber: 604,
    juz: 30,
  },
  end: {
    surahNumber: 114,
    surahNameArabic: "الناس",
    surahNameLatin: "An-Nas",
    ayahNumber: 6,
    pageNumber: 604,
    juz: 30,
  },
};

test("formatQuranRange omits ayah numbers for whole cross-surah ranges", () => {
  assert.equal(formatQuranRange(fullCrossSurahRange), "Al-Ikhlas - An-Nas");
  assert.equal(formatQuranRangeArabic(fullCrossSurahRange), "الإخلاص - الناس");
});

test("formatQuranRange omits ayah numbers for a full single-surah range", () => {
  assert.equal(formatQuranRange(fullSingleSurahRange), "Al-Kafirun");
  assert.equal(formatQuranRangeArabic(fullSingleSurahRange), "الكافرون");
});

test("formatQuranRange keeps ayah numbers when the range does not cover full surah boundaries", () => {
  assert.equal(formatQuranRange(partialRange), "Al-Ikhlas 2 - An-Nas 6");
  assert.equal(formatQuranRangeArabic(partialRange), "الإخلاص 2 - الناس 6");
});
