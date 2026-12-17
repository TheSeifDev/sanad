import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Account, Role } from "@/lib/domain";
import { profileInputSchema, roleSchema } from "@/lib/validation";

export const enterDemo = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ role: roleSchema }).parse(data))
  .handler(async ({ data }) => {
    if (process.env["DEMO_MODE"] === "false") throw new Error("Demo mode is disabled");
    const { createDemoSession } = await import("@/lib/auth.server");
    return createDemoSession(data.role);
  });

export const getAccount = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<Account> => {
    const profileResult = await context.supabase
      .from("profiles")
      .select("id, full_name, cohort_id, preferred_language, is_demo, cohorts(name_ar, name_en)")
      .eq("id", context.userId)
      .single();
    if (profileResult.error) throw profileResult.error;
    const rolesResult = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId);
    if (rolesResult.error) throw rolesResult.error;
    const roles = rolesResult.data.map((row) => row.role);
    const role: Role = roles.includes("admin") ? "admin" : roles.includes("rep") ? "rep" : "student";
    const profile = profileResult.data;
    const cohort = Array.isArray(profile.cohorts) ? profile.cohorts[0] : profile.cohorts;
    return {
      id: profile.id,
      fullName: profile.full_name,
      cohortId: profile.cohort_id,
      cohortName: cohort?.name_ar ?? null,
      role,
      isDemo: profile.is_demo,
      preferredLanguage: profile.preferred_language === "en" ? "en" : "ar",
    };
  });

export const completeProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => profileInputSchema.parse(data))
  .handler(async ({ context, data }) => {
    const result = await context.supabase.rpc("complete_own_profile", {
      _cohort_id: data.cohortId,
      _full_name: data.fullName,
      _language: data.language,
    });
    if (result.error) throw result.error;
    return { completed: true };
  });

export const listCohortUsers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const allowed = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (allowed.error || !allowed.data) throw new Error("Forbidden");
    const profiles = await context.supabase.from("profiles").select("id, full_name, cohort_id").order("full_name");
    if (profiles.error) throw profiles.error;
    const roles = await context.supabase.from("user_roles").select("user_id, role");
    if (roles.error) throw roles.error;
    return profiles.data.map((profile) => ({
      id: profile.id,
      fullName: profile.full_name,
      roles: roles.data.filter((role) => role.user_id === profile.id).map((role) => role.role),
    }));
  });

export const changeRepresentativeRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ userId: z.string().uuid(), makeRep: z.boolean() }).parse(data))
  .handler(async ({ context, data }) => {
    if (data.userId === context.userId) throw new Error("You cannot change your own admin access");
    const allowed = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (allowed.error || !allowed.data) throw new Error("Forbidden");
    const target = await context.supabase.from("profiles").select("id").eq("id", data.userId).single();
    if (target.error) throw new Error("User not found in your cohort");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const result = data.makeRep
      ? await supabaseAdmin.from("user_roles").upsert({ user_id: data.userId, role: "rep" })
      : await supabaseAdmin.from("user_roles").delete().eq("user_id", data.userId).eq("role", "rep");
    if (result.error) throw result.error;
    return { updated: true };
  });
