import type { SupabaseClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export function isOwner(userId: string | undefined) {
  const ownerId = process.env.HUB_OWNER_ID;
  return Boolean(ownerId) && userId === ownerId;
}

// "signed-out": no owner session. "needs-code": password only. "ok": both.
export async function getAccess(supabase: SupabaseClient) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !isOwner(user.id)) return { level: "signed-out" as const };

  const { data } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  const level =
    data?.currentLevel === "aal2" ? ("ok" as const) : ("needs-code" as const);

  return { level, user };
}

// Call this in every protected page and server action.
export async function requireOwner() {
  const supabase = await createClient();
  const access = await getAccess(supabase);

  if (access.level === "signed-out") redirect("/login");
  if (access.level === "needs-code") redirect("/mfa");

  return { supabase, user: access.user! };
}

// Only for the /mfa page and its actions.
export async function requirePasswordStep() {
  const supabase = await createClient();
  const access = await getAccess(supabase);

  if (access.level === "signed-out") redirect("/login");
  if (access.level === "ok") redirect("/");

  return { supabase };
}
