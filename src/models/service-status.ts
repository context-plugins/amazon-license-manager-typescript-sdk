import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  crossAccountDiscoveryServiceStatusSchema,
  type CrossAccountDiscoveryServiceStatus,
} from "./cross-account-discovery-service-status.js";
import {
  crossRegionDiscoveryStatusSchema,
  type CrossRegionDiscoveryStatus,
} from "./cross-region-discovery-status.js";

export type ServiceStatus = {
  crossAccountDiscovery?: CrossAccountDiscoveryServiceStatus;
  crossRegionDiscovery?: CrossRegionDiscoveryStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceStatusSchema: Schema<ServiceStatus> = s.object<ServiceStatus>(
  {
    crossAccountDiscovery: s.optional(s.lazy(() => crossAccountDiscoveryServiceStatusSchema)),
    crossRegionDiscovery: s.optional(s.lazy(() => crossRegionDiscoveryStatusSchema)),
    _keysMap: {
      crossAccountDiscovery: "CrossAccountDiscovery",
      crossRegionDiscovery: "CrossRegionDiscovery",
    },
  },
  { additionalProperties: s.json() },
);
