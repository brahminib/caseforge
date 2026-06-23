import { CaseForgeAction } from "./actions";
import { CaseForgeObservation } from "./observations";
import { CaseForgeVariance } from "./variances";

/**
 * @deprecated Will be removed once we fully transition to v1 events
 */
export type CaseForgeParsedEvent =
  | CaseForgeAction
  | CaseForgeObservation
  | CaseForgeVariance;
