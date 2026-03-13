import type { QuranRange } from "@/types/domain";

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

  if (sameSurah) {
    return `${range.start.surahNameLatin} ${range.start.ayahNumber}-${range.end.ayahNumber}`;
  }

  return `${range.start.surahNameLatin} ${range.start.ayahNumber} - ${range.end.surahNameLatin} ${range.end.ayahNumber}`;
}

export function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
