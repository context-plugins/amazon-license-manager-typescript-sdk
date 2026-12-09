import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionStatusSchema, type RegionStatus } from "./region-status.js";

export type CrossRegionDiscoveryStatus = {
  /** Map of region status messages for cross-region discovery. */
  message?: Record<string, RegionStatus>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crossRegionDiscoveryStatusSchema: Schema<CrossRegionDiscoveryStatus> =
  s.object<CrossRegionDiscoveryStatus>(
    {
      message: s.optional(
        s.record(
          s.string(),
          s.lazy(() => regionStatusSchema),
        ),
      ),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
