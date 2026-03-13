import { Box, Button, Heading, Stack, Text, Textarea } from "@chakra-ui/react";
import { sendMessage } from "@/features/portal-actions";
import { getMessagesForThread, getUserById } from "@/features/demo-store/queries";
import { formatDate } from "@/lib/utils";
import type { MessageThread, User } from "@/types/domain";

export function MessageThreadPanel({
  thread,
  currentUser,
}: {
  thread: MessageThread;
  currentUser: User;
}) {
  const messages = getMessagesForThread(thread.id);

  return (
    <Stack gap="4">
      <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
        <Stack gap="4">
          <Heading size="md">{thread.subject ?? "Conversation"}</Heading>
          {messages.map((message) => {
            const sender = getUserById(message.senderUserId);
            const mine = message.senderUserId === currentUser.id;

            return (
              <Box
                key={message.id}
                alignSelf={mine ? "end" : "start"}
                maxW="lg"
                bg={mine ? "brand.subtle" : "gray.50"}
                borderRadius="18px"
                px="4"
                py="3"
              >
                <Stack gap="1">
                  <Text fontWeight="semibold">{sender?.name ?? "Unknown sender"}</Text>
                  <Text>{message.body}</Text>
                  <Text color="fg.muted" fontSize="xs">
                    {formatDate(message.sentAt)}
                  </Text>
                </Stack>
              </Box>
            );
          })}
        </Stack>
      </Box>

      <Box bg="white" borderRadius="20px" borderWidth="1px" borderColor="blackAlpha.100" p="5">
        <form action={sendMessage}>
          <Stack gap="4">
            <input type="hidden" name="threadId" value={thread.id} />
            <Textarea name="body" minH="120px" placeholder="Write a clear update for the other party..." />
            <Button type="submit" colorPalette="green" alignSelf="start">
              Send message
            </Button>
          </Stack>
        </form>
      </Box>
    </Stack>
  );
}
