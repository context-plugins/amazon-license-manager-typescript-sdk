import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Renewal frequency. */
export const RenewType = {
  None: "None",
  Weekly: "Weekly",
  Monthly: "Monthly",
} as const;
export type RenewType = (typeof RenewType)[keyof typeof RenewType] | (string & {});

export const renewTypeSchema: EnumSchema<RenewType> = s.enumOf<RenewType>(RenewType);
