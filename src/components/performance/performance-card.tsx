import { Box, HStack, Stack, Text } from "@chakra-ui/react";
import { QuranRangeDisplay } from "@/components/quran/quran-range-display";
import { AttendanceBadge, RatingBadge } from "@/components/ui/status-badge";
import { formatDate } from "@/lib/utils";
import type { PerformanceEntry } from "@/types/domain";

export function PerformanceCard({ entry }: { entry: PerformanceEntry }) {
  return (
    <Box bg="white" borderRadius="18px" borderWidth="1px" borderColor="blackAlpha.100" p="4">
      <Stack gap="3">
        <HStack justify="space-between" align="start" wrap="wrap">
          <Stack gap="1">
            <Text fontWeight="semibold" textTransform="capitalize">
              {entry.type}
            </Text>
            <Text color="fg.muted" fontSize="sm">
              {formatDate(entry.date)}
            </Text>
          </Stack>
          <HStack>
            <AttendanceBadge status={entry.attendanceStatus} />
            <RatingBadge rating={entry.rating} />
          </HStack>
        </HStack>
        <Stack gap="1">
          <Text fontSize="sm" color="fg.muted">
            Expected
          </Text>
          <QuranRangeDisplay range={entry.expectedRange} />
        </Stack>
        <Stack gap="1">
          <Text fontSize="sm" color="fg.muted">
            Actual
          </Text>
          <QuranRangeDisplay range={entry.actualRange} />
        </Stack>
        {entry.comments ? <Text>{entry.comments}</Text> : null}
      </Stack>
    </Box>
  );
}
