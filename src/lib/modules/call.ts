import type { SupabaseClient } from "@supabase/supabase-js";

// The one place the hub calls a module, so credentials can change later.
// Pass only fixed HTTPS addresses from the registry: the token goes with it.
export async function callModule(
  supabase: SupabaseClient,
  url: `https://${string}`,
): Promise<unknown> {
  // requireOwner() has already verified this session.
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) throw new Error("No session");

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${session.access_token}` },
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`Module returned ${response.status}`);

  return response.json();
}
