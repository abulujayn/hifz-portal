import { getSurahMetadata } from "@/features/quran/metadata";
import type { QuranPoint, QuranRange } from "@/types/domain";

export function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("en-AU", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(dateString));
}

export function formatShortDate(dateString: string) {
  return new Intl.DateTimeFormat("en-AU", {
    dateStyle: "medium",
  }).format(new Date(dateString));
}

export function formatQuranRange(range?: QuranRange) {
  if (!range) {
    return "No range recorded";
  }

  const sameSurah = range.start.surahNumber === range.end.surahNumber;
  const omitBoundaryAyahs = shouldOmitBoundaryAyahs(range);

  if (sameSurah) {
    if (omitBoundaryAyahs) {
      return range.start.surahNameLatin;
    }

    return `${range.start.surahNameLatin} ${range.start.ayahNumber}-${range.end.ayahNumber}`;
  }

  if (omitBoundaryAyahs) {
    return `${range.start.surahNameLatin} - ${range.end.surahNameLatin}`;
  }

  return `${range.start.surahNameLatin} ${range.start.ayahNumber} - ${range.end.surahNameLatin} ${range.end.ayahNumber}`;
}

export function formatQuranRangeArabic(range?: QuranRange) {
  if (!range) {
    return "No range recorded";
  }

  const sameSurah = range.start.surahNumber === range.end.surahNumber;
  const omitBoundaryAyahs = shouldOmitBoundaryAyahs(range);

  if (sameSurah) {
    if (omitBoundaryAyahs) {
      return range.start.surahNameArabic;
    }

    return `${range.start.surahNameArabic} ${range.start.ayahNumber}-${range.end.ayahNumber}`;
  }

  if (omitBoundaryAyahs) {
    return `${range.start.surahNameArabic} - ${range.end.surahNameArabic}`;
  }

  return `${range.start.surahNameArabic} ${range.start.ayahNumber} - ${range.end.surahNameArabic} ${range.end.ayahNumber}`;
}

function shouldOmitBoundaryAyahs(range: QuranRange) {
  return isStartOfSurah(range.start) && isEndOfSurah(range.end);
}

function isStartOfSurah(point: QuranPoint) {
  return point.ayahNumber === 1;
}

function isEndOfSurah(point: QuranPoint) {
  const surah = getSurahMetadata(point.surahNumber);

  if (!surah) {
    return false;
  }

  return point.ayahNumber === surah.ayahCount;
}

export function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
