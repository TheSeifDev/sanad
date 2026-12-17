import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { directoryInputSchema, knownIssueInputSchema } from "@/lib/validation";
import { mapDirectory, mapKnownIssue } from "@/lib/tickets/tickets";

async function staffCohort(context: { supabase: SupabaseClient<Database>; userId: string }): Promise<string> {
  const [rep, admin, profile] = await Promise.all([
    context.supabase.rpc("has_role", { _role: "rep", _user_id: context.userId }),
    context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId }),
    context.supabase.from("profiles").select("cohort_id").eq("id", context.userId).single(),
  ]);
  if ((!rep.data && !admin.data) || !profile.data?.cohort_id) throw new Error("Forbidden");
  return profile.data.cohort_id;
}

export const listKnownIssues = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const result = await context.supabase.from("known_issues").select("*").order("created_at", { ascending: false }).limit(100);
    if (result.error) throw result.error;
    return result.data.map(mapKnownIssue);
  });

export const saveKnownIssue = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => knownIssueInputSchema.parse(data))
  .handler(async ({ context, data }) => {
    const cohortId = await staffCohort(context);
    const values = {
      cohort_id: cohortId,
      title_ar: data.titleAr,
      title_en: data.titleEn,
      summary_ar: data.summaryAr,
      summary_en: data.summaryEn,
      status: data.status,
      created_by: context.userId,
      updated_at: new Date().toISOString(),
    };
    const result = data.id
      ? await context.supabase.from("known_issues").update(values).eq("id", data.id).eq("cohort_id", cohortId).select("*").single()
      : await context.supabase.from("known_issues").insert(values).select("*").single();
    if (result.error) throw result.error;
    return mapKnownIssue(result.data);
  });

export const listDirectoryEntries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const result = await context.supabase.from("directory_entries").select("*").order("title_ar").limit(100);
    if (result.error) throw result.error;
    return result.data.map(mapDirectory);
  });

export const saveDirectoryEntry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => directoryInputSchema.parse(data))
  .handler(async ({ context, data }) => {
    const cohortId = await staffCohort(context);
    const values = {
      cohort_id: cohortId,
      title_ar: data.titleAr,
      title_en: data.titleEn,
      description_ar: data.descriptionAr,
      description_en: data.descriptionEn,
      location_ar: data.locationAr,
      location_en: data.locationEn,
      steps_ar: data.stepsAr,
      steps_en: data.stepsEn,
      verified_by: data.verified ? context.userId : null,
      verified_at: data.verified ? new Date().toISOString() : null,
      active: data.active,
      updated_at: new Date().toISOString(),
    };
    const result = data.id
      ? await context.supabase.from("directory_entries").update(values).eq("id", data.id).eq("cohort_id", cohortId).select("*").single()
      : await context.supabase.from("directory_entries").insert(values).select("*").single();
    if (result.error) throw result.error;
    return mapDirectory(result.data);
  });
