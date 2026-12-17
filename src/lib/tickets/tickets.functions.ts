import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { messageInputSchema, statusInputSchema, ticketInputSchema } from "@/lib/validation";
import { mapDirectory, mapKnownIssue, mapMessage, mapStatusEvent, mapTicket } from "@/lib/tickets/tickets";
import { assertTransition } from "@/lib/tickets/transitions";
import type { Tables } from "@/integrations/supabase/types";

const EMPTY_ID = "00000000-0000-0000-0000-000000000000";
type TicketWithStudent = Tables<"tickets"> & { student: { full_name: string } | { full_name: string }[] | null };

function studentName(ticket: TicketWithStudent): string | undefined {
  const student = Array.isArray(ticket.student) ? ticket.student[0] : ticket.student;
  return student?.full_name;
}

export const listMyTickets = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const result = await context.supabase
      .from("tickets")
      .select("*, student:profiles!tickets_student_id_fkey(full_name)")
      .order("created_at", { ascending: false })
      .limit(100);
    if (result.error) throw result.error;
    return (result.data as unknown as TicketWithStudent[]).map((row) => mapTicket(row, studentName(row)));
  });

export const listRepTickets = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const rep = await context.supabase.rpc("has_role", { _role: "rep", _user_id: context.userId });
    const admin = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!rep.data && !admin.data) throw new Error("Forbidden");
    const result = await context.supabase
      .from("tickets")
      .select("*, student:profiles!tickets_student_id_fkey(full_name)")
      .order("urgency", { ascending: false })
      .order("created_at", { ascending: true })
      .limit(100);
    if (result.error) throw result.error;
    return (result.data as unknown as TicketWithStudent[]).map((row) => mapTicket(row, studentName(row)));
  });

export const getTicketDetail = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ ticketId: z.string().uuid() }).parse(data))
  .handler(async ({ context, data }) => {
    const ticketResult = await context.supabase
      .from("tickets")
      .select("*, student:profiles!tickets_student_id_fkey(full_name)")
      .eq("id", data.ticketId)
      .single();
    if (ticketResult.error) throw ticketResult.error;
    const ticket = ticketResult.data as unknown as TicketWithStudent;
    const [messages, events] = await Promise.all([
      context.supabase
        .from("ticket_messages")
        .select("*, author:profiles!ticket_messages_author_id_fkey(full_name)")
        .eq("ticket_id", data.ticketId)
        .order("created_at", { ascending: true }),
      context.supabase
        .from("ticket_status_events")
        .select("*, actor:profiles!ticket_status_events_actor_id_fkey(full_name)")
        .eq("ticket_id", data.ticketId)
        .order("created_at", { ascending: false }),
    ]);
    if (messages.error) throw messages.error;
    if (events.error) throw events.error;
    return {
      ticket: mapTicket(ticket, studentName(ticket)),
      messages: messages.data.map((row) => {
        const author = Array.isArray(row.author) ? row.author[0] : row.author;
        return mapMessage(row, author?.full_name);
      }),
      events: events.data.map((row) => {
        const actor = Array.isArray(row.actor) ? row.actor[0] : row.actor;
        return mapStatusEvent(row, actor?.full_name);
      }),
    };
  });

export const createTicket = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => ticketInputSchema.parse(data))
  .handler(async ({ context, data }) => {
    const [knownResult, directoryResult] = await Promise.all([
      context.supabase.from("known_issues").select("*").neq("status", "resolved").limit(6),
      context.supabase.from("directory_entries").select("*").eq("active", true).not("verified_at", "is", null).limit(6),
    ]);
    if (knownResult.error) throw knownResult.error;
    if (directoryResult.error) throw directoryResult.error;
    const known = knownResult.data.map(mapKnownIssue);
    const directory = directoryResult.data.map(mapDirectory);
    const { triageWithGemini } = await import("@/lib/ai/triage.server");
    const triage = await triageWithGemini(data.title, data.details, known, directory, data.urgent, data.language);
    const created = await context.supabase.rpc("create_ticket", {
      _title: data.title,
      _details: data.details,
      _category: data.category,
      _urgent: data.urgent,
      _decision: triage.decision,
      _known_issue_id: triage.matched_known_issue_id ?? EMPTY_ID,
      _directory_entry_id: triage.matched_directory_entry_id ?? EMPTY_ID,
      _language: triage.language,
      _reply: triage.reply,
      _followup_questions: triage.followup_questions,
      _confidence: triage.confidence,
      _model: process.env["AI_MODEL"] ?? "safe-fallback",
      _prompt_version: "sanad-v1",
    });
    if (created.error) throw created.error;
    return mapTicket(created.data);
  });

export const replyToTicket = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => messageInputSchema.parse(data))
  .handler(async ({ context, data }) => {
    const roles = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId);
    if (roles.error) throw roles.error;
    const isStaff = roles.data.some((row) => row.role === "rep" || row.role === "admin");
    const inserted = await context.supabase
      .from("ticket_messages")
      .insert({
        ticket_id: data.ticketId,
        author_id: context.userId,
        author_type: isStaff ? "rep" : "student",
        body: data.body,
      })
      .select("*")
      .single();
    if (inserted.error) throw inserted.error;
    return mapMessage(inserted.data);
  });

export const updateTicketStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => statusInputSchema.parse(data))
  .handler(async ({ context, data }) => {
    const current = await context.supabase.from("tickets").select("status").eq("id", data.ticketId).single();
    if (current.error) throw current.error;
    assertTransition(current.data.status, data.status);
    const result = await context.supabase.rpc("change_ticket_status", {
      _ticket_id: data.ticketId,
      _next: data.status,
      _note: data.note,
    });
    if (result.error) throw result.error;
    return mapTicket(result.data);
  });

export const assignTicketToMe = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ ticketId: z.string().uuid() }).parse(data))
  .handler(async ({ context, data }) => {
    const result = await context.supabase.rpc("assign_ticket", { _ticket_id: data.ticketId });
    if (result.error) throw result.error;
    return mapTicket(result.data);
  });
