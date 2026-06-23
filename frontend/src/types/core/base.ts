export type CaseForgeEventType =
  | "message"
  | "system"
  | "agent_state_changed"
  | "change_agent_state"
  | "run"
  | "read"
  | "write"
  | "edit"
  | "run_ipython"
  | "delegate"
  | "browse"
  | "browse_interactive"
  | "reject"
  | "think"
  | "finish"
  | "error"
  | "recall"
  | "mcp"
  | "call_tool_mcp"
  | "task_tracking"
  | "user_rejected";

export type CaseForgeSourceType = "agent" | "user" | "environment" | "hook";

interface CaseForgeBaseEvent {
  id: number;
  source: CaseForgeSourceType;
  message: string;
  timestamp: string; // ISO 8601
}

export interface CaseForgeActionEvent<
  T extends CaseForgeEventType,
> extends CaseForgeBaseEvent {
  action: T;
  args: Record<string, unknown>;
}

export interface CaseForgeObservationEvent<
  T extends CaseForgeEventType,
> extends CaseForgeBaseEvent {
  cause: number;
  observation: T;
  content: string;
  extras: Record<string, unknown>;
}
