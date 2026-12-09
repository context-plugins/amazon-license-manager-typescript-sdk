import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Grant status. */
export const Status = {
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
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
