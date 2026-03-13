"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSessionUser, setSession, clearSession } from "@/lib/auth";
import {
  getParentUserForStudent,
  getTeacherProfileByUserId,
  getThreadById,
  getUserById,
  upsertStudentProgress,
  addHomework,
  addMessage,
  addPerformanceEntry,
  updateThread,
} from "@/features/demo-store/queries";
import { getState } from "@/features/demo-store/store";
import { logDelivery } from "@/features/delivery/service";
import { homeworkFormSchema, messageFormSchema, performanceFormSchema } from "@/lib/validation/domain";
import { createId } from "@/lib/utils";

export async function loginAsUser(formData: FormData) {
  const userId = String(formData.get("userId") ?? "");
  const user = getUserById(userId);

  if (!user || user.role === "admin") {
    redirect("/login?error=invalid-demo-user");
  }

  await setSession(user);
  redirect(user.role === "teacher" ? "/teacher" : "/parent");
}

export async function logout() {
  await clearSession();
  redirect("/login");
}

export async function submitPerformance(formData: FormData) {
  const actor = await getSessionUser();
  if (!actor || actor.role !== "teacher") {
    redirect("/login");
  }

  const parsed = performanceFormSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    const message = encodeURIComponent(parsed.error.issues[0]?.message ?? "Invalid performance entry.");
    redirect(`/teacher/students/${String(formData.get("studentId"))}/performance/new?error=${message}`);
  }

  const teacher = getTeacherProfileByUserId(actor.id);
  if (!teacher) {
    redirect("/teacher");
  }

  const performanceId = createId("performance");
  addPerformanceEntry({
    id: performanceId,
    studentId: parsed.data.studentId,
    teacherId: teacher.id,
    date: new Date(parsed.data.date).toISOString(),
    attendanceStatus: parsed.data.attendanceStatus,
    type: parsed.data.type,
    expectedRange: parsed.data.expectedRange,
    actualRange: parsed.data.actualRange,
    rating: parsed.data.rating,
    comments: parsed.data.comments,
    createdAt: new Date().toISOString(),
  });

  if (parsed.data.actualRange) {
    upsertStudentProgress({
      id: createId("progress"),
      studentId: parsed.data.studentId,
      type: parsed.data.type,
      currentRange: parsed.data.actualRange,
      updatedByTeacherId: teacher.id,
      updatedAt: new Date().toISOString(),
    });
  }

  const parent = getParentUserForStudent(parsed.data.studentId);
  if (parent) {
    logDelivery({
      recipientUserId: parent.id,
      sourceType:
        parsed.data.attendanceStatus === "absent" ? "attendance" : "performance_entry",
      sourceId: performanceId,
    });
  }

  revalidatePath("/teacher");
  revalidatePath(`/teacher/students/${parsed.data.studentId}`);
  revalidatePath("/parent");
  redirect(`/teacher/students/${parsed.data.studentId}?saved=performance`);
}

export async function assignHomework(formData: FormData) {
  const actor = await getSessionUser();
  if (!actor || actor.role !== "teacher") {
    redirect("/login");
  }

  const parsed = homeworkFormSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    const message = encodeURIComponent(parsed.error.issues[0]?.message ?? "Invalid homework.");
    redirect(`/teacher/students/${String(formData.get("studentId"))}/homework/new?error=${message}`);
  }

  const teacher = getTeacherProfileByUserId(actor.id);
  if (!teacher) {
    redirect("/teacher");
  }

  const homeworkId = createId("homework");
  addHomework({
    id: homeworkId,
    studentId: parsed.data.studentId,
    teacherId: teacher.id,
    type: parsed.data.type,
    assignedRange: parsed.data.assignedRange,
    assignedAt: new Date(parsed.data.assignedAt).toISOString(),
    dueAt: parsed.data.dueAt ? new Date(parsed.data.dueAt).toISOString() : undefined,
    notes: parsed.data.notes,
  });

  const parent = getParentUserForStudent(parsed.data.studentId);
  if (parent) {
    logDelivery({
      recipientUserId: parent.id,
      sourceType: "homework",
      sourceId: homeworkId,
    });
  }

  revalidatePath("/teacher");
  revalidatePath(`/teacher/students/${parsed.data.studentId}`);
  revalidatePath("/parent");
  redirect(`/teacher/students/${parsed.data.studentId}?saved=homework`);
}

export async function sendMessage(formData: FormData) {
  const actor = await getSessionUser();
  if (!actor) {
    redirect("/login");
  }

  const parsed = messageFormSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    redirect(`/${actor.role}/messages?error=${encodeURIComponent("Message cannot be empty.")}`);
  }

  const thread = getThreadById(parsed.data.threadId);
  if (!thread || !thread.participantUserIds.includes(actor.id)) {
    redirect(`/${actor.role}`);
  }

  const messageId = createId("message");
  addMessage({
    id: messageId,
    threadId: parsed.data.threadId,
    senderUserId: actor.id,
    body: parsed.data.body,
    sentAt: new Date().toISOString(),
  });

  const recipientIds = thread.participantUserIds.filter((userId) => userId !== actor.id);
  recipientIds.forEach((recipientUserId) => {
    logDelivery({
      recipientUserId,
      sourceType: "message",
      sourceId: messageId,
    });
  });

  updateThread({
    ...thread,
    updatedAt: new Date().toISOString(),
  });

  const participant = getState().participants.find(
    (entry) => entry.threadId === parsed.data.threadId && entry.userId === actor.id,
  );
  if (participant) {
    participant.lastReadAt = new Date().toISOString();
  }

  revalidatePath(`/${actor.role}/messages`);
  redirect(`/${actor.role}/messages?thread=${parsed.data.threadId}`);
}
