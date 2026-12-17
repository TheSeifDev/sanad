export type Locale = "ar" | "en";
export type Role = "student" | "rep" | "admin";
export type TicketStatus =
  | "open"
  | "triaged"
  | "in_progress"
  | "waiting_student"
  | "resolved"
  | "closed"
  | "reopened"
  | "duplicate_of_known_issue";
export type Decision =
  | "already_in_progress"
  | "route_to"
  | "escalate_urgent"
  | "needs_rep"
  | "needs_info";

export type Account = {
  id: string;
  fullName: string;
  cohortId: string | null;
  cohortName: string | null;
  role: Role;
  isDemo: boolean;
  preferredLanguage: Locale;
};

export type Ticket = {
  id: string;
  studentId: string;
  studentName?: string;
  cohortId: string;
  assignedTo: string | null;
  title: string;
  details: string;
  category: string;
  urgent: boolean;
  urgency: "normal" | "high" | "critical";
  status: TicketStatus;
  decision: Decision | null;
  matchedKnownIssueId: string | null;
  matchedDirectoryEntryId: string | null;
  aiReply: string | null;
  aiFollowupQuestions: string[];
  aiConfidence: number | null;
  aiModel: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TicketMessage = {
  id: string;
  ticketId: string;
  authorId: string | null;
  authorType: "student" | "rep" | "ai";
  authorName?: string;
  body: string;
  createdAt: string;
};

export type StatusEvent = {
  id: string;
  fromStatus: TicketStatus | null;
  toStatus: TicketStatus;
  actorName?: string;
  note: string | null;
  createdAt: string;
};

export type KnownIssue = {
  id: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  status: "open" | "in_progress" | "resolved";
  createdAt: string;
  resolvedAt: string | null;
};

export type DirectoryEntry = {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  locationAr: string;
  locationEn: string;
  stepsAr: string[];
  stepsEn: string[];
  verifiedAt: string | null;
  active: boolean;
};

export type AppNotification = {
  id: string;
  ticketId: string | null;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  readAt: string | null;
  createdAt: string;
};

export function pick<T>(locale: Locale, ar: T, en: T): T {
  return locale === "ar" ? ar : en;
}
