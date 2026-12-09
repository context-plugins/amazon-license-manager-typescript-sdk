import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the grant after License Manager creates it. The only supported value is ACTIVE.
 * Specify ACTIVE to create and activate the grant in one request. You can specify this option only
 * for the CreateGrant operation, and only when the grant principal is an organization or an
 * organizational unit (OU). To change the status of an existing grant, use the Status parameter of
 * the CreateGrantVersion operation.
 */
export const DesiredStatus = {
  PendingWorkflow: "PENDING_WORKFLOW",
  PendingAccept: "PENDING_ACCEPT",
  Rejected: "REJECTED",
  Active: "ACTIVE",
  FailedWorkflow: "FAILED_WORKFLOW",
  Deleted: "DELETED",
  PendingDelete: "PENDING_DELETE",
  Disabled: "DISABLED",
  WorkflowCompleted: "WORKFLOW_COMPLETED",
} as const;
export type DesiredStatus = (typeof DesiredStatus)[keyof typeof DesiredStatus] | (string & {});

export const desiredStatusSchema: EnumSchema<DesiredStatus> = s.enumOf<DesiredStatus>(DesiredStatus);
