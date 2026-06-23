import { CaseForgeParsedEvent } from ".";
import {
  UserMessageAction,
  AssistantMessageAction,
  CaseForgeAction,
  SystemMessageAction,
  CommandAction,
  FinishAction,
  TaskTrackingAction,
} from "./actions";
import {
  AgentStateChangeObservation,
  CommandObservation,
  ErrorObservation,
  MCPObservation,
  CaseForgeObservation,
  TaskTrackingObservation,
} from "./observations";
import { StatusUpdate } from "./variances";

export const isCaseForgeEvent = (
  event: unknown,
): event is CaseForgeParsedEvent =>
  typeof event === "object" &&
  event !== null &&
  "id" in event &&
  "source" in event &&
  "message" in event &&
  "timestamp" in event;

export const isCaseForgeAction = (
  event: CaseForgeParsedEvent,
): event is CaseForgeAction => "action" in event;

export const isCaseForgeObservation = (
  event: CaseForgeParsedEvent,
): event is CaseForgeObservation => "observation" in event;

export const isUserMessage = (
  event: CaseForgeParsedEvent,
): event is UserMessageAction =>
  isCaseForgeAction(event) &&
  event.source === "user" &&
  event.action === "message";

export const isAssistantMessage = (
  event: CaseForgeParsedEvent,
): event is AssistantMessageAction =>
  isCaseForgeAction(event) &&
  event.source === "agent" &&
  (event.action === "message" || event.action === "finish");

export const isErrorObservation = (
  event: CaseForgeParsedEvent,
): event is ErrorObservation =>
  isCaseForgeObservation(event) && event.observation === "error";

export const isCommandAction = (
  event: CaseForgeParsedEvent,
): event is CommandAction => isCaseForgeAction(event) && event.action === "run";

export const isAgentStateChangeObservation = (
  event: CaseForgeParsedEvent,
): event is AgentStateChangeObservation =>
  isCaseForgeObservation(event) && event.observation === "agent_state_changed";

export const isCommandObservation = (
  event: CaseForgeParsedEvent,
): event is CommandObservation =>
  isCaseForgeObservation(event) && event.observation === "run";

export const isFinishAction = (
  event: CaseForgeParsedEvent,
): event is FinishAction =>
  isCaseForgeAction(event) && event.action === "finish";

export const isSystemMessage = (
  event: CaseForgeParsedEvent,
): event is SystemMessageAction =>
  isCaseForgeAction(event) && event.action === "system";

export const isRejectObservation = (
  event: CaseForgeParsedEvent,
): event is CaseForgeObservation =>
  isCaseForgeObservation(event) && event.observation === "user_rejected";

export const isMcpObservation = (
  event: CaseForgeParsedEvent,
): event is MCPObservation =>
  isCaseForgeObservation(event) && event.observation === "mcp";

export const isTaskTrackingAction = (
  event: CaseForgeParsedEvent,
): event is TaskTrackingAction =>
  isCaseForgeAction(event) && event.action === "task_tracking";

export const isTaskTrackingObservation = (
  event: CaseForgeParsedEvent,
): event is TaskTrackingObservation =>
  isCaseForgeObservation(event) && event.observation === "task_tracking";

export const isStatusUpdate = (event: unknown): event is StatusUpdate =>
  typeof event === "object" &&
  event !== null &&
  "status_update" in event &&
  "type" in event &&
  "id" in event;

export const isActionOrObservation = (
  event: CaseForgeParsedEvent,
): event is CaseForgeAction | CaseForgeObservation =>
  isCaseForgeAction(event) || isCaseForgeObservation(event);
