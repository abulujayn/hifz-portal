import Link from "next/link";
import { Box, Button, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { AppShell } from "@/components/layout/app-shell";
import { HomeworkCard } from "@/components/homework/homework-card";
import { PerformanceCard } from "@/components/performance/performance-card";
import { StudentCard } from "@/components/students/student-card";
import {
  getChildrenForParent,
  getCurrentHomework,
  getLatestAttendanceState,
  getRecentPerformanceForParent,
  getUnreadMessageSummary,
} from "@/features/demo-store/queries";
import { requireRole } from "@/lib/auth";

export default async function ParentDashboardPage() {
  const user = await requireRole("parent");
  const children = getChildrenForParent(user.id);
  const recentPerformance = getRecentPerformanceForParent(user.id);

  return (
    <AppShell
      role="parent"
      userName={user.name}
      title="Parent Dashboard"
      subtitle="Recent performance, homework, and teacher communication for your children."
    >
      <SimpleGrid columns={{ base: 1, xl: 3 }} gap="5">
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="2">
            <Text color="fg.muted">Children linked</Text>
            <Heading size="lg">{children.length}</Heading>
            <Text color="fg.muted">One parent account can view multiple students.</Text>
          </Stack>
        </Box>
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="2">
            <Text color="fg.muted">Unread messages</Text>
            <Heading size="lg">{getUnreadMessageSummary(user.id)}</Heading>
            <Button asChild colorPalette="blue" variant="subtle" alignSelf="start">
              <Link href="/parent/messages">Open messages</Link>
            </Button>
          </Stack>
        </Box>
        <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
          <Stack gap="2">
            <Text color="fg.muted">Attendance snapshot</Text>
            {children.map((student) => (
              <Text key={student.id} textTransform="capitalize">
                {student.preferredName}: {getLatestAttendanceState(student.id)}
              </Text>
            ))}
          </Stack>
        </Box>
      </SimpleGrid>

      <Stack gap="4">
        <Heading size="md">Children</Heading>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
          {children.map((child) => (
            <StudentCard key={child.id} student={child} href={`/parent/children/${child.id}`} />
          ))}
        </SimpleGrid>
      </Stack>

      <Stack gap="4">
        <Heading size="md">Recent performance</Heading>
        <Stack gap="4">
          {recentPerformance.map((entry) => (
            <PerformanceCard key={entry.id} entry={entry} />
          ))}
        </Stack>
      </Stack>

      <Stack gap="4">
        <Heading size="md">Current homework</Heading>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
          {children.map((child) => (
            <Box key={child.id} bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
              <Stack gap="4">
                <Heading size="sm">{child.preferredName}</Heading>
                {getCurrentHomework(child.id, "memorisation") ? (
                  <HomeworkCard entry={getCurrentHomework(child.id, "memorisation")!} />
                ) : null}
                {getCurrentHomework(child.id, "revision") ? (
                  <HomeworkCard entry={getCurrentHomework(child.id, "revision")!} />
                ) : (
                  <Text color="fg.muted">No current revision homework.</Text>
                )}
              </Stack>
            </Box>
          ))}
        </SimpleGrid>
      </Stack>
    </AppShell>
  );
}
