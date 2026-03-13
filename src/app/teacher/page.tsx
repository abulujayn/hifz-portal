import Link from "next/link";
import { Box, Button, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { AppShell } from "@/components/layout/app-shell";
import { PerformanceCard } from "@/components/performance/performance-card";
import { StudentCard } from "@/components/students/student-card";
import {
  getAllStudents,
  getStudentPerformance,
  getStudentsForTeacher,
  getUnreadMessageSummary,
} from "@/features/demo-store/queries";
import { requireRole } from "@/lib/auth";

export default async function TeacherDashboardPage() {
  const user = await requireRole("teacher");
  const myStudents = getStudentsForTeacher(user.id);
  const allStudents = getAllStudents();
  const recentEntries = myStudents.flatMap((student) => getStudentPerformance(student.id)).slice(0, 4);

  return (
    <AppShell
      role="teacher"
      userName={user.name}
      title="Teacher Dashboard"
      subtitle="Quick access to students, submissions, and parent communication."
    >
      <SimpleGrid columns={{ base: 1, xl: 3 }} gap="5">
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="2">
            <Text color="fg.muted">Assigned students</Text>
            <Heading size="lg">{myStudents.length}</Heading>
            <Text color="fg.muted">Coverage view includes {allStudents.length} total students.</Text>
          </Stack>
        </Box>
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="2">
            <Text color="fg.muted">Unread messages</Text>
            <Heading size="lg">{getUnreadMessageSummary(user.id)}</Heading>
            <Button asChild colorPalette="green" variant="subtle" alignSelf="start">
              <Link href="/teacher/messages">Open messages</Link>
            </Button>
          </Stack>
        </Box>
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="2">
            <Text color="fg.muted">Coverage policy</Text>
            <Heading size="md">All teachers may open non-assigned students in MVP.</Heading>
            <Text color="fg.muted">Assigned students are labelled distinctly in the list.</Text>
          </Stack>
        </Box>
      </SimpleGrid>

      <Stack gap="4">
        <Heading size="md">My students</Heading>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
          {myStudents.map((student) => (
            <StudentCard key={student.id} student={student} href={`/teacher/students/${student.id}`} badgeLabel="Assigned" />
          ))}
        </SimpleGrid>
      </Stack>

      <Stack gap="4">
        <Heading size="md">Recent submissions</Heading>
        <Stack gap="4">
          {recentEntries.map((entry) => (
            <PerformanceCard key={entry.id} entry={entry} />
          ))}
        </Stack>
      </Stack>
    </AppShell>
  );
}
