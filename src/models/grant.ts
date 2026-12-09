import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantStatusSchema, type GrantStatus } from "./grant-status.js";
import { grantTypeGrantSchema, type GrantTypeGrant } from "./grant-type-grant.js";
import { grantedOperationSchema, type GrantedOperation } from "./granted-operation.js";
import { optionsSchema, type Options } from "./options.js";

export type Grant = {
  /** Amazon Resource Name (ARN) of the grant. */
  grantArn: string;
  /** Grant name. */
  grantName: string;
  /** Parent ARN. */
  parentArn: string;
  /** License ARN. */
  licenseArn: string;
  /** The grantee principal ARN. */
  granteePrincipalArn: string;
  /** Home Region of the grant. */
  homeRegion: string;
  /** Grant status. */
  grantStatus: GrantStatus;
  /** Grant status reason. */
  statusReason?: string;
  /** Grant version. */
  version: string;
  /** Granted operations. */
  grantedOperations: GrantedOperation[];
  options?: Options;
  /**
   * The type of the grant. Valid values: BuyerGrant - Grants the entitlement to use the license.
   * DelegateGrant - Gives the grantee read-only visibility into the licenses and grants distributed
   * to buyers, with no entitlement to use them.
   */
  grantType?: GrantTypeGrant;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grantSchema: Schema<Grant> = s.object<Grant>(
  {
    grantArn: s.string(),
    grantName: s.string(),
    parentArn: s.string(),
    licenseArn: s.string(),
    granteePrincipalArn: s.string(),
    homeRegion: s.string(),
    grantStatus: grantStatusSchema,
    statusReason: s.optional(s.string()),
    version: s.string(),
    grantedOperations: s.array(s.lazy(() => grantedOperationSchema)),
    options: s.optional(s.lazy(() => optionsSchema)),
    grantType: s.optional(s.lazy(() => grantTypeGrantSchema)),
    _keysMap: {
      grantArn: "GrantArn",
      grantName: "GrantName",
      parentArn: "ParentArn",
      licenseArn: "LicenseArn",
      granteePrincipalArn: "GranteePrincipalArn",
      homeRegion: "HomeRegion",
      grantStatus: "GrantStatus",
      statusReason: "StatusReason",
      version: "Version",
      grantedOperations: "GrantedOperations",
      options: "Options",
      grantType: "GrantType",
    },
  },
  { additionalProperties: s.json() },
);
