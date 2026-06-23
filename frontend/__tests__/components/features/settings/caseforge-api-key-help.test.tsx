import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CaseForgeApiKeyHelp } from "#/components/features/settings/caseforge-api-key-help";

describe("CaseForgeApiKeyHelp", () => {
  it("renders the help link with the provided testId", () => {
    render(<CaseForgeApiKeyHelp testId="oh-api-key-help" />);

    expect(screen.getByTestId("oh-api-key-help")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "SETTINGS$NAV_API_KEYS" }),
    ).toHaveAttribute("href", "https://app.all-hands.dev/settings/api-keys");
  });

  it("renders the billing info paragraph with the pricing-details link", () => {
    render(<CaseForgeApiKeyHelp testId="oh-api-key-help" />);

    expect(screen.getByText("SETTINGS$LLM_BILLING_INFO")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "SETTINGS$SEE_PRICING_DETAILS" }),
    ).toHaveAttribute(
      "href",
      "https://docs.caseforge.dev/usage/llms/caseforge-llms",
    );
  });
});
