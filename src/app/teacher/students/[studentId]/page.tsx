import Link from "next/link";
import { Box, Button, Heading, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { AppShell } from "@/components/layout/app-shell";
import { HomeworkCard } from "@/components/homework/homework-card";
import { PerformanceCard } from "@/components/performance/performance-card";
import { QuranRangeDisplay } from "@/components/quran/quran-range-display";
import {
  getAssignedTeacherUsers,
  getCurrentHomework,
  getParentUserForStudent,
  getStudentHomework,
  getStudentPerformance,
  getStudentProgress,
} from "@/features/demo-store/queries";
import { requireRole } from "@/lib/auth";
import { assertTeacherCanAccessStudent } from "@/lib/permissions";

export default async function TeacherStudentPage({
  params,
  searchParams,
}: {
  params: Promise<{ studentId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireRole("teacher");
  const { studentId } = await params;
  const pageParams = await searchParams;
  const { student, access } = assertTeacherCanAccessStudent(user, studentId);
  const parentUser = getParentUserForStudent(studentId);
  const teachers = getAssignedTeacherUsers(studentId);
  const memorisation = getStudentProgress(studentId, "memorisation");
  const revision = getStudentProgress(studentId, "revision");
  const latestHomework = getStudentHomework(studentId).slice(0, 4);
  const latestPerformance = getStudentPerformance(studentId).slice(0, 5);
  const currentMemorisationHomework = getCurrentHomework(studentId, "memorisation");
  const currentRevisionHomework = getCurrentHomework(studentId, "revision");
  const flash = typeof pageParams.saved === "string" ? pageParams.saved : undefined;

  return (
    <AppShell
      role="teacher"
      userName={user.name}
      title={student.preferredName ?? student.fullName}
      subtitle={`Student profile · ${access === "assigned" ? "Assigned access" : "Coverage access"}`}
    >
      {flash ? (
        <Box bg="green.50" borderWidth="1px" borderColor="green.200" borderRadius="18px" p="4">
          <Text color="green.800" fontWeight="medium">
            Saved {flash.replace("-", " ")} successfully.
          </Text>
        </Box>
      ) : null}

      <SimpleGrid columns={{ base: 1, xl: 3 }} gap="5">
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="2">
            <Text color="fg.muted">Parent / guardian</Text>
            <Heading size="md">{parentUser?.name ?? "Not linked"}</Heading>
            <Text color="fg.muted">{parentUser?.email}</Text>
          </Stack>
        </Box>
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="2">
            <Text color="fg.muted">Assigned teachers</Text>
            {teachers.map((teacher) => (
              <Text key={teacher.id}>{teacher.name}</Text>
            ))}
          </Stack>
        </Box>
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="2">
            <Text color="fg.muted">Quick actions</Text>
            <HStack wrap="wrap">
              <Button asChild colorPalette="green">
                <Link href={`/teacher/students/${studentId}/performance/new`}>Submit performance</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={`/teacher/students/${studentId}/homework/new`}>Assign homework</Link>
              </Button>
              <Button asChild variant="subtle">
                <Link href="/teacher/messages">Message parent</Link>
              </Button>
            </HStack>
          </Stack>
        </Box>
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5">
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="4">
            <Heading size="sm">Current memorisation</Heading>
            <QuranRangeDisplay range={memorisation?.currentRange} />
            <Heading size="sm">Current revision</Heading>
            <QuranRangeDisplay range={revision?.currentRange} />
            <Text color="fg.muted">{student.notes}</Text>
          </Stack>
        </Box>
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="4">
            <Heading size="sm">Current homework</Heading>
            <Stack gap="3">
              {currentMemorisationHomework ? (
                <HomeworkCard entry={currentMemorisationHomework} />
              ) : (
                <Text color="fg.muted">No current memorisation homework.</Text>
              )}
              {currentRevisionHomework ? (
                <HomeworkCard entry={currentRevisionHomework} />
              ) : null}
            </Stack>
          </Stack>
        </Box>
      </SimpleGrid>

      <Stack gap="4">
        <Heading size="md">Recent performance</Heading>
        <Stack gap="4">
          {latestPerformance.map((entry) => (
            <PerformanceCard key={entry.id} entry={entry} />
          ))}
        </Stack>
      </Stack>

      <Stack gap="4">
        <Heading size="md">Homework history</Heading>
        <Stack gap="4">
          {latestHomework.map((entry) => (
            <HomeworkCard key={entry.id} entry={entry} />
          ))}
        </Stack>
      </Stack>
    </AppShell>
  );
}
