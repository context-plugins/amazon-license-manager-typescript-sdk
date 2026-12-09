import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductInformationFilter = {
  /** Filter name. */
  productInformationFilterName: string;
  /** Filter value. */
  productInformationFilterValue?: string[];
  /** Logical operator. */
  productInformationFilterComparator: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productInformationFilterSchema: Schema<ProductInformationFilter> =
  s.object<ProductInformationFilter>(
    {
      productInformationFilterName: s.string(),
      productInformationFilterValue: s.optional(s.array(s.string())),
      productInformationFilterComparator: s.string(),
      _keysMap: {
        productInformationFilterName: "ProductInformationFilterName",
        productInformationFilterValue: "ProductInformationFilterValue",
        productInformationFilterComparator: "ProductInformationFilterComparator",
      },
    },
    { additionalProperties: s.json() },
  );
