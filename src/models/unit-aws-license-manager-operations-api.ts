import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Entitlement data unit. */
export const UnitAwsLicenseManagerOperationsApi = {
  Count: "Count",
  None: "None",
  Seconds: "Seconds",
  Microseconds: "Microseconds",
  Milliseconds: "Milliseconds",
  Bytes: "Bytes",
  Kilobytes: "Kilobytes",
  Megabytes: "Megabytes",
  Gigabytes: "Gigabytes",
  Terabytes: "Terabytes",
  Bits: "Bits",
  Kilobits: "Kilobits",
  Megabits: "Megabits",
  Gigabits: "Gigabits",
  Terabits: "Terabits",
  Percent: "Percent",
  BytesSecond: "Bytes/Second",
  KilobytesSecond: "Kilobytes/Second",
  MegabytesSecond: "Megabytes/Second",
  GigabytesSecond: "Gigabytes/Second",
  TerabytesSecond: "Terabytes/Second",
  BitsSecond: "Bits/Second",
  KilobitsSecond: "Kilobits/Second",
  MegabitsSecond: "Megabits/Second",
  GigabitsSecond: "Gigabits/Second",
  TerabitsSecond: "Terabits/Second",
  CountSecond: "Count/Second",
} as const;
export type UnitAwsLicenseManagerOperationsApi =
  | (typeof UnitAwsLicenseManagerOperationsApi)[keyof typeof UnitAwsLicenseManagerOperationsApi]
  | (string & {});

export const unitAwsLicenseManagerOperationsApiSchema: EnumSchema<UnitAwsLicenseManagerOperationsApi> =
  s.enumOf<UnitAwsLicenseManagerOperationsApi>(UnitAwsLicenseManagerOperationsApi);
