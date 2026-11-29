import type { RegionConfig } from "../types";

/**
 * TODO FOR THE TEAM: replace every placeholder below with verified local
 * information before release. Do not ship this file unchanged.
 *
 * - Set `lastVerified` to the date a real person checked each resource.
 * - Set `verifiedBy` to the name/role of the person who checked.
 * - Replace `emergencyNumber` and every resource detail/number/url.
 * - Add more region files under /content/regions and register them in index.ts.
 * - Ask a clinician / school counsellor / youth wellbeing specialist to review.
 */
export const placeholderRegion: RegionConfig = {
  id: "placeholder",
  name: "Placeholder region (TODO: replace)",
  lastVerified: "2026-01-01",
  verifiedBy: "TODO — name and role of verifier",
  note: "TODO: These details are placeholders. Check all numbers and services locally before sharing this app with young people.",
  emergencyNumber: "TODO — enter the verified local emergency number",
  resources: [
    {
      id: "trusted-adult",
      name: "A trusted adult",
      detail: "TODO: name a local, checked service or describe how to find a trusted adult at your school or in your community.",
      kind: "trusted-adult",
    },
    {
      id: "school-counsellor",
      name: "School counsellor or pastoral team",
      detail: "TODO: add verified local school contact route and opening times.",
      kind: "school",
      availability: "TODO — check locally",
    },
    {
      id: "helpline",
      name: "Local youth helpline",
      detail: "TODO: add a verified youth helpline name, what they help with, and any age range — checked locally.",
      kind: "helpline",
      number: "TODO — verified number",
      availability: "TODO — check locally",
    },
    {
      id: "emergency",
      name: "Emergency services",
      detail: "For immediate danger, contact your local emergency services using the verified number below.",
      kind: "emergency",
      number: "TODO — enter the verified local emergency number",
    },
    {
      id: "online-support",
      name: "Verified online support",
      detail: "TODO: add a locally verified, safe website or chat service. Check age rules and data policies.",
      kind: "online",
      url: "TODO — verified URL",
    },
  ],
};
