"use server";

import { redirect } from "next/navigation";
import { isOwner } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export type LoginState = { error?: string };

export async function signIn(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });

  if (error || !isOwner(data.user.id)) {
    if (!error) await supabase.auth.signOut({ scope: "local" });
    return { error: "Sign-in failed." };
  }

  redirect("/mfa");
}

export async function signOut() {
  const supabase = await createClient();
  // "local" keeps you signed in to corgi-butt and Ferb.
  await supabase.auth.signOut({ scope: "local" });
  redirect("/login");
}
