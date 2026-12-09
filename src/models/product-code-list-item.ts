import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductCodeListItem = {
  /** The product code ID */
  productCodeId: string;
  /** The product code type @default "marketplace" */
  productCodeType?: "marketplace";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productCodeListItemSchema: Schema<ProductCodeListItem> = s.object<ProductCodeListItem>(
  {
    productCodeId: s.string(),
    productCodeType: s.defaulted(s.literal("marketplace"), "marketplace"),
    _keysMap: {
      productCodeId: "ProductCodeId",
      productCodeType: "ProductCodeType",
    },
  },
  { additionalProperties: s.json() },
);
