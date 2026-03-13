import Link from "next/link";
import { Box, Button, HStack, Stack, Text } from "@chakra-ui/react";
import { QuranRangeDisplay } from "@/components/quran/quran-range-display";
import { getStudentProgress } from "@/features/demo-store/queries";
import type { Student } from "@/types/domain";

export function StudentCard({
  student,
  href,
  badgeLabel,
}: {
  student: Student;
  href: string;
  badgeLabel?: string;
}) {
  const memorisation = getStudentProgress(student.id, "memorisation");
  const revision = getStudentProgress(student.id, "revision");

  return (
    <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
      <Stack gap="4">
        <HStack justify="space-between" align="start">
          <Stack gap="1">
            <Text fontWeight="bold" fontSize="lg">
              {student.preferredName ?? student.fullName}
            </Text>
            <Text color="fg.muted">{student.fullName}</Text>
          </Stack>
          {badgeLabel ? (
            <Box px="3" py="1" borderRadius="full" bg="brand.subtle" color="brand.fg" fontSize="sm" fontWeight="medium">
              {badgeLabel}
            </Box>
          ) : null}
        </HStack>

        <Stack gap="2">
          <Text fontSize="sm" color="fg.muted">
            Memorisation
          </Text>
          <QuranRangeDisplay range={memorisation?.currentRange} />
        </Stack>

        <Stack gap="2">
          <Text fontSize="sm" color="fg.muted">
            Revision
          </Text>
          <QuranRangeDisplay range={revision?.currentRange} />
        </Stack>

        <Button asChild colorPalette="green" justifyContent="space-between">
          <Link href={href}>Open student</Link>
        </Button>
      </Stack>
    </Box>
  );
}
