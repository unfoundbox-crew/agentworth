// Search-result metadata overrides, keyed by route.
//
// The <title> and meta description of a page are written for a search result,
// where Ahrefs Site Audit (and Google's snippet) cut a title past ~60
// characters and a description past ~160, and flag a description under ~70 as
// too short. Several pages took their description from the first paragraph of
// a spec, which is often a status note ("The command is agentworth
// loose-ends.") or a 180-character clamp that ends in an ellipsis.
//
// These overrides change only the <head>: the visible H1, lede and index-row
// descriptions still come from the source documents. A route with no entry
// keeps the title and description the prerenderer derives. Lengths are
// checked against the built HTML, not here.

export const SEO_TITLES = {
  '/': 'AgentWorth — receipts for AI coding agent sessions',
  '/docs/research/memory-landscape-2026-09/': 'Agent memory and harness integration, 2026-09-08',
  '/docs/research/quota-efficiency-handoff/': 'Quota efficiency and waste receipts — AgentWorth',
  '/docs/research/traces-and-open-models/': 'What agent traces contain, and open models — AgentWorth',
  '/docs/specs/cache-economics/': 'Cache economics: what returning cold costs — AgentWorth',
  '/docs/specs/context-composition/': 'Context composition: what fills the window — AgentWorth',
  '/docs/specs/evidence-check/': 'Evidence: the PR check, slice 1 — AgentWorth docs',
  '/docs/specs/home-latency/': 'Home latency: web deck vs terminal — AgentWorth docs',
  '/docs/specs/insights-proxy-naming/': 'Insights proxy naming: user_messages vs human_turns',
  '/docs/specs/suspect-commits/': 'Suspect commits spec — AgentWorth docs',
};

export const SEO_DESCRIPTIONS = {
  '/':
    'AgentWorth reads the session logs your AI coding agents leave on disk and turns every run into a receipt: tokens, cost, blunders, and what was verified.',
  '/archie/':
    'Archie, the AgentWorth mascot: the hound with the headlamp who reads your coding agents\' session logs. Try his kit and colourways, and see what he fetches.',
  '/blog/':
    'Notes from measuring our own coding agents. Every number has a spec or a pull request behind it, and where a measurement is narrow the post says how.',
  '/blog/the-cross-domain-map/':
    'Three tools each write down what happened but share no field to join on. A return path for Archie to ask: this task, on that machine, produced this output.',
  '/blog/the-effort-dial-we-cant-read/':
    'Is reasoning effort a behavioral control, not a share of the model? We check the claims against Anthropic\'s and OpenAI\'s docs, and what transcripts show.',
  '/blog/what-was-i-doing/':
    'An agent that starts cold or returns from a compaction burns thousands of tokens re-reading its past. session_wake answers its four questions.',
  '/blog/why-nobody-hands-an-agent-its-receipts/':
    'Every coding harness can resume a session. We read their docs to see what an agent actually gets back, and found two answers, both without evidence.',
  '/docs/':
    'AgentWorth documentation: guides, the generated CLI, API and MCP reference, the specs behind every feature, and the research memos that fed them.',
  '/docs/learn/asks/':
    'Every question in a session, matched to where its answer landed, so nothing gets re-asked because it scrolled past. agentworth asks and session_asks.',
  '/docs/learn/benchmarks/':
    'What one real index looks like when every session is graded: 2,960 sessions on one laptop, 34% cleared the evidence line. Kept here for reference.',
  '/docs/learn/the-loop/':
    'Archie stops reading the tape after the fact and starts hearing what happens while it happens, so it can answer what moved under you, and who moved it.',
  '/docs/reference/':
    'Every agentworth subcommand and flag, every local API route, and every MCP tool with its schema, generated from the code rather than written by hand.',
  '/docs/research/':
    'Research memos behind the AgentWorth specs. Every claim carries its source; unverified means no primary source was found, not that it is false.',
  '/docs/research/memory-landscape-2026-09/':
    'Research record for the memory spec: four survey lanes and four primary spot checks, fetched 2026-09-08, with every row naming its source.',
  '/docs/research/traces-and-open-models/':
    'What agent traces actually contain, by harness, and where open models buy more: a research memo where every claim carries its source.',
  '/docs/specs/':
    'Every AgentWorth feature was specified and measured before it was built. Design docs in docs/specs: the problem, the measurement, and what shipped.',
  '/docs/learn/getting-started/':
    'Install AgentWorth, index the agent logs already on your disk, and read the first three answers it gives you about your coding agent sessions.',
  '/docs/learn/the-outcome-ladder/':
    'Five rungs of evidence, from an agent saying done to CI proving it. Rung 3 and up need a captured exit code. How AgentWorth grades each session.',
  '/docs/specs/agent-bus/':
    'Any agent on the machine leaves a message for any other agent, and Archie delivers it at a moment that is neither too early nor too late, exactly once.',
  '/docs/specs/app-merge-p3-parity/':
    'The P3 parity cut of the app merge: the home deck archive phase, keeping apps/dashboard, and what must pass before P4 can flip the serve root.',
  '/docs/specs/app-merge/':
    'The durable home for the merge of apps/dashboard into apps/home: the phases, what each one changes, and what stays blocked until P3 dogfood is confirmed.',
  '/docs/specs/archie-bench/':
    'What the leaderboard shipped: the outcome ladder with API-equivalent spend below the evidence line, and cost per verified outcome by model or repo.',
  '/docs/specs/archie/':
    'The umbrella spec the other AgentWorth specs serve: every coding agent starts blank, and AgentWorth is what persists across all of them.',
  '/docs/specs/asks/':
    'A questions-to-answers index: in a long session, a question\'s answer lands many messages later, buried. agentworth asks pairs each with its answer.',
  '/docs/specs/beliefs/':
    'AgentWorth extracts what a session decided and verifies what it claims, but never checks if a stated fact is still true. A claim_check a session can call.',
  '/docs/specs/cache-economics/':
    'Session logs record what every turn paid to re-read its own history. This spec turns that into a number a developer can act on: the cost of returning cold.',
  '/docs/specs/cli-grammar/':
    'Thirty-two top-level commands is a list, not a grammar. The fix is noun-then-verb, so commands can be guessed from having used handoff, with completions.',
  '/docs/specs/codex-human-turns/':
    'Insights friction, day_hour and vocabulary read the human_turns table, filled from harness prompt histories. How Codex human turns are counted and labeled.',
  '/docs/specs/compaction-diff/':
    'How forgotten_context finds the decisions a compaction summary dropped, and the four things the build settled that this spec left open.',
  '/docs/specs/compaction/':
    'What compaction costs, measured on a real index of 612 sessions: summaries keep conclusions and lose reasons, and the full transcript stays on disk.',
  '/docs/specs/context-composition/':
    'What fills the context window before the work does: this document argues for measuring context composition, and sets out the grounds for the name.',
  '/docs/specs/done-gate/':
    'When an agent is about to stop and say done, a plugin asks AgentWorth what evidence the session left, and hands back the receipt if it is below the line.',
  '/docs/specs/dropped-commitments/':
    'An agent says it will do something and then does not. The intent was real, but the commitment stays in the transcript. How AgentWorth finds it.',
  '/docs/specs/efficiency-receipts/':
    'Four deterministic detectors over local transcripts, and a receipt per five-hour window saying which repeated work was provable and what came back.',
  '/docs/specs/evidence-check/':
    'A pre-push hook signs a Work Receipt as a git note; the AgentWorth / Evidence GitHub Action verifies it and re-derives what CI can see on the pull request.',
  '/docs/specs/extensions/':
    'AgentWorth does not become a coding harness. Archie reaches people as an extension inside the harnesses, shells, editors and pipelines they already run.',
  '/docs/specs/fleet-view/':
    'Nobody can look at AgentWorth and answer what is running right now, across everything on this machine. The fleet view spec sets out how to show it.',
  '/docs/specs/governor/':
    'Archie meters every live session from its own transcript, tells the model what it is doing wrong with the receipt attached, and can stop the next call.',
  '/docs/specs/handoff/':
    'The handoff written by the machine that did the work: under 60 lines, every claim carrying the session id it came from. The design as measured.',
  '/docs/specs/home/':
    'A local window where a founder runs 5 to 100 coding agents by setting directions and reading only what needs them. The home deck spec.',
  '/docs/specs/local-search/':
    'Local search over session transcripts: an embedding pipeline and agwt search already exist, and the spec orders what to ship before embeddings are needed.',
  '/docs/specs/loop/':
    'Archie becomes the return path: the harness tells it what an agent is about to do, Archie records what changed, and any agent can ask what moved under it.',
  '/docs/specs/loose-ends/':
    'agentworth loose-ends lists work that was started and not closed, such as a flag that was wrong and never re-run, with the session each came from.',
  '/docs/specs/market-autofix/':
    'A market map of observability tools that open pull requests: who initiates the PR and from what evidence, dated to what each cited page said on 2026-09-01.',
  '/docs/specs/mcp-server/':
    'The agentworth mcp server: read-only tools so the next session can ask what the last one did, instead of a hand-written handoff, across machines and repos.',
  '/docs/specs/memory/':
    'A fact outside the context window cannot be compacted away. Archie stores memory as typed rows with receipts, and markdown is a view rendered on demand.',
  '/docs/specs/spacepilot-loop/':
    'AgentWorth feeds SpacePilot\'s registry dream, and SpacePilot feeds AgentWorth\'s missing intelligence layer. A contract between two repos.',
  '/docs/specs/suspect-commits/':
    'Before you push, list which commits on this branch were written by a session that never proved anything, and hand the list to the agent, never a patch.',
  '/docs/specs/trajectory-scrubber/':
    'The trajectory scrubber draws a session\'s messages, model and tool calls as rows of ticks across the inspector, bucketed by the measured container width.',
  '/docs/specs/verified-outcome-rate/':
    'How AgentWorth measures the verified outcome rate, and why earlier rates over-counted: rung 3 was granted from the command string alone, with no exit code.',
};

/** The title and description a route ships, after overrides. */
export function seoFor(route, title, description) {
  return {
    title: SEO_TITLES[route] ?? title,
    description: SEO_DESCRIPTIONS[route] ?? description,
  };
}
