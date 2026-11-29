import type { RegionConfig } from "../types";
import { placeholderRegion } from "./placeholder";

/**
 * Register verified region files here. Each one must include a visible
 * `lastVerified` date and a note to check information locally.
 */
export const regions: RegionConfig[] = [placeholderRegion];

export const defaultRegionId = regions[0].id;

export const getRegion = (id: string): RegionConfig =>
  regions.find((r) => r.id === id) ?? regions[0];
