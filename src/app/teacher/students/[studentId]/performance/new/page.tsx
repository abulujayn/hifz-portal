import { Box, Button, Heading, Input, SimpleGrid, Stack, Text, Textarea } from "@chakra-ui/react";
import { AppShell } from "@/components/layout/app-shell";
import { submitPerformance } from "@/features/portal-actions";
import { supportedSurahs } from "@/features/quran/metadata";
import { requireRole } from "@/lib/auth";
import { assertTeacherCanAccessStudent } from "@/lib/permissions";

export default async function NewPerformancePage({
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
  const error = typeof pageParams.error === "string" ? pageParams.error : undefined;

  return (
    <AppShell
      role="teacher"
      userName={user.name}
      title="New performance entry"
      subtitle={`${student.preferredName ?? student.fullName} · ${access} access`}
    >
      <Box bg="white" borderRadius="24px" borderWidth="1px" borderColor="blackAlpha.100" p={{ base: "5", md: "6" }}>
        <form action={submitPerformance}>
          <Stack gap="5">
            <input type="hidden" name="studentId" value={studentId} />
            <Heading size="md">Lesson outcome</Heading>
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
                  Attendance
                </Text>
                <select name="attendanceStatus" style={{ width: "100%", height: "2.5rem", borderRadius: "0.375rem", border: "1px solid #d4d4d8", padding: "0 0.75rem" }}>
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="late">Late</option>
                  <option value="excused">Excused</option>
                </select>
              </label>
              <label>
                <Text mb="2" fontWeight="medium">
                  Session date
                </Text>
                <Input name="sessionDate" type="datetime-local" defaultValue="2026-03-13T18:00" />
              </label>
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, md: 2 }} gap="5">
              <Stack gap="3">
                <Heading size="sm">Expected range</Heading>
                <SimpleGrid columns={2} gap="3">
                  <Input name="expectedStartSurahNumber" type="number" placeholder="Start surah" />
                  <Input name="expectedStartAyahNumber" type="number" placeholder="Start ayah" />
                  <Input name="expectedEndSurahNumber" type="number" placeholder="End surah" />
                  <Input name="expectedEndAyahNumber" type="number" placeholder="End ayah" />
                </SimpleGrid>
              </Stack>

              <Stack gap="3">
                <Heading size="sm">Actual range</Heading>
                <SimpleGrid columns={2} gap="3">
                  <Input name="actualStartSurahNumber" type="number" placeholder="Start surah" />
                  <Input name="actualStartAyahNumber" type="number" placeholder="Start ayah" />
                  <Input name="actualEndSurahNumber" type="number" placeholder="End surah" />
                  <Input name="actualEndAyahNumber" type="number" placeholder="End ayah" />
                </SimpleGrid>
              </Stack>
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
              <label>
                <Text mb="2" fontWeight="medium">
                  Rating
                </Text>
                <select name="rating" style={{ width: "100%", height: "2.5rem", borderRadius: "0.375rem", border: "1px solid #d4d4d8", padding: "0 0.75rem" }}>
                  <option value="">No rating</option>
                  <option value="excellent">Excellent</option>
                  <option value="good">Good</option>
                  <option value="average">Average</option>
                  <option value="weak">Weak</option>
                  <option value="poor">Poor</option>
                </select>
              </label>
              <label>
                <Text mb="2" fontWeight="medium">
                  Teacher comments
                </Text>
                <Textarea name="comments" minH="120px" placeholder="Add confidence notes, mistakes to revisit, or absence context..." />
              </label>
            </SimpleGrid>

            <Button type="submit" colorPalette="green" alignSelf="start">
              Save performance
            </Button>
          </Stack>
        </form>
      </Box>
    </AppShell>
  );
}
