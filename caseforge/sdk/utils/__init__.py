"""Utility functions for the CaseForge SDK."""

from .command import sanitized_env
from .datetime import CaseForgeUUID, utc_now
from .deprecation import (
    deprecated,
    warn_deprecated,
)
from .github import sanitize_caseforge_mentions
from .paging import page_iterator
from .truncate import (
    DEFAULT_TEXT_CONTENT_LIMIT,
    DEFAULT_TRUNCATE_NOTICE,
    maybe_truncate,
)


__all__ = [
    "DEFAULT_TEXT_CONTENT_LIMIT",
    "DEFAULT_TRUNCATE_NOTICE",
    "CaseForgeUUID",
    "maybe_truncate",
    "deprecated",
    "utc_now",
    "warn_deprecated",
    "sanitize_caseforge_mentions",
    "page_iterator",
    "sanitized_env",
]
