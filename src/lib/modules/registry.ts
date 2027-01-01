import type { SupabaseClient } from "@supabase/supabase-js";
import { callModule } from "./call";
import { CONTRACT_VERSION } from "./contract";

export type Permission = "home" | "ai";

export type ModuleEntry = {
  // Checked against the contract when loaded, so typed loosely here.
  manifest: { id: string } & Record<string, unknown>;
  // Anything not listed is denied.
  allow: readonly Permission[];
  getSummary?: (supabase: SupabaseClient) => Promise<unknown>;
};

const CORGI_BUTT = "https://corgi-butt.vercel.app";

export const registry: readonly ModuleEntry[] = [
  {
    manifest: {
      id: "chores",
      name: "Chores",
      icon: "🧹",
      color: "#2f855a",
      type: "tracker",
      url: CORGI_BUTT,
      privacy: "local-only",
      contractVersion: CONTRACT_VERSION,
    },
    allow: ["home"],
    getSummary: (supabase) =>
      callModule(supabase, `${CORGI_BUTT}/api/hub/summary`),
  },
];

export function can(entry: ModuleEntry, permission: Permission) {
  return entry.allow.includes(permission);
}
