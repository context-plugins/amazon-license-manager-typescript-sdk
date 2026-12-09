import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activeDirectorySettingsSchema, type ActiveDirectorySettings } from "./active-directory-settings.js";

export type ActiveDirectoryIdentityProvider = {
  /** The directory ID for an Active Directory identity provider. */
  directoryId?: string;
  activeDirectorySettings?: ActiveDirectorySettings;
  /**
   * The type of Active Directory – either a self-managed Active Directory or an Amazon Web Services
   * Managed Active Directory.
   */
  activeDirectoryType?: string;
  /**
   * Whether this directory is shared from an Amazon Web Services Managed Active Directory. The
   * default value is false.
   */
  isSharedActiveDirectory?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activeDirectoryIdentityProviderSchema: Schema<ActiveDirectoryIdentityProvider> =
  s.object<ActiveDirectoryIdentityProvider>(
    {
      directoryId: s.optional(s.string()),
      activeDirectorySettings: s.optional(s.lazy(() => activeDirectorySettingsSchema)),
      activeDirectoryType: s.optional(s.string()),
      isSharedActiveDirectory: s.optional(s.boolean()),
      _keysMap: {
        directoryId: "DirectoryId",
        activeDirectorySettings: "ActiveDirectorySettings",
        activeDirectoryType: "ActiveDirectoryType",
        isSharedActiveDirectory: "IsSharedActiveDirectory",
      },
    },
    { additionalProperties: s.json() },
  );
