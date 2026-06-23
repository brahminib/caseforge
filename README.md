# CaseForge

**CaseForge is an AI workspace for support teams and engineers handling difficult customer cases.** It turns an escalation into a clear investigation: collect the evidence, establish impact, reproduce the behavior, coordinate the handoff, and record a verified outcome.

It is designed for the gap between a helpdesk ticket and an engineering fix—where context is scattered, urgency is uncertain, and someone needs to turn a customer report into work that engineering can act on.

## What a case looks like

CaseForge organizes a support escalation around a single, accountable case record:

1. **Capture** the customer report, environment, timestamps, attachments, and related conversations.
2. **Assess** impact, urgency, affected product area, and the confidence behind each conclusion.
3. **Investigate** with an agent in the relevant codebase, while a human reviews the plan and findings.
4. **Hand off** a reproducible engineering brief: expected behavior, observed behavior, steps to reproduce, customer impact, and open questions.
5. **Close the loop** with a resolution summary, knowledge update, and root-cause record when known.

The goal is not to automate customer promises. It is to make the work between support and engineering faster, more evidence-driven, and easier to follow.

## Who it is for

- Support leads triaging high-impact, ambiguous, or recurring cases.
- Support engineers who need a structured path from report to reproduction.
- Product and engineering teams receiving escalations that need technical context.
- Operations teams tracking response quality, ownership, and resolution outcomes.

## Current foundation

The current release provides the CaseForge foundation: a self-hosted case workspace, a browser control surface, and agent-backed investigation workflows. It can run agents locally, in containers, or on infrastructure your organization controls.

CaseForge keeps people responsible for customer-facing communication, production changes, and commitments. Agents help gather context, inspect code, and draft investigation artifacts; they do not make support or engineering decisions on their own.

## Roadmap

CaseForge is being developed as a support-operations product, not as a generic assistant gateway. Planned product areas include:

- **Ticket intelligence** — classification, intent detection, priority scoring, sentiment, and escalation recommendations.
- **Agent copilot** — response drafts, conversation summaries, suggested next actions, and SLA-risk alerts.
- **Knowledge retrieval** — grounded answers from documentation, product knowledge, and internal runbooks.
- **Workflow automation** — routing, ownership rules, escalation paths, follow-ups, and resolution tracking.
- **Helpdesk and CRM connections** — Zendesk, Freshdesk, HubSpot, Salesforce, and custom systems.
- **Operations analytics** — trend analysis, recurring-cause detection, productivity insights, sentiment reporting, and SLA monitoring.

Read [CASEFORGE.md](CASEFORGE.md) for the product charter and the initial escalation-to-investigation workflow.

## Run locally

### From source

Prerequisites: Node.js 22.12 or later, `npm`, and `uv` with Python 3.12 or 3.13.

```sh
git clone git@github-brahminib:brahminib/caseforge.git
cd caseforge
make build
```

### With Docker

```sh
mkdir -p "$HOME/.caseforge"
docker compose up --build
```

Open [http://localhost:8000](http://localhost:8000) when the stack is ready.

> [!WARNING]
> Agents can access the files and credentials made available to their runtime. Use isolated workspaces and least-privilege mounts; review the deployment guidance in [Development.md](Development.md) before connecting a production environment.

## Contributing

Start with [Development.md](Development.md). Repository workflow and quality requirements are in [AGENTS.md](AGENTS.md).
