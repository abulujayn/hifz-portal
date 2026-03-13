import { Heading, SimpleGrid, Stack } from "@chakra-ui/react";
import { AppShell } from "@/components/layout/app-shell";
import { StudentCard } from "@/components/students/student-card";
import { getAllStudents, getStudentsForTeacher } from "@/features/demo-store/queries";
import { requireRole } from "@/lib/auth";

export default async function TeacherStudentsPage() {
  const user = await requireRole("teacher");
  const assignedIds = new Set(getStudentsForTeacher(user.id).map((student) => student.id));
  const students = getAllStudents();

  return (
    <AppShell
      role="teacher"
      userName={user.name}
      title="Students"
      subtitle="Assigned learners plus coverage access across the school."
    >
      <Stack gap="4">
        <Heading size="md">All students</Heading>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              href={`/teacher/students/${student.id}`}
              badgeLabel={assignedIds.has(student.id) ? "Assigned" : "Coverage"}
            />
          ))}
        </SimpleGrid>
      </Stack>
    </AppShell>
  );
}
