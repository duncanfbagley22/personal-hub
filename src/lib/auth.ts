import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export function isOwner(userId: string | undefined) {
  const ownerId = process.env.HUB_OWNER_ID;
  return Boolean(ownerId) && userId === ownerId;
}

// Call this in every protected page and server action.
export async function requireOwner() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !isOwner(user.id)) redirect("/login");

  return { supabase, user };
}
