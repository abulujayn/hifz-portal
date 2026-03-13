import { Box, Stack, Text } from "@chakra-ui/react";
import { QuranRangeDisplay } from "@/components/quran/quran-range-display";
import { formatShortDate } from "@/lib/utils";
import type { Homework } from "@/types/domain";

export function HomeworkCard({ entry }: { entry: Homework }) {
  return (
    <Box bg="white" borderRadius="18px" borderWidth="1px" borderColor="blackAlpha.100" p="4">
      <Stack gap="3">
        <Stack gap="1">
          <Text fontWeight="semibold" textTransform="capitalize">
            {entry.type}
          </Text>
          <Text color="fg.muted" fontSize="sm">
            Assigned {formatShortDate(entry.assignedAt)}
            {entry.dueAt ? ` · Due ${formatShortDate(entry.dueAt)}` : ""}
          </Text>
        </Stack>
        <QuranRangeDisplay range={entry.assignedRange} />
        {entry.notes ? <Text>{entry.notes}</Text> : null}
      </Stack>
    </Box>
  );
}
