import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Checkout type. */
export const CheckoutType = {
  Provisional: "PROVISIONAL",
  Perpetual: "PERPETUAL",
} as const;
export type CheckoutType = (typeof CheckoutType)[keyof typeof CheckoutType] | (string & {});

export const checkoutTypeSchema: EnumSchema<CheckoutType> = s.enumOf<CheckoutType>(CheckoutType);
