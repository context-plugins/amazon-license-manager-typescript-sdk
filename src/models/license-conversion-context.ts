import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productCodeListItemSchema, type ProductCodeListItem } from "./product-code-list-item.js";

export type LicenseConversionContext = {
  /**
   * The Usage operation value that corresponds to the license type you are converting your resource
   * from. For more information about which platforms correspond to which usage operation values see
   * Sample data: usage operation by platform
   */
  usageOperation?: string;
  /** Product codes referred to in the license conversion process. */
  productCodes?: ProductCodeListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseConversionContextSchema: Schema<LicenseConversionContext> =
  s.object<LicenseConversionContext>(
    {
      usageOperation: s.optional(s.string()),
      productCodes: s.optional(s.array(s.lazy(() => productCodeListItemSchema))),
      _keysMap: {
        usageOperation: "UsageOperation",
        productCodes: "ProductCodes",
      },
    },
    { additionalProperties: s.json() },
  );
