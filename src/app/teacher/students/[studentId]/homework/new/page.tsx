import { Box, Button, Heading, Input, SimpleGrid, Stack, Text, Textarea } from "@chakra-ui/react";
import { AppShell } from "@/components/layout/app-shell";
import { assignHomework } from "@/features/portal-actions";
import { supportedSurahs } from "@/features/quran/metadata";
import { requireRole } from "@/lib/auth";
import { assertTeacherCanAccessStudent } from "@/lib/permissions";

export default async function NewHomeworkPage({
  params,
  searchParams,
}: {
  params: Promise<{ studentId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireRole("teacher");
  const { studentId } = await params;
  const pageParams = await searchParams;
  const { student } = assertTeacherCanAccessStudent(user, studentId);
  const error = typeof pageParams.error === "string" ? pageParams.error : undefined;

  return (
    <AppShell
      role="teacher"
      userName={user.name}
      title="Assign homework"
      subtitle={`Set new memorisation or revision work for ${student.preferredName ?? student.fullName}.`}
    >
      <Box bg="white" borderRadius="24px" borderWidth="1px" borderColor="blackAlpha.100" p={{ base: "5", md: "6" }}>
        <form action={assignHomework}>
          <Stack gap="5">
            <input type="hidden" name="studentId" value={studentId} />
            <Heading size="md">Homework details</Heading>
            {error ? <Text color="red.600">{decodeURIComponent(error)}</Text> : null}
            <Text color="fg.muted">
              Supported first-pass surahs: {supportedSurahs.map((surah) => surah.surahNumber).join(", ")}
            </Text>

            <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
              <label>
                <Text mb="2" fontWeight="medium">
                  Type
                </Text>
                <select name="type" style={{ width: "100%", height: "2.5rem", borderRadius: "0.375rem", border: "1px solid #d4d4d8", padding: "0 0.75rem" }}>
                  <option value="memorisation">Memorisation</option>
                  <option value="revision">Revision</option>
                </select>
              </label>
              <label>
                <Text mb="2" fontWeight="medium">
                  Assigned at
                </Text>
                <Input name="assignedAt" type="datetime-local" defaultValue="2026-03-13T18:15" />
              </label>
              <label>
                <Text mb="2" fontWeight="medium">
                  Due at
                </Text>
                <Input name="dueAt" type="datetime-local" />
              </label>
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, md: 2 }} gap="5">
              <Stack gap="3">
                <Heading size="sm">Assigned range</Heading>
                <SimpleGrid columns={2} gap="3">
                  <Input name="startSurahNumber" type="number" placeholder="Start surah" />
                  <Input name="startAyahNumber" type="number" placeholder="Start ayah" />
                  <Input name="endSurahNumber" type="number" placeholder="End surah" />
                  <Input name="endAyahNumber" type="number" placeholder="End ayah" />
                </SimpleGrid>
              </Stack>

              <label>
                <Text mb="2" fontWeight="medium">
                  Notes
                </Text>
                <Textarea name="notes" minH="140px" placeholder="Add repetition guidance, tajwid focus, or parent notes..." />
              </label>
            </SimpleGrid>

            <Button type="submit" colorPalette="green" alignSelf="start">
              Assign homework
            </Button>
          </Stack>
        </form>
      </Box>
    </AppShell>
  );
}
