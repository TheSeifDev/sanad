import type { Tables } from "@/integrations/supabase/types";
import type { DirectoryEntry, KnownIssue, StatusEvent, Ticket, TicketMessage } from "@/lib/domain";

export function mapTicket(row: Tables<"tickets">, studentName?: string): Ticket {
  return {
    id: row.id,
    studentId: row.student_id,
    ...(studentName ? { studentName } : {}),
    cohortId: row.cohort_id,
    assignedTo: row.assigned_to,
    title: row.title,
    details: row.details,
    category: row.category,
    urgent: row.urgent,
    urgency: row.urgency,
    status: row.status,
    decision: row.decision,
    matchedKnownIssueId: row.matched_known_issue_id,
    matchedDirectoryEntryId: row.matched_directory_entry_id,
    aiReply: row.ai_reply,
    aiFollowupQuestions: row.ai_followup_questions,
    aiConfidence: row.ai_confidence,
    aiModel: row.ai_model,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapMessage(row: Tables<"ticket_messages">, authorName?: string): TicketMessage {
  return {
    id: row.id,
    ticketId: row.ticket_id,
    authorId: row.author_id,
    authorType: row.author_type,
    ...(authorName ? { authorName } : {}),
    body: row.body,
    createdAt: row.created_at,
  };
}

export function mapKnownIssue(row: Tables<"known_issues">): KnownIssue {
  return {
    id: row.id,
    titleAr: row.title_ar,
    titleEn: row.title_en,
    summaryAr: row.summary_ar,
    summaryEn: row.summary_en,
    status: row.status,
    createdAt: row.created_at,
    resolvedAt: row.resolved_at,
  };
}

export function mapDirectory(row: Tables<"directory_entries">): DirectoryEntry {
  return {
    id: row.id,
    titleAr: row.title_ar,
    titleEn: row.title_en,
    descriptionAr: row.description_ar,
    descriptionEn: row.description_en,
    locationAr: row.location_ar,
    locationEn: row.location_en,
    stepsAr: row.steps_ar,
    stepsEn: row.steps_en,
    verifiedAt: row.verified_at,
    active: row.active,
  };
}

export function mapStatusEvent(row: Tables<"ticket_status_events">, actorName?: string): StatusEvent {
  return {
    id: row.id,
    fromStatus: row.from_status,
    toStatus: row.to_status,
    ...(actorName ? { actorName } : {}),
    note: row.note,
    createdAt: row.created_at,
  };
}
