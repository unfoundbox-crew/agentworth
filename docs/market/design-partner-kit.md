# Design-partner kit

Status: draft outreach material — 2026-12-19. Owner: product.

This file prepares one-to-one outreach for the discovery gate in
`docs/specs/adoption-mrr.md`. It is not a public post, an automated campaign,
or permission to contact anyone.

## Who to contact

Contact a platform, developer-experience, security, or engineering leader at a
team that meets all three conditions:

1. The team uses AI coding agents in private repositories.
2. The person reviews or owns the quality process for AI-assisted changes.
3. The team has enough pull-request volume for one missed verification step to
   create a real review or incident cost.

Do not recruit people only because they can amplify a launch. The interview is
about a repeated evidence problem, not audience size.

## First message

Subject: evidence behind AI-assisted pull requests

> I am building AgentWorth, a local-first tool that reads the coding-agent
> histories already on a developer’s machine. I am researching one narrow
> question: when an AI-assisted change reaches review, can your team tell what
> was actually verified versus merely claimed?
>
> I am not asking you to install anything or send transcripts. Could I learn
> from a recent pull request in a 20-minute call? I will share the findings,
> and I will not use your name or repository details without written approval.

## Interview guide

Start with the participant’s current work. Do not demo the product first.

1. Tell me about the last AI-assisted pull request that required more review
   than expected.
2. What did the reviewer need to know about the authoring process?
3. Which proof was available in the pull request, CI system, or agent log?
4. What proof was missing, unclear, or hard to trust?
5. What did the team do instead? Who did the extra work, and how often does
   that happen?
6. Would a signed summary of local evidence help? What data would be unsafe to
   share even in a redacted summary?
7. What would need to be true for this to become part of pull-request review?
8. Who would own the budget and the rollout decision?

Record only the problem, role, current workaround, frequency, cost, privacy
constraint, and exact language the participant uses. Do not record prompts,
source code, credentials, or repository identifiers unless the participant
has explicitly approved that record.

## Concept shown after the interview

> AgentWorth / Evidence is a pull-request check backed by a small, signed Work
> Receipt. It distinguishes what CI re-verified, what the author’s machine
> attested, and what was only claimed. The receipt has hashes, enums, counts,
> and timestamps. It does not carry prompts, transcripts, file contents, or
> absolute paths. The core scan stays local.

Ask: “Would this replace a step in the workflow you just described? Which
step? What would make it unfit for your team?”

## Pilot ask

> We are selecting three design partners for a three-month pilot at $500 per
> workspace per month. The pilot includes weekly support and an agreed success
> measure. We will stop the pilot if the workflow does not save review time or
> improve confidence in AI-assisted changes. Would you be willing to make that
> decision by [date]?

Record a commitment only when the team names the workspace owner, the pilot
workflow, the success measure, the decision date, and the paid price. “Send me
updates” is not a commitment.

## Follow-up after an interview

Subject: AgentWorth evidence workflow — recap

> Thank you for the time. I heard that [role] needs [evidence] during
> [workflow], and today the team uses [workaround]. I will test whether a
> receipt-only pull-request check can replace that step without moving raw
> histories off developer machines.
>
> I will follow up by [date] with either a concrete pilot proposal or a note
> that the repeated problem was not strong enough to justify one.

Never add a participant to a mailing list from this conversation. Ask first.
