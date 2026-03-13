export type UserRole = "admin" | "teacher" | "parent";
export type LearningType = "memorisation" | "revision";
export type AttendanceStatus = "present" | "absent" | "late" | "excused";
export type ReadingRating = "excellent" | "good" | "average" | "weak" | "poor";
export type DeliveryChannel = "email" | "messaging";
export type DeliveryStatus = "pending" | "sent" | "failed";
export type DeliverySourceType =
  | "message"
  | "performance_entry"
  | "homework"
  | "attendance";

export type QuranPoint = {
  surahNumber: number;
  surahNameArabic: string;
  surahNameLatin: string;
  ayahNumber: number;
  pageNumber: number;
  juz: number;
};

export type QuranRange = {
  start: QuranPoint;
  end: QuranPoint;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
};

export type ParentProfile = {
  id: string;
  userId: string;
};

export type TeacherProfile = {
  id: string;
  userId: string;
  active: boolean;
};

export type Student = {
  id: string;
  fullName: string;
  preferredName?: string;
  parentId: string;
  active: boolean;
  notes?: string;
};

export type StudentTeacherAssignment = {
  id: string;
  studentId: string;
  teacherId: string;
  isPrimary: boolean;
};

export type StudentProgress = {
  id: string;
  studentId: string;
  type: LearningType;
  currentRange: QuranRange;
  updatedByTeacherId: string;
  updatedAt: string;
};

export type Homework = {
  id: string;
  studentId: string;
  teacherId: string;
  type: LearningType;
  assignedRange: QuranRange;
  assignedAt: string;
  dueAt?: string;
  notes?: string;
};

export type PerformanceEntry = {
  id: string;
  studentId: string;
  teacherId: string;
  date: string;
  attendanceStatus: AttendanceStatus;
  type: LearningType;
  expectedRange?: QuranRange;
  actualRange?: QuranRange;
  rating?: ReadingRating;
  comments?: string;
  createdAt: string;
};

export type MessageThread = {
  id: string;
  subject?: string;
  relatedStudentId?: string;
  participantUserIds: string[];
  createdAt: string;
  updatedAt: string;
};

export type Message = {
  id: string;
  threadId: string;
  senderUserId: string;
  body: string;
  sentAt: string;
};

export type MessageParticipant = {
  id: string;
  threadId: string;
  userId: string;
  lastReadAt?: string;
};

export type NotificationDelivery = {
  id: string;
  recipientUserId: string;
  sourceType: DeliverySourceType;
  sourceId: string;
  channel: DeliveryChannel;
  status: DeliveryStatus;
  createdAt: string;
  sentAt?: string;
  providerMessageId?: string;
  errorReason?: string;
};

export type DemoState = {
  users: User[];
  parents: ParentProfile[];
  teachers: TeacherProfile[];
  students: Student[];
  assignments: StudentTeacherAssignment[];
  progress: StudentProgress[];
  homework: Homework[];
  performanceEntries: PerformanceEntry[];
  threads: MessageThread[];
  messages: Message[];
  participants: MessageParticipant[];
  deliveries: NotificationDelivery[];
};
