#!/bin/bash
# This hook was installed by CaseForge
# It calls the pre-commit script in the .caseforge directory

if [ -x ".caseforge/pre-commit.sh" ]; then
    source ".caseforge/pre-commit.sh"
    exit $?
else
    echo "Warning: .caseforge/pre-commit.sh not found or not executable"
    exit 0
fi
