import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  productInformationFilterSchema,
  type ProductInformationFilter,
} from "./product-information-filter.js";

export type ProductInformation = {
  /** Resource type. The possible values are SSM_MANAGED | RDS. */
  resourceType: string;
  /**
   * A Product information filter consists of a ProductInformationFilterComparator which is a
   * logical operator, a ProductInformationFilterName which specifies the type of filter being
   * declared, and a ProductInformationFilterValue that specifies the value to filter on. Accepted
   * values for ProductInformationFilterName are listed here along with descriptions and valid
   * options for ProductInformationFilterComparator. The following filters and are supported when
   * the resource type is SSM_MANAGED: Application Name - The name of the application. Logical
   * operator is EQUALS. Application Publisher - The publis
   */
  productInformationFilterList: ProductInformationFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productInformationSchema: Schema<ProductInformation> = s.object<ProductInformation>(
  {
    resourceType: s.string(),
    productInformationFilterList: s.array(s.lazy(() => productInformationFilterSchema)),
    _keysMap: {
      resourceType: "ResourceType",
      productInformationFilterList: "ProductInformationFilterList",
    },
  },
  { additionalProperties: s.json() },
);
