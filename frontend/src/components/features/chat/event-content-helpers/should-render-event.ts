import { CaseForgeAction } from "#/types/core/actions";
import { CaseForgeEventType } from "#/types/core/base";
import {
  isCommandAction,
  isCommandObservation,
  isCaseForgeAction,
  isCaseForgeObservation,
} from "#/types/core/guards";
import { CaseForgeObservation } from "#/types/core/observations";

const COMMON_NO_RENDER_LIST: CaseForgeEventType[] = [
  "system",
  "agent_state_changed",
  "change_agent_state",
];

const ACTION_NO_RENDER_LIST: CaseForgeEventType[] = ["recall"];

const OBSERVATION_NO_RENDER_LIST: CaseForgeEventType[] = ["think"];

export const shouldRenderEvent = (
  event: CaseForgeAction | CaseForgeObservation,
) => {
  if (isCaseForgeAction(event)) {
    if (isCommandAction(event) && event.source === "user") {
      // For user commands, we always hide them from the chat interface
      return false;
    }

    const noRenderList = COMMON_NO_RENDER_LIST.concat(ACTION_NO_RENDER_LIST);
    return !noRenderList.includes(event.action);
  }

  if (isCaseForgeObservation(event)) {
    if (isCommandObservation(event) && event.source === "user") {
      // For user commands, we always hide them from the chat interface
      return false;
    }

    const noRenderList = COMMON_NO_RENDER_LIST.concat(
      OBSERVATION_NO_RENDER_LIST,
    );
    return !noRenderList.includes(event.observation);
  }

  return true;
};

export const hasUserEvent = (
  events: (CaseForgeAction | CaseForgeObservation)[],
) =>
  events.some((event) => isCaseForgeAction(event) && event.source === "user");
