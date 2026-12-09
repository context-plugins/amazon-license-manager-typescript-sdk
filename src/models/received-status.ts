import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Received status. */
export const ReceivedStatus = {
  PendingWorkflow: "PENDING_WORKFLOW",
  PendingAccept: "PENDING_ACCEPT",
  Rejected: "REJECTED",
  Active: "ACTIVE",
  FailedWorkflow: "FAILED_WORKFLOW",
  Deleted: "DELETED",
  Disabled: "DISABLED",
  WorkflowCompleted: "WORKFLOW_COMPLETED",
} as const;
export type ReceivedStatus = (typeof ReceivedStatus)[keyof typeof ReceivedStatus] | (string & {});

export const receivedStatusSchema: EnumSchema<ReceivedStatus> = s.enumOf<ReceivedStatus>(ReceivedStatus);
