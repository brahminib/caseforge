import { caseForge } from "../caseforge-axios";

export type OnboardingStatusResponse = {
  should_complete_onboarding: boolean;
};

export const onboardingService = {
  getStatus: async (): Promise<OnboardingStatusResponse> => {
    const { data } = await caseForge.get<OnboardingStatusResponse>(
      "/api/onboarding_status",
    );
    return data;
  },
};
