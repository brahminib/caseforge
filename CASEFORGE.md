# CaseForge Product Charter

CaseForge is a support-engineering operations platform. It turns customer escalations into structured, evidence-backed engineering work while keeping humans accountable for customer communication and production decisions.

## First workflow: escalation to investigation

1. Collect the customer report, affected account or environment, timestamps, and any attached evidence.
2. Classify the issue by product area, impact, urgency, and confidence.
3. Create an engineering handoff with reproduction steps, expected and observed behavior, customer impact, and unanswered questions.
4. Run an agent-assisted investigation in the relevant codebase with human review of its plan and changes.
5. Publish a resolution summary for support, update the relevant knowledge source, and record the root cause when known.

## Product principles

- Keep customer-facing statements grounded in verified facts.
- Never allow an agent to promise a fix, refund, or timeline without human approval.
- Preserve the evidence trail from customer report through engineering resolution.
- Treat CRM and helpdesk systems as systems of record, not incidental chat integrations.
- Measure operational outcomes: time to first response, time to resolution, reopen rate, escalation rate, and recurring causes.

## Foundation and licensing

CaseForge is built on the OpenHands open-source runtime. The upstream MIT license and credits remain in this repository. CaseForge excludes the separately licensed upstream `enterprise/` directory.
