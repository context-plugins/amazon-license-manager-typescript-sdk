import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  activationOverrideBehaviorSchema,
  type ActivationOverrideBehavior,
} from "./activation-override-behavior.js";
import { desiredStatusSchema, type DesiredStatus } from "./desired-status.js";

export type Options = {
  /**
   * An activation option for your grant that determines the behavior of activating a grant.
   * Activation options can only be used with granted licenses sourced from the Amazon Web Services
   * Marketplace. Additionally, the operation must activate the grant. For the CreateGrantVersion
   * operation, specify ACTIVE for the Status parameter. For the CreateGrant operation, specify
   * ACTIVE for the DesiredStatus option. As a license administrator, you can optionally specify an
   * ActivationOverrideBehavior when activating a grant. As a grantor, you can optionally specify an
   * ActivationOverrideBehavior when you activa
   */
  activationOverrideBehavior?: ActivationOverrideBehavior;
  /**
   * The status of the grant after License Manager creates it. The only supported value is ACTIVE.
   * Specify ACTIVE to create and activate the grant in one request. You can specify this option
   * only for the CreateGrant operation, and only when the grant principal is an organization or an
   * organizational unit (OU). To change the status of an existing grant, use the Status parameter
   * of the CreateGrantVersion operation.
   */
  desiredStatus?: DesiredStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optionsSchema: Schema<Options> = s.object<Options>(
  {
    activationOverrideBehavior: s.optional(s.lazy(() => activationOverrideBehaviorSchema)),
    desiredStatus: s.optional(s.lazy(() => desiredStatusSchema)),
    _keysMap: {
      activationOverrideBehavior: "ActivationOverrideBehavior",
      desiredStatus: "DesiredStatus",
    },
  },
  { additionalProperties: s.json() },
);
