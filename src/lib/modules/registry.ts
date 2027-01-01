import type { SupabaseClient } from "@supabase/supabase-js";
import { fakeModules } from "./fakes";

export type Permission = "home" | "ai";

export type ModuleEntry = {
  // Checked against the contract when loaded, so typed loosely here.
  manifest: { id: string } & Record<string, unknown>;
  // Anything not listed is denied.
  allow: readonly Permission[];
  getSummary?: (supabase: SupabaseClient) => Promise<unknown>;
};

export const registry: readonly ModuleEntry[] = [...fakeModules];

export function can(entry: ModuleEntry, permission: Permission) {
  return entry.allow.includes(permission);
}
