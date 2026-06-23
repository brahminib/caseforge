import { CaseForgeAction } from "#/types/core/actions";
import { CaseForgeObservation } from "#/types/core/observations";

export const MAX_CONTENT_LENGTH = 1000;

export const getDefaultEventContent = (
  event: CaseForgeAction | CaseForgeObservation,
): string => `\`\`\`json\n${JSON.stringify(event, null, 2)}\n\`\`\``;
