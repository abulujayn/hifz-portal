import { HStack, Text } from "@chakra-ui/react";
import { BdiText } from "@/components/ui/bdi-text";
import { formatQuranRange, formatQuranRangeArabic } from "@/lib/utils";
import type { QuranRange } from "@/types/domain";

export function QuranRangeDisplay({ range }: { range?: QuranRange }) {
  if (!range) {
    return <Text color="fg.muted">No range recorded</Text>;
  }

  return (
    <HStack align="start" gap="2" wrap="wrap">
      <Text fontWeight="semibold">{formatQuranRange(range)}</Text>
      <Text color="fg.muted">
        <BdiText>{formatQuranRangeArabic(range)}</BdiText>
      </Text>
      <Text color="fg.muted">
        p. {range.start.pageNumber}, juz&apos; {range.start.juz}
      </Text>
    </HStack>
  );
}
