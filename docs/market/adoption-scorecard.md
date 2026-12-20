# Adoption scorecard

Status: active measurement log — created 2026-12-19. Owner: product.

This file records aggregate discovery data and voluntary demand evidence. It
does not contain local scan telemetry, transcript content, or personal data.
Definitions and decision rules live in `docs/specs/adoption-mrr.md`.

## How to add a row

Record the observation date, the source window, the exact source, the raw
number, and the decision. Do not convert package downloads, unique cloners,
page visitors, interviews, and paid workspaces into one funnel without an
explicit, consented join between those populations.

| Observation date | Metric | Window | Source | Result | Decision / note |
| :-- | :-- | :-- | :-- | --: | :-- |
| 2026-12-19 | npm package downloads | 2026-12-13 to 2026-12-19 | npm downloads API, `agentworth` | 270 | Discovery only. A download is not an install or activation. |
| 2026-12-19 | GitHub clone events | 2026-12-06 to 2026-12-19 | GitHub repository traffic API | 49 | Event count; repeat clones are possible. |
| 2026-12-19 | GitHub unique cloners | 2026-12-06 to 2026-12-19 | GitHub repository traffic API | 30 | Discovery only; do not divide by downloads. |
| 2026-12-19 | GitHub unique page views | 2026-12-06 to 2026-12-19 | GitHub repository traffic API | 0 | No useful page-view baseline in this window. |
| 2026-12-19 | GitHub stars | point-in-time | GitHub repository API | 3 | Visibility signal only. |
| 2026-12-19 | GitHub forks | point-in-time | GitHub repository API | 0 | Visibility signal only. |
| 2026-12-19 | Qualified buyer interviews | all time | Product interview log | 0 | Start 10 interviews; no hosted build yet. |
| 2026-12-19 | Paid-pilot commitments | all time | Product interview log | 0 | Need 3 before a hosted alpha. |
| 2026-12-19 | Paid workspaces | all time | Billing system | 0 | No billing system exists; MRR is $0. |

## Next collection date

Collect the same aggregate sources after seven days. Compare like with like:
the npm seven-day total with the next npm seven-day total, GitHub's trailing
14-day total with its next trailing 14-day total, and point-in-time repository
counters with their next observation. Add a dated note for any public launch,
release, article, or integration change during the compared window.

## Source commands

Run these from a checkout with the crew GitHub identity selected. They are
read-only.

```bash
gh api repos/unfoundbox-crew/agentworth/traffic/views --jq .
gh api repos/unfoundbox-crew/agentworth/traffic/clones --jq .
gh api repos/unfoundbox-crew/agentworth --jq '{stargazers_count, forks_count}'
curl --fail --silent https://api.npmjs.org/downloads/point/last-week/agentworth
```
