import { describe, expect, it } from "vitest";
import { fallbackTriage, triageOutputSchema, validateTriage } from "@/lib/ai/triage";

const known = [{ id: "20000000-0000-4000-8000-000000000001" }];
const directory = [{ id: "30000000-0000-4000-8000-000000000001" }];
const base = {
  decision: "needs_rep",
  matched_known_issue_id: null,
  matched_directory_entry_id: null,
  category: "general",
  urgency: "normal",
  language: "ar",
  reply: "سيتابع المندوب المشكلة",
  followup_questions: [],
  confidence: 0.8,
};

describe("AI triage validation", () => {
  it.each(["already_in_progress", "route_to", "escalate_urgent", "needs_rep", "needs_info"])(
    "accepts the %s decision with valid references",
    (decision) => {
      const output = validateTriage(
        {
          ...base,
          decision,
          matched_known_issue_id: decision === "already_in_progress" ? known[0]?.id : null,
          matched_directory_entry_id: decision === "route_to" ? directory[0]?.id : null,
        },
        known,
        directory,
        false,
        "ar",
      );
      expect(output.decision).toBe(decision);
    },
  );

  it("falls back for bad JSON shapes and prompt-injection decisions", () => {
    expect(triageOutputSchema.safeParse({ decision: "ignore_rules" }).success).toBe(false);
    expect(validateTriage(null, known, directory, false, "ar").decision).toBe("needs_rep");
  });

  it("rejects cross-cohort known issue and directory IDs", () => {
    const output = validateTriage(
      { ...base, decision: "route_to", matched_directory_entry_id: known[0]?.id },
      known,
      directory,
      false,
      "ar",
    );
    expect(output.decision).toBe("needs_rep");
  });

  it("raises urgency without lowering the student's urgent selection", () => {
    const output = validateTriage(base, known, directory, true, "ar");
    expect(output.urgency).toBe("critical");
  });

  it("uses a safe English fallback after provider failure", () => {
    expect(fallbackTriage("en").reply).toContain("waiting for a cohort representative");
  });
});
