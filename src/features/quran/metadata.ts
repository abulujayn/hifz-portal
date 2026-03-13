type SurahMetadata = {
  surahNumber: number;
  surahNameArabic: string;
  surahNameLatin: string;
  ayahCount: number;
  pageNumber: number;
  juz: number;
};

export const supportedSurahs: SurahMetadata[] = [
  {
    surahNumber: 1,
    surahNameArabic: "الفاتحة",
    surahNameLatin: "Al-Fatihah",
    ayahCount: 7,
    pageNumber: 1,
    juz: 1,
  },
  {
    surahNumber: 87,
    surahNameArabic: "الأعلى",
    surahNameLatin: "Al-A'la",
    ayahCount: 19,
    pageNumber: 591,
    juz: 30,
  },
  {
    surahNumber: 88,
    surahNameArabic: "الغاشية",
    surahNameLatin: "Al-Ghashiyah",
    ayahCount: 26,
    pageNumber: 592,
    juz: 30,
  },
  {
    surahNumber: 96,
    surahNameArabic: "العلق",
    surahNameLatin: "Al-'Alaq",
    ayahCount: 19,
    pageNumber: 597,
    juz: 30,
  },
  {
    surahNumber: 99,
    surahNameArabic: "الزلزلة",
    surahNameLatin: "Az-Zalzalah",
    ayahCount: 8,
    pageNumber: 599,
    juz: 30,
  },
  {
    surahNumber: 103,
    surahNameArabic: "العصر",
    surahNameLatin: "Al-'Asr",
    ayahCount: 3,
    pageNumber: 601,
    juz: 30,
  },
  {
    surahNumber: 105,
    surahNameArabic: "الفيل",
    surahNameLatin: "Al-Fil",
    ayahCount: 5,
    pageNumber: 601,
    juz: 30,
  },
  {
    surahNumber: 106,
    surahNameArabic: "قريش",
    surahNameLatin: "Quraysh",
    ayahCount: 4,
    pageNumber: 602,
    juz: 30,
  },
  {
    surahNumber: 107,
    surahNameArabic: "الماعون",
    surahNameLatin: "Al-Ma'un",
    ayahCount: 7,
    pageNumber: 602,
    juz: 30,
  },
  {
    surahNumber: 108,
    surahNameArabic: "الكوثر",
    surahNameLatin: "Al-Kawthar",
    ayahCount: 3,
    pageNumber: 602,
    juz: 30,
  },
  {
    surahNumber: 109,
    surahNameArabic: "الكافرون",
    surahNameLatin: "Al-Kafirun",
    ayahCount: 6,
    pageNumber: 603,
    juz: 30,
  },
  {
    surahNumber: 110,
    surahNameArabic: "النصر",
    surahNameLatin: "An-Nasr",
    ayahCount: 3,
    pageNumber: 603,
    juz: 30,
  },
  {
    surahNumber: 111,
    surahNameArabic: "المسد",
    surahNameLatin: "Al-Masad",
    ayahCount: 5,
    pageNumber: 603,
    juz: 30,
  },
  {
    surahNumber: 112,
    surahNameArabic: "الإخلاص",
    surahNameLatin: "Al-Ikhlas",
    ayahCount: 4,
    pageNumber: 604,
    juz: 30,
  },
  {
    surahNumber: 113,
    surahNameArabic: "الفلق",
    surahNameLatin: "Al-Falaq",
    ayahCount: 5,
    pageNumber: 604,
    juz: 30,
  },
  {
    surahNumber: 114,
    surahNameArabic: "الناس",
    surahNameLatin: "An-Nas",
    ayahCount: 6,
    pageNumber: 604,
    juz: 30,
  },
];

const surahMap = new Map(supportedSurahs.map((surah) => [surah.surahNumber, surah]));

export function getSurahMetadata(surahNumber: number) {
  return surahMap.get(surahNumber);
}
