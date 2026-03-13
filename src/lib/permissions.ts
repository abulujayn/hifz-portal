import { notFound } from "next/navigation";
import {
  getAllStudents,
  getChildrenForParent,
  getStudentsForTeacher,
  getStudentById,
} from "@/features/demo-store/queries";
import type { User } from "@/types/domain";

export function assertTeacherCanAccessStudent(user: User, studentId: string) {
  if (user.role !== "teacher") {
    notFound();
  }

  const student = getStudentById(studentId);
  if (!student) {
    notFound();
  }

  const assignedIds = new Set(getStudentsForTeacher(user.id).map((entry) => entry.id));
  if (assignedIds.has(studentId)) {
    return { student, access: "assigned" as const };
  }

  const coverageMatch = getAllStudents().find((entry) => entry.id === studentId);
  if (!coverageMatch) {
    notFound();
  }

  return { student: coverageMatch, access: "coverage" as const };
}

export function assertParentCanAccessStudent(user: User, studentId: string) {
  if (user.role !== "parent") {
    notFound();
  }

  const student = getChildrenForParent(user.id).find((entry) => entry.id === studentId);
  if (!student) {
    notFound();
  }

  return student;
}
