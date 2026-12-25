# QuorumVault agent research, 25 Dec 2026

## Zyrelyx rubric signals
Official page stresses autonomous multi agent orchestration, resilient tooling, state and orchestration, guardrails for failures, latency, rate limits and edge cases, real world leverage, and crisp technical proof with architecture docs and end to end walkthrough. Judges inspect codebase, live deployment, agent traces and demo.
Source: https://zyrelyx-global-ai-hackathon.devpost.com/

## Patterns from production multi agent finance
1. Orchestrator plus specialists, one choke point for policy, logging and approval.
2. Agents propose, deterministic policy layer disposes. Limits live in code on the action path, never only in a prompt.
3. Human approval on irreversible steps only, drawn by cost of a mistake.
4. Kill switch per agent and per account, checked on every action, reachable without a deploy.
5. Trace everything: inputs, tool calls, policy decision, approval, receipt, so one decision can be reconstructed.
6. Red team and evals as a gate: prompt injection, tool abuse, runaway loops, stale data.
7. Autonomy tiers: observe, propose, stage for signer approval. Executor stages and the human signer approves.
Sources:
https://appscale.blog/en/blog/multi-agent-orchestration-enterprise-finance-architecture
https://dev.to/mech_app_ai/how-amazon-treasury-wired-five-agents-together-with-a-human-veto-inside-bedrock-agentcores-e96
https://tickwire.io/blog/ai-agent-risk-controls/
https://tenetgraph.ai/top-10-controls-for-agentic-ai-in-financial-services
https://www.fiddler.ai/blog/govern-ai-agents-before-independent-operation
https://www.uipath.com/community-blog/community-news/agenthack-2026-winning-architectures
https://superset-reliable-enterprise.devpost.com/

## What changed in QuorumVault from this research
Agents page Agent control room: autonomy modes Observe, Propose, Stage for signer. Policy as code, seven checks, live score and verdict. Eight step agent trace with tool names, evidence and statuses, human signer step waiting, JSON export. Kill switch halts council run and staging, audit stays readable. Red team eval, six attacks with controls and verdicts. Engine functions evaluatePolicy, agentTrace, redTeam, POLICY. Tests 17 to 27, all passing.

## Internal review
Before: 17.5/20 recorded. After control room: 18/20 internal. Gains: orchestration proof, guardrails, trace, eval story for judges. Next gains: approved pool feeds after testnet rehearsal, WalletConnect relay QR once a Reown project ID is configured, re-recorded PC demo showing RainbowKit, dock pages, control room, chain proof and threat model, top model review round on the live link.
Internal score only, pending the next external review round.
