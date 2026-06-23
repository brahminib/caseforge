import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";
import CaseForgeLogo from "#/assets/branding/caseforge-logo.svg?react";
import { I18nKey } from "#/i18n/declaration";
import { StyledTooltip } from "#/components/shared/buttons/styled-tooltip";

export function CaseForgeLogoButton() {
  const { t } = useTranslation();

  const tooltipText = t(I18nKey.BRANDING$CASEFORGE);
  const ariaLabel = t(I18nKey.BRANDING$CASEFORGE_LOGO);

  return (
    <StyledTooltip content={tooltipText}>
      <NavLink to="/" aria-label={ariaLabel}>
        <CaseForgeLogo width={46} height={30} />
      </NavLink>
    </StyledTooltip>
  );
}
