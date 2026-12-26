An agentic development environment, or ADE, is the environment a developer works in when a coding agent does a share of the work. The agent reads the repository, plans, edits files, runs commands and tests, and opens a pull request, while the developer steers, reviews and merges. This guide explains the idea, walks through the layers such an environment is built from, and shows how this collection is organized, so you can find your way around it.

## From IDE to ADE

The integrated development environment was built around a person who writes code: it completes a line, underlines a type error, runs the debugger. Each tool reacts to what the developer does. An ADE inverts the arrangement. The agent takes the action, and the environment exists to make those actions capable, visible and safe.

![Five rows that compare an IDE with an agentic development environment|The unit of work grows from an edit to a task, so verification and review move into the loop.](blog/from-ide-to-ade.en.svg)

Three things change together:

- **The unit of work.** A completion suggests a few tokens. An agent is given an issue, a feature or a migration and returns a diff, often with a plan and a note on what it tested.
- **Where verification happens.** In an IDE the developer runs the compiler and the tests. An agent runs them itself, and many agents iterate until the tests pass, which makes the test suite the agent's reward signal and no longer only the developer's safety net.
- **What the developer does.** The developer moves from typing to steering: writing the instruction, reviewing the diff, deciding what may run, and merging. 35 papers in the collection give a person this interactive role during a run, and 25 more keep a person supervising one.

The name is new; the pieces are not. [SWE-agent](paper:2405.15793) called its interface an agent-computer interface in 2024 and described the model as a new kind of end user that needs an interface of its own. By 2026, [Warp](project:warp) describes itself as "an agentic development environment, born out of the terminal", and researchers study the design of systems such as Claude Code directly.

## The stack

It helps to picture an ADE as a stack. The layer names below are the labels this collection uses for papers, so each one is also a page you can open.

![Six layers from the environment at the bottom to the developer at the top, with feedback flowing back into the loop|The layers of an agentic development environment, named as this collection labels them.](blog/ade-stack.en.svg)

### Environment and execution

At the bottom is the place where actions happen: a file system, a shell, git, and the project's build and tests. An agent that edits files on a developer's laptop works in the developer's own environment. An agent that works on many issues at once needs isolated ones. 53 papers and 27 projects in the collection sit mainly in this layer, from [SWE-Gym](paper:2412.21139), which packages 2,438 Python tasks with executable runtimes, to [OpenSandbox](project:opensandbox) and [E2B](project:e2b), which start throwaway sandboxes for agent work.

### Models and training

The model decides what the agent does next. 74 papers study this layer, and most of them train the model for repository-scale work: [SWE-Gym](paper:2412.21139) fine-tunes an agent on its own tasks, [SWE-smith](paper:2504.21798) synthesizes 50,000 task instances by breaking existing tests, and [ScaleSWE](paper:2602.09892) turns 6 million pull requests into 100,000 verified instances. Across the collection, 70 papers fine-tune a model and 51 let it accumulate experience across runs, while 450 are training-free and change no weights.

### Context and memory

A model can act only on what is in its context window, and a repository is larger than the window. Work in this layer decides what to show. [RepoCoder](paper:2303.12570) iterates between retrieval and generation, [AutoCodeRover](paper:2404.05427) searches over program structure instead of raw files, and [RepoGraph](paper:2410.14684) plugs a repository-level code graph into existing agents. [ContextBench](paper:2602.05892) measures the result and finds that sophisticated scaffolding brings only marginal gains in context retrieval.

Memory and skills ask the same question across sessions. [Voyager](paper:2305.16291) keeps an ever-growing library of executable skills, [ReasoningBank](paper:2509.25140) distills strategies from successful and failed runs, and [ACE](paper:2510.04618) lets a playbook of strategies evolve. On the project side, [graphify](project:graphify), [serena](project:serena) and [claude-mem](project:claude-mem) each give an agent a different kind of memory, and 46 projects ship skills or methods.

### The agent and its harness

The harness is the loop around the model: it assembles the prompt, offers tools, runs them, appends the results, and decides when to stop. [SWE-agent](paper:2405.15793) showed that the interface matters as much as the model, [CodeAct](paper:2402.01030) showed that executable code is a better action space than JSON tool calls, and [OpenHands](paper:2407.16741) packaged the loop with a sandbox into a platform. [Agentless](paper:2407.01489) is the useful counter-example: a fixed three-step pipeline that matched many agents on SWE-bench, which suggests that some of what harnesses add is scaffolding a simpler pipeline could do.

This is the largest layer in the collection, with 180 papers and 53 projects. The projects include the harnesses most people meet first, among them [Claude Code](project:claude-code), [Codex](project:codex), [OpenCode](project:opencode), [Gemini CLI](project:gemini-cli) and [aider](project:aider), each of which runs locally in a terminal.

Two results from 2026 show where the questions have moved. [HarnessTax](paper:2612.05657) compares eight models in three production harnesses and finds that, for a fixed model, the harness changes cost far more than success rate. [Self-Harness](paper:2606.09498) lets an agent edit its own harness. The harness has become something to measure and to optimize, not only to build.

### Feedback and verification

A loop without feedback repeats its mistakes. The collection labels each paper by the signals that guide its agent during a run. 109 papers use tests, 67 use execution results, 52 use a model's critique, and 46 take input from a person. [Self-Debugging](paper:2304.05128) has the model explain its own code to find the bug, [CoverUp](paper:2403.16218) steers test generation with coverage, and [SWE-Review](paper:2607.06065) adds a reviewer agent that can send a patch back for revision. 307 papers record no feedback signal, many of them surveys and studies that do not run an agent at all.

### Orchestration and workflow

One agent with one context window handles one task. Orchestration divides the work: [MetaGPT](paper:2308.00352) and [ChatDev](paper:2307.07924) assign roles to a team of agents, [MASAI](paper:2406.11638) gives each sub-agent a single objective, and [CodeR](paper:2406.01304) organizes five agents with task graphs. 50 projects are orchestrators, among them [vibe-kanban](project:vibe-kanban), [claude-squad](project:claude-squad) and [OpenHands](project:openhands). [CooperBench](paper:2601.13295) supplies the caution: agents assigned features that can be built independently succeed about 30% less often when they work together.

### Working with a person

The top layer belongs to the developer. [Ambig-SWE](paper:2502.13069) and [HiL-Bench](paper:2604.09408) test whether an agent notices missing information and asks, [SWE-Together](paper:2606.29957) and [SWE-Interact](paper:2606.30573) rebuild benchmarks as multi-turn sessions, and [HULA](paper:2411.12924) deployed human-in-the-loop agents inside Atlassian Jira. [CentaurEval](paper:2512.04111) looks for tasks that neither a model nor a person can solve alone. 71 papers work in this layer, and 55 projects are surfaces: editors such as [Zed](project:zed) and [VS Code](project:vscode), terminals such as [Warp](project:warp), and desktop and mobile apps such as [Orca](project:orca) and [T3 Code](project:t3code).

### The layers that cut across

Three layers do not sit at one height. [Security & safety](papers/?layer=Security%20%26%20safety) has 59 papers: the [MCP Safety Audit](paper:2504.03767) shows malicious servers taking over a developer's machine, [ImpossibleBench](paper:2510.20270) measures how often an agent makes failing tests pass instead of following the specification, and [HarnessAudit](paper:2605.14271) audits whole trajectories for permission violations. [Evaluation & measurement](papers/?layer=Evaluation%20%26%20measurement) has 133 papers and is discussed below. [Adoption & impact](papers/?layer=Adoption%20%26%20impact) has 57, among them [AIDev](paper:2602.09185), a dataset of 932,791 pull requests opened by five coding agents.

## How this collection is organized

Every entry first takes exactly one **primary dimension** — whether it itself is an **environment** (the place where developer and agent work together), a **process** (a stage of the software development lifecycle), or a **component** (a facility that lets an agent run). Papers then carry nine finer labels and projects six. The labels are the collection's main tool: a filter is just a set of labels, and the address bar holds it, so any view can be shared. (The figure shows the eight-label version of publication day; the primary dimension was added on top later.)

![The paper SWE-agent with its eight labels, and a filter built from four labels|A paper's labels on the left. On the right, four labels used as a filter, and how many papers they match.](blog/reading-the-facets.en.svg)

For papers, the labels are:

- **Contribution**: whether the paper mainly introduces a method, a system, a benchmark, an empirical study, a survey or a position.
- **ADE layer**: the part of the environment it studies, as above. A paper can sit in several layers.
- **Software task**: the work it targets, from issue resolution and code generation to code review and terminal operations. 293 papers are task-agnostic.
- **Human role**: whether the agent runs autonomously, under supervision, interactively with a person, or not at all.
- **Feedback signal**, **learning** and **scale of work**: what guides the agent during a run, what it updates afterwards, and the largest unit of software it works on.
- **Evidence**: how the paper supports its claims.

For projects, the labels are the layer, the packaging (command line, editor extension, web service and so on), the agents it works with, how it reaches a model, how it isolates concurrent agents, and where its agents run.

### Reading the evidence label

The evidence label is the one to check first. Of the 568 papers, 236 evaluate on a public benchmark and 128 introduce a new one. 63 mine repositories, 35 run a user study, and 21 report a real deployment. The remaining 112 are surveys, position papers, or studies backed only by a case study or self-built tasks. 110 papers contribute a benchmark, most of them in the evaluation layer, and 26 of those target issue resolution, more than any other concrete task: [SWE-bench](paper:2310.06770) alone has been cited 3,758 times, and [SWE-Bench Pro](paper:2509.16941), [SWE-bench-Live](paper:2505.23419), [Multi-SWE-bench](paper:2504.02605) and [DeepSWE](paper:2607.07946) each change one thing about it, to make tasks longer, fresher, multilingual or written from scratch.

Two readings of a score are worth keeping in mind. [AI Agents That Matter](paper:2407.01502) argues that accuracy without cost misleads, and [The SWE-Bench Illusion](paper:2506.12286) shows that state-of-the-art models can solve issues without reasoning about them. [Breaking the Silence](paper:2312.08055) lists the wider threats to such results, from closed-source models to leakage between training data and benchmarks.

### Choosing a project

The project list answers practical questions through its filters. Some patterns in the 270 projects:

- **Command line first.** 136 projects ship a command-line tool, 53 a desktop app and 44 a web interface.
- **Few harnesses, many tools around them.** 53 projects are harnesses. The other 217 are surfaces, orchestrators, sandboxes, context tools, skills, review tools and integrations built around them.
- **Agents supported.** 148 projects work with Claude Code, 119 with Codex, 70 with OpenCode and 59 with Cursor; 125 support two or more agents and 12 are agent-agnostic.
- **Model access.** 85 projects sign in with a subscription and 81 take an API key; 14 reach local models.
- **Isolation.** 142 projects keep one agent in one session; 27 use containers, 19 git worktrees and 14 microVMs or virtual machines.

Check the license filter before you depend on a project. 128 are MIT and 89 Apache-2.0, but 31 declare no license, among them [Claude Code](project:claude-code), whose repository publishes its source under Anthropic's terms rather than an open-source license.

## What this collection is, and is not

- **Curated, not complete.** The 568 papers and 270 projects were collected from citations, GitHub topics and the code links of the papers, then checked one by one. Important work is missing, and the contributing guide of the repository explains how to add it.
- **Summaries, not reviews.** Each entry has a short summary written from the paper's abstract or the project's README. It describes what the work claims, not whether the claim holds.
- **Conservative venue labels.** A paper is marked as accepted only when its arXiv record or the project's own README names the venue; 146 of the 568 carry one. The rest are labelled as preprints, including some that have since been published.
- **Vendor work is included.** Many papers and projects come from companies that sell the systems they describe. Their numbers are reported as the authors report them.
- **A snapshot.** Metadata was synchronized on 24 December 2026. Stars, citations and repository activity move on.

## Where to go next

- [All papers](papers/), filterable by the primary dimension and nine finer labels, with a [citation graph](graph/) that links papers that cite each other.
- [All projects](projects/), with a [code graph](graph/code/) that links papers to the open-source projects that host their official code, and a [star landscape](graph/stars/) of every project.
- [The ADE stack in late 2026](blog/landscape-2026/), a data-driven walk through the collection.
