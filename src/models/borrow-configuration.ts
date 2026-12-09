import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BorrowConfiguration = {
  /** Indicates whether early check-ins are allowed. */
  allowEarlyCheckIn: boolean;
  /** Maximum time for the borrow configuration, in minutes. */
  maxTimeToLiveInMinutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const borrowConfigurationSchema: Schema<BorrowConfiguration> = s.object<BorrowConfiguration>(
  {
    allowEarlyCheckIn: s.boolean(),
    maxTimeToLiveInMinutes: s.int(),
    _keysMap: {
      allowEarlyCheckIn: "AllowEarlyCheckIn",
      maxTimeToLiveInMinutes: "MaxTimeToLiveInMinutes",
    },
  },
  { additionalProperties: s.json() },
);
