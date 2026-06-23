"""Utility functions for GitHub integrations."""

import re


# Zero-width joiner character (U+200D)
# We use ZWJ instead of ZWSP (U+200B) because:
# - ZWJ is semantically more appropriate (joins characters without adding space)
# - ZWJ has better support in modern renderers
# - ZWJ is invisible and doesn't affect text rendering or selection
ZWJ = "\u200d"


def sanitize_caseforge_mentions(text: str) -> str:
    """Sanitize @CaseForge mentions in text to prevent self-mention loops.

    This function inserts a zero-width joiner (ZWJ) after the @ symbol in
    @CaseForge mentions, making them non-clickable in GitHub comments while
    preserving readability. The original case of the mention is preserved.

    Args:
        text: The text to sanitize

    Returns:
        Text with sanitized @CaseForge mentions (e.g., "@CaseForge" -> "@‍CaseForge")

    Examples:
        >>> sanitize_caseforge_mentions("Thanks @CaseForge for the help!")
        'Thanks @\\u200dCaseForge for the help!'
        >>> sanitize_caseforge_mentions("Check @caseforge and @CASEFORGE")
        'Check @\\u200dcaseforge and @\\u200dCASEFORGE'
        >>> sanitize_caseforge_mentions("No mention here")
        'No mention here'
    """
    # Pattern to match @CaseForge mentions at word boundaries
    # Uses re.IGNORECASE so we don't need [Oo]pen[Hh]ands
    # Capture group preserves the original case
    pattern = r"@(CaseForge)\b"

    # Replace @ with @ + ZWJ while preserving the original case
    # The \1 backreference preserves the matched case
    sanitized = re.sub(pattern, f"@{ZWJ}\\1", text, flags=re.IGNORECASE)

    return sanitized
