export type Role = "ti" | "diretor" | "professor" | "substituto";
export type StudentStatus = "enrolled" | "visitor" | "inactive";
export type AttendanceStatus = "P" | "F" | "J";

export type Semester = {
  id: string;
  name: string;
  startDate: string;
  endDate?: string;
  active: boolean;
};

export type Room = {
  id: string;
  name: string;
  category: string;
  color: string;
  active: boolean;
  teacherId?: string;
};

export type Profile = {
  id: string;
  name: string;
  role: Role;
  email: string;
  username: string;
  roomId?: string;
  whatsapp?: string;
  photoUrl?: string;
  address?: string;
  bio?: string;
  availability?: AvailabilitySlot[];
  tempAccessExpiresAt?: string;
  loginApproved?: boolean;
  requestedAt?: string;
  demoPassword?: string;
};

export type AvailabilitySlot = {
  day: string;
  enabled: boolean;
  start: string;
  end: string;
};

export type Student = {
  id: string;
  roomId: string;
  name: string;
  birthDate?: string;
  whatsapp: string;
  status: StudentStatus;
  enrolledAt?: string;
  presences: number;
  absences: number;
  justified: number;
  bible: number;
  magazine: number;
  notes?: string;
};

export type AppNotification = {
  id: string;
  title: string;
  message: string;
  tone: "info" | "success" | "warning" | "danger";
  audience: "all" | "diretor" | "professor" | "ti";
};

export type AuditLog = {
  id: string;
  actor: string;
  action: string;
  target: string;
  createdAt: string;
};

export type MeetingRequest = {
  id: string;
  teacherId: string;
  requestedBy: string;
  date: string;
  time: string;
  subject: string;
  status: "scheduled" | "pending" | "done";
};

export type WeeklyMetric = {
  week: string;
  presences: number;
  absences: number;
  visitors: number;
  offering: number;
  tithe: number;
};

export type AttendanceRecordDraft = {
  studentId: string;
  status?: AttendanceStatus;
  broughtBible: boolean;
  broughtMagazine: boolean;
};

export type VisitorDraft = {
  id: string;
  name: string;
  whatsapp: string;
};
