import { z } from "zod";

// The only shapes the hub knows about. Bump the version on breaking changes.
export const CONTRACT_VERSION = 1;

export const manifestSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  icon: z.string().min(1),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  type: z.enum(["tracker", "feed", "tool", "link"]),
  url: z.url({ protocol: /^https?$/ }),
  privacy: z.enum(["local-only", "cloud-ok"]),
  contractVersion: z.literal(CONTRACT_VERSION),
});

export const summarySchema = z.object({
  headline: z.string().min(1),
  items: z.array(z.string()).max(3),
  status: z.enum(["ok", "attention"]),
  lastUpdated: z.iso.datetime({ offset: true }),
  spoken: z.string().optional(),
});

export type Manifest = z.infer<typeof manifestSchema>;
export type Summary = z.infer<typeof summarySchema>;
