import Link from "next/link";
import { Box, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { AppShell } from "@/components/layout/app-shell";
import { MessageThreadPanel } from "@/components/messaging/message-thread-panel";
import { getThreadById, getThreadsForUser, getUnreadThreadCount } from "@/features/demo-store/queries";
import { requireRole } from "@/lib/auth";

export default async function TeacherMessagesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireRole("teacher");
  const params = await searchParams;
  const threads = getThreadsForUser(user.id);
  const selectedThreadId =
    typeof params.thread === "string" ? params.thread : threads[0]?.id;
  const selectedThread = selectedThreadId ? getThreadById(selectedThreadId) : null;

  return (
    <AppShell
      role="teacher"
      userName={user.name}
      title="Messages"
      subtitle={`${getUnreadThreadCount(user.id)} unread threads`}
    >
      <SimpleGrid columns={{ base: 1, xl: 3 }} gap="5">
        <Stack gap="4">
          {threads.map((thread) => (
            <Box key={thread.id} bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
              <Stack gap="2">
                <Heading size="sm">{thread.subject}</Heading>
                <Text color="fg.muted">{thread.relatedStudentId?.replace("student-", "").replace("-", " ")}</Text>
                <Text color="fg.muted" fontSize="sm">
                  Updated {new Date(thread.updatedAt).toLocaleString("en-AU")}
                </Text>
                <Text asChild color="brand.fg" fontWeight="medium">
                  <Link href={`/teacher/messages?thread=${thread.id}`}>Open thread</Link>
                </Text>
              </Stack>
            </Box>
          ))}
        </Stack>
        <Box gridColumn={{ base: "auto", xl: "span 2" }}>
          {selectedThread ? (
            <MessageThreadPanel thread={selectedThread} currentUser={user} />
          ) : (
            <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
              <Text color="fg.muted">No message thread selected.</Text>
            </Box>
          )}
        </Box>
      </SimpleGrid>
    </AppShell>
  );
}
