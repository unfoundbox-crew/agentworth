# Open-source adoption to $10k MRR

Status: **proposal** — 2026-12-19. Owner: product. This is a go-to-market experiment plan, not a commitment to build a hosted product. It does not supersede the local-first core invariants in `AGENTS.md`.

## Decision to test

AgentWorth should earn developer adoption with the local scanner and monetize the shared evidence workflow, not the ability to inspect one developer's history. The proposed paid product is a hosted, opt-in control plane for signed Work Receipts and policy results. It is **not** a hosted copy of raw agent transcripts.

The buyer hypothesis is a platform, developer-experience, or engineering lead at a 20–200 developer company where several coding-agent products already ship changes. Their job is to answer: “Which AI-assisted changes have evidence behind them, and which need review?”

This hypothesis is **not confirmed**. Do not build the control plane until the discovery gate below has passed.

## Product boundary

| Local OSS core | Optional paid control plane |
| :-- | :-- |
| Scan and index one machine offline | Collect explicitly submitted signed Work Receipts for an organization |
| Read raw history only from its source | Store receipt metadata, verification result, policy result, and provenance |
| Local explorer, CLI, MCP, and export | Team evidence inbox, repository policy, retention controls, RBAC, SSO, and audit export |
| `archie repo receipt create` and offline verification | Hosted receipt registry and GitHub check aggregation |
| No telemetry and no account required | Account creation and workspace consent are explicit |

The boundary preserves the product promise: a local scan never uploads a prompt, transcript, code diff, source path, or repository name. A team can choose to submit a receipt to its own workspace. The submitted receipt schema, its fields, recipient, retention period, and revocation/deletion behavior must be shown before the first submission. The local core remains useful when the team never creates an account.

## The wedge

The free first-use path must reach a defensible result in one session:

```text
install → scan → receipt or verified-outcome answer → shareable local artifact
```

The first audience is developers who already use Claude Code, Codex, Cursor, or another supported agent. The first message is not “agent observability.” It is: **“Your agents left receipts. See what they changed and what they proved.”**

Distribution work, in priority order:

1. Make the quickstart succeed on a clean macOS or Linux machine and measure its documented path with release smoke tests.
2. Publish one evidence-backed workflow per supported ecosystem: a Claude plugin, a Codex/skill workflow, and the GitHub Evidence Action. Each workflow needs a small public fixture, a reproducible command, and a clear uninstall path.
3. Turn real, consented dogfood findings into technical posts and examples. Each post must identify its measurement date, population, and limits.
4. Convert recurring user problems into adapter fixtures and small integration issues. Treat a first external contributor as a support interaction first, not as free implementation capacity.
5. Ask activated users for a 20-minute interview. Do not ask for a cloud signup before they have received a local result.

Do not buy ads or optimize for stars before the activation and retention measures below have a usable baseline. Stars, impressions, and total downloads are discovery signals only; they do not prove use or buyer demand.

## Measurement plan

### Definitions

| Term | Definition | Source | Privacy state |
| :-- | :-- | :-- |
| Visitor | A unique visitor to an owned public page, as reported by the page host | Web host aggregate analytics | Aggregate only |
| Install intent | A click on a documented install path | Web host event or tagged link | Aggregate only |
| Successful first use | A person reports that `scan`, `stats`, or receipt verification completed and produced a useful answer | Interview, support thread, or opt-in survey | Voluntary self-report |
| Activated developer | A person who completed successful first use and ran a second useful command within 14 days | Voluntary self-report or explicit cloud account event | Never inferred from a local scan |
| Retained developer | An activated developer who reports use in days 15–42 | Voluntary self-report or explicit cloud account event | Never inferred from a local scan |
| Design partner | A team with a named owner, a recurring workflow, a written success measure, and an agreed paid pilot decision date | CRM/interview log | Consent and business-contact policy required |
| Paid workspace | A workspace with a current paid subscription, excluding free trials and credits | Billing system | Cloud only |

The OSS binary must not emit these events. GitHub traffic can supply views, clones, and referrers; GitHub documents these as repository traffic metrics. Snapshot those aggregate metrics weekly because the traffic view is short windowed. npm download counts are also aggregate discovery data. Neither identifies activation.

### Weekly scorecard

| Stage | Metric | Formula | Initial action threshold |
| :-- | :-- | :-- | :-- |
| Discovery | Qualified install intents | Tagged install-path clicks | Establish a four-week baseline; no target before baseline |
| Acquisition | Public package downloads | Registry weekly downloads | Trend only; do not call a download an install |
| Activation | Successful-first-use rate | successful first uses / interview or survey respondents | Investigate if fewer than 6 of 10 respondents reach value |
| Retention | 14-day activated return rate | activated developers with a second useful use / activated developers eligible for measurement | Investigate if below 40% once n is at least 20 |
| Contribution | First external contribution rate | external first contributors / activated developers who were asked to contribute | Diagnose onboarding; no volume target before n is at least 20 |
| Demand | Qualified team interviews | teams matching the buyer hypothesis that complete a problem interview | 10 interviews before a cloud prototype |
| Willingness to pay | Paid-pilot commitments | teams agreeing to a paid pilot / qualified interviews | At least 3 commitments before a hosted alpha |
| Revenue | MRR | active subscription monthly value | $10,000 is the milestone, not evidence by itself |

These thresholds are operating triggers, not claims about typical open-source conversion. The local index query used before writing them was `insights_summary`: 7,468 usable sessions across 2025-02-05 to 2026-12-19, with 41.79% of sessions reaching verified evidence. That result measures this machine's agent activity; it does **not** measure user acquisition or justify a market conversion rate. The thresholds therefore remain provisional until external discovery data exists.

### Source of truth

Keep the weekly append-only scorecard in `docs/market/adoption-scorecard.md` with the calendar week, extraction time, tool query or export, numerator, denominator, exclusions, owner, and decision. Do not combine an aggregate repository count with cloud-account counts in one rate. Keep anonymous discovery metrics separate from identified sales data.

For cloud workspaces, record product events only after workspace consent:

```text
workspace_created
repository_connected
receipt_submitted
receipt_verified
policy_enabled
teammate_invited
weekly_evidence_digest_viewed
trial_started
subscription_started
subscription_cancelled
```

Each event needs a retention period and deletion path before implementation. No raw trace field belongs in this event stream.

## Design-partner experiment

Run this before a hosted alpha.

1. Recruit 10 teams that already use AI coding agents in private repositories. Recruit from activated users and direct networks, not a mass sign-up form.
2. In each interview, ask for one recent PR where the team could not tell what the agent verified. Observe the present workflow before showing a concept.
3. Record the evidence gap, affected role, current workaround, frequency, reviewer time, security/compliance constraint, and an exact consequence.
4. Show a receipt-only team inbox concept. State clearly that raw histories would remain local and that the concept is not available yet.
5. Ask for a paid pilot at $500 per workspace per month for three months. A paid pilot includes weekly support, an agreed success measure, and the right to stop if the workflow does not prove value.

Pass the discovery gate only when at least three teams agree in writing to a paid pilot and name the recurring workflow they would replace. Verbal praise, letters of intent without a decision date, and “keep me posted” do not pass.

## $10k MRR model

The starting price is deliberately simple: **$500 per workspace per month** for the design-partner pilot. It prices the team workflow, not individual developers or model tokens. The initial $10k MRR arithmetic is therefore 20 retained workspaces × $500/month.

| Stage | Paid workspaces | Monthly price | MRR | Exit condition |
| :-- | --: | --: | --: | :-- |
| Design partner | 3 | $500 | $1,500 | Three teams use the evidence workflow weekly for 30 days |
| Private beta | 10 | $500 | $5,000 | At least 70% of eligible workspaces retain through a second paid month |
| $10k milestone | 20 | $500 | $10,000 | Revenue comes from active subscriptions, not prepaid annual commitments alone |

Do not discount the price to manufacture the milestone. If teams will not pay $500, learn whether the buyer, workflow, evidence, or implementation is wrong. Do not add usage pricing until a receipt volume or retention constraint proves that the flat workspace price hides a real cost.

## Build order after the gate

1. Receipt submission preview with explicit workspace destination and local opt-in. Do not transmit on install, scan, or receipt creation.
2. Hosted receipt registry that stores the minimum receipt representation.
3. Server-side signature verification and an immutable audit trail.
4. Repository policy and GitHub check aggregation.
5. Workspace roles, retention configuration, deletion, and export.
6. SSO only after more than one paying team names it as a procurement blocker.

The first paid promise is “show the evidence behind AI-assisted changes in one place.” It is not autonomous remediation, model evaluation, raw-session analytics, or a marketplace. Those are separate product decisions.

## Review cadence and stop rules

Review the scorecard every week while acquisition work is active. Review the commercial experiment after every five interviews. Stop or change direction when either condition is true:

* Ten qualified interviews fail to produce three paid-pilot commitments.
* The same evidence gap does not recur in at least five interviews.
* A requested cloud workflow requires raw transcript upload to be useful.

If a stop rule fires, publish the learning internally, retain the OSS work, and choose a different local-first workflow. Do not turn private histories into the product merely because a dashboard is easier to sell.

## External references

These sources support the mechanics of the measurement plan, not a forecast:

* GitHub, “Open Source Metrics,” accessed 2026-12-19: <https://opensource.guide/metrics/>.
* GitHub, “Viewing traffic to a repository,” accessed 2026-12-19: <https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository>.
* GitHub, “REST API endpoints for repository metrics,” accessed 2026-12-19: <https://docs.github.com/en/rest/metrics>.
