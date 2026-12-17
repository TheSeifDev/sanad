import { z } from "zod";

export const localeSchema = z.enum(["ar", "en"]);
export const roleSchema = z.enum(["student", "rep", "admin"]);
export const ticketInputSchema = z.object({
  title: z.string().trim().min(3).max(120),
  details: z.string().trim().min(3).max(4000),
  category: z.string().trim().min(1).max(80).default("general"),
  urgent: z.boolean().default(false),
  language: localeSchema.default("ar"),
});
export const messageInputSchema = z.object({
  ticketId: z.string().uuid(),
  body: z.string().trim().min(1).max(4000),
});
export const statusInputSchema = z.object({
  ticketId: z.string().uuid(),
  status: z.enum([
    "open",
    "triaged",
    "in_progress",
    "waiting_student",
    "resolved",
    "closed",
    "reopened",
    "duplicate_of_known_issue",
  ]),
  note: z.string().trim().max(1000).default(""),
});
export const profileInputSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  cohortId: z.string().uuid(),
  language: localeSchema,
});
export const knownIssueInputSchema = z.object({
  id: z.string().uuid().optional(),
  titleAr: z.string().trim().min(3).max(160),
  titleEn: z.string().trim().min(3).max(160),
  summaryAr: z.string().trim().min(3).max(1200),
  summaryEn: z.string().trim().min(3).max(1200),
  status: z.enum(["open", "in_progress", "resolved"]),
});
export const directoryInputSchema = z.object({
  id: z.string().uuid().optional(),
  titleAr: z.string().trim().min(3).max(160),
  titleEn: z.string().trim().min(3).max(160),
  descriptionAr: z.string().trim().min(3).max(1200),
  descriptionEn: z.string().trim().min(3).max(1200),
  locationAr: z.string().trim().min(2).max(240),
  locationEn: z.string().trim().min(2).max(240),
  stepsAr: z.array(z.string().trim().min(2).max(300)).min(1).max(8),
  stepsEn: z.array(z.string().trim().min(2).max(300)).min(1).max(8),
  verified: z.boolean(),
  active: z.boolean(),
});
