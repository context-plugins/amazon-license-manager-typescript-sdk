import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { borrowConfigurationSchema, type BorrowConfiguration } from "./borrow-configuration.js";
import {
  provisionalConfigurationSchema,
  type ProvisionalConfiguration,
} from "./provisional-configuration.js";
import { renewTypeSchema, type RenewType } from "./renew-type.js";

export type ConsumptionConfiguration = {
  /** Renewal frequency. */
  renewType?: RenewType;
  provisionalConfiguration?: ProvisionalConfiguration;
  borrowConfiguration?: BorrowConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consumptionConfigurationSchema: Schema<ConsumptionConfiguration> =
  s.object<ConsumptionConfiguration>(
    {
      renewType: s.optional(s.lazy(() => renewTypeSchema)),
      provisionalConfiguration: s.optional(s.lazy(() => provisionalConfigurationSchema)),
      borrowConfiguration: s.optional(s.lazy(() => borrowConfigurationSchema)),
      _keysMap: {
        renewType: "RenewType",
        provisionalConfiguration: "ProvisionalConfiguration",
        borrowConfiguration: "BorrowConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
