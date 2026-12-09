import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedOperationSchema, type AllowedOperation } from "./allowed-operation.js";
import { grantTypeSchema, type GrantType } from "./grant-type.js";
import { optionsSchema, type Options } from "./options.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateGrantRequest = {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /** Grant name. */
  grantName: string;
  /** Amazon Resource Name (ARN) of the license. */
  licenseArn: string;
  /**
   * The grant principals. You can specify one of the following as an Amazon Resource Name (ARN): An
   * Amazon Web Services account, which includes only the account specified. An organizational unit
   * (OU), which includes all accounts in the OU. An organization, which will include all accounts
   * across your organization.
   */
  principals: string[];
  /** Home Region of the grant. */
  homeRegion: string;
  /** Allowed operations for the grant. */
  allowedOperations: AllowedOperation[];
  /**
   * Tags to add to the grant. For more information about tagging support in License Manager, see
   * the TagResource operation.
   */
  tags?: Tag[];
  /**
   * The type of grant to create. For more information about each type, see the preceding
   * description of this operation. Valid values: BuyerGrant - The default grant type if you don't
   * specify a value. Conveys the entitlement to use the license. DelegateGrant - Gives the grantee
   * read-only visibility into the licenses and grants that you have distributed to buyers, with no
   * entitlement to use them.
   */
  grantType?: GrantType;
  options?: Options;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGrantRequestSchema: Schema<CreateGrantRequest> = s.object<CreateGrantRequest>(
  {
    clientToken: s.string(),
    grantName: s.string(),
    licenseArn: s.string(),
    principals: s.array(s.string()),
    homeRegion: s.string(),
    allowedOperations: s.array(s.lazy(() => allowedOperationSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    grantType: s.optional(s.lazy(() => grantTypeSchema)),
    options: s.optional(s.lazy(() => optionsSchema)),
    _keysMap: {
      clientToken: "ClientToken",
      grantName: "GrantName",
      licenseArn: "LicenseArn",
      principals: "Principals",
      homeRegion: "HomeRegion",
      allowedOperations: "AllowedOperations",
      tags: "Tags",
      grantType: "GrantType",
      options: "Options",
    },
  },
  { additionalProperties: s.json() },
);
