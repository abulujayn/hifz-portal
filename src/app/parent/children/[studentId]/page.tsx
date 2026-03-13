import { Box, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { AppShell } from "@/components/layout/app-shell";
import { HomeworkCard } from "@/components/homework/homework-card";
import { PerformanceCard } from "@/components/performance/performance-card";
import { QuranRangeDisplay } from "@/components/quran/quran-range-display";
import {
  getCurrentHomework,
  getStudentHomework,
  getStudentPerformance,
  getStudentProgress,
} from "@/features/demo-store/queries";
import { requireRole } from "@/lib/auth";
import { assertParentCanAccessStudent } from "@/lib/permissions";

export default async function ParentChildDetailPage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  const user = await requireRole("parent");
  const { studentId } = await params;
  const student = assertParentCanAccessStudent(user, studentId);
  const memorisation = getStudentProgress(studentId, "memorisation");
  const revision = getStudentProgress(studentId, "revision");
  const performance = getStudentPerformance(studentId).slice(0, 6);
  const homework = getStudentHomework(studentId).slice(0, 6);

  return (
    <AppShell
      role="parent"
      userName={user.name}
      title={student.preferredName ?? student.fullName}
      subtitle="Child detail view with progress, homework, and recent lesson updates."
    >
      <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5">
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="4">
            <Heading size="sm">Current progress</Heading>
            <Stack gap="2">
              <Text color="fg.muted">Memorisation</Text>
              <QuranRangeDisplay range={memorisation?.currentRange} />
            </Stack>
            <Stack gap="2">
              <Text color="fg.muted">Revision</Text>
              <QuranRangeDisplay range={revision?.currentRange} />
            </Stack>
          </Stack>
        </Box>
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="4">
            <Heading size="sm">Current homework</Heading>
            {getCurrentHomework(studentId, "memorisation") ? (
              <HomeworkCard entry={getCurrentHomework(studentId, "memorisation")!} />
            ) : null}
            {getCurrentHomework(studentId, "revision") ? (
              <HomeworkCard entry={getCurrentHomework(studentId, "revision")!} />
            ) : (
              <Text color="fg.muted">No current revision homework.</Text>
            )}
          </Stack>
        </Box>
      </SimpleGrid>

      <Stack gap="4">
        <Heading size="md">Performance history</Heading>
        <Stack gap="4">
          {performance.map((entry) => (
            <PerformanceCard key={entry.id} entry={entry} />
          ))}
        </Stack>
      </Stack>

      <Stack gap="4">
        <Heading size="md">Homework history</Heading>
        <Stack gap="4">
          {homework.map((entry) => (
            <HomeworkCard key={entry.id} entry={entry} />
          ))}
        </Stack>
      </Stack>
    </AppShell>
  );
}
