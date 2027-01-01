import { CONTRACT_VERSION } from "./contract";
import type { ModuleEntry } from "./registry";

// Temporary: remove once chores and habits are connected.
const base = {
  type: "tool",
  url: "https://example.com",
  privacy: "cloud-ok",
  contractVersion: CONTRACT_VERSION,
};

export const fakeModules: ModuleEntry[] = [
  {
    manifest: {
      ...base,
      id: "test-working",
      name: "Test module",
      icon: "✅",
      color: "#2f855a",
    },
    allow: ["home"],
    getSummary: async () => ({
      headline: "The contract works",
      items: ["First item", "Second item"],
      status: "ok",
      lastUpdated: new Date().toISOString(),
    }),
  },
  {
    manifest: {
      ...base,
      id: "test-broken",
      name: "Broken module",
      icon: "⚠️",
      color: "#c05621",
    },
    allow: ["home"],
    // Missing fields on purpose, so validation fails.
    getSummary: async () => ({ headline: "Bad data" }),
  },
];
