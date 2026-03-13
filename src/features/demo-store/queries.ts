import { getState } from "@/features/demo-store/store";
import type {
  Homework,
  LearningType,
  Message,
  MessageThread,
  PerformanceEntry,
  Student,
  StudentProgress,
  User,
} from "@/types/domain";

export function getUserById(userId: string) {
  return getState().users.find((user) => user.id === userId);
}

export function getTeacherProfileByUserId(userId: string) {
  return getState().teachers.find((teacher) => teacher.userId === userId);
}

export function getParentProfileByUserId(userId: string) {
  return getState().parents.find((parent) => parent.userId === userId);
}

export function getStudentsForTeacher(userId: string) {
  const teacher = getTeacherProfileByUserId(userId);
  if (!teacher) {
    return [];
  }

  const assignments = getState().assignments.filter(
    (assignment) => assignment.teacherId === teacher.id,
  );

  return assignments
    .map((assignment) =>
      getState().students.find((student) => student.id === assignment.studentId),
    )
    .filter(Boolean) as Student[];
}

export function getAllStudents() {
  return [...getState().students];
}

export function getChildrenForParent(userId: string) {
  const parent = getParentProfileByUserId(userId);
  if (!parent) {
    return [];
  }

  return getState().students.filter((student) => student.parentId === parent.id);
}

export function getStudentById(studentId: string) {
  return getState().students.find((student) => student.id === studentId);
}

export function getStudentProgress(studentId: string, type: LearningType) {
  return getState().progress.find(
    (progress) => progress.studentId === studentId && progress.type === type,
  );
}

export function getStudentHomework(studentId: string) {
  return getState().homework
    .filter((entry) => entry.studentId === studentId)
    .sort((a, b) => (a.assignedAt < b.assignedAt ? 1 : -1));
}

export function getCurrentHomework(studentId: string, type: LearningType) {
  return getStudentHomework(studentId).find((entry) => entry.type === type);
}

export function getStudentPerformance(studentId: string) {
  return getState().performanceEntries
    .filter((entry) => entry.studentId === studentId)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getTeacherNameByProfileId(teacherId: string) {
  const teacher = getState().teachers.find((entry) => entry.id === teacherId);
  const user = teacher ? getUserById(teacher.userId) : null;
  return user?.name ?? "Unknown teacher";
}

export function getParentUserForStudent(studentId: string) {
  const student = getStudentById(studentId);
  if (!student) {
    return null;
  }
  const parent = getState().parents.find((entry) => entry.id === student.parentId);
  return parent ? getUserById(parent.userId) : null;
}

export function getAssignedTeacherUsers(studentId: string) {
  return getState().assignments
    .filter((assignment) => assignment.studentId === studentId)
    .map((assignment) => getState().teachers.find((teacher) => teacher.id === assignment.teacherId))
    .filter(Boolean)
    .map((teacher) => getUserById(teacher!.userId))
    .filter(Boolean) as User[];
}

export function getThreadsForUser(userId: string) {
  return getState().threads
    .filter((thread) => thread.participantUserIds.includes(userId))
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
}

export function getThreadById(threadId: string) {
  return getState().threads.find((thread) => thread.id === threadId);
}

export function getMessagesForThread(threadId: string) {
  return getState().messages
    .filter((message) => message.threadId === threadId)
    .sort((a, b) => (a.sentAt > b.sentAt ? 1 : -1));
}

export function getUnreadThreadCount(userId: string) {
  return getThreadsForUser(userId).filter((thread) => {
    const participant = getState().participants.find(
      (entry) => entry.threadId === thread.id && entry.userId === userId,
    );
    const latestMessage = getMessagesForThread(thread.id).at(-1);
    if (!latestMessage) {
      return false;
    }

    if (latestMessage.senderUserId === userId) {
      return false;
    }

    if (!participant?.lastReadAt) {
      return true;
    }

    return participant.lastReadAt < latestMessage.sentAt;
  }).length;
}

export function getUnreadMessageSummary(userId: string) {
  const count = getUnreadThreadCount(userId);
  return count === 1 ? "1 unread thread" : `${count} unread threads`;
}

export function getRecentPerformanceForParent(userId: string) {
  const childIds = new Set(getChildrenForParent(userId).map((student) => student.id));

  return getState().performanceEntries
    .filter((entry) => childIds.has(entry.studentId))
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 5);
}

export function getLatestAttendanceState(studentId: string) {
  return getStudentPerformance(studentId)[0]?.attendanceStatus ?? "present";
}

export function upsertStudentProgress(entry: StudentProgress) {
  const state = getState();
  const index = state.progress.findIndex(
    (progress) => progress.studentId === entry.studentId && progress.type === entry.type,
  );

  if (index >= 0) {
    state.progress[index] = entry;
    return;
  }

  state.progress.push(entry);
}

export function addHomework(entry: Homework) {
  getState().homework.unshift(entry);
}

export function addPerformanceEntry(entry: PerformanceEntry) {
  getState().performanceEntries.unshift(entry);
}

export function addMessage(entry: Message) {
  getState().messages.push(entry);
}

export function updateThread(thread: MessageThread) {
  const state = getState();
  const index = state.threads.findIndex((entry) => entry.id === thread.id);
  if (index >= 0) {
    state.threads[index] = thread;
  }
}
