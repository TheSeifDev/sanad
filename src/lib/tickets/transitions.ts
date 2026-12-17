import type { TicketStatus } from "@/lib/domain";

const transitions: Record<TicketStatus, readonly TicketStatus[]> = {
  open: ["triaged", "in_progress", "waiting_student", "resolved", "duplicate_of_known_issue"],
  triaged: ["in_progress", "waiting_student", "resolved", "duplicate_of_known_issue"],
  in_progress: ["waiting_student", "resolved"],
  waiting_student: ["reopened", "in_progress", "resolved"],
  reopened: ["triaged", "in_progress", "waiting_student", "resolved"],
  resolved: ["closed", "reopened"],
  closed: ["reopened"],
  duplicate_of_known_issue: ["reopened", "in_progress", "resolved"],
};

export function nextStatuses(status: TicketStatus): readonly TicketStatus[] {
  return transitions[status];
}

export function canTransition(from: TicketStatus, to: TicketStatus): boolean {
  return nextStatuses(from).includes(to);
}

export function assertTransition(from: TicketStatus, to: TicketStatus): void {
  if (!canTransition(from, to)) {
    throw new Error(`Cannot move ticket from ${from} to ${to}`);
  }
}
