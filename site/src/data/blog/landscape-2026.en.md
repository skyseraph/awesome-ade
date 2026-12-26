This site collects 568 research papers and 270 open-source projects on agentic development environments. Numbers alone do not say what a field is doing, but read together they show where attention has gone. This post walks through the collection as synchronized on 24 December 2026: how it grew, what researchers study, what builders ship, and where the two do not meet.

Every figure is drawn from the collection itself, and most numbers can be checked with the filters on the lists.

## A field that bent upward in 2026

![A bar chart of papers per year, from 1 in 2021 to 309 in 2026|Research papers by year of first arXiv submission.](blog/papers-by-year.en.svg)

More than half of the papers, 309 of 568, appeared on arXiv in 2026, and 439 arrived in the last two years. The collection reaches back to 2021, when the Codex paper introduced [HumanEval](paper:2107.03374), and to 2023, when [SWE-bench](paper:2310.06770) turned real GitHub issues into a benchmark. Those two are still the most cited papers in the collection, with 17,200 and 3,758 citations.

The projects are younger still. Of the 270, 126 were created in 2026 and 105 in 2025; only 20 date from before 2024, and the oldest are editors: [VS Code](project:vscode) from 2015 and [Zed](project:zed) from 2021. 239 of the 270 repositories received a push after 1 October 2026.

Publication has not caught up with the preprints. 146 papers carry a venue label, meaning that an arXiv record or a project README names where the work was accepted. The other 422 are labelled as preprints, 266 of them from 2026 alone.

## What researchers study

![A bar chart of papers by ADE layer, led by Agent & harness with 180|Research papers by ADE layer. A paper can carry several layers.](blog/papers-by-layer.en.svg)

The [agent and its harness](papers/?layer=Agent%20%26%20harness) is the largest layer, with 180 papers, and it grew fastest: 112 of those papers are from 2026. [Evaluation & measurement](papers/?layer=Evaluation%20%26%20measurement) follows with 133. Together they take just over half of the field: 293 of the 568 papers sit in one of the two, so a slight majority either build an agent loop or measure one.

Three things stand out beneath the layer counts.

**Issue resolution is the task.** 96 papers target it, more than any other concrete task, against 72 for code generation and 22 each for project build and terminal operations. The benchmarks follow. [SWE-bench](paper:2310.06770) led to [SWE-Bench Pro](paper:2509.16941), [SWE-bench-Live](paper:2505.23419), [SWE-rebench](paper:2505.20411) and [Multi-SWE-bench](paper:2504.02605), each of which repairs a different weakness, and [DeepSWE](paper:2607.07946) and [Terminal-Bench](paper:2601.11868) move the measure toward long-horizon and terminal work.

**Agents mostly run alone.** 338 papers let the agent work autonomously. 35 involve a person interactively during a run and 25 keep a person supervising. The interactive papers are mostly empirical studies, 19 of the 35, and 24 of them appeared in 2025 or 2026; the recent benchmarks among them, [Ambig-SWE](paper:2502.13069), [HiL-Bench](paper:2604.09408) and [SWE-Interact](paper:2606.30573), all test whether an agent asks when it should.

**Feedback is uneven.** 109 papers let the agent see test results and 67 execution results, but 307 record no feedback signal at all. Learning is rarer still: 70 papers fine-tune a model and 51 accumulate experience across runs, while 450 are training-free.

Memory and skills drew 85 papers, 70 of them in 2026. [Voyager](paper:2305.16291) from 2023 remains the most cited of them with 5,103 citations, and the 2026 work treats a skill as an object to be optimized: [SkillOpt](paper:2605.23904) edits a skill document the way an optimizer edits weights, and [EvoSkill](paper:2603.02766) discovers new skills from execution failures.

Security & safety has 59 papers, 41 of them from 2026. The early work asked whether generated code is secure and whether assistants lead people to write less secure code ([Perry et al., CCS 2023](paper:2211.03622)). The recent work asks what an agent with a shell and a file system can be made to do: the [MCP Safety Audit](paper:2504.03767), [AdvCLI](paper:2510.06607) and [MalSkillBench](paper:2606.07131).

### What the evidence looks like

| Evidence | Papers |
| --- | --- |
| Public benchmark | 236 |
| New benchmark | 128 |
| Other or none | 112 |
| Repository mining | 63 |
| User study | 35 |
| Real-world deployment | 21 |

A paper can carry several kinds of evidence. Benchmarks dominate, and 110 papers contribute one, 60 of them in 2026. Repository mining has become a method of its own, with datasets of agent activity in the wild: [AIDev](paper:2602.09185) collects 932,791 pull requests from five agents, and [SWE-chat](paper:2604.20779) almost 18,000 coding-agent sessions. User studies and real deployments are few, 35 and 21. Most of the 21 describe systems running at companies: automated code review at Atlassian, Meta and ByteDance, a bug-reproduction agent and an evolutionary coding agent at Google, and a sandbox service at Amazon. [Breaking the Silence](paper:2312.08055) and [AI Agents That Matter](paper:2407.01502) both warn that benchmark scores are easier to obtain than to interpret.

## What builders ship

![A bar chart of projects by ADE layer, led by Surface with 55|Open-source projects by ADE layer. A project can span several layers.](blog/projects-by-layer.en.svg)

The project layers tell a different story. [Surfaces](projects/?layer=Surface) are the largest group, with 55 projects, ahead of [agent harnesses](projects/?layer=Agent%20harness) at 53 and [orchestrators](projects/?layer=Orchestrator) at 50. [Evaluation](projects/?layer=Evaluation), the second-largest paper layer, has 14 projects.

The harnesses are concentrated. [OpenCode](project:opencode), [Claude Code](project:claude-code), [Codex](project:codex), [Pi](project:pi) and [Gemini CLI](project:gemini-cli) each have more than 100,000 stars, and most other projects are built to work with them rather than to replace them. 148 projects name Claude Code among the agents they support, 119 Codex, 70 OpenCode, 59 Cursor, 45 GitHub Copilot and 44 Gemini CLI. 125 projects support two or more agents, and 12 are agent-agnostic.

The next three layers are [skills & methods](projects/?layer=Skills%20%26%20methods) with 46 projects, [toolkits](projects/?layer=Toolkit) with 41 and [review & quality](projects/?layer=Review%20%26%20quality) with 35. Each is a way to improve an agent without changing its harness: [superpowers](project:superpowers) is a development methodology made of skills, [gstack](project:gstack) and [security-audit-skill](project:security-audit-skill) add review and audit passes, and [chrome-devtools-mcp](project:chrome-devtools-mcp) and [playwright-mcp](project:playwright-mcp) give an agent a browser.

### The shape of a project

- **Packaging.** 136 projects ship a command-line tool, 74 a server or daemon, 70 an integration with an existing tool and 54 a library or SDK. 53 are desktop apps and 44 web interfaces.
- **Languages.** TypeScript 105, Python 66, Rust 37, Go 25, JavaScript 19.
- **Model access.** 85 projects sign in with a subscription and 81 accept an API key; 18 reach a first-party model and 14 local models.
- **Isolation.** 142 projects run one agent in one session. 27 use containers, 19 git worktrees and 14 microVMs or virtual machines, which matters most for the 50 orchestrators.
- **Where it runs.** 262 projects run on the developer's machine, 52 can be self-hosted and 39 offer a cloud service.
- **License.** 128 MIT, 89 Apache-2.0, 13 AGPL-3.0 and 3 GPL-3.0; 31 declare none.

## Where research and practice meet

The two collections overlap less than their size suggests. The [code graph](graph/code/) links 24 papers to 21 projects that host their official code, while 141 papers link a code repository at all, so most paper code lives in repositories that are not projects in their own right.

Three gaps show in the layer counts.

**Evaluation is studied far more than it is shipped.** 133 papers sit in the evaluation layer and 110 contribute a benchmark, but only 14 projects do evaluation, and nine of them grew out of a paper: [SWE-bench](project:swe-bench), [Terminal-Bench](project:terminal-bench-1), [Multi-SWE-bench](project:multi-swe-bench) and [DeepSWE](project:deep-swe) each have one. [Harbor](project:harbor), from the Terminal-Bench team, is the exception, a framework that runs many benchmarks rather than a benchmark of its own.

**Orchestration is shipped more than it is studied.** 50 projects are orchestrators and 39 papers sit in the orchestration layer, many of them about a team of role-playing agents inside one task. The orchestrators in the collection do something else: they run several copies of an existing agent on separate tasks. [claude-squad](project:claude-squad), [vibe-kanban](project:vibe-kanban) and [Orca](project:orca) each put one agent in one git worktree and leave review to the developer. Only four of the 50, among them [OpenHands](project:openhands), have a paper in the collection.

**Planning is a practice before it is a research topic.** 22 projects, among them [spec-kit](project:spec-kit) with 156,745 stars and [OpenSpec](project:openspec) with 77,726, turn a request into a specification before any code is written. 41 papers sit in the workflow & lifecycle layer, and only one of the 22 planning projects, [RPG-ZeroRepo](project:rpg-zerorepo), has a paper in the collection.

Security runs the other way. 59 papers study it and 35 projects sit in review & quality, but the two rarely describe the same system: the papers measure what goes wrong, and the projects ship guards such as [nono](project:nono) and [destructive-command-guard](project:destructive-command-guard). The standards that let tools interoperate, [MCP](project:modelcontextprotocol), the [Agent Client Protocol](project:agent-client-protocol), [Agent Skills](project:agentskills) and [AGENTS.md](project:agents-md), are four of the 19 protocol projects. For MCP, the research in this collection is three papers: the benchmarks [MCP-Bench](paper:2508.20453) and [MCP-Universe](paper:2508.14704), and the [MCP Safety Audit](paper:2504.03767).

## The citation picture

The [citation graph](graph/) holds 4,737 links between 556 of the 568 papers. The most cited papers are the older ones that defined a task or a framework: [HumanEval](paper:2107.03374) with 17,200 citations, [AutoGen](paper:2308.08155) with 5,444, [MetaGPT](paper:2308.00352) with 5,166, [Voyager](paper:2305.16291) with 5,103, [SWE-bench](paper:2310.06770) with 3,758 and [ChatDev](paper:2307.07924) with 3,208. Citation counts come from OpenAlex and lag behind arXiv by months, so papers from 2026 are undercounted.

## What to watch

- **Harness comparisons.** [HarnessTax](paper:2612.05657) finds that the harness moves cost more than success, and [Harness-Bench](paper:2605.27922) compares harness configurations across models under shared budgets. As models converge, such comparisons decide what a harness is worth.
- **Skills as the unit of improvement.** 70 memory and skills papers arrived in 2026, and skills are now optimized, distilled and audited as objects of their own.
- **Asking instead of guessing.** The interactive benchmarks reward an agent that notices what it does not know.
- **Records the agent cannot edit.** [Truthgate](paper:2611.23335) and [Hearsay](paper:2609.32495) both check an agent's claims against a record it cannot change. If agents keep grading themselves, the record becomes part of the environment.
