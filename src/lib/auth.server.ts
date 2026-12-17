import type { User } from "@supabase/supabase-js";
import { createClient } from "@supabase/supabase-js";
import type { Database, TablesInsert } from "@/integrations/supabase/types";
import type { Role } from "@/lib/domain";
import { DEMO_COHORT_ID, DEMO_PASSWORD, demoReplies, demoTickets, demoUsers } from "@/lib/demo-data.server";

type AdminClient = Awaited<typeof import("@/integrations/supabase/client.server")>["supabaseAdmin"];

async function provisionUsers(admin: AdminClient): Promise<Map<string, User>> {
  const listed = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (listed.error) throw listed.error;
  const users = new Map<string, User>();
  for (const user of listed.data.users) {
    if (user.email) users.set(user.email, user);
  }
  for (const account of demoUsers) {
    if (users.has(account.email)) continue;
    const created = await admin.auth.admin.createUser({
      email: account.email,
      password: DEMO_PASSWORD,
      email_confirm: true,
      user_metadata: { full_name: account.name, cohort_id: DEMO_COHORT_ID, is_demo: true },
    });
    if (created.error || !created.data.user) throw created.error ?? new Error("Demo user creation failed");
    users.set(account.email, created.data.user);
  }
  return users;
}

async function provisionRoles(admin: AdminClient, users: Map<string, User>): Promise<void> {
  const rows = demoUsers.map((account) => {
    const user = users.get(account.email);
    if (!user) throw new Error("Demo account was not provisioned");
    return { user_id: user.id, role: account.role };
  });
  const userIds = rows.map((row) => row.user_id);
  const removed = await admin.from("user_roles").delete().in("user_id", userIds);
  if (removed.error) throw removed.error;
  const inserted = await admin.from("user_roles").insert(rows);
  if (inserted.error) throw inserted.error;
  const profiles = demoUsers.map((account) => ({
    id: users.get(account.email)?.id ?? "",
    full_name: account.name,
    cohort_id: DEMO_COHORT_ID,
    is_demo: true,
    preferred_language: "ar",
  }));
  const updated = await admin.from("profiles").upsert(profiles);
  if (updated.error) throw updated.error;
}

async function seedTickets(admin: AdminClient, users: Map<string, User>): Promise<void> {
  const student = users.get("student@sanad.demo");
  const rep = users.get("rep@sanad.demo");
  if (!student || !rep) throw new Error("Primary demo accounts are missing");
  const existing = await admin.from("tickets").select("id", { count: "exact", head: true }).eq("student_id", student.id);
  if (existing.error) throw existing.error;
  if ((existing.count ?? 0) > 0) return;

  const ticketRows: TablesInsert<"tickets">[] = demoTickets.map((item, index) => ({
    student_id: student.id,
    cohort_id: DEMO_COHORT_ID,
    assigned_to: rep.id,
    title: item[0],
    details: item[1],
    category: "demo",
    urgent: item[4],
    urgency: item[4] ? "critical" : "normal",
    status: item[3],
    decision: item[2],
    matched_known_issue_id: item[5],
    matched_directory_entry_id: item[6],
    ai_language: "ar",
    ai_reply: demoReplies[item[2]] ?? demoReplies.needs_rep,
    ai_followup_questions: item[2] === "needs_info" ? ["ما اسم المادة أو الجهة؟"] : [],
    ai_confidence: 0.94,
    ai_model: "demo-seed",
    prompt_version: "sanad-v1",
    created_at: new Date(Date.now() - (index + 1) * 3_600_000).toISOString(),
    updated_at: new Date(Date.now() - index * 1_800_000).toISOString(),
  }));
  const inserted = await admin.from("tickets").insert(ticketRows).select("id, details, decision, status");
  if (inserted.error) throw inserted.error;
  const messages = inserted.data.flatMap((ticket) => [
    { ticket_id: ticket.id, author_id: student.id, author_type: "student" as const, body: ticket.details },
    { ticket_id: ticket.id, author_id: null, author_type: "ai" as const, body: demoReplies[ticket.decision ?? "needs_rep"] ?? demoReplies.needs_rep },
  ]);
  const messageResult = await admin.from("ticket_messages").insert(messages);
  if (messageResult.error) throw messageResult.error;
  const events = inserted.data.map((ticket) => ({
    ticket_id: ticket.id,
    from_status: null,
    to_status: ticket.status,
    actor_id: student.id,
    note: "Seeded fake demo ticket",
  }));
  const eventResult = await admin.from("ticket_status_events").insert(events);
  if (eventResult.error) throw eventResult.error;
}

export async function createDemoSession(role: Role) {
  const account = demoUsers.find((item) => item.role === role);
  if (!account) throw new Error("Unknown demo role");

  if (process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const users = await provisionUsers(supabaseAdmin);
    await provisionRoles(supabaseAdmin, users);
    await seedTickets(supabaseAdmin, users);
    const signedIn = await supabaseAdmin.auth.signInWithPassword({ email: account.email, password: DEMO_PASSWORD });
    if (signedIn.error || !signedIn.data.session) throw signedIn.error ?? new Error("Demo sign-in failed");
    return { session: signedIn.data.session, role };
  }

  const supabaseUrl = process.env["SUPABASE_URL"];
  const publishableKey = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!supabaseUrl || !publishableKey) throw new Error("Demo sign-in is not configured");

  const publicClient = createClient<Database>(supabaseUrl, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const signedIn = await publicClient.auth.signInWithPassword({
    email: account.email,
    password: DEMO_PASSWORD,
  });
  if (signedIn.error || !signedIn.data.session) throw signedIn.error ?? new Error("Demo account is unavailable");
  return { session: signedIn.data.session, role };
}

export type DemoDatabase = Database;
