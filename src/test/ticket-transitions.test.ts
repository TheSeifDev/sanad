import { describe, expect, it } from "vitest";
import { canTransition, nextStatuses } from "@/lib/tickets/transitions";
import type { TicketStatus } from "@/lib/domain";

const statuses: TicketStatus[] = [
  "open",
  "triaged",
  "in_progress",
  "waiting_student",
  "resolved",
  "closed",
  "reopened",
  "duplicate_of_known_issue",
];

describe("ticket state machine", () => {
  it("allows every documented transition", () => {
    const valid: Array<[TicketStatus, TicketStatus]> = [
      ["open", "triaged"],
      ["open", "in_progress"],
      ["open", "waiting_student"],
      ["open", "resolved"],
      ["open", "duplicate_of_known_issue"],
      ["triaged", "in_progress"],
      ["triaged", "waiting_student"],
      ["triaged", "resolved"],
      ["in_progress", "waiting_student"],
      ["in_progress", "resolved"],
      ["waiting_student", "reopened"],
      ["resolved", "closed"],
      ["resolved", "reopened"],
      ["closed", "reopened"],
    ];
    for (const [from, to] of valid) expect(canTransition(from, to)).toBe(true);
  });

  it("rejects every undocumented transition", () => {
    for (const from of statuses) {
      for (const to of statuses) {
        if (!nextStatuses(from).includes(to)) expect(canTransition(from, to)).toBe(false);
      }
    }
  });

  it("never allows a no-op transition", () => {
    for (const status of statuses) expect(canTransition(status, status)).toBe(false);
  });
});
