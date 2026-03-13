import { HStack, Text } from "@chakra-ui/react";
import { BdiText } from "@/components/ui/bdi-text";
import { formatQuranRange } from "@/lib/utils";
import type { QuranRange } from "@/types/domain";

export function QuranRangeDisplay({ range }: { range?: QuranRange }) {
  if (!range) {
    return <Text color="fg.muted">No range recorded</Text>;
  }

  return (
    <HStack align="start" gap="2" wrap="wrap">
      <Text fontWeight="semibold">{formatQuranRange(range)}</Text>
      <Text color="fg.muted">
        <BdiText>{range.start.surahNameArabic}</BdiText>
        {range.start.surahNumber === range.end.surahNumber
          ? ` ${range.start.ayahNumber}-${range.end.ayahNumber}`
          : ` ${range.start.ayahNumber} to `}
        {range.start.surahNumber !== range.end.surahNumber ? (
          <>
            <BdiText>{range.end.surahNameArabic}</BdiText> {range.end.ayahNumber}
          </>
        ) : null}
      </Text>
      <Text color="fg.muted">
        p. {range.start.pageNumber}, juz&apos; {range.start.juz}
      </Text>
    </HStack>
  );
}
