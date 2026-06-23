"""Startup banner for CaseForge SDK.

Prints a welcome message with helpful links when the SDK is first imported.
Can be suppressed by setting the CASEFORGE_SUPPRESS_BANNER environment variable.
"""

import os
import sys


# Not guarded by a lock; worst case in a race is the banner prints twice.
_BANNER_PRINTED = False


def _print_banner(version: str) -> None:
    """Print the CaseForge SDK startup banner to stderr."""
    global _BANNER_PRINTED

    # Check if banner should be suppressed (check this first, before setting flag)
    suppress = os.environ.get("CASEFORGE_SUPPRESS_BANNER", "").lower() in {
        "1",
        "true",
        "yes",
    }
    if suppress:
        return

    if _BANNER_PRINTED:
        return
    _BANNER_PRINTED = True

    banner = f"""\
+----------------------------------------------------------------------+
|  CaseForge SDK v{version:<53}|
|                                                                      |
|  Report a bug: github.com/CaseForge/software-agent-sdk/issues        |
|  Get help: caseforge.dev/joinslack                                   |
|  Scale up: caseforge.dev/product/sdk                                 |
|                                                                      |
|  Set CASEFORGE_SUPPRESS_BANNER=1 to hide this message                |
+----------------------------------------------------------------------+
"""
    print(banner, file=sys.stderr)
