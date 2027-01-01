import type { SupabaseClient } from "@supabase/supabase-js";
import {
  manifestSchema,
  summarySchema,
  type Manifest,
  type Summary,
} from "./contract";
import { can, registry, type ModuleEntry } from "./registry";

const TIMEOUT_MS = 5000;

export type LoadedModule =
  | { id: string; online: true; manifest: Manifest; summary?: Summary }
  | { id: string; online: false; manifest?: Manifest };

async function withTimeout<T>(work: Promise<T>) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("Timed out")), TIMEOUT_MS);
  });
  try {
    return await Promise.race([work, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

// Never throws: one broken module must not take down the page.
async function loadModule(
  entry: ModuleEntry,
  supabase: SupabaseClient,
): Promise<LoadedModule> {
  const { id } = entry.manifest;
  let manifest: Manifest | undefined;

  try {
    manifest = manifestSchema.parse(entry.manifest);
    if (!entry.getSummary) return { id, online: true, manifest };

    const summary = summarySchema.parse(
      await withTimeout(entry.getSummary(supabase)),
    );
    return { id, online: true, manifest, summary };
  } catch (error) {
    console.error(`Module "${id}" is offline`, error);
    return { id, online: false, manifest };
  }
}

export function loadHomeModules(
  supabase: SupabaseClient,
  entries: readonly ModuleEntry[] = registry,
) {
  return Promise.all(
    entries
      .filter((entry) => can(entry, "home"))
      .map((entry) => loadModule(entry, supabase)),
  );
}
