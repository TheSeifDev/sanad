import { z } from "zod";
import type { Decision, DirectoryEntry, KnownIssue, Locale } from "@/lib/domain";

export const triageOutputSchema = z.object({
  decision: z.enum(["already_in_progress", "route_to", "escalate_urgent", "needs_rep", "needs_info"]),
  matched_known_issue_id: z.string().uuid().nullable(),
  matched_directory_entry_id: z.string().uuid().nullable(),
  category: z.string().trim().min(1).max(80),
  urgency: z.enum(["normal", "high", "critical"]),
  language: z.enum(["ar", "en"]),
  reply: z.string().trim().min(1).max(4000),
  followup_questions: z.array(z.string().trim().min(1).max(300)).max(2),
  confidence: z.number().min(0).max(1),
});

export type TriageOutput = z.infer<typeof triageOutputSchema>;

export function fallbackTriage(language: Locale): TriageOutput {
  return {
    decision: "needs_rep",
    matched_known_issue_id: null,
    matched_directory_entry_id: null,
    category: "general",
    urgency: "normal",
    language,
    reply:
      language === "ar"
        ? "وصلتنا مشكلتك وهتظهر لمندوب الدفعة للمتابعة. هنكتب لك هنا أول ما يكون عندنا رد."
        : "Your ticket is now waiting for a cohort representative. We'll reply here as soon as we have an update.",
    followup_questions: [],
    confidence: 0,
  };
}

export function validateTriage(
  raw: unknown,
  knownIssues: Pick<KnownIssue, "id">[],
  directory: Pick<DirectoryEntry, "id">[],
  urgent: boolean,
  language: Locale,
): TriageOutput {
  const parsed = triageOutputSchema.safeParse(raw);
  if (!parsed.success) return fallbackTriage(language);
  const output = parsed.data;
  const knownMatch = output.matched_known_issue_id
    ? knownIssues.some((item) => item.id === output.matched_known_issue_id)
    : false;
  const directoryMatch = output.matched_directory_entry_id
    ? directory.some((item) => item.id === output.matched_directory_entry_id)
    : false;
  if (output.decision === "already_in_progress" && !knownMatch) return fallbackTriage(language);
  if (output.decision === "route_to" && !directoryMatch) return fallbackTriage(language);
  if (output.decision !== "already_in_progress" && output.matched_known_issue_id) {
    output.matched_known_issue_id = null;
  }
  if (output.decision !== "route_to" && output.matched_directory_entry_id) {
    output.matched_directory_entry_id = null;
  }
  if (output.decision === "already_in_progress") {
    output.reply =
      output.language === "ar"
        ? "شغالين على حلها وهنبلغكم في أقرب وقت"
        : "We're working on it and will notify you as soon as possible";
  }
  if (urgent) output.urgency = "critical";
  return output;
}

export function decisionLabel(decision: Decision, locale: Locale): string {
  const labels: Record<Decision, [string, string]> = {
    already_in_progress: ["قيد الحل", "Already in progress"],
    route_to: ["إرشاد موثّق", "Verified guidance"],
    escalate_urgent: ["تصعيد عاجل", "Urgent escalation"],
    needs_rep: ["بانتظار المندوب", "Needs a representative"],
    needs_info: ["نحتاج تفاصيل", "More details needed"],
  };
  return labels[decision][locale === "ar" ? 0 : 1];
}
