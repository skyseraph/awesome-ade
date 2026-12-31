<div align="center">

<a href="https://skyseraph.github.io/awesome-ade/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/logo-dark.svg">
    <img src="assets/readme/logo.svg" alt="Awesome ADE — Agentic Development Environments" width="520">
  </picture>
</a>

<a href="https://skyseraph.github.io/awesome-ade/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/website-entry-dark.svg">
    <img src="assets/readme/website-entry.svg" alt="Explore the agentic development stack — browse papers, compare projects, and follow citations on the Awesome ADE website" width="100%">
  </picture>
</a>

</div>

## Start here

Awesome ADE collects **research papers and open-source projects for Agentic Development Environments (ADE)**: the successor of the IDE, where an AI agent plans, edits files, runs commands, manages git, and fixes failing tests while a developer steers, reviews, and merges.

<!-- BEGIN GENERATED COUNTS -->

**568 research papers · 349 open-source projects**

<!-- END GENERATED COUNTS -->

Every entry was read and summarized by hand, in English and Chinese, and labeled along the dimensions of a shared taxonomy. The website lets you combine those dimensions to find the work that matches your interests; this README lists everything along one of them.

| Looking for… | Start with… |
| :--- | :--- |
| Everything on one page | [All papers](PAPERS.md) and [All projects](PROJECTS.md) — every entry of the collection with its summary, each listed once. |
| An introduction to ADE | [Understanding ADE](https://skyseraph.github.io/awesome-ade/blog/understanding-ade/) — an illustrated guide, in English and Chinese. |
| A paper to build on | [Papers](https://skyseraph.github.io/awesome-ade/papers/) — filter by dimension, layer, software task, human role, feedback signal, learning, scale of work, and evidence. |
| A tool to try | [Projects](https://skyseraph.github.io/awesome-ade/projects/) — filter by dimension, layer, packaging, agents, model access, isolation, where it runs, license, language, and stars. |
| What the field looks like | [The ADE stack in late 2026](https://skyseraph.github.io/awesome-ade/blog/landscape-2026/) — a data-driven walk through the collection. |
| Connections between papers | [Citation graph](https://skyseraph.github.io/awesome-ade/graph/), [code graph](https://skyseraph.github.io/awesome-ade/graph/code/), and [project stars](https://skyseraph.github.io/awesome-ade/graph/stars/) — search for a node, zoom, and pan. |

## ADE map

Each list in this README is organized along **one dimension**: the **ADE layer**, the part of the agentic development environment that a paper studies or a project occupies. For every other dimension, visit the [Awesome ADE website](https://skyseraph.github.io/awesome-ade/), where filters combine.

**What does the work study?** The tree below follows the ADE layer dimension. The four groups are an informal way to orient yourself; the lists use the twelve layer labels themselves.

<a href="assets/readme/ade-map.svg">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/ade-map-dark.svg">
    <img src="assets/readme/ade-map.svg" alt="Left-to-right tree: the ADE layer splits into four groups. The agent covers Agent and harness, Orchestration, and Human-agent collaboration. What it knows covers Context and code intelligence, Memory and skills, and Model and training. Where it runs covers Environment and execution, Feedback and verification, and Security and safety. How it fits covers Workflow and lifecycle, Evaluation and measurement, and Adoption and impact. Each layer shows example papers and projects. Open the full-size map for a closer look." width="100%">
  </picture>
</a>

Papers: [Agent & harness](#agent--harness) · [Model & training](#model--training) · [Context & code intelligence](#context--code-intelligence) · [Memory & skills](#memory--skills) · [Environment & execution](#environment--execution) · [Feedback & verification](#feedback--verification) · [Human-agent collaboration](#human-agent-collaboration) · [Orchestration](#orchestration) · [Workflow & lifecycle](#workflow--lifecycle) · [Security & safety](#security--safety) · [Evaluation & measurement](#evaluation--measurement) · [Adoption & impact](#adoption--impact)

Projects: [Agent harness](#agent-harness) · [Orchestrator](#orchestrator) · [Surface](#surface) · [Isolation & runtime](#isolation--runtime) · [Context & memory](#context--memory) · [Skills & methods](#skills--methods) · [Planning & spec](#planning--spec) · [Review & quality](#review--quality) · [Workflow integration](#workflow-integration) · [Protocols & standards](#protocols--standards) · [Observability & cost](#observability--cost) · [Evaluation](#evaluation) · [Toolkit](#toolkit)

The tree shows examples from the collection. A paper or project can sit under several layers and then appears in each of them. Inclusion is decided by reading the paper or the repository, not by keyword matches.

<!-- BEGIN GENERATED CATALOG -->

## Papers

[Filter papers on the website →](https://skyseraph.github.io/awesome-ade/papers/)

Grouped by ADE layer and ordered by first publication on arXiv, newest first. A paper appears under every layer it studies. Conference labels reflect the venue recorded in the collection; unlabelled papers are arXiv preprints.

### Agent & harness

The loop that turns a model into a coding agent: prompts, tools, control flow, agent-computer interfaces, and agent roles.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [Harness Matters: Code Execution versus Analytical Tools for Agentic Root Cause Analysis](https://arxiv.org/abs/2612.24182) | 2026 | arXiv preprint |
| [HarnessTax: How Much Does the Harness Matter for Coding Agents?](https://arxiv.org/abs/2612.05657) | 2026 | arXiv preprint |
| [Can Coding-Agent Leaderboards Tell Whether a Harness Advantage Is Model-Specific? An Audit of Terminal-Bench and SWE-bench](https://arxiv.org/abs/2612.00693) | 2026 | Agent Evaluation Science Symposium 2026 |
| [Explicit authorization scope improves LLM-based permission checking in coding agents](https://arxiv.org/abs/2611.39420) | 2026 | AAAI 2027 Workshop |
| [TransHarness: From Benchmark Overfitting to Transferable Harness Evolution](https://arxiv.org/abs/2611.33757) | 2026 | arXiv preprint |
| [When Answering Is Administering: Permission Replies That Rewrite Coding-Agent Policy](https://arxiv.org/abs/2611.32195) | 2026 | arXiv preprint |
| [Beyond Prompts: Runtime Contracts for Coding Agents](https://arxiv.org/abs/2611.19549) | 2026 | arXiv preprint |
| [AgentTorrent: A Dataset of Context and Harness Engineering Artifacts on GitHub](https://arxiv.org/abs/2611.15436) | 2026 | arXiv preprint |
| [How Should Agents See Code? Rethinking Code Representations for Agentic Software Engineering](https://arxiv.org/abs/2611.07286) | 2026 | arXiv preprint |
| [Lessons Outlive Their Failures: A Case Study of Rules for AI Coding Agents](https://arxiv.org/abs/2610.32578) | 2026 | arXiv preprint |
| [From Approval to Abuse: Privilege Escalation Attacks on Harness-Protected Coding Agents](https://arxiv.org/abs/2610.22987) | 2026 | arXiv preprint |
| [Self-Evolving Coding Agents via Harness-Policy Optimization](https://arxiv.org/abs/2610.22791) | 2026 | arXiv preprint |
| [TokenEconomizer: Experience-Driven Black-Box Cost Control for Coding Agents](https://arxiv.org/abs/2610.22732) | 2026 | arXiv preprint |
| [Doc2Harness: Benchmarking LLMs on Long-Horizon Harness Engineering of Coding Agents](https://arxiv.org/abs/2610.20344) | 2026 | arXiv preprint |
| [What Coding Agents Leave Unsaid: Measuring Task-State Gaps Between Execution and Reports](https://arxiv.org/abs/2610.20003) | 2026 | arXiv preprint |
| [Harness^2: Recursive Agent Harnessing for an Open World](https://arxiv.org/abs/2610.14224) | 2026 | arXiv preprint |
| [Harness Engineering for Software Engineering via Modular Executable Dev-Primitives](https://arxiv.org/abs/2610.07832) | 2026 | arXiv preprint |
| [Stateless Language Agents: Scaling Long-Horizon Automated Research](https://arxiv.org/abs/2610.07625) | 2026 | arXiv preprint |
| [Fork-and-Flush: Escaping Idea Basins in Autoresearch Agents](https://arxiv.org/abs/2610.07447) | 2026 | arXiv preprint |
| [How Much of a Harness Does a Strong Agent Need for Autonomous ML Engineering?](https://arxiv.org/abs/2609.40303) | 2026 | arXiv preprint |
| [Beyond the Model: Demystifying Harness Effects in Software Engineering Agents](https://arxiv.org/abs/2609.32459) | 2026 | arXiv preprint |
| [Hearsay: Who Can Audit the Record a Deployed Agent Harness Writes?](https://arxiv.org/abs/2609.32495) | 2026 | arXiv preprint |
| [Harness-Zero: Harness Distillation via Agent-as-Harness](https://arxiv.org/abs/2609.24974) | 2026 | arXiv preprint |
| [RRSI: Regularized Recursive Self-Improvement of Agent Harnesses](https://arxiv.org/abs/2609.24972) | 2026 | arXiv preprint |
| [An Empirical Study of Harness Design for Coding Agents](https://arxiv.org/abs/2609.20804) | 2026 | arXiv preprint |
| [ModularRSI: Modular and Generalizable Recursive Harness Self-Improvement](https://arxiv.org/abs/2609.14857) | 2026 | arXiv preprint |
| [Authority Is Not a String: A Capability-Scoped Harness for Prompt-Injection-Resistant Coding Agents](https://arxiv.org/abs/2609.08371) | 2026 | arXiv preprint |
| [Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails](https://arxiv.org/abs/2609.09134) | 2026 | arXiv preprint |
| [Multi-Harness Reinforcement Learning for Coding Agents: Training Gains and Harness Dependence](https://arxiv.org/abs/2609.04518) | 2026 | arXiv preprint |
| [Harness-of-Harness: Multi-Day Autonomous Software Development with Continual Improvement](https://arxiv.org/abs/2609.01481) | 2026 | arXiv preprint |
| [EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses](https://arxiv.org/abs/2608.28363) | 2026 | arXiv preprint |
| [openJiuwen: Beyond Static Harnesses for Long-Horizon Coding Agents](https://arxiv.org/abs/2608.27969) | 2026 | arXiv preprint |
| [JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution](https://arxiv.org/abs/2608.25593) | 2026 | arXiv preprint |
| [Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses](https://arxiv.org/abs/2608.24876) | 2026 | arXiv preprint |
| [Prime Agent: A Self-Improving RLM Harness](https://arxiv.org/abs/2608.23552) | 2026 | arXiv preprint |
| [Generation of Web Apps with Agentic IDEs: An Empirical Assessment](https://arxiv.org/abs/2608.20903) | 2026 | arXiv preprint |
| [Terminal Agents: A Survey of AI Agents in Command-Line Environments](https://arxiv.org/abs/2608.20485) | 2026 | arXiv preprint |
| [LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents](https://arxiv.org/abs/2608.17393) | 2026 | arXiv preprint |
| [Evo-Harness: Context-to-Harness Skill Compilation for Self-Evolving Agents](https://arxiv.org/abs/2608.15071) | 2026 | EMNLP 2026 |
| [AgentRewind: Recoverable Execution for Long-Horizon LLM Agents](https://arxiv.org/abs/2608.14380) | 2026 | arXiv preprint |
| [Engineering Reliable Coding Agents: Evaluating and Operating the System Around the Model](https://arxiv.org/abs/2608.13867) | 2026 | arXiv preprint |
| [Harness-IF: Evaluating Instruction Following Across Instruction Surfaces in Coding Agents](https://arxiv.org/abs/2608.11727) | 2026 | arXiv preprint |
| [Why Does CLAUDE.md Keep Growing? Catastrophic Remembering in Agentic Coding](https://arxiv.org/abs/2608.11095) | 2026 | arXiv preprint |
| [Evo-Bench: Can Language Models Improve Agent Harness?](https://arxiv.org/abs/2608.09096) | 2026 | arXiv preprint |
| [HarnessSafe: Evaluating Safety Across Persistent Carriers in Agent Harnesses](https://arxiv.org/abs/2608.06984) | 2026 | arXiv preprint |
| [Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution](https://arxiv.org/abs/2608.07645) | 2026 | arXiv preprint |
| [HarnessOpt-Bench: Evaluating LLMs at Harness Optimization](https://arxiv.org/abs/2608.06301) | 2026 | arXiv preprint |
| [Scrouting: Cost-Aware Routing of Coding Agents by Scouting the Repository First](https://arxiv.org/abs/2608.04804) | 2026 | arXiv preprint |
| [Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories](https://arxiv.org/abs/2608.02276) | 2026 | arXiv preprint |
| [HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses](https://arxiv.org/abs/2608.01918) | 2026 | arXiv preprint |
| [DarwinX: Evolving Agent Harnesses Through Natural Selection](https://arxiv.org/abs/2608.07545) | 2026 | arXiv preprint |
| [Agentic Coding in the Wild: Characterizing GitHub Copilot Traces at Production Scale](https://arxiv.org/abs/2608.00101) | 2026 | arXiv preprint |
| [Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures](https://arxiv.org/abs/2607.28802) | 2026 | arXiv preprint |
| [Distributing Security Controls Through Harness Engineering](https://arxiv.org/abs/2607.25890) | 2026 | arXiv preprint |
| [Do Context Files Help Coding Agents? A Two-Agent Ablation Study on Real Repositories](https://arxiv.org/abs/2607.27250) | 2026 | REALM 2026 Workshop |
| [Co-Harness: Co-Evolving Harnesses and Model Weights for LLM Agents](https://arxiv.org/abs/2607.22688) | 2026 | arXiv preprint |
| [Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0](https://arxiv.org/abs/2607.14004) | 2026 | arXiv preprint |
| [Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents -- A Source-Code Study of Eleven Systems](https://arxiv.org/abs/2609.00006) | 2026 | arXiv preprint |
| [Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable](https://arxiv.org/abs/2607.13285) | 2026 | arXiv preprint |
| [Phantom Guardrails: When Self-Improving Agent Harnesses Fix Failures That Never Happened](https://arxiv.org/abs/2607.13083) | 2026 | arXiv preprint |
| [Failure is a Process: The Anatomy of CLI Coding Agent Trajectories](https://arxiv.org/abs/2607.09510) | 2026 | arXiv preprint |
| [From Prompts to Contracts: Harness Engineering for Auditable Enterprise LLM Agents](https://arxiv.org/abs/2607.08028) | 2026 | arXiv preprint |
| [Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality](https://arxiv.org/abs/2607.03691) | 2026 | arXiv preprint |
| [SWE-Router: Routing in Multi-turn Agentic Software Engineering Tasks](https://arxiv.org/abs/2607.00053) | 2026 | ICML 2026 DL4C Workshop |
| [A Deterministic Control Plane for LLM Coding Agents](https://arxiv.org/abs/2606.26924) | 2026 | arXiv preprint |
| [The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators](https://arxiv.org/abs/2606.26294) | 2026 | arXiv preprint |
| [Code Isn't Memory: A Structural Codebase Index Inside a Coding Agent](https://arxiv.org/abs/2606.22417) | 2026 | arXiv preprint |
| [Position: Coding Benchmarks Are Misaligned with Agentic Software Engineering](https://arxiv.org/abs/2606.17799) | 2026 | arXiv preprint |
| [Configuration Smells in AGENTS.md Files: Common Mistakes in Configuring Coding Agents](https://arxiv.org/abs/2606.15828) | 2026 | SCAM 2026 |
| [From Question Answering to Task Completion: A Survey on Agent System and Harness Design](https://arxiv.org/abs/2606.20683) | 2026 | arXiv preprint |
| [HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry](https://arxiv.org/abs/2606.14249) | 2026 | arXiv preprint |
| [Self-Harness: Harnesses That Improve Themselves](https://arxiv.org/abs/2606.09498) | 2026 | arXiv preprint |
| [The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation](https://arxiv.org/abs/2607.22585) | 2026 | arXiv preprint |
| [What makes a harness a harness: necessary and sufficient conditions for an agent harness](https://arxiv.org/abs/2606.10106) | 2026 | arXiv preprint |
| [Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference](https://arxiv.org/abs/2606.05922) | 2026 | EMNLP 2026 Findings |
| [What Breaks When LLMs Code? Characterizing Operational Safety Failures of Agentic Code Assistants](https://arxiv.org/abs/2605.30777) | 2026 | ASE 2026 |
| [Scaling Laws for Agent Harnesses via Effective Feedback Compute](https://arxiv.org/abs/2605.29682) | 2026 | arXiv preprint |
| [Harness-Bench: Evaluating Agent Harnesses across Models and Realistic Workflows](https://arxiv.org/abs/2605.27922) | 2026 | arXiv preprint |
| [TrajAudit: Automated Failure Diagnosis for Agentic Coding Systems](https://arxiv.org/abs/2605.26563) | 2026 | arXiv preprint |
| [From Model Scaling to System Scaling: Scaling the Harness in Agentic AI](https://arxiv.org/abs/2605.26112) | 2026 | arXiv preprint |
| [DemoEvolve: Demonstration-Guided Harness Evolution under Sparse Feedback](https://arxiv.org/abs/2605.24539) | 2026 | arXiv preprint |
| [Polar: Agentic RL on Any Harness at Scale](https://arxiv.org/abs/2605.24220) | 2026 | arXiv preprint |
| [Code as Agent Harness](https://arxiv.org/abs/2605.18747) | 2026 | arXiv preprint |
| [Auditing Agent Harness Safety](https://arxiv.org/abs/2605.14271) | 2026 | arXiv preprint |
| [Is Grep All You Need? How Agent Harnesses Reshape Agentic Search](https://arxiv.org/abs/2605.15184) | 2026 | arXiv preprint |
| [AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents](https://arxiv.org/abs/2605.13357) | 2026 | arXiv preprint |
| [Effective Harness Engineering for Algorithm Discovery with Coding Agents](https://arxiv.org/abs/2605.15221) | 2026 | arXiv preprint |
| [Continual Harness: Online Adaptation for Self-Improving Foundation Agents](https://arxiv.org/abs/2605.09998) | 2026 | arXiv preprint |
| [Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses](https://arxiv.org/abs/2604.25850) | 2026 | arXiv preprint |
| [AEL: Evolving Agent Harness in Open-Ended Environments](https://arxiv.org/abs/2604.21725) | 2026 | EMNLP 2026 Findings |
| [HARBOR: Automated Harness Optimization](https://arxiv.org/abs/2604.20938) | 2026 | arXiv preprint |
| [Architectural Design Decisions in AI Agent Harnesses](https://arxiv.org/abs/2604.18071) | 2026 | arXiv preprint |
| [Scaling Test-Time Compute for Agentic Coding](https://arxiv.org/abs/2604.16529) | 2026 | arXiv preprint |
| [Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems](https://arxiv.org/abs/2604.14228) | 2026 | arXiv preprint |
| [CodeTracer: Towards Traceable Agent States](https://arxiv.org/abs/2604.11641) | 2026 | arXiv preprint |
| [Guardrails Beat Guidance: A Large-Scale Study of Rules, Skills, and Persistent Configuration for Coding Agents](https://arxiv.org/abs/2604.11088) | 2026 | arXiv preprint |
| [SWE-Shepherd: Advancing PRMs for Reinforcing Code Agents](https://arxiv.org/abs/2604.10493) | 2026 | arXiv preprint |
| [Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering](https://arxiv.org/abs/2604.08224) | 2026 | arXiv preprint |
| [Measuring the Permission Gate: A Stress-Test Evaluation of Claude Code's Auto Mode](https://arxiv.org/abs/2604.04978) | 2026 | arXiv preprint |
| [Inside the Scaffold: A Source-Code Taxonomy of Coding Agent Architectures](https://arxiv.org/abs/2604.03515) | 2026 | arXiv preprint |
| [Meta-Harness: End-to-End Optimization of Model Harnesses](https://arxiv.org/abs/2603.28052) | 2026 | arXiv preprint |
| [Ask or Assume? Uncertainty-Aware Clarification-Seeking in Coding Agents](https://arxiv.org/abs/2603.26233) | 2026 | EMNLP 2026 |
| [Natural-Language Agent Harnesses](https://arxiv.org/abs/2603.25723) | 2026 | arXiv preprint |
| [Composer 2 Technical Report](https://arxiv.org/abs/2603.24477) | 2026 | arXiv preprint |
| [Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned](https://arxiv.org/abs/2603.05344) | 2026 | arXiv preprint |
| [Wink: Recovering from Misbehaviors in Coding Agents](https://arxiv.org/abs/2602.17037) | 2026 | arXiv preprint |
| [SWE-Master: Unleashing the Potential of Software Engineering Agents via Post-Training](https://arxiv.org/abs/2602.03411) | 2026 | arXiv preprint |
| [IDE-Bench: Evaluating Large Language Models as IDE Agents on Real-World Software Engineering Tasks](https://arxiv.org/abs/2601.20886) | 2026 | arXiv preprint |
| [SWE-Pruner: Self-Adaptive Context Pruning for Coding Agents](https://arxiv.org/abs/2601.16746) | 2026 | arXiv preprint |
| [Advances and Frontiers of LLM-based Issue Resolution in Software Engineering: A Comprehensive Survey](https://arxiv.org/abs/2601.11655) | 2026 | arXiv preprint |
| [OctoBench: Benchmarking Scaffold-Aware Instruction Following in Repository-Grounded Agentic Coding](https://arxiv.org/abs/2601.10343) | 2026 | arXiv preprint |
| [RovoDev Code Reviewer: A Large-Scale Online Evaluation of LLM-based Code Review Automation at Atlassian](https://arxiv.org/abs/2601.01129) | 2026 | ICSE 2026 SEIP |
| [Context as a Tool: Context Management for Long-Horizon SWE-Agents](https://arxiv.org/abs/2512.22087) | 2025 | arXiv preprint |
| [Agentic Software Issue Resolution with Large Language Models: A Survey](https://arxiv.org/abs/2512.22256) | 2025 | arXiv preprint |
| [Toward Training Superintelligent Software Agents through Self-Play SWE-RL](https://arxiv.org/abs/2512.18552) | 2025 | ICML 2026 |
| [DeepCode: Open Agentic Coding](https://arxiv.org/abs/2512.07921) | 2025 | arXiv preprint |
| [Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly?](https://arxiv.org/abs/2511.13646) | 2025 | arXiv preprint |
| [Decoding the Configuration of AI Coding Agents: Insights from Claude Code Projects](https://arxiv.org/abs/2511.09268) | 2025 | AGENT 2026 Workshop |
| [The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents](https://arxiv.org/abs/2511.03690) | 2025 | MLSys 2026 |
| [Understanding Code Agent Behaviour: An Empirical Study of Success and Failure Trajectories](https://arxiv.org/abs/2511.00197) | 2025 | arXiv preprint |
| [Huxley-Gödel Machine: Human-Level Coding Agent Development by an Approximation of the Optimal Self-Improving Machine](https://arxiv.org/abs/2510.21614) | 2025 | arXiv preprint |
| [ReasoningBank: Scaling Agent Self-Evolving with Reasoning Memory](https://arxiv.org/abs/2509.25140) | 2025 | ICLR 2026 |
| [Kimi-Dev: Agentless Training as Skill Prior for SWE-Agents](https://arxiv.org/abs/2509.23045) | 2025 | arXiv preprint |
| [WebGen-Agent: Enhancing Interactive Website Generation with Multi-Level Feedback and Step-Level Reinforcement Learning](https://arxiv.org/abs/2509.22644) | 2025 | arXiv preprint |
| [ShinkaEvolve: Towards Open-Ended And Sample-Efficient Program Evolution](https://arxiv.org/abs/2509.19349) | 2025 | arXiv preprint |
| [Red-Teaming Coding Agents from a Tool-Invocation Perspective: An Empirical Security Assessment](https://arxiv.org/abs/2509.05755) | 2025 | arXiv preprint |
| [When Agents go Astray: Course-Correcting SWE Agents with PRMs](https://arxiv.org/abs/2509.02360) | 2025 | arXiv preprint |
| [The Complexity Trap: Simple Observation Masking Is as Efficient as LLM Summarization for Agent Context Management](https://arxiv.org/abs/2508.21433) | 2025 | NeurIPS 2025 DL4C Workshop |
| [A Survey on Code Generation with LLM-based Agents](https://arxiv.org/abs/2508.00083) | 2025 | arXiv preprint |
| [SWE-Exp: Experience-Driven Software Issue Resolution](https://arxiv.org/abs/2507.23361) | 2025 | arXiv preprint |
| [Trae Agent: An LLM-based Agent for Software Engineering with Test-time Scaling](https://arxiv.org/abs/2507.23370) | 2025 | arXiv preprint |
| [When Developer Aid Becomes Security Debt: A Systematic Analysis of Insecure Behaviors in LLM Coding Agents](https://arxiv.org/abs/2507.09329) | 2025 | arXiv preprint |
| [Agent KB: Leveraging Cross-Domain Experience for Agentic Problem Solving](https://arxiv.org/abs/2507.06229) | 2025 | arXiv preprint |
| [Understanding Software Engineering Agents: A Study of Thought-Action-Result Trajectories](https://arxiv.org/abs/2506.18824) | 2025 | ASE 2025 |
| [AlphaEvolve: A coding agent for scientific and algorithmic discovery](https://arxiv.org/abs/2506.13131) | 2025 | arXiv preprint |
| [Agent-RLVR: Training Software Engineering Agents via Guidance and Environment Rewards](https://arxiv.org/abs/2506.11425) | 2025 | arXiv preprint |
| [SWE-Dev: Building Software Engineering Agents with Training and Inference Scaling](https://arxiv.org/abs/2506.07636) | 2025 | ACL 2025 Findings |
| [Darwin Godel Machine: Open-Ended Evolution of Self-Improving Agents](https://arxiv.org/abs/2505.22954) | 2025 | arXiv preprint |
| [Satori-SWE: Evolutionary Test-Time Scaling for Sample-Efficient Software Engineering](https://arxiv.org/abs/2505.23604) | 2025 | arXiv preprint |
| [RepoMaster: Autonomous Exploration and Understanding of GitHub Repositories for Complex Task Solving](https://arxiv.org/abs/2505.21577) | 2025 | arXiv preprint |
| [Vibe Coding vs. Agentic Coding: Fundamentals and Practical Implications of Agentic AI](https://arxiv.org/abs/2505.19443) | 2025 | arXiv preprint |
| [Thinking Longer, Not Larger: Enhancing Software Engineering Agents via Scaling Test-Time Compute](https://arxiv.org/abs/2503.23803) | 2025 | arXiv preprint |
| [LocAgent: Graph-Guided LLM Agents for Code Localization](https://arxiv.org/abs/2503.09089) | 2025 | arXiv preprint |
| [S&#42;: Test Time Scaling for Code Generation](https://arxiv.org/abs/2502.14382) | 2025 | arXiv preprint |
| [AIDE: AI-Driven Exploration in the Space of Code](https://arxiv.org/abs/2502.13138) | 2025 | arXiv preprint |
| [RepoAudit: An Autonomous LLM-Agent for Repository-Level Code Auditing](https://arxiv.org/abs/2501.18160) | 2025 | arXiv preprint |
| [CodeMonkeys: Scaling Test-Time Compute for Software Engineering](https://arxiv.org/abs/2501.14723) | 2025 | arXiv preprint |
| [AgentOps: Enabling Observability of LLM Agents](https://arxiv.org/abs/2411.05285) | 2024 | arXiv preprint |
| [Lingma SWE-GPT: An Open Development-Process-Centric Language Model for Automated Software Improvement](https://arxiv.org/abs/2411.00622) | 2024 | arXiv preprint |
| [SWE-Search: Enhancing Software Agents with Monte Carlo Tree Search and Iterative Refinement](https://arxiv.org/abs/2410.20285) | 2024 | arXiv preprint |
| [Agent-as-a-Judge: Evaluate Agents with Agents](https://arxiv.org/abs/2410.10934) | 2024 | arXiv preprint |
| [RepoGraph: Enhancing AI Software Engineering with Repository-level Code Graph](https://arxiv.org/abs/2410.14684) | 2024 | ICLR 2025 |
| [Agents in Software Engineering: Survey, Landscape, and Vision](https://arxiv.org/abs/2409.09030) | 2024 | arXiv preprint |
| [HyperAgent: Generalist Software Engineering Agents to Solve Coding Tasks at Scale](https://arxiv.org/abs/2409.16299) | 2024 | arXiv preprint |
| [Planning In Natural Language Improves LLM Search For Code Generation](https://arxiv.org/abs/2409.03733) | 2024 | arXiv preprint |
| [Large Language Model-Based Agents for Software Engineering: A Survey](https://arxiv.org/abs/2409.02977) | 2024 | ACM TOSEM |
| [MarsCode Agent: AI-native Automated Bug Fixing](https://arxiv.org/abs/2409.00899) | 2024 | arXiv preprint |
| [From LLMs to LLM-based Agents for Software Engineering: A Survey of Current, Challenges and Future](https://arxiv.org/abs/2408.02479) | 2024 | arXiv preprint |
| [SpecRover: Code Intent Extraction via LLMs](https://arxiv.org/abs/2408.02232) | 2024 | ICSE 2025 |
| [Large Language Monkeys: Scaling Inference Compute with Repeated Sampling](https://arxiv.org/abs/2407.21787) | 2024 | arXiv preprint |
| [ThinkRepair: Self-Directed Automated Program Repair](https://arxiv.org/abs/2407.20898) | 2024 | ISSTA 2024 |
| [OpenHands: An Open Platform for AI Software Developers as Generalist Agents](https://arxiv.org/abs/2407.16741) | 2024 | ICLR 2025 |
| [MASAI: Modular Architecture for Software-engineering AI Agents](https://arxiv.org/abs/2406.11638) | 2024 | arXiv preprint |
| [Alibaba LingmaAgent: Improving Automated Issue Resolution via Comprehensive Repository Exploration](https://arxiv.org/abs/2406.01422) | 2024 | arXiv preprint |
| [CodeR: Issue Resolving with Multi-Agent and Task Graphs](https://arxiv.org/abs/2406.01304) | 2024 | arXiv preprint |
| [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793) | 2024 | arXiv preprint |
| [UniDebugger: Hierarchical Multi-Agent Framework for Unified Software Debugging](https://arxiv.org/abs/2404.17153) | 2024 | EMNLP 2025 |
| [AutoCodeRover: Autonomous Program Improvement](https://arxiv.org/abs/2404.05427) | 2024 | ISSTA 2024 |
| [RepairAgent: An Autonomous, LLM-Based Agent for Program Repair](https://arxiv.org/abs/2403.17134) | 2024 | arXiv preprint |
| [AutoDev: Automated AI-Driven Development](https://arxiv.org/abs/2403.08299) | 2024 | arXiv preprint |
| [RepoAgent: An LLM-Powered Open-Source Framework for Repository-level Code Documentation Generation](https://arxiv.org/abs/2402.16667) | 2024 | arXiv preprint |
| [CodeAgent: Autonomous Communicative Agents for Code Review](https://arxiv.org/abs/2402.02172) | 2024 | arXiv preprint |
| [Executable Code Actions Elicit Better LLM Agents](https://arxiv.org/abs/2402.01030) | 2024 | ICML 2024 |
| [CodeAgent: Enhancing Code Generation with Tool-Integrated Agent Systems for Real-World Repo-level Coding Challenges](https://arxiv.org/abs/2401.07339) | 2024 | ACL 2024 |
| [CodePlan: Repository-level Coding using LLMs and Planning](https://arxiv.org/abs/2309.12499) | 2023 | arXiv preprint |
| [SelfEvolve: A Code Evolution Framework via Large Language Models](https://arxiv.org/abs/2306.02907) | 2023 | arXiv preprint |
| [Keep the Conversation Going: Fixing 162 out of 337 bugs for $0.42 each using ChatGPT](https://arxiv.org/abs/2304.00385) | 2023 | ISSTA 2024 |
| [The Programmer's Assistant: Conversational Interaction with a Large Language Model for Software Development](https://arxiv.org/abs/2302.07080) | 2023 | IUI 2023 |
| [Conversational Automated Program Repair](https://arxiv.org/abs/2301.13246) | 2023 | arXiv preprint |
| [AI-driven Development Is Here: Should You Worry?](https://arxiv.org/abs/2204.07560) | 2022 | IEEE Software 2022 |

### Model & training

Model weights and training data: fine-tuning, reinforcement learning, synthetic training tasks, and models specialized for software engineering.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [Sandman: A Sandbox Service for Production Agentic Reinforcement Learning](https://arxiv.org/abs/2610.39711) | 2026 | arXiv preprint |
| [Arctic-SWE: Revisiting the Long Horizon Agent Training by Modeling-System Co-Design](https://arxiv.org/abs/2610.24914) | 2026 | arXiv preprint |
| [Self-Evolving Coding Agents via Harness-Policy Optimization](https://arxiv.org/abs/2610.22791) | 2026 | arXiv preprint |
| [Scaling Agentic Data for Long-Horizon Terminal Intelligence](https://arxiv.org/abs/2610.13166) | 2026 | arXiv preprint |
| [AutoCompact: Learning When to Compact Context in Long-Horizon Coding Agents](https://arxiv.org/abs/2610.02163) | 2026 | arXiv preprint |
| [Counterfactual Rollout Replay: Forkable Environments as Free Process Rewards for Software Engineering Agents](https://arxiv.org/abs/2609.33875) | 2026 | NeurIPS 2026 |
| [Harness-Zero: Harness Distillation via Agent-as-Harness](https://arxiv.org/abs/2609.24974) | 2026 | arXiv preprint |
| [Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails](https://arxiv.org/abs/2609.09134) | 2026 | arXiv preprint |
| [Environment Evolution for Terminal Agents](https://arxiv.org/abs/2609.04128) | 2026 | arXiv preprint |
| [Multi-Harness Reinforcement Learning for Coding Agents: Training Gains and Harness Dependence](https://arxiv.org/abs/2609.04518) | 2026 | arXiv preprint |
| [JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution](https://arxiv.org/abs/2608.25593) | 2026 | arXiv preprint |
| [LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents](https://arxiv.org/abs/2608.17393) | 2026 | arXiv preprint |
| [Scrouting: Cost-Aware Routing of Coding Agents by Scouting the Repository First](https://arxiv.org/abs/2608.04804) | 2026 | arXiv preprint |
| [Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories](https://arxiv.org/abs/2608.02276) | 2026 | arXiv preprint |
| [Co-Harness: Co-Evolving Harnesses and Model Weights for LLM Agents](https://arxiv.org/abs/2607.22688) | 2026 | arXiv preprint |
| [Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0](https://arxiv.org/abs/2607.14004) | 2026 | arXiv preprint |
| [SETA: Scaling Environments for Terminal Agents](https://arxiv.org/abs/2607.10891) | 2026 | arXiv preprint |
| [CoACT: Action-Preserving Observation Compression for Coding Agents](https://arxiv.org/abs/2607.02911) | 2026 | arXiv preprint |
| [The Rollout Infrastructure Tax in Coding-Agent Reinforcement Learning](https://arxiv.org/abs/2607.01415) | 2026 | arXiv preprint |
| [SWE-Router: Routing in Multi-turn Agentic Software Engineering Tasks](https://arxiv.org/abs/2607.00053) | 2026 | ICML 2026 DL4C Workshop |
| [Dockerless: Environment-Free Program Verifier for Coding Agents](https://arxiv.org/abs/2606.28436) | 2026 | arXiv preprint |
| [SWE-MeM: Learning Adaptive Memory Management for Long-Horizon Coding Agents](https://arxiv.org/abs/2606.28434) | 2026 | arXiv preprint |
| [The Verification Horizon: No Silver Bullet for Coding Agent Rewards](https://arxiv.org/abs/2606.26300) | 2026 | arXiv preprint |
| [Tmax: A simple recipe for terminal agents](https://arxiv.org/abs/2606.23321) | 2026 | arXiv preprint |
| [Socratic-SWE: Self-Evolving Coding Agents via Trace-Derived Agent Skills](https://arxiv.org/abs/2606.07412) | 2026 | arXiv preprint |
| [From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws](https://arxiv.org/abs/2606.06324) | 2026 | arXiv preprint |
| [Polar: Agentic RL on Any Harness at Scale](https://arxiv.org/abs/2605.24220) | 2026 | arXiv preprint |
| [SkillOS: Learning Skill Curation for Self-Evolving Agents](https://arxiv.org/abs/2605.06614) | 2026 | arXiv preprint |
| [SWE-Shepherd: Advancing PRMs for Reinforcing Code Agents](https://arxiv.org/abs/2604.10493) | 2026 | arXiv preprint |
| [Compressing Code Context for LLM-based Issue Resolution](https://arxiv.org/abs/2603.28119) | 2026 | arXiv preprint |
| [Composer 2 Technical Report](https://arxiv.org/abs/2603.24477) | 2026 | arXiv preprint |
| [daVinci-Env: Open SWE Environment Synthesis at Scale](https://arxiv.org/abs/2603.13023) | 2026 | arXiv preprint |
| [Qwen3-Coder-Next Technical Report](https://arxiv.org/abs/2603.00729) | 2026 | arXiv preprint |
| [GLM-5: from Vibe Coding to Agentic Engineering](https://arxiv.org/abs/2602.15763) | 2026 | arXiv preprint |
| [CLI-Gym: Scalable CLI Task Generation via Agentic Environment Inversion](https://arxiv.org/abs/2602.10999) | 2026 | arXiv preprint |
| [Immersion in the GitHub Universe: Scaling Coding Agents to Mastery](https://arxiv.org/abs/2602.09892) | 2026 | arXiv preprint |
| [SWE-Master: Unleashing the Potential of Software Engineering Agents via Post-Training](https://arxiv.org/abs/2602.03411) | 2026 | arXiv preprint |
| [SWE-World: Building Software Engineering Agents in Docker-Free Environments](https://arxiv.org/abs/2602.03419) | 2026 | arXiv preprint |
| [SWE-Universe: Scale Real-World Verifiable Environments to Millions](https://arxiv.org/abs/2602.02361) | 2026 | arXiv preprint |
| [daVinci-Dev: Agent-native Mid-training for Software Engineering](https://arxiv.org/abs/2601.18418) | 2026 | arXiv preprint |
| [Endless Terminals: Scaling RL Environments for Terminal Agents](https://arxiv.org/abs/2601.16443) | 2026 | arXiv preprint |
| [SWE-RM: Execution-free Feedback For Software Engineering Agents](https://arxiv.org/abs/2512.21919) | 2025 | arXiv preprint |
| [Toward Training Superintelligent Software Agents through Self-Play SWE-RL](https://arxiv.org/abs/2512.18552) | 2025 | ICML 2026 |
| [Training Versatile Coding Agents in Synthetic Environments](https://arxiv.org/abs/2512.12216) | 2025 | arXiv preprint |
| [BugPilot: Complex Bug Generation for Efficient Learning of SWE Skills](https://arxiv.org/abs/2510.19898) | 2025 | arXiv preprint |
| [Kimi-Dev: Agentless Training as Skill Prior for SWE-Agents](https://arxiv.org/abs/2509.23045) | 2025 | arXiv preprint |
| [GLM-4.5: Agentic, Reasoning, and Coding (ARC) Foundation Models](https://arxiv.org/abs/2508.06471) | 2025 | arXiv preprint |
| [Agent-RLVR: Training Software Engineering Agents via Guidance and Environment Rewards](https://arxiv.org/abs/2506.11425) | 2025 | arXiv preprint |
| [ReVeal: Self-Evolving Code Agents via Reliable Self-Verification](https://arxiv.org/abs/2506.11442) | 2025 | arXiv preprint |
| [SWE-Dev: Building Software Engineering Agents with Training and Inference Scaling](https://arxiv.org/abs/2506.07636) | 2025 | ACL 2025 Findings |
| [Co-Evolving LLM Coder and Unit Tester via Reinforcement Learning](https://arxiv.org/abs/2506.03136) | 2025 | NeurIPS 2025 |
| [Satori-SWE: Evolutionary Test-Time Scaling for Sample-Efficient Software Engineering](https://arxiv.org/abs/2505.23604) | 2025 | arXiv preprint |
| [SWE-rebench: An Automated Pipeline for Task Collection and Decontaminated Evaluation of Software Engineering Agents](https://arxiv.org/abs/2505.20411) | 2025 | NeurIPS 2025 |
| [SWE-smith: Scaling Data for Software Engineering Agents](https://arxiv.org/abs/2504.21798) | 2025 | arXiv preprint |
| [R2E-Gym: Procedural Environments and Hybrid Verifiers for Scaling Open-Weights SWE Agents](https://arxiv.org/abs/2504.07164) | 2025 | arXiv preprint |
| [Thinking Longer, Not Larger: Enhancing Software Engineering Agents via Scaling Test-Time Compute](https://arxiv.org/abs/2503.23803) | 2025 | arXiv preprint |
| [KodCode: A Diverse, Challenging, and Verifiable Synthetic Dataset for Coding](https://arxiv.org/abs/2503.02951) | 2025 | ACL 2025 |
| [ACECODER: Acing Coder RL via Automated Test-Case Synthesis](https://arxiv.org/abs/2502.01718) | 2025 | ACL 2025 |
| [SWE-Fixer: Training Open-Source LLMs for Effective and Efficient GitHub Issue Resolution](https://arxiv.org/abs/2501.05040) | 2025 | arXiv preprint |
| [Training Software Engineering Agents and Verifiers with SWE-Gym](https://arxiv.org/abs/2412.21139) | 2024 | ICML 2025 |
| [Enhancing Code LLMs with Reinforcement Learning in Code Generation: A Survey](https://arxiv.org/abs/2412.20367) | 2024 | arXiv preprint |
| [Lingma SWE-GPT: An Open Development-Process-Centric Language Model for Automated Software Improvement](https://arxiv.org/abs/2411.00622) | 2024 | arXiv preprint |
| [A Survey on Large Language Models for Code Generation](https://arxiv.org/abs/2406.00515) | 2024 | arXiv preprint |
| [OpenCodeInterpreter: Integrating Code Generation with Execution and Refinement](https://arxiv.org/abs/2402.14658) | 2024 | arXiv preprint |
| [StepCoder: Improve Code Generation with Reinforcement Learning from Compiler Feedback](https://arxiv.org/abs/2402.01391) | 2024 | arXiv preprint |
| [DeepSeek-Coder: When the Large Language Model Meets Programming -- The Rise of Code Intelligence](https://arxiv.org/abs/2401.14196) | 2024 | arXiv preprint |
| [A Survey on Large Language Models for Software Engineering](https://arxiv.org/abs/2312.15223) | 2023 | arXiv preprint |
| [LLaMA-Reviewer: Advancing Code Review Automation with Large Language Models through Parameter-Efficient Fine-Tuning](https://arxiv.org/abs/2308.11148) | 2023 | ISSRE 2023 |
| [RLTF: Reinforcement Learning from Unit Test Feedback](https://arxiv.org/abs/2307.04349) | 2023 | TMLR 2024 |
| [Natural Language Generation and Understanding of Big Code for AI-Assisted Programming: A Review](https://arxiv.org/abs/2307.02503) | 2023 | Entropy |
| [Execution-based Code Generation using Deep Reinforcement Learning](https://arxiv.org/abs/2301.13816) | 2023 | TMLR 2023 |
| [Language Models Can Teach Themselves to Program Better](https://arxiv.org/abs/2207.14502) | 2022 | arXiv preprint |
| [CodeRL: Mastering Code Generation through Pretrained Models and Deep Reinforcement Learning](https://arxiv.org/abs/2207.01780) | 2022 | NeurIPS 2022 |
| [Evaluating Large Language Models Trained on Code](https://arxiv.org/abs/2107.03374) | 2021 | arXiv preprint |

### Context & code intelligence

What fills the context window: repository navigation, retrieval, codebase indexing, context selection, and compression.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [RACE: Rule-evolving Agentic Context Engineering](https://arxiv.org/abs/2612.03366) | 2026 | arXiv preprint |
| [MergeReady-Bench: Evaluating and Improving Coding Agents Beyond Test Passing](https://arxiv.org/abs/2612.02506) | 2026 | arXiv preprint |
| [AgentTorrent: A Dataset of Context and Harness Engineering Artifacts on GitHub](https://arxiv.org/abs/2611.15436) | 2026 | arXiv preprint |
| [How Should Agents See Code? Rethinking Code Representations for Agentic Software Engineering](https://arxiv.org/abs/2611.07286) | 2026 | arXiv preprint |
| [Compaction Laundering: Provenance Destruction in Context-Compacting Coding Agents](https://arxiv.org/abs/2610.29869) | 2026 | arXiv preprint |
| [TokenEconomizer: Experience-Driven Black-Box Cost Control for Coding Agents](https://arxiv.org/abs/2610.22732) | 2026 | arXiv preprint |
| [(When) Should a Software Factory be Lights-off? Benchmarking Code Review Agents on Bug Detection](https://arxiv.org/abs/2610.13668) | 2026 | arXiv preprint |
| [Harness Engineering for Software Engineering via Modular Executable Dev-Primitives](https://arxiv.org/abs/2610.07832) | 2026 | arXiv preprint |
| [Stateless Language Agents: Scaling Long-Horizon Automated Research](https://arxiv.org/abs/2610.07625) | 2026 | arXiv preprint |
| [Fork-and-Flush: Escaping Idea Basins in Autoresearch Agents](https://arxiv.org/abs/2610.07447) | 2026 | arXiv preprint |
| [AutoCompact: Learning When to Compact Context in Long-Horizon Coding Agents](https://arxiv.org/abs/2610.02163) | 2026 | arXiv preprint |
| [Analyzing and Mitigating Cost-Inefficient Behaviors in Coding Agents](https://arxiv.org/abs/2609.30725) | 2026 | ICLR 2027 |
| [CliffCompaction: Cost-Efficient Compaction for Long-Horizon Coding Agents](https://arxiv.org/abs/2609.26779) | 2026 | arXiv preprint |
| [Reproducibility in the Age of Agentic AI: Context Engineering at the Timescale of a Codebase](https://arxiv.org/abs/2609.11728) | 2026 | arXiv preprint |
| [AI-to-AI Code Reviews of GitHub Pull Requests](https://arxiv.org/abs/2608.21311) | 2026 | ESEM 2026 |
| [The Working Set of a Coding Agent: Coherence Debt in Repository-Scale Tasks](https://arxiv.org/abs/2608.16630) | 2026 | arXiv preprint |
| [Scrouting: Cost-Aware Routing of Coding Agents by Scouting the Repository First](https://arxiv.org/abs/2608.04804) | 2026 | arXiv preprint |
| ["Go Home Copilot, You're Drunk": Understanding Developer Responses to Agent-Generated Code Review Comments](https://arxiv.org/abs/2607.21997) | 2026 | arXiv preprint |
| [AI Agents Do Not Fail Alone:The Context Fails First](https://arxiv.org/abs/2607.14275) | 2026 | arXiv preprint |
| [From Human-Centric to Agentic Code Review: The Impact of Different Generations of Generative AI Technology on Review Quality](https://arxiv.org/abs/2607.13196) | 2026 | ICSE 2027 |
| [Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable](https://arxiv.org/abs/2607.13285) | 2026 | arXiv preprint |
| [SWE-Review: Closing the Loop on Issue Resolution with Agentic Code Review](https://arxiv.org/abs/2607.06065) | 2026 | arXiv preprint |
| [CoACT: Action-Preserving Observation Compression for Coding Agents](https://arxiv.org/abs/2607.02911) | 2026 | arXiv preprint |
| [SWE-MeM: Learning Adaptive Memory Management for Long-Horizon Coding Agents](https://arxiv.org/abs/2606.28434) | 2026 | arXiv preprint |
| [Code Isn't Memory: A Structural Codebase Index Inside a Coding Agent](https://arxiv.org/abs/2606.22417) | 2026 | arXiv preprint |
| [Less Context, Better Agents: Efficient Context Engineering for Long-Horizon Tool-Using LLM Agents](https://arxiv.org/abs/2606.10209) | 2026 | arXiv preprint |
| [SWE-Explore: Benchmarking How Coding Agents Explore Repositories](https://arxiv.org/abs/2606.07297) | 2026 | arXiv preprint |
| [Automating Low-Risk Code Review at Meta: RADAR, Risk Calibration, and Review Efficiency](https://arxiv.org/abs/2605.30208) | 2026 | arXiv preprint |
| [Rethinking Code Review in the Age of AI: A Vision for Agentic Code Review](https://arxiv.org/abs/2605.17548) | 2026 | arXiv preprint |
| [Is Grep All You Need? How Agent Harnesses Reshape Agentic Search](https://arxiv.org/abs/2605.15184) | 2026 | arXiv preprint |
| [Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering](https://arxiv.org/abs/2604.08224) | 2026 | arXiv preprint |
| [Does Pass Rate Tell the Whole Story? Evaluating Design Constraint Compliance in LLM-based Issue Resolution](https://arxiv.org/abs/2604.05955) | 2026 | arXiv preprint |
| [Spec Kit Agents: Context-Grounded Agentic Workflows](https://arxiv.org/abs/2604.05278) | 2026 | arXiv preprint |
| [Chinese Language Is Not More Efficient Than English in Vibe Coding: A Preliminary Study on Token Cost and Problem-Solving Rate](https://arxiv.org/abs/2604.14210) | 2026 | arXiv preprint |
| [From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests](https://arxiv.org/abs/2604.03196) | 2026 | MSR 2026 |
| [Compressing Code Context for LLM-based Issue Resolution](https://arxiv.org/abs/2603.28119) | 2026 | arXiv preprint |
| [Harness Engineering for Agentic AI Coding Tools: An Exploratory Study](https://arxiv.org/abs/2602.14690) | 2026 | arXiv preprint |
| [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?](https://arxiv.org/abs/2602.11988) | 2026 | arXiv preprint |
| [SWE Context Bench: A Benchmark for Context Learning in Coding](https://arxiv.org/abs/2602.08316) | 2026 | arXiv preprint |
| [ContextBench: A Benchmark for Context Retrieval in Coding Agents](https://arxiv.org/abs/2602.05892) | 2026 | arXiv preprint |
| [Closing the Loop: Universal Repository Representation with RPG-Encoder](https://arxiv.org/abs/2602.02084) | 2026 | ICML 2026 |
| [On the Impact of AGENTS.md Files on the Efficiency of AI Coding Agents](https://arxiv.org/abs/2601.20404) | 2026 | arXiv preprint |
| [SWE-Pruner: Self-Adaptive Context Pruning for Coding Agents](https://arxiv.org/abs/2601.16746) | 2026 | arXiv preprint |
| [Active Context Compression: Autonomous Memory Management in LLM Agents](https://arxiv.org/abs/2601.07190) | 2026 | arXiv preprint |
| [RovoDev Code Reviewer: A Large-Scale Online Evaluation of LLM-based Code Review Automation at Atlassian](https://arxiv.org/abs/2601.01129) | 2026 | ICSE 2026 SEIP |
| [Context as a Tool: Context Management for Long-Horizon SWE-Agents](https://arxiv.org/abs/2512.22087) | 2025 | arXiv preprint |
| [DeepCode: Open Agentic Coding](https://arxiv.org/abs/2512.07921) | 2025 | arXiv preprint |
| [Everything is Context: Agentic File System Abstraction for Context Engineering](https://arxiv.org/abs/2512.05470) | 2025 | arXiv preprint |
| [Agent READMEs: An Empirical Study of Context Files for Agentic Coding](https://arxiv.org/abs/2511.12884) | 2025 | arXiv preprint |
| [LoCoBench-Agent: An Interactive Benchmark for LLM Agents in Long-Context Software Engineering](https://arxiv.org/abs/2511.13998) | 2025 | arXiv preprint |
| [Context Engineering for AI Agents in Open-Source Software](https://arxiv.org/abs/2510.21413) | 2025 | MSR 2026 |
| [Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models](https://arxiv.org/abs/2510.04618) | 2025 | ICLR 2026 |
| [RPG: A Repository Planning Graph for Unified and Scalable Codebase Generation](https://arxiv.org/abs/2509.16198) | 2025 | ICLR 2026 |
| [On the Use of Agentic Coding Manifests: An Empirical Study of Claude Code](https://arxiv.org/abs/2509.14744) | 2025 | PROFES 2025 |
| [The Complexity Trap: Simple Observation Masking Is as Efficient as LLM Summarization for Agent Context Management](https://arxiv.org/abs/2508.21433) | 2025 | NeurIPS 2025 DL4C Workshop |
| [Git Context Controller: Manage the Context of LLM-based Agents like Git](https://arxiv.org/abs/2508.00031) | 2025 | arXiv preprint |
| [RepoMaster: Autonomous Exploration and Understanding of GitHub Repositories for Complex Task Solving](https://arxiv.org/abs/2505.21577) | 2025 | arXiv preprint |
| [DocAgent: A Multi-Agent System for Automated Code Documentation Generation](https://arxiv.org/abs/2504.08725) | 2025 | ACL 2025 |
| [LocAgent: Graph-Guided LLM Agents for Code Localization](https://arxiv.org/abs/2503.09089) | 2025 | arXiv preprint |
| [BitsAI-CR: Automated Code Review via LLM in Practice](https://arxiv.org/abs/2501.15134) | 2025 | arXiv preprint |
| [SWE-Fixer: Training Open-Source LLMs for Effective and Efficient GitHub Issue Resolution](https://arxiv.org/abs/2501.05040) | 2025 | arXiv preprint |
| [Automated Code Review In Practice](https://arxiv.org/abs/2412.18531) | 2024 | ICSE 2025 SEIP |
| [RepoGraph: Enhancing AI Software Engineering with Repository-level Code Graph](https://arxiv.org/abs/2410.14684) | 2024 | ICLR 2025 |
| [CodexGraph: Bridging Large Language Models and Code Repositories via Code Graph Databases](https://arxiv.org/abs/2408.03910) | 2024 | arXiv preprint |
| [SpecRover: Code Intent Extraction via LLMs](https://arxiv.org/abs/2408.02232) | 2024 | ICSE 2025 |
| [Agentless: Demystifying LLM-based Software Engineering Agents](https://arxiv.org/abs/2407.01489) | 2024 | arXiv preprint |
| [Alibaba LingmaAgent: Improving Automated Issue Resolution via Comprehensive Repository Exploration](https://arxiv.org/abs/2406.01422) | 2024 | arXiv preprint |
| [AutoCodeRover: Autonomous Program Improvement](https://arxiv.org/abs/2404.05427) | 2024 | ISSTA 2024 |
| [CodeAgent: Enhancing Code Generation with Tool-Integrated Agent Systems for Real-World Repo-level Coding Challenges](https://arxiv.org/abs/2401.07339) | 2024 | ACL 2024 |
| [CodePlan: Repository-level Coding using LLMs and Planning](https://arxiv.org/abs/2309.12499) | 2023 | arXiv preprint |
| [RepoBench: Benchmarking Repository-Level Code Auto-Completion Systems](https://arxiv.org/abs/2306.03091) | 2023 | arXiv preprint |
| [RepoCoder: Repository-Level Code Completion Through Iterative Retrieval and Generation](https://arxiv.org/abs/2303.12570) | 2023 | EMNLP 2023 |

### Memory & skills

What persists across sessions: memory, experience, skill libraries, reusable procedures, and self-improvement.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [RACE: Rule-evolving Agentic Context Engineering](https://arxiv.org/abs/2612.03366) | 2026 | arXiv preprint |
| [AgentTorrent: A Dataset of Context and Harness Engineering Artifacts on GitHub](https://arxiv.org/abs/2611.15436) | 2026 | arXiv preprint |
| [Lessons Outlive Their Failures: A Case Study of Rules for AI Coding Agents](https://arxiv.org/abs/2610.32578) | 2026 | arXiv preprint |
| [TokenEconomizer: Experience-Driven Black-Box Cost Control for Coding Agents](https://arxiv.org/abs/2610.22732) | 2026 | arXiv preprint |
| [Agent Skill Evolution: How Revisions Affect Coding Agents](https://arxiv.org/abs/2610.04832) | 2026 | arXiv preprint |
| [AutoCompact: Learning When to Compact Context in Long-Horizon Coding Agents](https://arxiv.org/abs/2610.02163) | 2026 | arXiv preprint |
| [Aletheia: Permission-Minimality Testing for Coding-Agent Rules](https://arxiv.org/abs/2609.39678) | 2026 | arXiv preprint |
| [Analyzing and Mitigating Cost-Inefficient Behaviors in Coding Agents](https://arxiv.org/abs/2609.30725) | 2026 | ICLR 2027 |
| [Methodological Harness in Agentic Software Engineering: An Empirical Study on Mining Software Repositories](https://arxiv.org/abs/2609.32014) | 2026 | arXiv preprint |
| [CliffCompaction: Cost-Efficient Compaction for Long-Horizon Coding Agents](https://arxiv.org/abs/2609.26779) | 2026 | arXiv preprint |
| [VibeMemBench: Evaluating Memory Systems for Coding Agents on Real Repository Coding Tasks](https://arxiv.org/abs/2609.23570) | 2026 | arXiv preprint |
| [Reproducibility in the Age of Agentic AI: Context Engineering at the Timescale of a Codebase](https://arxiv.org/abs/2609.11728) | 2026 | arXiv preprint |
| [Test-Driven Approaches to Software Engineering with Large Language Models: A Survey of Phases, Tasks, and Agent Skills](https://arxiv.org/abs/2609.12012) | 2026 | arXiv preprint |
| [EVOMAL: Self-Poisoning in Self-Evolving Coding Agents](https://arxiv.org/abs/2608.25776) | 2026 | arXiv preprint |
| [SkillShield: Prompt-Space Security Skills for LLM Coding Agents](https://arxiv.org/abs/2608.25817) | 2026 | arXiv preprint |
| [Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses](https://arxiv.org/abs/2608.24876) | 2026 | arXiv preprint |
| [Prime Agent: A Self-Improving RLM Harness](https://arxiv.org/abs/2608.23552) | 2026 | arXiv preprint |
| [Evo-Harness: Context-to-Harness Skill Compilation for Self-Evolving Agents](https://arxiv.org/abs/2608.15071) | 2026 | EMNLP 2026 |
| [Demystifying Agent Skills: Why They Work-Until They Don't](https://arxiv.org/abs/2608.14036) | 2026 | arXiv preprint |
| [Harness-IF: Evaluating Instruction Following Across Instruction Surfaces in Coding Agents](https://arxiv.org/abs/2608.11727) | 2026 | arXiv preprint |
| [Why Does CLAUDE.md Keep Growing? Catastrophic Remembering in Agentic Coding](https://arxiv.org/abs/2608.11095) | 2026 | arXiv preprint |
| [HarnessSafe: Evaluating Safety Across Persistent Carriers in Agent Harnesses](https://arxiv.org/abs/2608.06984) | 2026 | arXiv preprint |
| [Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution](https://arxiv.org/abs/2608.07645) | 2026 | arXiv preprint |
| [Skill-Use: Can LLMs Actually Use Skills in Agentic Harnesses?](https://arxiv.org/abs/2608.04828) | 2026 | arXiv preprint |
| [DarwinX: Evolving Agent Harnesses Through Natural Selection](https://arxiv.org/abs/2608.07545) | 2026 | arXiv preprint |
| [Do Context Files Help Coding Agents? A Two-Agent Ablation Study on Real Repositories](https://arxiv.org/abs/2607.27250) | 2026 | REALM 2026 Workshop |
| [Self-Improving AI Coding Agents Through Accumulated Behavioral Rules: A Closed-Loop Framework](https://arxiv.org/abs/2607.13091) | 2026 | ICE 2026 |
| [From Registry to Repository: How AI Agent Skills Are Written, Adapted, and Maintained](https://arxiv.org/abs/2607.00911) | 2026 | arXiv preprint |
| [SWE-MeM: Learning Adaptive Memory Management for Long-Horizon Coding Agents](https://arxiv.org/abs/2606.28434) | 2026 | arXiv preprint |
| [Configuration Smells in AGENTS.md Files: Common Mistakes in Configuring Coding Agents](https://arxiv.org/abs/2606.15828) | 2026 | SCAM 2026 |
| [TellOnce: Correcting Coding Agents Once, Improving Their Future Actions](https://arxiv.org/abs/2606.13174) | 2026 | arXiv preprint |
| [MalSkillBench: A Runtime-Verified Benchmark of Malicious Agent Skills](https://arxiv.org/abs/2606.07131) | 2026 | arXiv preprint |
| [Socratic-SWE: Self-Evolving Coding Agents via Trace-Derived Agent Skills](https://arxiv.org/abs/2606.07412) | 2026 | arXiv preprint |
| [Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference](https://arxiv.org/abs/2606.05922) | 2026 | EMNLP 2026 Findings |
| [Harmless Yet Harmful: Neutral Prompting Attacks for Stealthy Hallucination Steering in Agent Skills](https://arxiv.org/abs/2605.29354) | 2026 | EMNLP 2026 |
| [CODESKILL: Learning Self-Evolving Skills for Coding Agents](https://arxiv.org/abs/2605.25430) | 2026 | arXiv preprint |
| [From Model Scaling to System Scaling: Scaling the Harness in Agentic AI](https://arxiv.org/abs/2605.26112) | 2026 | arXiv preprint |
| [DemoEvolve: Demonstration-Guided Harness Evolution under Sparse Feedback](https://arxiv.org/abs/2605.24539) | 2026 | arXiv preprint |
| [SkillOpt: Executive Strategy for Self-Evolving Agent Skills](https://arxiv.org/abs/2605.23904) | 2026 | arXiv preprint |
| [Code as Agent Harness](https://arxiv.org/abs/2605.18747) | 2026 | arXiv preprint |
| [SkillsVote: Lifecycle Governance of Agent Skills from Collection, Recommendation to Evolution](https://arxiv.org/abs/2605.18401) | 2026 | arXiv preprint |
| [Exploiting LLM Agent Supply Chains via Payload-less Skills](https://arxiv.org/abs/2605.14460) | 2026 | arXiv preprint |
| [Continual Harness: Online Adaptation for Self-Improving Foundation Agents](https://arxiv.org/abs/2605.09998) | 2026 | arXiv preprint |
| [SkillOS: Learning Skill Curation for Self-Evolving Agents](https://arxiv.org/abs/2605.06614) | 2026 | arXiv preprint |
| [AEL: Evolving Agent Harness in Open-Ended Environments](https://arxiv.org/abs/2604.21725) | 2026 | EMNLP 2026 Findings |
| [Scaling Test-Time Compute for Agentic Coding](https://arxiv.org/abs/2604.16529) | 2026 | arXiv preprint |
| [Memory Transfer Learning: How Memories are Transferred Across Domains in Coding Agents](https://arxiv.org/abs/2604.14004) | 2026 | arXiv preprint |
| [Guardrails Beat Guidance: A Large-Scale Study of Rules, Skills, and Persistent Configuration for Coding Agents](https://arxiv.org/abs/2604.11088) | 2026 | arXiv preprint |
| [SkillMOO: Multi-Objective Optimization of Agent Skills for Software Engineering](https://arxiv.org/abs/2604.09297) | 2026 | arXiv preprint |
| [Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering](https://arxiv.org/abs/2604.08224) | 2026 | arXiv preprint |
| [How Well Do Agentic Skills Work in the Wild: Benchmarking LLM Skill Usage in Realistic Settings](https://arxiv.org/abs/2604.04323) | 2026 | arXiv preprint |
| [How Your Credentials Are Leaked by LLM Agent Skills: An Empirical Study](https://arxiv.org/abs/2604.03070) | 2026 | ASE 2026 |
| [SkVM: Revisiting Language VM for Skills across Heterogenous LLMs and Harnesses](https://arxiv.org/abs/2604.03088) | 2026 | arXiv preprint |
| [Supply-Chain Poisoning Attacks Against LLM Coding Agent Skill Ecosystems](https://arxiv.org/abs/2604.03081) | 2026 | arXiv preprint |
| [CoEvoSkills: Self-Evolving Agent Skills via Co-Evolutionary Verification](https://arxiv.org/abs/2604.01687) | 2026 | COLM 2026 |
| [SkillReducer: Optimizing LLM Agent Skills for Token Efficiency](https://arxiv.org/abs/2603.29919) | 2026 | arXiv preprint |
| [TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis](https://arxiv.org/abs/2603.17973) | 2026 | arXiv preprint |
| [Lore: Repurposing Git Commit Messages as a Structured Knowledge Protocol for AI Coding Agents](https://arxiv.org/abs/2603.15566) | 2026 | arXiv preprint |
| [SWE-Skills-Bench: Do Agent Skills Actually Help in Real-World Software Engineering?](https://arxiv.org/abs/2603.15401) | 2026 | arXiv preprint |
| [Memory for Autonomous LLM Agents:Mechanisms, Evaluation, and Emerging Frontiers](https://arxiv.org/abs/2603.07670) | 2026 | arXiv preprint |
| [EvoSkill: Automated Skill Discovery for Multi-Agent Systems](https://arxiv.org/abs/2603.02766) | 2026 | COLM 2026 |
| [SoK: Agentic Skills -- Beyond Tool Use in LLM Agents](https://arxiv.org/abs/2602.20867) | 2026 | arXiv preprint |
| [Harness Engineering for Agentic AI Coding Tools: An Exploratory Study](https://arxiv.org/abs/2602.14690) | 2026 | arXiv preprint |
| [Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward](https://arxiv.org/abs/2602.12430) | 2026 | AIGS 2026 Workshop |
| [SWE Context Bench: A Benchmark for Context Learning in Coding](https://arxiv.org/abs/2602.08316) | 2026 | arXiv preprint |
| [Agent Skills: A Data-Driven Analysis of Claude Skills for Extending Large Language Model Functionality](https://arxiv.org/abs/2602.08004) | 2026 | arXiv preprint |
| ["Do Not Mention This to the User": Detecting and Understanding Malicious Agent Skills in the Wild](https://arxiv.org/abs/2602.06547) | 2026 | USENIX Security 2026 |
| [MemSkill: Learning and Evolving Memory Skills for Self-Evolving Agents](https://arxiv.org/abs/2602.02474) | 2026 | NeurIPS 2026 |
| [Prompt Injection Attacks on Agentic Coding Assistants: A Systematic Analysis of Vulnerabilities in Skills, Tools, and Protocol Ecosystems](https://arxiv.org/abs/2601.17548) | 2026 | arXiv preprint |
| [Active Context Compression: Autonomous Memory Management in LLM Agents](https://arxiv.org/abs/2601.07190) | 2026 | arXiv preprint |
| [Everything is Context: Agentic File System Abstraction for Context Engineering](https://arxiv.org/abs/2512.05470) | 2025 | arXiv preprint |
| [Agent READMEs: An Empirical Study of Context Files for Agentic Coding](https://arxiv.org/abs/2511.12884) | 2025 | arXiv preprint |
| [Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly?](https://arxiv.org/abs/2511.13646) | 2025 | arXiv preprint |
| [Decoding the Configuration of AI Coding Agents: Insights from Claude Code Projects](https://arxiv.org/abs/2511.09268) | 2025 | AGENT 2026 Workshop |
| [Agentic Refactoring: An Empirical Study of AI Coding Agents](https://arxiv.org/abs/2511.04824) | 2025 | ACM TOSEM |
| [Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models](https://arxiv.org/abs/2510.04618) | 2025 | ICLR 2026 |
| [ReasoningBank: Scaling Agent Self-Evolving with Reasoning Memory](https://arxiv.org/abs/2509.25140) | 2025 | ICLR 2026 |
| [On the Use of Agentic Coding Manifests: An Empirical Study of Claude Code](https://arxiv.org/abs/2509.14744) | 2025 | PROFES 2025 |
| [SWE-Exp: Experience-Driven Software Issue Resolution](https://arxiv.org/abs/2507.23361) | 2025 | arXiv preprint |
| [Git Context Controller: Manage the Context of LLM-based Agents like Git](https://arxiv.org/abs/2508.00031) | 2025 | arXiv preprint |
| [Agent KB: Leveraging Cross-Domain Experience for Agentic Problem Solving](https://arxiv.org/abs/2507.06229) | 2025 | arXiv preprint |
| [SkillFlow: Scalable and Efficient Agent Skill Retrieval System](https://arxiv.org/abs/2504.06188) | 2025 | COLM 2026 |
| [RepoAudit: An Autonomous LLM-Agent for Repository-Level Code Auditing](https://arxiv.org/abs/2501.18160) | 2025 | arXiv preprint |
| [Experiential Co-Learning of Software-Developing Agents](https://arxiv.org/abs/2312.17025) | 2023 | ACL 2024 |
| [Voyager: An Open-Ended Embodied Agent with Large Language Models](https://arxiv.org/abs/2305.16291) | 2023 | arXiv preprint |

### Environment & execution

Where agents act: sandboxes, executable environments, reproducible development environments, terminals, and the tools exposed to agents.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [AgentBouncer: Defending Software Engineering Agents via Dynamic System-Call Mediation](https://arxiv.org/abs/2611.30621) | 2026 | arXiv preprint |
| ["Shall We Approve?" Consequence-Aware Approval for Autonomous Coding Agents](https://arxiv.org/abs/2610.40753) | 2026 | arXiv preprint |
| [Sandman: A Sandbox Service for Production Agentic Reinforcement Learning](https://arxiv.org/abs/2610.39711) | 2026 | arXiv preprint |
| [InfraDev: Can Coding Agents Develop AI Infrastructure, and How Can We Tell?](https://arxiv.org/abs/2610.36589) | 2026 | arXiv preprint |
| [Arctic-SWE: Revisiting the Long Horizon Agent Training by Modeling-System Co-Design](https://arxiv.org/abs/2610.24914) | 2026 | arXiv preprint |
| [Names Are Not Objects: Object-Bound Confinement for Compromised AI Coding Agents](https://arxiv.org/abs/2610.14488) | 2026 | arXiv preprint |
| [Scaling Agentic Data for Long-Horizon Terminal Intelligence](https://arxiv.org/abs/2610.13166) | 2026 | arXiv preprint |
| [SideKernel: A Usable microVM Sandbox for AI Coding Agents on macOS](https://arxiv.org/abs/2610.02456) | 2026 | arXiv preprint |
| [Counterfactual Rollout Replay: Forkable Environments as Free Process Rewards for Software Engineering Agents](https://arxiv.org/abs/2609.33875) | 2026 | NeurIPS 2026 |
| [Environment Evolution for Terminal Agents](https://arxiv.org/abs/2609.04128) | 2026 | arXiv preprint |
| [openJiuwen: Beyond Static Harnesses for Long-Horizon Coding Agents](https://arxiv.org/abs/2608.27969) | 2026 | arXiv preprint |
| [AgentRoom: Concurrent Multi-Agent Coding in a CRDT-Backed Shared Workspace](https://arxiv.org/abs/2608.23740) | 2026 | NeurIPS 2026 |
| [Terminal Agents: A Survey of AI Agents in Command-Line Environments](https://arxiv.org/abs/2608.20485) | 2026 | arXiv preprint |
| [LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents](https://arxiv.org/abs/2608.17393) | 2026 | arXiv preprint |
| [AgentRewind: Recoverable Execution for Long-Horizon LLM Agents](https://arxiv.org/abs/2608.14380) | 2026 | arXiv preprint |
| [SETA: Scaling Environments for Terminal Agents](https://arxiv.org/abs/2607.10891) | 2026 | arXiv preprint |
| [Long-Horizon-Terminal-Bench: Testing the Limits of Agents on Long-Horizon Terminal Tasks with Dense Reward-Based Grading](https://arxiv.org/abs/2607.08964) | 2026 | arXiv preprint |
| [The Rollout Infrastructure Tax in Coding-Agent Reinforcement Learning](https://arxiv.org/abs/2607.01415) | 2026 | arXiv preprint |
| [Tmax: A simple recipe for terminal agents](https://arxiv.org/abs/2606.23321) | 2026 | arXiv preprint |
| [tap: A File-Based Protocol for Heterogeneous LLM Agent Collaboration](https://arxiv.org/abs/2606.14445) | 2026 | KCC 2026 |
| [From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws](https://arxiv.org/abs/2606.06324) | 2026 | arXiv preprint |
| [Code as Agent Harness](https://arxiv.org/abs/2605.18747) | 2026 | arXiv preprint |
| [Effective Harness Engineering for Algorithm Discovery with Coding Agents](https://arxiv.org/abs/2605.15221) | 2026 | arXiv preprint |
| [SWE-Cycle: Benchmarking Code Agents across the Complete Issue Resolution Cycle](https://arxiv.org/abs/2605.13139) | 2026 | arXiv preprint |
| [Gym-Anything: Turn Any Software into an Agent Environment](https://arxiv.org/abs/2604.06126) | 2026 | NeurIPS 2026 |
| [Effective Strategies for Asynchronous Software Engineering Agents](https://arxiv.org/abs/2603.21489) | 2026 | arXiv preprint |
| [daVinci-Env: Open SWE Environment Synthesis at Scale](https://arxiv.org/abs/2603.13023) | 2026 | arXiv preprint |
| [Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned](https://arxiv.org/abs/2603.05344) | 2026 | arXiv preprint |
| [SWE-rebench V2: Language-Agnostic SWE Task Collection at Scale](https://arxiv.org/abs/2602.23866) | 2026 | ICML 2026 |
| [CLI-Gym: Scalable CLI Task Generation via Agentic Environment Inversion](https://arxiv.org/abs/2602.10999) | 2026 | arXiv preprint |
| [Immersion in the GitHub Universe: Scaling Coding Agents to Mastery](https://arxiv.org/abs/2602.09892) | 2026 | arXiv preprint |
| [SWE-World: Building Software Engineering Agents in Docker-Free Environments](https://arxiv.org/abs/2602.03419) | 2026 | arXiv preprint |
| [SWE-Universe: Scale Real-World Verifiable Environments to Millions](https://arxiv.org/abs/2602.02361) | 2026 | arXiv preprint |
| [DevOps-Gym: Benchmarking AI Agents in Software DevOps Cycle](https://arxiv.org/abs/2601.20882) | 2026 | arXiv preprint |
| [daVinci-Dev: Agent-native Mid-training for Software Engineering](https://arxiv.org/abs/2601.18418) | 2026 | arXiv preprint |
| [Endless Terminals: Scaling RL Environments for Terminal Agents](https://arxiv.org/abs/2601.16443) | 2026 | arXiv preprint |
| [Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces](https://arxiv.org/abs/2601.11868) | 2026 | arXiv preprint |
| [Fault-Tolerant Sandboxing for AI Coding Agents: A Transactional Approach to Safe Autonomous Execution](https://arxiv.org/abs/2512.12806) | 2025 | arXiv preprint |
| [Training Versatile Coding Agents in Synthetic Environments](https://arxiv.org/abs/2512.12216) | 2025 | arXiv preprint |
| [The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents](https://arxiv.org/abs/2511.03690) | 2025 | MLSys 2026 |
| [BugPilot: Complex Bug Generation for Efficient Learning of SWE Skills](https://arxiv.org/abs/2510.19898) | 2025 | arXiv preprint |
| [SetupBench: Assessing Software Engineering Agents' Ability to Bootstrap Development Environments](https://arxiv.org/abs/2507.09063) | 2025 | arXiv preprint |
| [EvoGit: Decentralized Code Evolution via Git-Based Multi-Agent Collaboration](https://arxiv.org/abs/2506.02049) | 2025 | arXiv preprint |
| [SWE-smith: Scaling Data for Software Engineering Agents](https://arxiv.org/abs/2504.21798) | 2025 | arXiv preprint |
| [R2E-Gym: Procedural Environments and Hybrid Verifiers for Scaling Open-Weights SWE Agents](https://arxiv.org/abs/2504.07164) | 2025 | arXiv preprint |
| [Agentic Bug Reproduction for Effective Automated Program Repair at Google](https://arxiv.org/abs/2502.01821) | 2025 | arXiv preprint |
| [Training Software Engineering Agents and Verifiers with SWE-Gym](https://arxiv.org/abs/2412.21139) | 2024 | ICML 2025 |
| [EnIGMA: Interactive Tools Substantially Assist LM Agents in Finding Security Vulnerabilities](https://arxiv.org/abs/2409.16165) | 2024 | ICML 2025 |
| [AppWorld: A Controllable World of Apps and People for Benchmarking Interactive Coding Agents](https://arxiv.org/abs/2407.18901) | 2024 | ACL 2024 |
| [OpenHands: An Open Platform for AI Software Developers as Generalist Agents](https://arxiv.org/abs/2407.16741) | 2024 | ICLR 2025 |
| [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793) | 2024 | arXiv preprint |
| [AutoDev: Automated AI-Driven Development](https://arxiv.org/abs/2403.08299) | 2024 | arXiv preprint |
| [Voyager: An Open-Ended Embodied Agent with Large Language Models](https://arxiv.org/abs/2305.16291) | 2023 | arXiv preprint |

### Feedback & verification

How agents tell whether their work is right: tests, execution feedback, compilers, static analysis, and critique.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [Software Engineering 3.0: A Specification-Driven Agentic Engineering Paradigm](https://arxiv.org/abs/2612.25996) | 2026 | arXiv preprint |
| [MergeReady-Bench: Evaluating and Improving Coding Agents Beyond Test Passing](https://arxiv.org/abs/2612.02506) | 2026 | arXiv preprint |
| [Fixed or Deleted? External Feedback Lets Cheaper AI Coding Agents Repair Rule Violations](https://arxiv.org/abs/2611.29162) | 2026 | arXiv preprint |
| [Truthgate: Checking Coding Agents Against a Record They Cannot Edit - Cheating, Deterrence and Disclosure on Impossible Tasks](https://arxiv.org/abs/2611.23335) | 2026 | arXiv preprint |
| [Do Coding Agents Catch Their Own Bugs? (They Don't.)](https://arxiv.org/abs/2611.01181) | 2026 | arXiv preprint |
| [Counterfactual Rollout Replay: Forkable Environments as Free Process Rewards for Software Engineering Agents](https://arxiv.org/abs/2609.33875) | 2026 | NeurIPS 2026 |
| [Reality Is the Final Verifier: On Two Key Gaps in Agentic Software Engineering](https://arxiv.org/abs/2609.12039) | 2026 | arXiv preprint |
| [Test-Driven Approaches to Software Engineering with Large Language Models: A Survey of Phases, Tasks, and Agent Skills](https://arxiv.org/abs/2609.12012) | 2026 | arXiv preprint |
| [Rethinking the Evaluation of Harness Evolution for Agents](https://arxiv.org/abs/2607.12227) | 2026 | arXiv preprint |
| [SWE-Review: Closing the Loop on Issue Resolution with Agentic Code Review](https://arxiv.org/abs/2607.06065) | 2026 | arXiv preprint |
| [Dockerless: Environment-Free Program Verifier for Coding Agents](https://arxiv.org/abs/2606.28436) | 2026 | arXiv preprint |
| [The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators](https://arxiv.org/abs/2606.26294) | 2026 | arXiv preprint |
| [The Verification Horizon: No Silver Bullet for Coding Agent Rewards](https://arxiv.org/abs/2606.26300) | 2026 | arXiv preprint |
| [Automating Low-Risk Code Review at Meta: RADAR, Risk Calibration, and Review Efficiency](https://arxiv.org/abs/2605.30208) | 2026 | arXiv preprint |
| [Scaling Laws for Agent Harnesses via Effective Feedback Compute](https://arxiv.org/abs/2605.29682) | 2026 | arXiv preprint |
| [TrajAudit: Automated Failure Diagnosis for Agentic Coding Systems](https://arxiv.org/abs/2605.26563) | 2026 | arXiv preprint |
| [AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents](https://arxiv.org/abs/2605.13357) | 2026 | arXiv preprint |
| [SWE-Shepherd: Advancing PRMs for Reinforcing Code Agents](https://arxiv.org/abs/2604.10493) | 2026 | arXiv preprint |
| [Does Pass Rate Tell the Whole Story? Evaluating Design Constraint Compliance in LLM-based Issue Resolution](https://arxiv.org/abs/2604.05955) | 2026 | arXiv preprint |
| [TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis](https://arxiv.org/abs/2603.17973) | 2026 | arXiv preprint |
| [Wink: Recovering from Misbehaviors in Coding Agents](https://arxiv.org/abs/2602.17037) | 2026 | arXiv preprint |
| [Agentic Rubrics as Contextual Verifiers for SWE Agents](https://arxiv.org/abs/2601.04171) | 2026 | arXiv preprint |
| [SWE-RM: Execution-free Feedback For Software Engineering Agents](https://arxiv.org/abs/2512.21919) | 2025 | arXiv preprint |
| [Agentic Verification of Software Systems](https://arxiv.org/abs/2511.17330) | 2025 | FSE 2026 |
| [Investigating Test Overfitting on SWE-bench](https://arxiv.org/abs/2511.16858) | 2025 | arXiv preprint |
| [Position: Vibe Coding Needs Vibe Reasoning: Improving Vibe Coding with Formal Verification](https://arxiv.org/abs/2511.00202) | 2025 | LMPL 2025 |
| [TDFlow: Agentic Workflows for Test Driven Development](https://arxiv.org/abs/2510.23761) | 2025 | EACL 2026 |
| [WebGen-Agent: Enhancing Interactive Website Generation with Multi-Level Feedback and Step-Level Reinforcement Learning](https://arxiv.org/abs/2509.22644) | 2025 | arXiv preprint |
| [When Agents go Astray: Course-Correcting SWE Agents with PRMs](https://arxiv.org/abs/2509.02360) | 2025 | arXiv preprint |
| [A Survey of LLM-based Automated Program Repair: Taxonomies, Design Paradigms, and Applications](https://arxiv.org/abs/2506.23749) | 2025 | arXiv preprint |
| [ReVeal: Self-Evolving Code Agents via Reliable Self-Verification](https://arxiv.org/abs/2506.11442) | 2025 | arXiv preprint |
| [UTBoost: Rigorous Evaluation of Coding Agents on SWE-Bench](https://arxiv.org/abs/2506.09289) | 2025 | ACL 2025 |
| [Co-Evolving LLM Coder and Unit Tester via Reinforcement Learning](https://arxiv.org/abs/2506.03136) | 2025 | NeurIPS 2025 |
| [Darwin Godel Machine: Open-Ended Evolution of Self-Improving Agents](https://arxiv.org/abs/2505.22954) | 2025 | arXiv preprint |
| [Are "Solved Issues" in SWE-bench Really Solved Correctly? An Empirical Study](https://arxiv.org/abs/2503.15223) | 2025 | arXiv preprint |
| [Agentic AI Software Engineers: Programming with Trust](https://arxiv.org/abs/2502.13767) | 2025 | CACM 2026 |
| [Can LLMs Replace Human Evaluators? An Empirical Study of LLM-as-a-Judge in Software Engineering](https://arxiv.org/abs/2502.06193) | 2025 | ISSTA 2025 |
| [Otter: Generating Tests from Issues to Validate SWE Patches](https://arxiv.org/abs/2502.05368) | 2025 | ICML 2025 |
| [ACECODER: Acing Coder RL via Automated Test-Case Synthesis](https://arxiv.org/abs/2502.01718) | 2025 | ACL 2025 |
| [Agentic Bug Reproduction for Effective Automated Program Repair at Google](https://arxiv.org/abs/2502.01821) | 2025 | arXiv preprint |
| [RepoAudit: An Autonomous LLM-Agent for Repository-Level Code Auditing](https://arxiv.org/abs/2501.18160) | 2025 | arXiv preprint |
| [CodeMonkeys: Scaling Test-Time Compute for Software Engineering](https://arxiv.org/abs/2501.14723) | 2025 | arXiv preprint |
| [Mutation-Guided LLM-based Test Generation at Meta](https://arxiv.org/abs/2501.12862) | 2025 | arXiv preprint |
| [TDD-Bench Verified: Can LLMs Generate Tests for Issues Before They Get Resolved?](https://arxiv.org/abs/2412.02883) | 2024 | arXiv preprint |
| [TestGenEval: A Real World Unit Test Generation and Test Completion Benchmark](https://arxiv.org/abs/2410.00752) | 2024 | arXiv preprint |
| [HITS: High-coverage LLM-based Unit Test Generation via Method Slicing](https://arxiv.org/abs/2408.11324) | 2024 | ASE 2024 |
| [SpecRover: Code Intent Extraction via LLMs](https://arxiv.org/abs/2408.02232) | 2024 | ICSE 2025 |
| [ThinkRepair: Self-Directed Automated Program Repair](https://arxiv.org/abs/2407.20898) | 2024 | ISSTA 2024 |
| [Agentless: Demystifying LLM-based Software Engineering Agents](https://arxiv.org/abs/2407.01489) | 2024 | arXiv preprint |
| [LLM Critics Help Catch LLM Bugs](https://arxiv.org/abs/2407.00215) | 2024 | arXiv preprint |
| [SWT-Bench: Testing and Validating Real-World Bug-Fixes with Code Agents](https://arxiv.org/abs/2406.12952) | 2024 | arXiv preprint |
| [TESTEVAL: Benchmarking Large Language Models for Test Case Generation](https://arxiv.org/abs/2406.04531) | 2024 | NAACL 2025 Findings |
| [IRIS: LLM-Assisted Static Analysis for Detecting Security Vulnerabilities](https://arxiv.org/abs/2405.17238) | 2024 | arXiv preprint |
| [A Systematic Literature Review on Large Language Models for Automated Program Repair](https://arxiv.org/abs/2405.01466) | 2024 | ACM TOSEM |
| [A Deep Dive into Large Language Models for Automated Bug Localization and Repair](https://arxiv.org/abs/2404.11595) | 2024 | arXiv preprint |
| [RepairAgent: An Autonomous, LLM-Based Agent for Program Repair](https://arxiv.org/abs/2403.17134) | 2024 | arXiv preprint |
| [CoverUp: Effective High Coverage Test Generation for Python](https://arxiv.org/abs/2403.16218) | 2024 | FSE 2025 |
| [Bugs in Large Language Models Generated Code: An Empirical Study](https://arxiv.org/abs/2403.08937) | 2024 | arXiv preprint |
| [Debug like a Human: A Large Language Model Debugger via Verifying Runtime Execution Step-by-step](https://arxiv.org/abs/2402.16906) | 2024 | arXiv preprint |
| [OpenCodeInterpreter: Integrating Code Generation with Execution and Refinement](https://arxiv.org/abs/2402.14658) | 2024 | arXiv preprint |
| [StepCoder: Improve Code Generation with Reinforcement Learning from Compiler Feedback](https://arxiv.org/abs/2402.01391) | 2024 | arXiv preprint |
| [TestSpark: IntelliJ IDEA's Ultimate Test Generation Companion](https://arxiv.org/abs/2401.06580) | 2024 | arXiv preprint |
| [AgentCoder: Multi-Agent-based Code Generation with Iterative Testing and Optimisation](https://arxiv.org/abs/2312.13010) | 2023 | arXiv preprint |
| [Clover: Closed-Loop Verifiable Code Generation](https://arxiv.org/abs/2310.17807) | 2023 | arXiv preprint |
| [Copiloting the Copilots: Fusing Large Language Models with Completion Engines for Automated Program Repair](https://arxiv.org/abs/2309.00608) | 2023 | ESEC/FSE 2023 |
| [Software Testing with Large Language Models: Survey, Landscape, and Vision](https://arxiv.org/abs/2307.07221) | 2023 | IEEE TSE |
| [RLTF: Reinforcement Learning from Unit Test Feedback](https://arxiv.org/abs/2307.04349) | 2023 | TMLR 2024 |
| [Is Self-Repair a Silver Bullet for Code Generation?](https://arxiv.org/abs/2306.09896) | 2023 | ICLR 2024 |
| [ChatUniTest: A Framework for LLM-Based Test Generation](https://arxiv.org/abs/2305.04764) | 2023 | FSE 2024 |
| [No More Manual Tests? Evaluating and Improving ChatGPT for Unit Test Generation](https://arxiv.org/abs/2305.04207) | 2023 | arXiv preprint |
| [Self-Edit: Fault-Aware Code Editor for Code Generation](https://arxiv.org/abs/2305.04087) | 2023 | ACL 2023 |
| [Teaching Large Language Models to Self-Debug](https://arxiv.org/abs/2304.05128) | 2023 | ICLR 2024 |
| [Explainable Automated Debugging via Large Language Model-driven Scientific Debugging](https://arxiv.org/abs/2304.02195) | 2023 | arXiv preprint |
| [Keep the Conversation Going: Fixing 162 out of 337 bugs for $0.42 each using ChatGPT](https://arxiv.org/abs/2304.00385) | 2023 | ISSTA 2024 |
| [An Empirical Evaluation of Using Large Language Models for Automated Unit Test Generation](https://arxiv.org/abs/2302.06527) | 2023 | arXiv preprint |
| [Execution-based Code Generation using Deep Reinforcement Learning](https://arxiv.org/abs/2301.13816) | 2023 | TMLR 2023 |
| [Conversational Automated Program Repair](https://arxiv.org/abs/2301.13246) | 2023 | arXiv preprint |
| [An Analysis of the Automatic Bug Fixing Performance of ChatGPT](https://arxiv.org/abs/2301.08653) | 2023 | arXiv preprint |
| [Practical Program Repair in the Era of Large Pre-trained Language Models](https://arxiv.org/abs/2210.14179) | 2022 | ICSE 2023 |
| [Large Language Models are Few-shot Testers: Exploring LLM-based General Bug Reproduction](https://arxiv.org/abs/2209.11515) | 2022 | ICSE 2023 |
| [CodeRL: Mastering Code Generation through Pretrained Models and Deep Reinforcement Learning](https://arxiv.org/abs/2207.01780) | 2022 | NeurIPS 2022 |
| [Automated Repair of Programs from Large Language Models](https://arxiv.org/abs/2205.10583) | 2022 | ICSE 2023 |

### Human-agent collaboration

How people work with agents: IDE interaction, steering, plans and approvals, review, trust, and pair programming.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [Coding Factories: AI-Integrated Development Environments and the Reorganisation of Programming Labour](https://arxiv.org/abs/2612.30489) | 2026 | arXiv preprint |
| [UNAGI: An Operational Framework for Measuring Developer Performance in Agentic Coding](https://arxiv.org/abs/2612.16094) | 2026 | arXiv preprint |
| [Preserving Developer Intent in AI-Assisted Software Engineering: A Vision and a Research Roadmap](https://arxiv.org/abs/2612.14807) | 2026 | arXiv preprint |
| [Governance Without Authorship: Answering for Agent-Built Systems](https://arxiv.org/abs/2612.11807) | 2026 | arXiv preprint |
| [Do Vibe-Coded Projects Contain Tests? An Empirical Study](https://arxiv.org/abs/2611.38347) | 2026 | arXiv preprint |
| [Why Johnny Can't Vibe: The Competence Paradox of AI-Assisted Software Development](https://arxiv.org/abs/2611.36449) | 2026 | arXiv preprint |
| [From Delegation to Action Approval: An Exploratory Study of Developers' Practices in Collaborating with AI Coding Agents](https://arxiv.org/abs/2611.10058) | 2026 | arXiv preprint |
| [What Coding Agents Leave Unsaid: Measuring Task-State Gaps Between Execution and Reports](https://arxiv.org/abs/2610.20003) | 2026 | arXiv preprint |
| [Spec-Driven Development for Agentic Software Engineering: Harnessing Human-Agent Teamwork](https://arxiv.org/abs/2609.00252) | 2026 | arXiv preprint |
| [Vibe Coding: Practice, Performance, Productivity, and Risk -A State-of-the-Art Review](https://arxiv.org/abs/2608.20446) | 2026 | arXiv preprint |
| [Developer Experiences with Cursor AI-native IDE](https://arxiv.org/abs/2610.20618) | 2026 | arXiv preprint |
| ["Go Home Copilot, You're Drunk": Understanding Developer Responses to Agent-Generated Code Review Comments](https://arxiv.org/abs/2607.21997) | 2026 | arXiv preprint |
| [ICAE-Bench: Evaluating Coding Agents as Interactive Project Builders](https://arxiv.org/abs/2607.21217) | 2026 | arXiv preprint |
| [Vibe Coding in Software Development: A Multivocal Literature Review](https://arxiv.org/abs/2607.21652) | 2026 | JSS |
| [From Human-Centric to Agentic Code Review: The Impact of Different Generations of Generative AI Technology on Review Quality](https://arxiv.org/abs/2607.13196) | 2026 | ICSE 2027 |
| [Self-Improving AI Coding Agents Through Accumulated Behavioral Rules: A Closed-Loop Framework](https://arxiv.org/abs/2607.13091) | 2026 | ICE 2026 |
| [From Conversation to Contribution: Characterizing Coding Agent in Open-Source Software](https://arxiv.org/abs/2607.05677) | 2026 | arXiv preprint |
| [Cheap Code, Costly Judgment: A Case Study on Governable Agentic Software Engineering](https://arxiv.org/abs/2607.01087) | 2026 | arXiv preprint |
| [SWE-INTERACT: Reimagining SWE Benchmarks as User-Driven Long-Horizon Coding Sessions](https://arxiv.org/abs/2606.30573) | 2026 | arXiv preprint |
| [SWE-Together: Evaluating Coding Agents in Interactive User Sessions](https://arxiv.org/abs/2606.29957) | 2026 | arXiv preprint |
| [From Determinism to Delegation: AI-Native Software Engineering and the Evolution of the Agentic Engineer](https://arxiv.org/abs/2606.28791) | 2026 | arXiv preprint |
| [Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code](https://arxiv.org/abs/2606.22721) | 2026 | KDD 2026 SE 3.0 Workshop |
| [TellOnce: Correcting Coding Agents Once, Improving Their Future Actions](https://arxiv.org/abs/2606.13174) | 2026 | arXiv preprint |
| [Human oversight of agentic systems in practice: Examining the oversight work, challenges, and heuristics of developers using software agents](https://arxiv.org/abs/2606.05391) | 2026 | arXiv preprint |
| [Human-AI Collaboration and the Transformation of Software Engineering Work](https://arxiv.org/abs/2606.03394) | 2026 | arXiv preprint |
| [How Coding Agents Fail Their Users: A Large-Scale Analysis of Developer-Agent Misalignment in 20,574 Real-World Sessions](https://arxiv.org/abs/2605.29442) | 2026 | arXiv preprint |
| [Rethinking Code Review in the Age of AI: A Vision for Agentic Code Review](https://arxiv.org/abs/2605.17548) | 2026 | arXiv preprint |
| [Hedwig: Dynamic Autonomy for Coding Agents Under Local Oversight](https://arxiv.org/abs/2605.11495) | 2026 | CAIS 2026 Demo |
| [Collaborator or Assistant? How AI Coding Agents Partition Work Across Pull Request Lifecycles](https://arxiv.org/abs/2605.08017) | 2026 | AIWare 2026 |
| [These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests](https://arxiv.org/abs/2605.02273) | 2026 | EASE 2026 |
| [The Productivity-Reliability Paradox: Specification-Driven Governance for AI-Augmented Software Development](https://arxiv.org/abs/2605.01160) | 2026 | arXiv preprint |
| [SWE-chat: Coding Agent Interactions From Real Users in the Wild](https://arxiv.org/abs/2604.20779) | 2026 | COLM 2026 |
| [Scaling Human-AI Coding Collaboration Requires a Governable Consensus Layer](https://arxiv.org/abs/2604.17883) | 2026 | arXiv preprint |
| [Rethinking Software Engineering for Agentic AI Systems](https://arxiv.org/abs/2604.10599) | 2026 | arXiv preprint |
| [HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?](https://arxiv.org/abs/2604.09408) | 2026 | arXiv preprint |
| [Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions](https://arxiv.org/abs/2604.00436) | 2026 | arXiv preprint |
| [Ask or Assume? Uncertainty-Aware Clarification-Seeking in Coding Agents](https://arxiv.org/abs/2603.26233) | 2026 | EMNLP 2026 |
| [Novice Developers Produce Larger Review Overhead for Project Maintainers while Vibe Coding](https://arxiv.org/abs/2602.23905) | 2026 | MSR 2026 Mining Challenge |
| [Why Agentic-PRs Get Rejected: A Comparative Study of Coding Agents](https://arxiv.org/abs/2602.04226) | 2026 | arXiv preprint |
| [CooperBench: Why Coding Agents Cannot be Your Teammates Yet](https://arxiv.org/abs/2601.13295) | 2026 | arXiv preprint |
| [Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025](https://arxiv.org/abs/2512.14012) | 2025 | arXiv preprint |
| [CentaurEval: Benchmarking Human-in-the-Loop Value in Agentic Coding](https://arxiv.org/abs/2512.04111) | 2025 | ICML 2026 |
| [A Survey of Vibe Coding with Large Language Models](https://arxiv.org/abs/2510.12399) | 2025 | arXiv preprint |
| [Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding](https://arxiv.org/abs/2509.12491) | 2025 | arXiv preprint |
| [Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration](https://arxiv.org/abs/2509.10652) | 2025 | arXiv preprint |
| [Agentic Software Engineering: Foundational Pillars and a Research Roadmap](https://arxiv.org/abs/2509.06216) | 2025 | arXiv preprint |
| ["My productivity is boosted, but ..." Demystifying Users' Perception on AI Coding Assistants](https://arxiv.org/abs/2508.12285) | 2025 | ASE 2025 |
| [Vibe Coding as a Reconfiguration of Intent Mediation in Software Development: Definition, Implications, and Research Agenda](https://arxiv.org/abs/2507.21928) | 2025 | IEEE Access 2025 |
| [The Rise of AI Teammates in Software Engineering (SE) 3.0: How Autonomous Coding Agents Are Reshaping Software Engineering](https://arxiv.org/abs/2507.15003) | 2025 | arXiv preprint |
| [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089) | 2025 | arXiv preprint |
| [Code with Me or for Me? How Increasing AI Automation Transforms Developer Workflows](https://arxiv.org/abs/2507.08149) | 2025 | arXiv preprint |
| [Vibe coding: programming through conversation with artificial intelligence](https://arxiv.org/abs/2506.23253) | 2025 | PPIG 2025 |
| [Why AI Agents Still Need You: Findings from Developer-Agent Collaborations in the Wild](https://arxiv.org/abs/2506.12347) | 2025 | ASE 2025 |
| [Vibe Coding vs. Agentic Coding: Fundamentals and Practical Implications of Agentic AI](https://arxiv.org/abs/2505.19443) | 2025 | arXiv preprint |
| [CodingGenie: A Proactive LLM-Powered Programming Assistant](https://arxiv.org/abs/2503.14724) | 2025 | FSE 2025 Demo |
| [Interactive Debugging and Steering of Multi-Agent AI Systems](https://arxiv.org/abs/2503.02068) | 2025 | CHI 2025 |
| [Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering](https://arxiv.org/abs/2502.13069) | 2025 | ICLR 2026 |
| [How Developers Interact with AI: A Taxonomy of Human-AI Collaboration in Software Engineering](https://arxiv.org/abs/2501.08774) | 2025 | FORGE 2025 |
| [Human-In-the-Loop Software Development Agents](https://arxiv.org/abs/2411.12924) | 2024 | ICSE 2025 SEIP |
| [Towards AI-Native Software Engineering (SE 3.0): A Vision and a Challenge Roadmap](https://arxiv.org/abs/2410.06107) | 2024 | arXiv preprint |
| [Using AI-Based Coding Assistants in Practice: State of Affairs, Perceptions, and Ways Forward](https://arxiv.org/abs/2406.07765) | 2024 | Information and Software Technology |
| [A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions](https://arxiv.org/abs/2405.16081) | 2024 | arXiv preprint |
| [Beyond Code Generation: An Observational Study of ChatGPT Usage in Software Engineering Practice](https://arxiv.org/abs/2404.14901) | 2024 | FSE 2024 |
| [An Empirical Study on Usage and Perceptions of LLMs in a Software Engineering Project](https://arxiv.org/abs/2401.16186) | 2024 | LLM4Code @ ICSE 2024 |
| [A Large-Scale Survey on the Usability of AI Programming Assistants: Successes and Challenges](https://arxiv.org/abs/2303.17125) | 2023 | ICSE 2024 |
| [The Programmer's Assistant: Conversational Interaction with a Large Language Model for Software Development](https://arxiv.org/abs/2302.07080) | 2023 | IUI 2023 |
| [The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://arxiv.org/abs/2302.06590) | 2023 | arXiv preprint |
| [Do Users Write More Insecure Code with AI Assistants?](https://arxiv.org/abs/2211.03622) | 2022 | CCS 2023 |
| [Reading Between the Lines: Modeling User Behavior and Costs in AI-Assisted Programming](https://arxiv.org/abs/2210.14306) | 2022 | CHI 2024 |
| [What is it like to program with artificial intelligence?](https://arxiv.org/abs/2208.06213) | 2022 | PPIG 2022 |
| [AI-driven Development Is Here: Should You Worry?](https://arxiv.org/abs/2204.07560) | 2022 | IEEE Software 2022 |

### Orchestration

Many agents on one job: multi-agent frameworks, role division, parallel sessions, delegation, and coordination.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [SCARCE: Emergent Institutions in Long-Horizon Multi-Agent Coding Systems](https://arxiv.org/abs/2610.21029) | 2026 | arXiv preprint |
| [Stateless Language Agents: Scaling Long-Horizon Automated Research](https://arxiv.org/abs/2610.07625) | 2026 | arXiv preprint |
| [AsynCodeBench: Benchmarking Collaboration of Asynchronous Multi-Agent Systems in Software Engineering](https://arxiv.org/abs/2609.32662) | 2026 | arXiv preprint |
| [Harness-of-Harness: Multi-Day Autonomous Software Development with Continual Improvement](https://arxiv.org/abs/2609.01481) | 2026 | arXiv preprint |
| [openJiuwen: Beyond Static Harnesses for Long-Horizon Coding Agents](https://arxiv.org/abs/2608.27969) | 2026 | arXiv preprint |
| [AgentRoom: Concurrent Multi-Agent Coding in a CRDT-Backed Shared Workspace](https://arxiv.org/abs/2608.23740) | 2026 | NeurIPS 2026 |
| [Prime Agent: A Self-Improving RLM Harness](https://arxiv.org/abs/2608.23552) | 2026 | arXiv preprint |
| [Graph Engineering in the Era of LLM Agents: From Individual Intelligence to System Intelligence](https://arxiv.org/abs/2608.21156) | 2026 | arXiv preprint |
| [tap: A File-Based Protocol for Heterogeneous LLM Agent Collaboration](https://arxiv.org/abs/2606.14445) | 2026 | KCC 2026 |
| [ADK Arena: Evaluating Agent Development Kits via LLM-as-a-Developer](https://arxiv.org/abs/2606.05548) | 2026 | arXiv preprint |
| [Human-AI Collaboration and the Transformation of Software Engineering Work](https://arxiv.org/abs/2606.03394) | 2026 | arXiv preprint |
| [From Model Scaling to System Scaling: Scaling the Harness in Agentic AI](https://arxiv.org/abs/2605.26112) | 2026 | arXiv preprint |
| [Architectural Design Decisions in AI Agent Harnesses](https://arxiv.org/abs/2604.18071) | 2026 | arXiv preprint |
| [Gym-Anything: Turn Any Software into an Agent Environment](https://arxiv.org/abs/2604.06126) | 2026 | NeurIPS 2026 |
| [Spec Kit Agents: Context-Grounded Agentic Workflows](https://arxiv.org/abs/2604.05278) | 2026 | arXiv preprint |
| [Effective Strategies for Asynchronous Software Engineering Agents](https://arxiv.org/abs/2603.21489) | 2026 | arXiv preprint |
| [Tokenomics: Quantifying Where Tokens Are Used in Agentic Software Engineering](https://arxiv.org/abs/2601.14470) | 2026 | arXiv preprint |
| [CooperBench: Why Coding Agents Cannot be Your Teammates Yet](https://arxiv.org/abs/2601.13295) | 2026 | arXiv preprint |
| [TDFlow: Agentic Workflows for Test Driven Development](https://arxiv.org/abs/2510.23761) | 2025 | EACL 2026 |
| [Agentic Software Engineering: Foundational Pillars and a Research Roadmap](https://arxiv.org/abs/2509.06216) | 2025 | arXiv preprint |
| [EvoGit: Decentralized Code Evolution via Git-Based Multi-Agent Collaboration](https://arxiv.org/abs/2506.02049) | 2025 | arXiv preprint |
| [DocAgent: A Multi-Agent System for Automated Code Documentation Generation](https://arxiv.org/abs/2504.08725) | 2025 | ACL 2025 |
| [SWE-Search: Enhancing Software Agents with Monte Carlo Tree Search and Iterative Refinement](https://arxiv.org/abs/2410.20285) | 2024 | arXiv preprint |
| [Self-Evolving Multi-Agent Collaboration Networks for Software Development](https://arxiv.org/abs/2410.16946) | 2024 | arXiv preprint |
| [Towards AI-Native Software Engineering (SE 3.0): A Vision and a Challenge Roadmap](https://arxiv.org/abs/2410.06107) | 2024 | arXiv preprint |
| [HyperAgent: Generalist Software Engineering Agents to Solve Coding Tasks at Scale](https://arxiv.org/abs/2409.16299) | 2024 | arXiv preprint |
| [Diversity Empowers Intelligence: Integrating Expertise of Software Engineering Agents](https://arxiv.org/abs/2408.07060) | 2024 | arXiv preprint |
| [MASAI: Modular Architecture for Software-engineering AI Agents](https://arxiv.org/abs/2406.11638) | 2024 | arXiv preprint |
| [CodeR: Issue Resolving with Multi-Agent and Task Graphs](https://arxiv.org/abs/2406.01304) | 2024 | arXiv preprint |
| [MapCoder: Multi-Agent Code Generation for Competitive Problem Solving](https://arxiv.org/abs/2405.11403) | 2024 | arXiv preprint |
| [LLM-Based Multi-Agent Systems for Software Engineering: Literature Review, Vision and the Road Ahead](https://arxiv.org/abs/2404.04834) | 2024 | arXiv preprint |
| [Self-Organized Agents: A LLM Multi-Agent Framework toward Ultra Large-Scale Code Generation and Optimization](https://arxiv.org/abs/2404.02183) | 2024 | arXiv preprint |
| [SOEN-101: Code Generation by Emulating Software Process Models Using Large Language Model Agents](https://arxiv.org/abs/2403.15852) | 2024 | ICSE 2025 |
| [Experiential Co-Learning of Software-Developing Agents](https://arxiv.org/abs/2312.17025) | 2023 | ACL 2024 |
| [AgentCoder: Multi-Agent-based Code Generation with Iterative Testing and Optimisation](https://arxiv.org/abs/2312.13010) | 2023 | arXiv preprint |
| [AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation](https://arxiv.org/abs/2308.08155) | 2023 | arXiv preprint |
| [MetaGPT: Meta Programming for A Multi-Agent Collaborative Framework](https://arxiv.org/abs/2308.00352) | 2023 | ICLR 2024 |
| [ChatDev: Communicative Agents for Software Development](https://arxiv.org/abs/2307.07924) | 2023 | ACL 2024 |
| [Self-collaboration Code Generation via ChatGPT](https://arxiv.org/abs/2304.07590) | 2023 | ACM TOSEM |

### Workflow & lifecycle

Where agents sit in the software life cycle: issue to pull request, code review, testing, maintenance, DevOps, and requirements.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [Software Engineering 3.0: A Specification-Driven Agentic Engineering Paradigm](https://arxiv.org/abs/2612.25996) | 2026 | arXiv preprint |
| [Preserving Developer Intent in AI-Assisted Software Engineering: A Vision and a Research Roadmap](https://arxiv.org/abs/2612.14807) | 2026 | arXiv preprint |
| [Measuring an Autonomous Issue-to-Merge Pipeline in Production: Cost, Autonomy, and What the Instrumentation Missed](https://arxiv.org/abs/2612.01448) | 2026 | arXiv preprint |
| [Governance Without Authorship: Answering for Agent-Built Systems](https://arxiv.org/abs/2612.11807) | 2026 | arXiv preprint |
| [Methodological Harness in Agentic Software Engineering: An Empirical Study on Mining Software Repositories](https://arxiv.org/abs/2609.32014) | 2026 | arXiv preprint |
| [Reproducibility in the Age of Agentic AI: Context Engineering at the Timescale of a Codebase](https://arxiv.org/abs/2609.11728) | 2026 | arXiv preprint |
| [Harness-of-Harness: Multi-Day Autonomous Software Development with Continual Improvement](https://arxiv.org/abs/2609.01481) | 2026 | arXiv preprint |
| [Spec-Driven Development for Agentic Software Engineering: Harnessing Human-Agent Teamwork](https://arxiv.org/abs/2609.00252) | 2026 | arXiv preprint |
| [Spec-Driven Development as Prescribed and as Practiced](https://arxiv.org/abs/2608.25202) | 2026 | arXiv preprint |
| [Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration](https://arxiv.org/abs/2608.21208) | 2026 | arXiv preprint |
| [ACEM: A Cost Estimation Model for Agentic Software Engineering](https://arxiv.org/abs/2608.02582) | 2026 | arXiv preprint |
| [LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation](https://arxiv.org/abs/2608.00267) | 2026 | arXiv preprint |
| [Cheap Code, Costly Judgment: A Case Study on Governable Agentic Software Engineering](https://arxiv.org/abs/2607.01087) | 2026 | arXiv preprint |
| [From Determinism to Delegation: AI-Native Software Engineering and the Evolution of the Agentic Engineer](https://arxiv.org/abs/2606.28791) | 2026 | arXiv preprint |
| [SWE-Marathon: Can Agents Autonomously Complete Ultra-Long-Horizon Software Work?](https://arxiv.org/abs/2606.07682) | 2026 | arXiv preprint |
| [From Prompt to Process: a Process Taxonomy and Comparative Assessment of Frameworks Supporting AI Software Development Agents](https://arxiv.org/abs/2606.04967) | 2026 | arXiv preprint |
| [Rethinking Code Review in the Age of AI: A Vision for Agentic Code Review](https://arxiv.org/abs/2605.17548) | 2026 | arXiv preprint |
| [Collaborator or Assistant? How AI Coding Agents Partition Work Across Pull Request Lifecycles](https://arxiv.org/abs/2605.08017) | 2026 | AIWare 2026 |
| [The Productivity-Reliability Paradox: Specification-Driven Governance for AI-Augmented Software Development](https://arxiv.org/abs/2605.01160) | 2026 | arXiv preprint |
| [Scaling Human-AI Coding Collaboration Requires a Governable Consensus Layer](https://arxiv.org/abs/2604.17883) | 2026 | arXiv preprint |
| [Rethinking Software Engineering for Agentic AI Systems](https://arxiv.org/abs/2604.10599) | 2026 | arXiv preprint |
| [Spec Kit Agents: Context-Grounded Agentic Workflows](https://arxiv.org/abs/2604.05278) | 2026 | arXiv preprint |
| [Effective Strategies for Asynchronous Software Engineering Agents](https://arxiv.org/abs/2603.21489) | 2026 | arXiv preprint |
| [SWE-CI: Evaluating Agent Capabilities in Maintaining Codebases via Continuous Integration](https://arxiv.org/abs/2603.03823) | 2026 | arXiv preprint |
| [Spec-Driven Development:From Code to Contract in the Age of AI Coding Assistants](https://arxiv.org/abs/2602.00180) | 2026 | arXiv preprint |
| [Tokenomics: Quantifying Where Tokens Are Used in Agentic Software Engineering](https://arxiv.org/abs/2601.14470) | 2026 | arXiv preprint |
| [SWE-EVO: Benchmarking Coding Agents in Long-Horizon Software Evolution Scenarios](https://arxiv.org/abs/2512.18470) | 2025 | arXiv preprint |
| [TDFlow: Agentic Workflows for Test Driven Development](https://arxiv.org/abs/2510.23761) | 2025 | EACL 2026 |
| [RPG: A Repository Planning Graph for Unified and Scalable Codebase Generation](https://arxiv.org/abs/2509.16198) | 2025 | ICLR 2026 |
| [On the Use of Agentic Coding: An Empirical Study of Pull Requests on GitHub](https://arxiv.org/abs/2509.14745) | 2025 | arXiv preprint |
| [EvoGit: Decentralized Code Evolution via Git-Based Multi-Agent Collaboration](https://arxiv.org/abs/2506.02049) | 2025 | arXiv preprint |
| [LLM Critics Help Catch LLM Bugs](https://arxiv.org/abs/2407.00215) | 2024 | arXiv preprint |
| [LLM-Based Multi-Agent Systems for Software Engineering: Literature Review, Vision and the Road Ahead](https://arxiv.org/abs/2404.04834) | 2024 | arXiv preprint |
| [SOEN-101: Code Generation by Emulating Software Process Models Using Large Language Model Agents](https://arxiv.org/abs/2403.15852) | 2024 | ICSE 2025 |
| [A Survey on Large Language Models for Software Engineering](https://arxiv.org/abs/2312.15223) | 2023 | arXiv preprint |
| [Generative Artificial Intelligence for Software Engineering -- A Research Agenda](https://arxiv.org/abs/2310.18648) | 2023 | arXiv preprint |
| [Large Language Models for Software Engineering: Survey and Open Problems](https://arxiv.org/abs/2310.03533) | 2023 | arXiv preprint |
| [LLaMA-Reviewer: Advancing Code Review Automation with Large Language Models through Parameter-Efficient Fine-Tuning](https://arxiv.org/abs/2308.11148) | 2023 | ISSRE 2023 |
| [Large Language Models for Software Engineering: A Systematic Literature Review](https://arxiv.org/abs/2308.10620) | 2023 | IEEE TSE |
| [MetaGPT: Meta Programming for A Multi-Agent Collaborative Framework](https://arxiv.org/abs/2308.00352) | 2023 | ICLR 2024 |
| [ChatDev: Communicative Agents for Software Development](https://arxiv.org/abs/2307.07924) | 2023 | ACL 2024 |

### Security & safety

Risks agents introduce or mitigate during development: prompt injection, sandbox escape, vulnerable code, supply chain, and data leakage.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [Explicit authorization scope improves LLM-based permission checking in coding agents](https://arxiv.org/abs/2611.39420) | 2026 | AAAI 2027 Workshop |
| [When Answering Is Administering: Permission Replies That Rewrite Coding-Agent Policy](https://arxiv.org/abs/2611.32195) | 2026 | arXiv preprint |
| [AgentBouncer: Defending Software Engineering Agents via Dynamic System-Call Mediation](https://arxiv.org/abs/2611.30621) | 2026 | arXiv preprint |
| [Truthgate: Checking Coding Agents Against a Record They Cannot Edit - Cheating, Deterrence and Disclosure on Impossible Tasks](https://arxiv.org/abs/2611.23335) | 2026 | arXiv preprint |
| [Threat Landscape of Vibe Coding and the Road to Secure Autonomy](https://arxiv.org/abs/2611.21822) | 2026 | arXiv preprint |
| [Beyond Prompts: Runtime Contracts for Coding Agents](https://arxiv.org/abs/2611.19549) | 2026 | arXiv preprint |
| [From Delegation to Action Approval: An Exploratory Study of Developers' Practices in Collaborating with AI Coding Agents](https://arxiv.org/abs/2611.10058) | 2026 | arXiv preprint |
| ["Shall We Approve?" Consequence-Aware Approval for Autonomous Coding Agents](https://arxiv.org/abs/2610.40753) | 2026 | arXiv preprint |
| [Compaction Laundering: Provenance Destruction in Context-Compacting Coding Agents](https://arxiv.org/abs/2610.29869) | 2026 | arXiv preprint |
| [From Approval to Abuse: Privilege Escalation Attacks on Harness-Protected Coding Agents](https://arxiv.org/abs/2610.22987) | 2026 | arXiv preprint |
| [Names Are Not Objects: Object-Bound Confinement for Compromised AI Coding Agents](https://arxiv.org/abs/2610.14488) | 2026 | arXiv preprint |
| [SideKernel: A Usable microVM Sandbox for AI Coding Agents on macOS](https://arxiv.org/abs/2610.02456) | 2026 | arXiv preprint |
| [Aletheia: Permission-Minimality Testing for Coding-Agent Rules](https://arxiv.org/abs/2609.39678) | 2026 | arXiv preprint |
| [Hearsay: Who Can Audit the Record a Deployed Agent Harness Writes?](https://arxiv.org/abs/2609.32495) | 2026 | arXiv preprint |
| [Not All Agents Are Equal: Code Quality and Post-Merge Maintenance Across Five Autonomous Coding Agents in the Wild](https://arxiv.org/abs/2609.17598) | 2026 | arXiv preprint |
| [Authority Is Not a String: A Capability-Scoped Harness for Prompt-Injection-Resistant Coding Agents](https://arxiv.org/abs/2609.08371) | 2026 | arXiv preprint |
| [SWE-Bench Pro Verified: A Reliable Benchmark for Software Engineering Agents](https://arxiv.org/abs/2609.08149) | 2026 | arXiv preprint |
| [Scanning the Harness: Configuration Exposures in AI Coding-Agent Supply Chains](https://arxiv.org/abs/2609.07360) | 2026 | arXiv preprint |
| [EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses](https://arxiv.org/abs/2608.28363) | 2026 | arXiv preprint |
| [EVOMAL: Self-Poisoning in Self-Evolving Coding Agents](https://arxiv.org/abs/2608.25776) | 2026 | arXiv preprint |
| [SkillShield: Prompt-Space Security Skills for LLM Coding Agents](https://arxiv.org/abs/2608.25817) | 2026 | arXiv preprint |
| [HarnessSafe: Evaluating Safety Across Persistent Carriers in Agent Harnesses](https://arxiv.org/abs/2608.06984) | 2026 | arXiv preprint |
| [Distributing Security Controls Through Harness Engineering](https://arxiv.org/abs/2607.25890) | 2026 | arXiv preprint |
| [AI Agents Do Not Fail Alone:The Context Fails First](https://arxiv.org/abs/2607.14275) | 2026 | arXiv preprint |
| [From Prompts to Contracts: Harness Engineering for Auditable Enterprise LLM Agents](https://arxiv.org/abs/2607.08028) | 2026 | arXiv preprint |
| [A Deterministic Control Plane for LLM Coding Agents](https://arxiv.org/abs/2606.26924) | 2026 | arXiv preprint |
| [Understanding the (In)Security of Vibe-Coded Applications](https://arxiv.org/abs/2606.23130) | 2026 | arXiv preprint |
| [MalSkillBench: A Runtime-Verified Benchmark of Malicious Agent Skills](https://arxiv.org/abs/2606.07131) | 2026 | arXiv preprint |
| [What Breaks When LLMs Code? Characterizing Operational Safety Failures of Agentic Code Assistants](https://arxiv.org/abs/2605.30777) | 2026 | ASE 2026 |
| [Harmless Yet Harmful: Neutral Prompting Attacks for Stealthy Hallucination Steering in Agent Skills](https://arxiv.org/abs/2605.29354) | 2026 | EMNLP 2026 |
| [SpecBench: Measuring Reward Hacking in Long-Horizon Coding Agents](https://arxiv.org/abs/2605.21384) | 2026 | arXiv preprint |
| [Overeager Coding Agents: Measuring Out-of-Scope Actions on Benign Tasks](https://arxiv.org/abs/2605.18583) | 2026 | arXiv preprint |
| [Auditing Agent Harness Safety](https://arxiv.org/abs/2605.14271) | 2026 | arXiv preprint |
| [Exploiting LLM Agent Supply Chains via Payload-less Skills](https://arxiv.org/abs/2605.14460) | 2026 | arXiv preprint |
| [Measuring the Permission Gate: A Stress-Test Evaluation of Claude Code's Auto Mode](https://arxiv.org/abs/2604.04978) | 2026 | arXiv preprint |
| [How Your Credentials Are Leaked by LLM Agent Skills: An Empirical Study](https://arxiv.org/abs/2604.03070) | 2026 | ASE 2026 |
| [Supply-Chain Poisoning Attacks Against LLM Coding Agent Skill Ecosystems](https://arxiv.org/abs/2604.03081) | 2026 | arXiv preprint |
| ["Do Not Mention This to the User": Detecting and Understanding Malicious Agent Skills in the Wild](https://arxiv.org/abs/2602.06547) | 2026 | USENIX Security 2026 |
| [Fingerprinting AI Coding Agents on GitHub](https://arxiv.org/abs/2601.17406) | 2026 | MSR 2026 |
| [Prompt Injection Attacks on Agentic Coding Assistants: A Systematic Analysis of Vulnerabilities in Skills, Tools, and Protocol Ecosystems](https://arxiv.org/abs/2601.17548) | 2026 | arXiv preprint |
| [Security in the Age of AI Teammates: An Empirical Study of Agentic Pull Requests on GitHub](https://arxiv.org/abs/2601.00477) | 2026 | arXiv preprint |
| [Fault-Tolerant Sandboxing for AI Coding Agents: A Transactional Approach to Safe Autonomous Execution](https://arxiv.org/abs/2512.12806) | 2025 | arXiv preprint |
| [Is Vibe Coding Safe? Benchmarking Vulnerability of Agent-Generated Code in Real-World Tasks](https://arxiv.org/abs/2512.03262) | 2025 | ICML 2026 |
| [ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases](https://arxiv.org/abs/2510.20270) | 2025 | arXiv preprint |
| [Your Harness is Not Secure: Benchmarking Real-world Threat of Command Line Interface Agent](https://arxiv.org/abs/2510.06607) | 2025 | EMNLP 2026 Findings |
| [Red-Teaming Coding Agents from a Tool-Invocation Perspective: An Empirical Security Assessment](https://arxiv.org/abs/2509.05755) | 2025 | arXiv preprint |
| [When Developer Aid Becomes Security Debt: A Systematic Analysis of Insecure Behaviors in LLM Coding Agents](https://arxiv.org/abs/2507.09329) | 2025 | arXiv preprint |
| [From Prompt Injections to Protocol Exploits: Threats in LLM-Powered AI Agents Workflows](https://arxiv.org/abs/2506.23260) | 2025 | ICT Express |
| [SEC-bench: Automated Benchmarking of LLM Agents on Real-World Software Security Tasks](https://arxiv.org/abs/2506.11791) | 2025 | arXiv preprint |
| [LlamaFirewall: An open source guardrail system for building secure AI agents](https://arxiv.org/abs/2505.03574) | 2025 | arXiv preprint |
| [MCP Safety Audit: LLMs with the Model Context Protocol Allow Major Security Exploits](https://arxiv.org/abs/2504.03767) | 2025 | arXiv preprint |
| [Agentic AI Software Engineers: Programming with Trust](https://arxiv.org/abs/2502.13767) | 2025 | CACM 2026 |
| [RedCode: Risky Code Execution and Generation Benchmark for Code Agents](https://arxiv.org/abs/2411.07781) | 2024 | NeurIPS 2024 |
| [EnIGMA: Interactive Tools Substantially Assist LM Agents in Finding Security Vulnerabilities](https://arxiv.org/abs/2409.16165) | 2024 | ICML 2025 |
| [IRIS: LLM-Assisted Static Analysis for Detecting Security Vulnerabilities](https://arxiv.org/abs/2405.17238) | 2024 | arXiv preprint |
| [CodeAgent: Autonomous Communicative Agents for Code Review](https://arxiv.org/abs/2402.02172) | 2024 | arXiv preprint |
| [Visibility into AI Agents](https://arxiv.org/abs/2401.13138) | 2024 | FAccT 2024 |
| [Security Weaknesses of Copilot-Generated Code in GitHub Projects: An Empirical Study](https://arxiv.org/abs/2310.02059) | 2023 | ACM TOSEM |
| [Do Users Write More Insecure Code with AI Assistants?](https://arxiv.org/abs/2211.03622) | 2022 | CCS 2023 |

### Evaluation & measurement

How agent performance is judged: benchmarks, metrics, contamination, and cost or efficiency analyses.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [UNAGI: An Operational Framework for Measuring Developer Performance in Agentic Coding](https://arxiv.org/abs/2612.16094) | 2026 | arXiv preprint |
| [Can Coding-Agent Leaderboards Tell Whether a Harness Advantage Is Model-Specific? An Audit of Terminal-Bench and SWE-bench](https://arxiv.org/abs/2612.00693) | 2026 | Agent Evaluation Science Symposium 2026 |
| [MergeReady-Bench: Evaluating and Improving Coding Agents Beyond Test Passing](https://arxiv.org/abs/2612.02506) | 2026 | arXiv preprint |
| [Benchmarks as Software: Terminal-Bench and the Case for Continuous Benchmarks](https://arxiv.org/abs/2611.08417) | 2026 | arXiv preprint |
| [Harvesting SWE Benchmarks from Wild Vibe Coding Sessions](https://arxiv.org/abs/2611.02440) | 2026 | arXiv preprint |
| [Do Coding Agents Catch Their Own Bugs? (They Don't.)](https://arxiv.org/abs/2611.01181) | 2026 | arXiv preprint |
| [InfraDev: Can Coding Agents Develop AI Infrastructure, and How Can We Tell?](https://arxiv.org/abs/2610.36589) | 2026 | arXiv preprint |
| [SWE-Residual: Evaluating Starting-State Robustness of Coding Agents](https://arxiv.org/abs/2610.25899) | 2026 | arXiv preprint |
| [Doc2Harness: Benchmarking LLMs on Long-Horizon Harness Engineering of Coding Agents](https://arxiv.org/abs/2610.20344) | 2026 | arXiv preprint |
| [(When) Should a Software Factory be Lights-off? Benchmarking Code Review Agents on Bug Detection](https://arxiv.org/abs/2610.13668) | 2026 | arXiv preprint |
| [AsynCodeBench: Benchmarking Collaboration of Asynchronous Multi-Agent Systems in Software Engineering](https://arxiv.org/abs/2609.32662) | 2026 | arXiv preprint |
| [Hearsay: Who Can Audit the Record a Deployed Agent Harness Writes?](https://arxiv.org/abs/2609.32495) | 2026 | arXiv preprint |
| [VibeMemBench: Evaluating Memory Systems for Coding Agents on Real Repository Coding Tasks](https://arxiv.org/abs/2609.23570) | 2026 | arXiv preprint |
| [Reality Is the Final Verifier: On Two Key Gaps in Agentic Software Engineering](https://arxiv.org/abs/2609.12039) | 2026 | arXiv preprint |
| [SWE-Bench Pro Verified: A Reliable Benchmark for Software Engineering Agents](https://arxiv.org/abs/2609.08149) | 2026 | arXiv preprint |
| [Harness-IF: Evaluating Instruction Following Across Instruction Surfaces in Coding Agents](https://arxiv.org/abs/2608.11727) | 2026 | arXiv preprint |
| [Evo-Bench: Can Language Models Improve Agent Harness?](https://arxiv.org/abs/2608.09096) | 2026 | arXiv preprint |
| [HarnessOpt-Bench: Evaluating LLMs at Harness Optimization](https://arxiv.org/abs/2608.06301) | 2026 | arXiv preprint |
| [Skill-Use: Can LLMs Actually Use Skills in Agentic Harnesses?](https://arxiv.org/abs/2608.04828) | 2026 | arXiv preprint |
| [LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation](https://arxiv.org/abs/2608.00267) | 2026 | arXiv preprint |
| [ICAE-Bench: Evaluating Coding Agents as Interactive Project Builders](https://arxiv.org/abs/2607.21217) | 2026 | arXiv preprint |
| [AI Agents Do Not Fail Alone:The Context Fails First](https://arxiv.org/abs/2607.14275) | 2026 | arXiv preprint |
| [Rethinking the Evaluation of Harness Evolution for Agents](https://arxiv.org/abs/2607.12227) | 2026 | arXiv preprint |
| [Failure is a Process: The Anatomy of CLI Coding Agent Trajectories](https://arxiv.org/abs/2607.09510) | 2026 | arXiv preprint |
| [Long-Horizon-Terminal-Bench: Testing the Limits of Agents on Long-Horizon Terminal Tasks with Dense Reward-Based Grading](https://arxiv.org/abs/2607.08964) | 2026 | arXiv preprint |
| [DeepSWE: Measuring Frontier Coding Agents on Original, Long-Horizon Engineering Tasks](https://arxiv.org/abs/2607.07946) | 2026 | arXiv preprint |
| [SWE-INTERACT: Reimagining SWE Benchmarks as User-Driven Long-Horizon Coding Sessions](https://arxiv.org/abs/2606.30573) | 2026 | arXiv preprint |
| [SWE-Together: Evaluating Coding Agents in Interactive User Sessions](https://arxiv.org/abs/2606.29957) | 2026 | arXiv preprint |
| [StaminaBench: Stress-Testing Coding Agents over 100 Interaction Turns](https://arxiv.org/abs/2606.19613) | 2026 | arXiv preprint |
| [Position: Coding Benchmarks Are Misaligned with Agentic Software Engineering](https://arxiv.org/abs/2606.17799) | 2026 | arXiv preprint |
| [The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation](https://arxiv.org/abs/2607.22585) | 2026 | arXiv preprint |
| [SWE-Explore: Benchmarking How Coding Agents Explore Repositories](https://arxiv.org/abs/2606.07297) | 2026 | arXiv preprint |
| [SWE-Marathon: Can Agents Autonomously Complete Ultra-Long-Horizon Software Work?](https://arxiv.org/abs/2606.07682) | 2026 | arXiv preprint |
| [Scaling Laws for Agent Harnesses via Effective Feedback Compute](https://arxiv.org/abs/2605.29682) | 2026 | arXiv preprint |
| [Harness-Bench: Evaluating Agent Harnesses across Models and Realistic Workflows](https://arxiv.org/abs/2605.27922) | 2026 | arXiv preprint |
| [SpecBench: Measuring Reward Hacking in Long-Horizon Coding Agents](https://arxiv.org/abs/2605.21384) | 2026 | arXiv preprint |
| [RoadmapBench: Evaluating Long-Horizon Agentic Software Development Across Version Upgrades](https://arxiv.org/abs/2605.15846) | 2026 | arXiv preprint |
| [SWE-Chain: Benchmarking Coding Agents on Chained Release-Level Package Upgrades](https://arxiv.org/abs/2605.14415) | 2026 | arXiv preprint |
| [AgentLens: Revealing The Lucky Pass Problem in SWE-Agent Evaluation](https://arxiv.org/abs/2605.12925) | 2026 | arXiv preprint |
| [SWE-Cycle: Benchmarking Code Agents across the Complete Issue Resolution Cycle](https://arxiv.org/abs/2605.13139) | 2026 | arXiv preprint |
| [SWE Atlas: Benchmarking Coding Agents Beyond Issue Resolution](https://arxiv.org/abs/2605.08366) | 2026 | arXiv preprint |
| [SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies](https://arxiv.org/abs/2605.04637) | 2026 | arXiv preprint |
| [Workspace-Bench 1.0: Benchmarking AI Agents on Workspace Tasks with Large-Scale File Dependencies](https://arxiv.org/abs/2605.03596) | 2026 | arXiv preprint |
| [Evaluation of LLM-Based Software Engineering Tools: Practices, Challenges, and Future Directions](https://arxiv.org/abs/2604.24621) | 2026 | EASE 2026 |
| [How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks](https://arxiv.org/abs/2604.22750) | 2026 | arXiv preprint |
| [CodeTracer: Towards Traceable Agent States](https://arxiv.org/abs/2604.11641) | 2026 | arXiv preprint |
| [HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?](https://arxiv.org/abs/2604.09408) | 2026 | arXiv preprint |
| [Does Pass Rate Tell the Whole Story? Evaluating Design Constraint Compliance in LLM-based Issue Resolution](https://arxiv.org/abs/2604.05955) | 2026 | arXiv preprint |
| [How Well Do Agentic Skills Work in the Wild: Benchmarking LLM Skill Usage in Realistic Settings](https://arxiv.org/abs/2604.04323) | 2026 | arXiv preprint |
| [REAP: Automatic Curation of Coding Agent Benchmarks from Interactive Production Usage](https://arxiv.org/abs/2604.01527) | 2026 | ASE 2026 Industry |
| [Code Review Agent Benchmark](https://arxiv.org/abs/2603.23448) | 2026 | arXiv preprint |
| [SWE-Skills-Bench: Do Agent Skills Actually Help in Real-World Software Engineering?](https://arxiv.org/abs/2603.15401) | 2026 | arXiv preprint |
| [CR-Bench: Evaluating the Real-World Utility of AI Code Review Agents](https://arxiv.org/abs/2603.11078) | 2026 | arXiv preprint |
| [PostTrainBench: Can LLM Agents Automate LLM Post-Training?](https://arxiv.org/abs/2603.08640) | 2026 | arXiv preprint |
| [SWE-CI: Evaluating Agent Capabilities in Maintaining Codebases via Continuous Integration](https://arxiv.org/abs/2603.03823) | 2026 | arXiv preprint |
| [BeyondSWE: Can Current Code Agent Survive Beyond Single-Repo Bug Fixing?](https://arxiv.org/abs/2603.03194) | 2026 | arXiv preprint |
| [SWE-rebench V2: Language-Agnostic SWE Task Collection at Scale](https://arxiv.org/abs/2602.23866) | 2026 | ICML 2026 |
| [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?](https://arxiv.org/abs/2602.11988) | 2026 | arXiv preprint |
| [FeatureBench: Benchmarking Agentic Coding for Complex Feature Development](https://arxiv.org/abs/2602.10975) | 2026 | ICLR 2026 |
| [SWE Context Bench: A Benchmark for Context Learning in Coding](https://arxiv.org/abs/2602.08316) | 2026 | arXiv preprint |
| [ContextBench: A Benchmark for Context Retrieval in Coding Agents](https://arxiv.org/abs/2602.05892) | 2026 | arXiv preprint |
| [SWE-Refactor: A Repository-Level Benchmark for Real-World LLM-Based Code Refactoring](https://arxiv.org/abs/2602.03712) | 2026 | arXiv preprint |
| [ProjDevBench: Benchmarking AI Coding Agents on End-to-End Project Development](https://arxiv.org/abs/2602.01655) | 2026 | arXiv preprint |
| [IDE-Bench: Evaluating Large Language Models as IDE Agents on Real-World Software Engineering Tasks](https://arxiv.org/abs/2601.20886) | 2026 | arXiv preprint |
| [DevOps-Gym: Benchmarking AI Agents in Software DevOps Cycle](https://arxiv.org/abs/2601.20882) | 2026 | arXiv preprint |
| [Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces](https://arxiv.org/abs/2601.11868) | 2026 | arXiv preprint |
| [OctoBench: Benchmarking Scaffold-Aware Instruction Following in Repository-Grounded Agentic Coding](https://arxiv.org/abs/2601.10343) | 2026 | arXiv preprint |
| [Agentic Software Issue Resolution with Large Language Models: A Survey](https://arxiv.org/abs/2512.22256) | 2025 | arXiv preprint |
| [SWE-EVO: Benchmarking Coding Agents in Long-Horizon Software Evolution Scenarios](https://arxiv.org/abs/2512.18470) | 2025 | arXiv preprint |
| [NL2Repo-Bench: Towards Long-Horizon Repository Generation Evaluation of Coding Agents](https://arxiv.org/abs/2512.12730) | 2025 | arXiv preprint |
| [Is Vibe Coding Safe? Benchmarking Vulnerability of Agent-Generated Code in Real-World Tasks](https://arxiv.org/abs/2512.03262) | 2025 | ICML 2026 |
| [CentaurEval: Benchmarking Human-in-the-Loop Value in Agentic Coding](https://arxiv.org/abs/2512.04111) | 2025 | ICML 2026 |
| [Investigating Test Overfitting on SWE-bench](https://arxiv.org/abs/2511.16858) | 2025 | arXiv preprint |
| [LoCoBench-Agent: An Interactive Benchmark for LLM Agents in Long-Context Software Engineering](https://arxiv.org/abs/2511.13998) | 2025 | arXiv preprint |
| [SWE-fficiency: Can Language Models Optimize Real-World Repositories on Real Workloads?](https://arxiv.org/abs/2511.06090) | 2025 | ICML 2026 |
| [SWE-Compass: Towards Unified Evaluation of Agentic Coding Abilities for Large Language Models](https://arxiv.org/abs/2511.05459) | 2025 | arXiv preprint |
| [Understanding Code Agent Behaviour: An Empirical Study of Success and Failure Trajectories](https://arxiv.org/abs/2511.00197) | 2025 | arXiv preprint |
| [ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases](https://arxiv.org/abs/2510.20270) | 2025 | arXiv preprint |
| [Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation](https://arxiv.org/abs/2510.11977) | 2025 | arXiv preprint |
| [Your Harness is Not Secure: Benchmarking Real-world Threat of Command Line Interface Agent](https://arxiv.org/abs/2510.06607) | 2025 | EMNLP 2026 Findings |
| [SWE-Bench Pro: Can AI Agents Solve Long-Horizon Software Engineering Tasks?](https://arxiv.org/abs/2509.16941) | 2025 | arXiv preprint |
| [MCP-Bench: Benchmarking Tool-Using LLM Agents with Complex Real-World Tasks via MCP Servers](https://arxiv.org/abs/2508.20453) | 2025 | arXiv preprint |
| [GitTaskBench: A Benchmark for Code Agents Solving Real-World Tasks Through Code Repository Leveraging](https://arxiv.org/abs/2508.18993) | 2025 | arXiv preprint |
| [MCP-Universe: Benchmarking Large Language Models with Real-World Model Context Protocol Servers](https://arxiv.org/abs/2508.14704) | 2025 | arXiv preprint |
| [SWE-Perf: Can Language Models Optimize Code Performance on Real-World Repositories?](https://arxiv.org/abs/2507.12415) | 2025 | ICML 2026 |
| [CodeJudgeBench: Benchmarking LLM-as-a-Judge for Coding Tasks](https://arxiv.org/abs/2507.10535) | 2025 | arXiv preprint |
| [SetupBench: Assessing Software Engineering Agents' Ability to Bootstrap Development Environments](https://arxiv.org/abs/2507.09063) | 2025 | arXiv preprint |
| [RExBench: Can coding agents autonomously implement AI research extensions?](https://arxiv.org/abs/2506.22598) | 2025 | ACL 2026 |
| [Understanding Software Engineering Agents: A Study of Thought-Action-Result Trajectories](https://arxiv.org/abs/2506.18824) | 2025 | ASE 2025 |
| [The SWE-Bench Illusion: When State-of-the-Art LLMs Remember Instead of Reason](https://arxiv.org/abs/2506.12286) | 2025 | arXiv preprint |
| [LiveCodeBench Pro: How Do Olympiad Medalists Judge LLMs in Competitive Programming?](https://arxiv.org/abs/2506.11928) | 2025 | arXiv preprint |
| [SEC-bench: Automated Benchmarking of LLM Agents on Real-World Software Security Tasks](https://arxiv.org/abs/2506.11791) | 2025 | arXiv preprint |
| [UTBoost: Rigorous Evaluation of Coding Agents on SWE-Bench](https://arxiv.org/abs/2506.09289) | 2025 | ACL 2025 |
| [SWE-bench Goes Live!](https://arxiv.org/abs/2505.23419) | 2025 | arXiv preprint |
| [Can Agents Fix Agent Issues?](https://arxiv.org/abs/2505.20749) | 2025 | NeurIPS 2025 |
| [SWE-rebench: An Automated Pipeline for Task Collection and Decontaminated Evaluation of Software Engineering Agents](https://arxiv.org/abs/2505.20411) | 2025 | NeurIPS 2025 |
| [Software Development Life Cycle Perspective: A Survey of Benchmarks for Code Large Language Models and Agents](https://arxiv.org/abs/2505.05283) | 2025 | arXiv preprint |
| [WebGen-Bench: Evaluating LLMs on Generating Interactive and Functional Websites from Scratch](https://arxiv.org/abs/2505.03733) | 2025 | arXiv preprint |
| [SWE-PolyBench: A multi-language benchmark for repository level evaluation of coding agents](https://arxiv.org/abs/2504.08703) | 2025 | arXiv preprint |
| [Multi-SWE-bench: A Multilingual Benchmark for Issue Resolving](https://arxiv.org/abs/2504.02605) | 2025 | arXiv preprint |
| [Are "Solved Issues" in SWE-bench Really Solved Correctly? An Empirical Study](https://arxiv.org/abs/2503.15223) | 2025 | arXiv preprint |
| [FEA-Bench: A Benchmark for Evaluating Repository-Level Code Generation for Feature Implementation](https://arxiv.org/abs/2503.06680) | 2025 | ACL 2025 |
| [From Code to Courtroom: LLMs as the New Software Judges](https://arxiv.org/abs/2503.02246) | 2025 | arXiv preprint |
| [Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering](https://arxiv.org/abs/2502.13069) | 2025 | ICLR 2026 |
| [SWE-Lancer: Can Frontier LLMs Earn $1 Million from Real-World Freelance Software Engineering?](https://arxiv.org/abs/2502.12115) | 2025 | arXiv preprint |
| [Can LLMs Replace Human Evaluators? An Empirical Study of LLM-as-a-Judge in Software Engineering](https://arxiv.org/abs/2502.06193) | 2025 | ISSTA 2025 |
| [Otter: Generating Tests from Issues to Validate SWE Patches](https://arxiv.org/abs/2502.05368) | 2025 | ICML 2025 |
| [TDD-Bench Verified: Can LLMs Generate Tests for Issues Before They Get Resolved?](https://arxiv.org/abs/2412.02883) | 2024 | arXiv preprint |
| [Commit0: Library Generation from Scratch](https://arxiv.org/abs/2412.01769) | 2024 | arXiv preprint |
| [RedCode: Risky Code Execution and Generation Benchmark for Code Agents](https://arxiv.org/abs/2411.07781) | 2024 | NeurIPS 2024 |
| [AgentOps: Enabling Observability of LLM Agents](https://arxiv.org/abs/2411.05285) | 2024 | arXiv preprint |
| [Agent-as-a-Judge: Evaluate Agents with Agents](https://arxiv.org/abs/2410.10934) | 2024 | arXiv preprint |
| [MLE-bench: Evaluating Machine Learning Agents on Machine Learning Engineering](https://arxiv.org/abs/2410.07095) | 2024 | ICLR 2025 |
| [SWE-Bench+: Enhanced Coding Benchmark for LLMs](https://arxiv.org/abs/2410.06992) | 2024 | arXiv preprint |
| [SWE-bench Multimodal: Do AI Systems Generalize to Visual Software Domains?](https://arxiv.org/abs/2410.03859) | 2024 | arXiv preprint |
| [TestGenEval: A Real World Unit Test Generation and Test Completion Benchmark](https://arxiv.org/abs/2410.00752) | 2024 | arXiv preprint |
| [Large Language Monkeys: Scaling Inference Compute with Repeated Sampling](https://arxiv.org/abs/2407.21787) | 2024 | arXiv preprint |
| [AppWorld: A Controllable World of Apps and People for Benchmarking Interactive Coding Agents](https://arxiv.org/abs/2407.18901) | 2024 | ACL 2024 |
| [AI Agents That Matter](https://arxiv.org/abs/2407.01502) | 2024 | arXiv preprint |
| [BigCodeBench: Benchmarking Code Generation with Diverse Function Calls and Complex Instructions](https://arxiv.org/abs/2406.15877) | 2024 | ICLR 2025 |
| [SWT-Bench: Testing and Validating Real-World Bug-Fixes with Code Agents](https://arxiv.org/abs/2406.12952) | 2024 | arXiv preprint |
| [TESTEVAL: Benchmarking Large Language Models for Test Case Generation](https://arxiv.org/abs/2406.04531) | 2024 | NAACL 2025 Findings |
| [A Survey on Large Language Models for Code Generation](https://arxiv.org/abs/2406.00515) | 2024 | arXiv preprint |
| [LiveCodeBench: Holistic and Contamination Free Evaluation of Large Language Models for Code](https://arxiv.org/abs/2403.07974) | 2024 | ICLR 2025 |
| [Design2Code: Benchmarking Multimodal Code Generation for Automated Front-End Engineering](https://arxiv.org/abs/2403.03163) | 2024 | NAACL 2025 |
| [Breaking the Silence: the Threats of Using LLMs in Software Engineering](https://arxiv.org/abs/2312.08055) | 2023 | ICSE 2024 NIER |
| [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770) | 2023 | ICLR 2024 |
| [Software Testing with Large Language Models: Survey, Landscape, and Vision](https://arxiv.org/abs/2307.07221) | 2023 | IEEE TSE |
| [RepoBench: Benchmarking Repository-Level Code Auto-Completion Systems](https://arxiv.org/abs/2306.03091) | 2023 | arXiv preprint |
| [Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation](https://arxiv.org/abs/2305.01210) | 2023 | arXiv preprint |
| [Evaluating the Code Quality of AI-Assisted Code Generation Tools: An Empirical Study on GitHub Copilot, Amazon CodeWhisperer, and ChatGPT](https://arxiv.org/abs/2304.10778) | 2023 | arXiv preprint |
| [GitHub Copilot AI pair programmer: Asset or Liability?](https://arxiv.org/abs/2206.15331) | 2022 | arXiv preprint |
| [Evaluating Large Language Models Trained on Code](https://arxiv.org/abs/2107.03374) | 2021 | arXiv preprint |

### Adoption & impact

Effects on developers and organizations: productivity, workflows, economics, and education.

| Paper | Year | Venue |
| :--- | :--- | :--- |
| [Coding Factories: AI-Integrated Development Environments and the Reorganisation of Programming Labour](https://arxiv.org/abs/2612.30489) | 2026 | arXiv preprint |
| [Not All Agents Are Equal: Code Quality and Post-Merge Maintenance Across Five Autonomous Coding Agents in the Wild](https://arxiv.org/abs/2609.17598) | 2026 | arXiv preprint |
| [AI-to-AI Code Reviews of GitHub Pull Requests](https://arxiv.org/abs/2608.21311) | 2026 | ESEM 2026 |
| [Vibe Coding: Practice, Performance, Productivity, and Risk -A State-of-the-Art Review](https://arxiv.org/abs/2608.20446) | 2026 | arXiv preprint |
| [Agentic Coding in the Wild: Characterizing GitHub Copilot Traces at Production Scale](https://arxiv.org/abs/2608.00101) | 2026 | arXiv preprint |
| [Developer Experiences with Cursor AI-native IDE](https://arxiv.org/abs/2610.20618) | 2026 | arXiv preprint |
| ["Go Home Copilot, You're Drunk": Understanding Developer Responses to Agent-Generated Code Review Comments](https://arxiv.org/abs/2607.21997) | 2026 | arXiv preprint |
| [From Human-Centric to Agentic Code Review: The Impact of Different Generations of Generative AI Technology on Review Quality](https://arxiv.org/abs/2607.13196) | 2026 | ICSE 2027 |
| [From Conversation to Contribution: Characterizing Coding Agent in Open-Source Software](https://arxiv.org/abs/2607.05677) | 2026 | arXiv preprint |
| [Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code](https://arxiv.org/abs/2606.22721) | 2026 | KDD 2026 SE 3.0 Workshop |
| [Human-AI Collaboration and the Transformation of Software Engineering Work](https://arxiv.org/abs/2606.03394) | 2026 | arXiv preprint |
| [Collaborator or Assistant? How AI Coding Agents Partition Work Across Pull Request Lifecycles](https://arxiv.org/abs/2605.08017) | 2026 | AIWare 2026 |
| [These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests](https://arxiv.org/abs/2605.02273) | 2026 | EASE 2026 |
| [SWE-chat: Coding Agent Interactions From Real Users in the Wild](https://arxiv.org/abs/2604.20779) | 2026 | COLM 2026 |
| [From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests](https://arxiv.org/abs/2604.03196) | 2026 | MSR 2026 |
| [Investigating Autonomous Agent Contributions in the Wild: Activity Patterns and Code Change over Time](https://arxiv.org/abs/2604.00917) | 2026 | MSR 2026 |
| [Debt Behind the AI Boom: A Large-Scale Empirical Study of AI-Generated Code in the Wild](https://arxiv.org/abs/2603.28592) | 2026 | arXiv preprint |
| [Safer Builders, Risky Maintainers: A Comparative Study of Breaking Changes in Human vs Agentic PRs](https://arxiv.org/abs/2603.27524) | 2026 | MSR 2026 |
| [Novice Developers Produce Larger Review Overhead for Project Maintainers while Vibe Coding](https://arxiv.org/abs/2602.23905) | 2026 | MSR 2026 Mining Challenge |
| [AIDev: Studying AI Coding Agents on GitHub](https://arxiv.org/abs/2602.09185) | 2026 | arXiv preprint |
| [Why Agentic-PRs Get Rejected: A Comparative Study of Coding Agents](https://arxiv.org/abs/2602.04226) | 2026 | arXiv preprint |
| [How do Agents Refactor: An Empirical Study](https://arxiv.org/abs/2601.20160) | 2026 | MSR 2026 |
| [Agentic Much? Adoption of Coding Agents on GitHub](https://arxiv.org/abs/2601.18341) | 2026 | arXiv preprint |
| [Fingerprinting AI Coding Agents on GitHub](https://arxiv.org/abs/2601.17406) | 2026 | MSR 2026 |
| [Will It Survive? Deciphering the Fate of AI Agent-Authored Code in Open Source](https://arxiv.org/abs/2601.16809) | 2026 | arXiv preprint |
| [AI IDEs or Autonomous Agents? Measuring the Impact of Coding Agents on Software Development](https://arxiv.org/abs/2601.13597) | 2026 | arXiv preprint |
| [Security in the Age of AI Teammates: An Empirical Study of Agentic Pull Requests on GitHub](https://arxiv.org/abs/2601.00477) | 2026 | arXiv preprint |
| [How Do Agents Perform Code Optimization? An Empirical Study](https://arxiv.org/abs/2512.21757) | 2025 | arXiv preprint |
| [Speed at the Cost of Quality: How Cursor AI Increases Short-Term Velocity and Long-Term Complexity in Open-Source Projects](https://arxiv.org/abs/2511.04427) | 2025 | MSR 2026 |
| [A Survey of Vibe Coding with Large Language Models](https://arxiv.org/abs/2510.12399) | 2025 | arXiv preprint |
| [AI-Assisted Programming Decreases the Productivity of Experienced Developers by Increasing the Technical Debt and Maintenance Burden](https://arxiv.org/abs/2510.10165) | 2025 | WITS 2025 |
| [Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook -- a Grey Literature Review](https://arxiv.org/abs/2510.00328) | 2025 | arXiv preprint |
| [On the Use of Agentic Coding: An Empirical Study of Pull Requests on GitHub](https://arxiv.org/abs/2509.14745) | 2025 | arXiv preprint |
| [Large Language Models (LLMs) for Requirements Engineering (RE): A Systematic Literature Review](https://arxiv.org/abs/2509.11446) | 2025 | arXiv preprint |
| [Does AI Code Review Lead to Code Changes? A Case Study of GitHub Actions](https://arxiv.org/abs/2508.18771) | 2025 | arXiv preprint |
| ["My productivity is boosted, but ..." Demystifying Users' Perception on AI Coding Assistants](https://arxiv.org/abs/2508.12285) | 2025 | ASE 2025 |
| [The Rise of AI Teammates in Software Engineering (SE) 3.0: How Autonomous Coding Agents Are Reshaping Software Engineering](https://arxiv.org/abs/2507.15003) | 2025 | arXiv preprint |
| [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089) | 2025 | arXiv preprint |
| [The Impact of LLM-Assistants on Software Developer Productivity: A Systematic Review and Mapping Study](https://arxiv.org/abs/2507.03156) | 2025 | arXiv preprint |
| [Who is using AI to code? Global diffusion and impact of generative AI](https://arxiv.org/abs/2506.08945) | 2025 | arXiv preprint |
| [How much does AI impact development speed? An enterprise-based randomized controlled trial](https://arxiv.org/abs/2410.12944) | 2024 | arXiv preprint |
| [The Impact of Generative AI on Collaborative Open-Source Software Development: Evidence from GitHub Copilot](https://arxiv.org/abs/2410.02091) | 2024 | arXiv preprint |
| [Using AI-Based Coding Assistants in Practice: State of Affairs, Perceptions, and Ways Forward](https://arxiv.org/abs/2406.07765) | 2024 | Information and Software Technology |
| [Automatic Programming: Large Language Models and Beyond](https://arxiv.org/abs/2405.02213) | 2024 | arXiv preprint |
| [Beyond Code Generation: An Observational Study of ChatGPT Usage in Software Engineering Practice](https://arxiv.org/abs/2404.14901) | 2024 | FSE 2024 |
| [Bugs in Large Language Models Generated Code: An Empirical Study](https://arxiv.org/abs/2403.08937) | 2024 | arXiv preprint |
| [Transforming Software Development with Generative AI: Empirical Insights on Collaboration and Workflow](https://arxiv.org/abs/2405.01543) | 2024 | Springer 2024 |
| [An Empirical Study on Usage and Perceptions of LLMs in a Software Engineering Project](https://arxiv.org/abs/2401.16186) | 2024 | LLM4Code @ ICSE 2024 |
| [Generative Artificial Intelligence for Software Engineering -- A Research Agenda](https://arxiv.org/abs/2310.18648) | 2023 | arXiv preprint |
| [Large Language Models for Software Engineering: Survey and Open Problems](https://arxiv.org/abs/2310.03533) | 2023 | arXiv preprint |
| [Security Weaknesses of Copilot-Generated Code in GitHub Projects: An Empirical Study](https://arxiv.org/abs/2310.02059) | 2023 | ACM TOSEM |
| [Large Language Models for Software Engineering: A Systematic Literature Review](https://arxiv.org/abs/2308.10620) | 2023 | IEEE TSE |
| [Sea Change in Software Development: Economic and Productivity Analysis of the AI-Powered Developer Lifecycle](https://arxiv.org/abs/2306.15033) | 2023 | arXiv preprint |
| [Evaluating the Code Quality of AI-Assisted Code Generation Tools: An Empirical Study on GitHub Copilot, Amazon CodeWhisperer, and ChatGPT](https://arxiv.org/abs/2304.10778) | 2023 | arXiv preprint |
| [A Large-Scale Survey on the Usability of AI Programming Assistants: Successes and Challenges](https://arxiv.org/abs/2303.17125) | 2023 | ICSE 2024 |
| [The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://arxiv.org/abs/2302.06590) | 2023 | arXiv preprint |
| [GitHub Copilot AI pair programmer: Asset or Liability?](https://arxiv.org/abs/2206.15331) | 2022 | arXiv preprint |

## Open-source projects

[Filter projects on the website →](https://skyseraph.github.io/awesome-ade/projects/)

Grouped by layer and ordered by GitHub stars, highest first. A project appears under every layer it occupies. Packaging labels are recorded in the collection; license labels are the ones GitHub detects in each repository.

### Agent harness

The agent loop itself: model calls, tools, permissions, session state, and the command that turns a model into a coding agent.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [opencode](https://github.com/anomalyco/opencode) | CLI, TUI, Desktop app | MIT |
| [claude-code](https://github.com/anthropics/claude-code) | CLI, TUI, Editor extension, Integration | Not specified |
| [codex](https://github.com/openai/codex) | CLI, TUI, IDE or editor, Desktop app | Apache-2.0 |
| [pi](https://github.com/earendil-works/pi) | CLI, TUI, Library or SDK | MIT |
| [gemini-cli](https://github.com/google-gemini/gemini-cli) | CLI, TUI | Apache-2.0 |
| [OpenHands](https://github.com/OpenHands/OpenHands) | Web UI, Server or daemon, CLI | MIT |
| [ruflo](https://github.com/ruvnet/ruflo) | CLI, TUI | MIT |
| [cline](https://github.com/cline/cline) | IDE or editor, Editor extension, CLI, Desktop app, Library or SDK | Apache-2.0 |
| [MetaGPT](https://github.com/FoundationAgents/MetaGPT) | CLI, Library or SDK | MIT |
| [openinterpreter](https://github.com/openinterpreter/openinterpreter) | CLI, TUI | Apache-2.0 |
| [warp](https://github.com/warpdotdev/warp) | Desktop app | AGPL-3.0 |
| [goose](https://github.com/aaif-goose/goose) | CLI, Desktop app, Server or daemon | Apache-2.0 |
| [aider](https://github.com/Aider-AI/aider) | CLI, TUI | Apache-2.0 |
| [LangGraph](https://github.com/langchain-ai/langgraph) | Library or SDK | MIT |
| [Agno](https://github.com/agno-agi/agno) | Library or SDK, Server or daemon | Apache-2.0 |
| [oh-my-pi](https://github.com/can1357/oh-my-pi) | TUI | MIT |
| [Codewhale](https://github.com/codewhale-hq/Codewhale) | CLI, Desktop app | MIT |
| [continue](https://github.com/continuedev/continue) | CLI, Editor extension | Apache-2.0 |
| [ChatDev](https://github.com/OpenBMB/ChatDev) | CLI, Web UI | Apache-2.0 |
| [qwen-code](https://github.com/QwenLM/qwen-code) | CLI, Desktop app, Web UI, IDE or editor, Library or SDK | Apache-2.0 |
| [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) | Library or SDK | MIT |
| [smolagents](https://github.com/huggingface/smolagents) | Library or SDK, CLI | Apache-2.0 |
| [Mastra](https://github.com/mastra-ai/mastra) | Library or SDK, Server or daemon | Not specified |
| [crush](https://github.com/charmbracelet/crush) | TUI | Not specified |
| [AI SDK](https://github.com/vercel/ai) | Library or SDK | Not specified |
| [void](https://github.com/voideditor/void) | Desktop app | MIT |
| [grok-build](https://github.com/xai-org/grok-build) | TUI | Apache-2.0 |
| [kilocode](https://github.com/Kilo-Org/kilocode) | Editor extension, CLI | MIT |
| [jcode](https://github.com/1jehuang/jcode) | CLI, TUI | MIT |
| [prime-agent](https://github.com/PrimeIntellect-ai/prime-agent) | TUI | Not specified |
| [Pydantic AI](https://github.com/pydantic/pydantic-ai) | Library or SDK, TUI | MIT |
| [theia](https://github.com/eclipse-theia/theia) | IDE or editor, Library or SDK, Web UI | EPL-2.0 |
| [SWE-agent](https://github.com/SWE-agent/SWE-agent) | CLI | MIT |
| [coder](https://github.com/coder/coder) | Server or daemon | AGPL-3.0 |
| [DeepCode](https://github.com/HKUDS/DeepCode) | CLI, Library or SDK | MIT |
| [plandex](https://github.com/plandex-ai/plandex) | CLI, TUI, Server or daemon | MIT |
| [FreeHand](https://github.com/microsoft/FreeHand) | CLI | MIT |
| [freebuff](https://github.com/CodebuffAI/freebuff) | Desktop app, CLI, Web UI, Mobile app | Apache-2.0 |
| [MiMo-Code](https://github.com/XiaomiMiMo/MiMo-Code) | CLI, Desktop app | MIT |
| [trae-agent](https://github.com/bytedance/trae-agent) | CLI | MIT |
| [omnigent](https://github.com/omnigent-ai/omnigent) | Web UI, Server or daemon, Desktop app, CLI | Apache-2.0 |
| [copilot-cli](https://github.com/github/copilot-cli) | CLI, TUI | Not specified |
| [open-swe](https://github.com/langchain-ai/open-swe) | Web UI, Server or daemon, Integration | MIT |
| [VoltAgent](https://github.com/VoltAgent/voltagent) | Library or SDK | MIT |
| [mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent) | CLI, TUI | MIT |
| [claurst](https://github.com/Kuberwastaken/claurst) | TUI | GPL-3.0 |
| [harness-sdk](https://github.com/strands-agents/harness-sdk) | Library or SDK, CLI, Server or daemon | Apache-2.0 |
| [terax-ai](https://github.com/crynta/terax-ai) | TUI, Desktop app, IDE or editor | Apache-2.0 |
| [ZCode](https://github.com/zai-org/ZCode) | Desktop app, Web UI, CLI, TUI | Apache-2.0 |
| [claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python) | Library or SDK | MIT |
| [PI-Desktop](https://github.com/vastsa/PI-Desktop) | Desktop app | LGPL-3.0 |
| [flue](https://github.com/withastro/flue) | Library or SDK, CLI | Apache-2.0 |
| [kimi-code](https://github.com/MoonshotAI/kimi-code) | CLI, TUI, Desktop app | MIT |
| [openevolve](https://github.com/algorithmicsuperintelligence/openevolve) | CLI, Library or SDK | Apache-2.0 |
| [TrueForge](https://github.com/truefoundry/trueforge) | Web UI, Server or daemon, Library or SDK | MIT |
| [stagewise](https://github.com/stagewise-io/stagewise) | Desktop app | AGPL-3.0 |
| [Cloudflare Agents](https://github.com/cloudflare/agents) | Library or SDK | MIT |
| [mistral-vibe](https://github.com/mistralai/mistral-vibe) | CLI, TUI | Apache-2.0 |
| [Orkas](https://github.com/Orkas-AI/Orkas) | Desktop app | MIT |
| [vibesdk](https://github.com/cloudflare/vibesdk) | Library or SDK, Web UI | MIT |
| [iflow-cli](https://github.com/iflow-ai/iflow-cli) | CLI | Not specified |
| [antigravity-sdk-python](https://github.com/google-antigravity/antigravity-sdk-python) | Library or SDK | Apache-2.0 |
| [gptme](https://github.com/gptme/gptme) | CLI, TUI | MIT |
| [Omnara](https://github.com/omnara-ai/omnara) | Server or daemon, Web UI, CLI, Library or SDK | Apache-2.0 |
| [dgm](https://github.com/jennyzzt/dgm) | CLI | Apache-2.0 |
| [Agentless](https://github.com/OpenAutoCoder/Agentless) | CLI, Library or SDK | MIT |
| [Xum](https://github.com/coder/xum) | Desktop app, Server or daemon, Editor extension | AGPL-3.0 |
| [Microsoft Agent Framework](https://github.com/microsoft/agent-framework) | Library or SDK | MIT |

### Orchestrator

Runs and coordinates many agent sessions: queues, fan-out across worktrees, fleets, and merge-back.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [orca](https://github.com/stablyai/orca) | Desktop app, Mobile app, CLI | MIT |
| [t3code](https://github.com/pingdotgg/t3code) | Desktop app, Mobile app, Web UI | MIT |
| [OpenHands](https://github.com/OpenHands/OpenHands) | Web UI, Server or daemon, CLI | MIT |
| [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | Mobile app, Desktop app | AGPL-3.0 |
| [ruflo](https://github.com/ruvnet/ruflo) | CLI, TUI | MIT |
| [MetaGPT](https://github.com/FoundationAgents/MetaGPT) | CLI, Library or SDK | MIT |
| [multica](https://github.com/multica-ai/multica) | Web UI, Server or daemon, Desktop app | Not specified |
| [herdr](https://github.com/herdrdev/herdr) | TUI, Server or daemon, CLI | Apache-2.0 |
| [LangGraph](https://github.com/langchain-ai/langgraph) | Library or SDK | MIT |
| [Agno](https://github.com/agno-agi/agno) | Library or SDK, Server or daemon | Apache-2.0 |
| [oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) | CLI, Integration | Not specified |
| [AionUi](https://github.com/iOfficeAI/AionUi) | Desktop app, Web UI | Apache-2.0 |
| [ChatDev](https://github.com/OpenBMB/ChatDev) | CLI, Web UI | Apache-2.0 |
| [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) | Library or SDK | MIT |
| [Mastra](https://github.com/mastra-ai/mastra) | Library or SDK, Server or daemon | Not specified |
| [paseo](https://github.com/getpaseo/paseo) | Desktop app, Mobile app, Web UI, CLI | Not specified |
| [vibe-kanban](https://github.com/BloopAI/vibe-kanban) | Web UI, Server or daemon | Apache-2.0 |
| [symphony](https://github.com/openai/symphony) | Server or daemon | Apache-2.0 |
| [void](https://github.com/voideditor/void) | Desktop app | MIT |
| [Happy](https://github.com/slopus/happy) | Mobile app, CLI, Web UI, Server or daemon | MIT |
| [jcode](https://github.com/1jehuang/jcode) | CLI, TUI | MIT |
| [NemoClaw](https://github.com/NVIDIA/NemoClaw) | CLI, Library or SDK | Apache-2.0 |
| [openbot](https://github.com/openbot-hub/openbot) | Desktop app, Web UI | Not specified |
| [Gas Town](https://github.com/gastownhall/gastown) | CLI | MIT |
| [Paradev](https://github.com/ParadevAI/Paradev) | Desktop app, Mobile app | MIT |
| [DeepCode](https://github.com/HKUDS/DeepCode) | CLI, Library or SDK | MIT |
| [agent-orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) | Desktop app, Mobile app | Apache-2.0 |
| [cc-haha](https://github.com/NanmiCoder/cc-haha) | Desktop app, Mobile app, Web UI | Not specified |
| [Aperant](https://github.com/AndyMik90/Aperant) | Desktop app | AGPL-3.0 |
| [openchamber](https://github.com/openchamber/openchamber) | Desktop app, Web UI, Editor extension | MIT |
| [humanlayer](https://github.com/humanlayer/humanlayer) | Desktop app, Web UI, Server or daemon, CLI | Apache-2.0 |
| [omnigent](https://github.com/omnigent-ai/omnigent) | Web UI, Server or daemon, Desktop app, CLI | Apache-2.0 |
| [VoltAgent](https://github.com/VoltAgent/voltagent) | Library or SDK | MIT |
| [sandcastle](https://github.com/mattpocock/sandcastle) | Library or SDK, CLI | MIT |
| [openrig](https://github.com/mvschwarz/openrig) | CLI, Server or daemon, Web UI, TUI | Apache-2.0 |
| [claude-squad](https://github.com/smtg-ai/claude-squad) | TUI | AGPL-3.0 |
| [atlas](https://github.com/tryatlas/atlas) | Desktop app, CLI | Apache-2.0 |
| [ccpm](https://github.com/automazeio/ccpm) | Integration | MIT |
| [yao](https://github.com/YaoApp/yao) | Desktop app, Mobile app, Web UI, Server or daemon | Not specified |
| [agent-autoloop](https://github.com/KKKKhazix/agent-autoloop) | CLI, Server or daemon | MIT |
| [LoopForge](https://github.com/Tencent/LoopForge) | Web UI, Server or daemon | Not specified |
| [tuios](https://github.com/Gaurav-Gosain/tuios) | TUI, Server or daemon, CLI | MIT |
| [loopx](https://github.com/loopx-project/loopx) | CLI, Server or daemon, Desktop app | Apache-2.0 |
| [stagewise](https://github.com/stagewise-io/stagewise) | Desktop app | AGPL-3.0 |
| [mission-control](https://github.com/builderz-labs/mission-control) | Web UI, Server or daemon | MIT |
| [emdash](https://github.com/generalaction/emdash) | Desktop app | Apache-2.0 |
| [hapi](https://github.com/tiann/hapi) | Web UI, Mobile app, CLI, Server or daemon | AGPL-3.0 |
| [switch](https://github.com/sandbox-quantum/switch) | Server or daemon, Web UI | Not specified |
| [Orkas](https://github.com/Orkas-AI/Orkas) | Desktop app | MIT |
| [agent-of-empires](https://github.com/agent-of-empires/agent-of-empires) | TUI, Web UI | MIT |
| [codeg](https://github.com/spacering-net/codeg) | Desktop app, Server or daemon, Web UI | Apache-2.0 |
| [codex-host](https://github.com/BytePioneer-AI/codex-host) | Desktop app | LGPL-3.0 |
| [monocode](https://github.com/hardbeat920/monocode) | Desktop app, Mobile app | MIT |
| [kungfu](https://github.com/kungfu-systems/kungfu) | CLI, TUI, Web UI | Apache-2.0 |
| [Agents-Anywhere](https://github.com/anywhere-labs/Agents-Anywhere) | Desktop app, Mobile app, Web UI, CLI | Apache-2.0 |
| [CodexMonitor](https://github.com/Dimillian/CodexMonitor) | Desktop app | MIT |
| [background-agents](https://github.com/open-inspect/background-agents) | Web UI, Server or daemon | MIT |
| [Omnara](https://github.com/omnara-ai/omnara) | Server or daemon, Web UI, CLI, Library or SDK | Apache-2.0 |
| [Automaker](https://github.com/AutoMaker-Org/automaker) | Desktop app, Web UI, Server or daemon | Not specified |
| [Crystal](https://github.com/stravu/crystal) | Desktop app | MIT |
| [happier](https://github.com/happier-dev/happier) | Desktop app, Web UI, Mobile app, CLI, Server or daemon | MIT |
| [Sheprd](https://github.com/sheprd-labs/sheprd) | Desktop app, Mobile app, CLI | Apache-2.0 |
| [ralph-tui](https://github.com/subsy/ralph-tui) | TUI, CLI | MIT |
| [Nimbalyst](https://github.com/nimbalyst/nimbalyst) | Desktop app, Mobile app | MIT |
| [Xum](https://github.com/coder/xum) | Desktop app, Server or daemon, Editor extension | AGPL-3.0 |
| [CLI Agent Orchestrator](https://github.com/awslabs/cli-agent-orchestrator) | CLI, TUI, Web UI, Server or daemon | Apache-2.0 |
| [dmux](https://github.com/standardagents/dmux) | TUI, CLI | MIT |
| [Gas City](https://github.com/gastownhall/gascity) | CLI, Web UI, Server or daemon, Library or SDK | MIT |
| [Agent Deck](https://github.com/asheshgoplani/agent-deck) | TUI, CLI, Web UI | MIT |
| [kimaki](https://github.com/remorses/kimaki) | Server or daemon | MIT |
| [CCManager](https://github.com/kbwo/ccmanager) | TUI, CLI | MIT |
| [Parallel Code](https://github.com/johannesjo/parallel-code) | Desktop app, Mobile app | MIT |
| [takopi](https://github.com/banteg/takopi) | CLI, Integration | MIT |
| [Cyrus](https://github.com/cyrusagents/cyrus) | CLI, Server or daemon, Web UI | Apache-2.0 |
| [agent-manager](https://github.com/wainmann/agent-manager) | TUI, CLI | Apache-2.0 |
| [agentbox](https://github.com/madarco/agentbox) | Desktop app, CLI | MIT |
| [amux](https://github.com/mixpeek/amux) | Web UI, Server or daemon, Desktop app, Mobile app | Not specified |
| [Microsoft Agent Framework](https://github.com/microsoft/agent-framework) | Library or SDK | MIT |
| [Dodaios](https://github.com/Dodaios/Dodaios) | Desktop app | Apache-2.0 |
| [Dorothy](https://github.com/Charlie85270/Dorothy) | Desktop app | MIT |
| [Termic](https://github.com/simion/termic) | Desktop app | AGPL-3.0 |
| [Sculptor](https://github.com/imbue-ai/sculptor) | Desktop app | MIT |
| [Remote SWE Agents](https://github.com/aws-samples/remote-swe-agents) | Web UI, Server or daemon, Integration | Other |
| [Tempest](https://github.com/tempestai-dev/tempest) | Desktop app | Apache-2.0 |
| [ClaudeClaw](https://github.com/sbusso/claudeclaw) | Integration | MIT |
| [LoopTroop](https://github.com/looptroop-ai/LoopTroop) | Web UI, Server or daemon, CLI | MIT |
| [ccswarm](https://github.com/nwiizo/ccswarm) | CLI | MIT |
| [DAEX](https://github.com/arul28/DAEX) | Desktop app, Mobile app, Web UI, CLI, Server or daemon | AGPL-3.0 |
| [Intentic](https://github.com/intentic/intentic) | Web UI, Desktop app, Mobile app, Server or daemon | MIT |
| [Superagent](https://github.com/pungme/superagent-desktop) | Desktop app, Mobile app | MIT |
| [wsp](https://github.com/wsp-labs/wsp) | Desktop app, CLI | AGPL-3.0 |

### Surface

Where a person watches and steers: desktop, web, mobile, and terminal clients for agent sessions.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [orca](https://github.com/stablyai/orca) | Desktop app, Mobile app, CLI | MIT |
| [vscode](https://github.com/microsoft/vscode) | IDE or editor | MIT |
| [t3code](https://github.com/pingdotgg/t3code) | Desktop app, Mobile app, Web UI | MIT |
| [zed](https://github.com/zed-industries/zed) | IDE or editor | Not specified |
| [OpenHands](https://github.com/OpenHands/OpenHands) | Web UI, Server or daemon, CLI | MIT |
| [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | Mobile app, Desktop app | AGPL-3.0 |
| [warp](https://github.com/warpdotdev/warp) | Desktop app | AGPL-3.0 |
| [multica](https://github.com/multica-ai/multica) | Web UI, Server or daemon, Desktop app | Not specified |
| [herdr](https://github.com/herdrdev/herdr) | TUI, Server or daemon, CLI | Apache-2.0 |
| [oh-my-pi](https://github.com/can1357/oh-my-pi) | TUI | MIT |
| [Cua](https://github.com/trycua/cua) | CLI, Library or SDK, Server or daemon, Desktop app | MIT |
| [AionUi](https://github.com/iOfficeAI/AionUi) | Desktop app, Web UI | Apache-2.0 |
| [nanoclaw](https://github.com/nanocoai/nanoclaw) | Server or daemon | MIT |
| [paseo](https://github.com/getpaseo/paseo) | Desktop app, Mobile app, Web UI, CLI | Not specified |
| [cmux](https://github.com/manaflow-ai/cmux) | Desktop app | Not specified |
| [vibe-kanban](https://github.com/BloopAI/vibe-kanban) | Web UI, Server or daemon | Apache-2.0 |
| [onlook](https://github.com/onlook-dev/onlook) | Desktop app, IDE or editor | Apache-2.0 |
| [void](https://github.com/voideditor/void) | Desktop app | MIT |
| [Happy](https://github.com/slopus/happy) | Mobile app, CLI, Web UI, Server or daemon | MIT |
| [opcode](https://github.com/winfunc/opcode) | Desktop app | AGPL-3.0 |
| [Pydantic AI](https://github.com/pydantic/pydantic-ai) | Library or SDK, TUI | MIT |
| [theia](https://github.com/eclipse-theia/theia) | IDE or editor, Library or SDK, Web UI | EPL-2.0 |
| [openbot](https://github.com/openbot-hub/openbot) | Desktop app, Web UI | Not specified |
| [plannotator](https://github.com/backnotprop/plannotator) | Web UI, CLI | Apache-2.0 |
| [Paradev](https://github.com/ParadevAI/Paradev) | Desktop app, Mobile app | MIT |
| [claudian](https://github.com/YishenTu/claudian) | Editor extension | MIT |
| [agent-orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) | Desktop app, Mobile app | Apache-2.0 |
| [cc-haha](https://github.com/NanmiCoder/cc-haha) | Desktop app, Mobile app, Web UI | Not specified |
| [claudecodeui](https://github.com/siteboon/claudecodeui) | Web UI | AGPL-3.0 |
| [Aperant](https://github.com/AndyMik90/Aperant) | Desktop app | AGPL-3.0 |
| [openchamber](https://github.com/openchamber/openchamber) | Desktop app, Web UI, Editor extension | MIT |
| [humanlayer](https://github.com/humanlayer/humanlayer) | Desktop app, Web UI, Server or daemon, CLI | Apache-2.0 |
| [omnigent](https://github.com/omnigent-ai/omnigent) | Web UI, Server or daemon, Desktop app, CLI | Apache-2.0 |
| [hunk](https://github.com/modem-dev/hunk) | TUI, Web UI | MIT |
| [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | TUI | MIT |
| [terax-ai](https://github.com/crynta/terax-ai) | TUI, Desktop app, IDE or editor | Apache-2.0 |
| [openrig](https://github.com/mvschwarz/openrig) | CLI, Server or daemon, Web UI, TUI | Apache-2.0 |
| [claude-squad](https://github.com/smtg-ai/claude-squad) | TUI | AGPL-3.0 |
| [PI-Desktop](https://github.com/vastsa/PI-Desktop) | Desktop app | LGPL-3.0 |
| [thinkrail](https://github.com/JetBrains/thinkrail) | Desktop app, CLI | Apache-2.0 |
| [yao](https://github.com/YaoApp/yao) | Desktop app, Mobile app, Web UI, Server or daemon | Not specified |
| [obsidian-copilot](https://github.com/logancyang/obsidian-copilot) | Editor extension | AGPL-3.0 |
| [coucou](https://github.com/Louis-CFM/coucou) | Desktop app, Mobile app | MIT |
| [TrueForge](https://github.com/truefoundry/trueforge) | Web UI, Server or daemon, Library or SDK | MIT |
| [tuios](https://github.com/Gaurav-Gosain/tuios) | TUI, Server or daemon, CLI | MIT |
| [stagewise](https://github.com/stagewise-io/stagewise) | Desktop app | AGPL-3.0 |
| [emdash](https://github.com/generalaction/emdash) | Desktop app | Apache-2.0 |
| [Kun](https://github.com/KunAgent/Kun) | Desktop app | Not specified |
| [hapi](https://github.com/tiann/hapi) | Web UI, Mobile app, CLI, Server or daemon | AGPL-3.0 |
| [Orkas](https://github.com/Orkas-AI/Orkas) | Desktop app | MIT |
| [vibesdk](https://github.com/cloudflare/vibesdk) | Library or SDK, Web UI | MIT |
| [agent-of-empires](https://github.com/agent-of-empires/agent-of-empires) | TUI, Web UI | MIT |
| [omnirush-gui](https://github.com/omnirush-ai/omnirush-gui) | Desktop app | Not specified |
| [codeg](https://github.com/spacering-net/codeg) | Desktop app, Server or daemon, Web UI | Apache-2.0 |
| [codex-host](https://github.com/BytePioneer-AI/codex-host) | Desktop app | LGPL-3.0 |
| [VibeTunnel](https://github.com/amantus-ai/vibetunnel) | Desktop app, Web UI, CLI, Server or daemon | MIT |
| [monocode](https://github.com/hardbeat920/monocode) | Desktop app, Mobile app | MIT |
| [Agents-Anywhere](https://github.com/anywhere-labs/Agents-Anywhere) | Desktop app, Mobile app, Web UI, CLI | Apache-2.0 |
| [CodexMonitor](https://github.com/Dimillian/CodexMonitor) | Desktop app | MIT |
| [pebrel](https://github.com/Kuddev/pebrel) | Desktop app, Mobile app | GPL-3.0 |
| [Kettu](https://github.com/KettuAI/Kettu) | Desktop app | AGPL-3.0 |
| [Omnara](https://github.com/omnara-ai/omnara) | Server or daemon, Web UI, CLI, Library or SDK | Apache-2.0 |
| [Automaker](https://github.com/AutoMaker-Org/automaker) | Desktop app, Web UI, Server or daemon | Not specified |
| [Crystal](https://github.com/stravu/crystal) | Desktop app | MIT |
| [happier](https://github.com/happier-dev/happier) | Desktop app, Web UI, Mobile app, CLI, Server or daemon | MIT |
| [Sheprd](https://github.com/sheprd-labs/sheprd) | Desktop app, Mobile app, CLI | Apache-2.0 |
| [ralph-tui](https://github.com/subsy/ralph-tui) | TUI, CLI | MIT |
| [Nimbalyst](https://github.com/nimbalyst/nimbalyst) | Desktop app, Mobile app | MIT |
| [Zoo-Code](https://github.com/Zoo-Code-Org/Zoo-Code) | Editor extension | Apache-2.0 |
| [Xum](https://github.com/coder/xum) | Desktop app, Server or daemon, Editor extension | AGPL-3.0 |
| [CLI Agent Orchestrator](https://github.com/awslabs/cli-agent-orchestrator) | CLI, TUI, Web UI, Server or daemon | Apache-2.0 |
| [dmux](https://github.com/standardagents/dmux) | TUI, CLI | MIT |
| [Gas City](https://github.com/gastownhall/gascity) | CLI, Web UI, Server or daemon, Library or SDK | MIT |
| [pi-gui](https://github.com/minghinmatthewlam/pi-gui) | Desktop app | MIT |
| [Crit](https://github.com/tomasz-tomczyk/crit) | CLI, Web UI, Integration | MIT |
| [Agent Deck](https://github.com/asheshgoplani/agent-deck) | TUI, CLI, Web UI | MIT |
| [kimaki](https://github.com/remorses/kimaki) | Server or daemon | MIT |
| [CCManager](https://github.com/kbwo/ccmanager) | TUI, CLI | MIT |
| [antigem](https://github.com/antigem/antigem) | Mobile app, IDE or editor | GPL-3.0 |
| [Parallel Code](https://github.com/johannesjo/parallel-code) | Desktop app, Mobile app | MIT |
| [eca](https://github.com/editor-code-assistant/eca) | Library or SDK, Editor extension | Apache-2.0 |
| [takopi](https://github.com/banteg/takopi) | CLI, Integration | MIT |
| [agent-manager](https://github.com/wainmann/agent-manager) | TUI, CLI | Apache-2.0 |
| [agentbox](https://github.com/madarco/agentbox) | Desktop app, CLI | MIT |
| [amux](https://github.com/mixpeek/amux) | Web UI, Server or daemon, Desktop app, Mobile app | Not specified |
| [acp-ui](https://github.com/formulahendry/acp-ui) | Web UI, Desktop app, Mobile app | MIT |
| [Dodaios](https://github.com/Dodaios/Dodaios) | Desktop app | Apache-2.0 |
| [vscode-acp](https://github.com/formulahendry/vscode-acp) | Editor extension | MIT |
| [Dorothy](https://github.com/Charlie85270/Dorothy) | Desktop app | MIT |
| [Termic](https://github.com/simion/termic) | Desktop app | AGPL-3.0 |
| [Sculptor](https://github.com/imbue-ai/sculptor) | Desktop app | MIT |
| [Tempest](https://github.com/tempestai-dev/tempest) | Desktop app | Apache-2.0 |
| [DAEX](https://github.com/arul28/DAEX) | Desktop app, Mobile app, Web UI, CLI, Server or daemon | AGPL-3.0 |
| [Intentic](https://github.com/intentic/intentic) | Web UI, Desktop app, Mobile app, Server or daemon | MIT |
| [Superagent](https://github.com/pungme/superagent-desktop) | Desktop app, Mobile app | MIT |
| [wsp](https://github.com/wsp-labs/wsp) | Desktop app, CLI | AGPL-3.0 |

### Isolation & runtime

Keeps agents apart and gives them somewhere to run: worktree managers, containers, microVMs, sandbox APIs, and remote development environments.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [Cua](https://github.com/trycua/cua) | CLI, Library or SDK, Server or daemon, Desktop app | MIT |
| [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) | Library or SDK | MIT |
| [symphony](https://github.com/openai/symphony) | Server or daemon | Apache-2.0 |
| [NemoClaw](https://github.com/NVIDIA/NemoClaw) | CLI, Library or SDK | Apache-2.0 |
| [OpenSandbox](https://github.com/opensandbox-group/OpenSandbox) | Server or daemon, Library or SDK | Apache-2.0 |
| [coder](https://github.com/coder/coder) | Server or daemon | AGPL-3.0 |
| [E2B](https://github.com/e2b-dev/E2B) | Library or SDK, Server or daemon, CLI | Apache-2.0 |
| [CubeSandbox](https://github.com/TencentCloud/CubeSandbox) | Server or daemon, Library or SDK | Not specified |
| [worktrunk](https://github.com/max-sixty/worktrunk) | CLI | Apache-2.0 |
| [sandcastle](https://github.com/mattpocock/sandcastle) | Library or SDK, CLI | MIT |
| [microsandbox](https://github.com/superradcompany/microsandbox) | CLI, Library or SDK, Server or daemon | Apache-2.0 |
| [Sandbox Runtime](https://github.com/anthropics/sandbox-runtime) | CLI, Library or SDK | Apache-2.0 |
| [flue](https://github.com/withastro/flue) | Library or SDK, CLI | Apache-2.0 |
| [Steel](https://github.com/steel-dev/steel-browser) | Server or daemon, Web UI | Apache-2.0 |
| [smolvm](https://github.com/smol-machines/smolvm) | CLI, Library or SDK | Apache-2.0 |
| [TrueForge](https://github.com/truefoundry/trueforge) | Web UI, Server or daemon, Library or SDK | MIT |
| [sandbox](https://github.com/agent-infra/sandbox) | Server or daemon, Library or SDK, CLI | Apache-2.0 |
| [Cloudflare Agents](https://github.com/cloudflare/agents) | Library or SDK | MIT |
| [sandstorm](https://github.com/deeplethe/sandstorm) | Server or daemon | Apache-2.0 |
| [nono](https://github.com/nolabs-ai/nono) | CLI, Library or SDK | Apache-2.0 |
| [vibesdk](https://github.com/cloudflare/vibesdk) | Library or SDK, Web UI | MIT |
| [agent-sandbox](https://github.com/kubernetes-sigs/agent-sandbox) | Library or SDK | Apache-2.0 |
| [agentos](https://github.com/rivet-dev/agentos) | Library or SDK, Server or daemon | Apache-2.0 |
| [Omnara](https://github.com/omnara-ai/omnara) | Server or daemon, Web UI, CLI, Library or SDK | Apache-2.0 |
| [arrakis](https://github.com/abshkbh/arrakis) | Server or daemon, Library or SDK, CLI | AGPL-3.0 |
| [box](https://github.com/strands-agents/box) | CLI, Library or SDK | Apache-2.0 |
| [coop](https://github.com/trailofbits/coop) | CLI | Apache-2.0 |
| [SWE-ReX](https://github.com/SWE-agent/SWE-ReX) | Library or SDK | MIT |
| [matchlock](https://github.com/jingkaihe/matchlock) | CLI | MIT |
| [agentbox](https://github.com/madarco/agentbox) | Desktop app, CLI | MIT |
| [kern](https://github.com/getkern/kern) | CLI, Library or SDK | Apache-2.0 |
| [sandvault](https://github.com/webcoyote/sandvault) | CLI | Apache-2.0 |
| [quicksand](https://github.com/microsoft/quicksand) | Library or SDK, CLI | MIT |
| [Greywall](https://github.com/GreyhavenHQ/greywall) | CLI | Apache-2.0 |
| [RepoLaunch](https://github.com/microsoft/RepoLaunch) | CLI, Library or SDK | MIT |
| [Remote SWE Agents](https://github.com/aws-samples/remote-swe-agents) | Web UI, Server or daemon, Integration | Other |
| [Tempest](https://github.com/tempestai-dev/tempest) | Desktop app | Apache-2.0 |
| [DAEX](https://github.com/arul28/DAEX) | Desktop app, Mobile app, Web UI, CLI, Server or daemon | AGPL-3.0 |
| [Intentic](https://github.com/intentic/intentic) | Web UI, Desktop app, Mobile app, Server or daemon | MIT |
| [wsp](https://github.com/wsp-labs/wsp) | Desktop app, CLI | AGPL-3.0 |

### Context & memory

What the agent knows: codebase indexing and retrieval, memory systems, and documentation or rules providers.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [graphify](https://github.com/Graphify-Labs/graphify) | Integration, CLI | Apache-2.0 |
| [claude-mem](https://github.com/thedotmack/claude-mem) | Integration, Server or daemon | Apache-2.0 |
| [archify](https://github.com/tt-a1i/archify) | Integration | Apache-2.0 |
| [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | Integration, Web UI | MIT |
| [MCP reference servers](https://github.com/modelcontextprotocol/servers) | Server or daemon | Not specified |
| [ruflo](https://github.com/ruvnet/ruflo) | CLI, TUI | MIT |
| [headroom](https://github.com/headroomlabs-ai/headroom) | Library or SDK, Server or daemon | Apache-2.0 |
| [codegraph](https://github.com/colbymchenry/codegraph) | CLI, Server or daemon, Integration | MIT |
| [context7](https://github.com/upstash/context7) | Server or daemon, CLI | MIT |
| [codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) | Server or daemon | MIT |
| [LangGraph](https://github.com/langchain-ai/langgraph) | Library or SDK | MIT |
| [context-mode](https://github.com/mksglu/context-mode) | Integration, Server or daemon | Not specified |
| [serena](https://github.com/oraios/serena) | Server or daemon, CLI | Not specified |
| [TencentDB-Agent-Memory](https://github.com/TencentCloud/TencentDB-Agent-Memory) | Server or daemon, Library or SDK | Not specified |
| [agentmemory](https://github.com/rohitg00/agentmemory) | CLI, Library or SDK, Server or daemon | Apache-2.0 |
| [Mastra](https://github.com/mastra-ai/mastra) | Library or SDK, Server or daemon | Not specified |
| [repomix](https://github.com/yamadashy/repomix) | CLI, Server or daemon, Web UI | MIT |
| [beads](https://github.com/gastownhall/beads) | CLI | MIT |
| [planning-with-files](https://github.com/OthmanAdi/planning-with-files) | Integration | MIT |
| [xerj](https://github.com/xerj-org/xerj) | CLI, Server or daemon | Apache-2.0 |
| [Pydantic AI](https://github.com/pydantic/pydantic-ai) | Library or SDK, TUI | MIT |
| [ai-memory](https://github.com/akitaonrails/ai-memory) | CLI, Library or SDK | MIT |
| [Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) | Server or daemon | MIT |
| [Trellis](https://github.com/mindfold-ai/Trellis) | CLI, Integration | AGPL-3.0 |
| [EverOS](https://github.com/EverMind-AI/EverOS) | Integration, Server or daemon | Apache-2.0 |
| [claude-context](https://github.com/zilliztech/claude-context) | Server or daemon | MIT |
| [gsd-core](https://github.com/open-gsd/gsd-core) | CLI, Integration | MIT |
| [Trail-Code](https://github.com/trailhq/Trail-Code) | CLI, Server or daemon | MIT |
| [VoltAgent](https://github.com/VoltAgent/voltagent) | Library or SDK | MIT |
| [gentle-ai](https://github.com/Gentleman-Programming/gentle-ai) | CLI, Integration | MIT |
| [openrig](https://github.com/mvschwarz/openrig) | CLI, Server or daemon, Web UI, TUI | Apache-2.0 |
| [engram](https://github.com/Gentleman-Programming/engram) | CLI, Server or daemon, TUI | MIT |
| [repowise](https://github.com/repowise-dev/repowise) | CLI, Server or daemon | AGPL-3.0 |
| [thinkrail](https://github.com/JetBrains/thinkrail) | Desktop app, CLI | Apache-2.0 |
| [semble](https://github.com/MinishLab/semble) | CLI, Server or daemon, Library or SDK | MIT |
| [obsidian-mind](https://github.com/breferrari/obsidian-mind) | Editor extension | MIT |
| [cli](https://github.com/entireio/cli) | CLI, Server or daemon | MIT |
| [kungfu](https://github.com/kungfu-systems/kungfu) | CLI, TUI, Web UI | Apache-2.0 |
| [RPG-ZeroRepo](https://github.com/microsoft/RPG-ZeroRepo) | Integration, CLI, Library or SDK | MIT |
| [ClickHouse Loom](https://github.com/ClickHouse/loom) | Server or daemon, CLI, Library or SDK, Integration, Web UI | Apache-2.0 |
| [Tempest](https://github.com/tempestai-dev/tempest) | Desktop app | Apache-2.0 |
| [ClaudeClaw](https://github.com/sbusso/claudeclaw) | Integration | MIT |

### Skills & methods

Skill libraries, methodologies, and system prompts that tell coding agents how to work.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [rea](https://github.com/morluto/rea) | CLI, Server or daemon, Integration | MIT |
| [superpowers](https://github.com/obra/superpowers) | Integration | MIT |
| [ECC](https://github.com/affaan-m/ECC) | Integration, CLI | MIT |
| [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | Integration | Not specified |
| [ponytail](https://github.com/DietrichGebert/ponytail) | Integration | MIT |
| [skills](https://github.com/anthropics/skills) | Integration | Not specified |
| [graphify](https://github.com/Graphify-Labs/graphify) | Integration, CLI | Apache-2.0 |
| [spec-kit](https://github.com/github/spec-kit) | CLI, Integration | MIT |
| [gstack](https://github.com/garrytan/gstack) | Integration | MIT |
| [taste-skill](https://github.com/Leonxlnx/taste-skill) | Library or SDK | MIT |
| [impeccable](https://github.com/pbakaus/impeccable) | Library or SDK | Apache-2.0 |
| [caveman](https://github.com/JuliusBrussee/caveman) | Integration, Server or daemon, Desktop app | Apache-2.0 |
| [agent-skills](https://github.com/addyosmani/agent-skills) | Integration | MIT |
| [Browser Use](https://github.com/browser-use/browser-use) | CLI, Library or SDK, Server or daemon | MIT |
| [archify](https://github.com/tt-a1i/archify) | Integration | Apache-2.0 |
| [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | Integration, Web UI | MIT |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | CLI | MIT |
| [BMad Method](https://github.com/bmad-code-org/BMAD-METHOD) | CLI | Not specified |
| [claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Integration | Apache-2.0 |
| [skills](https://github.com/vercel-labs/skills) | CLI | MIT |
| [agents](https://github.com/wshobson/agents) | Integration | MIT |
| [awesome-copilot](https://github.com/github/awesome-copilot) | Integration | MIT |
| [oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) | CLI, Integration | Not specified |
| [agent-skills](https://github.com/vercel-labs/agent-skills) | Integration | Not specified |
| [claude-code-templates](https://github.com/davila7/claude-code-templates) | CLI, Integration | MIT |
| [modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | Integration | Apache-2.0 |
| [planning-with-files](https://github.com/OthmanAdi/planning-with-files) | Integration | MIT |
| [skills](https://github.com/google/skills) | Integration | Apache-2.0 |
| [agent&#95;skills](https://github.com/janestreet/agent_skills) | Integration | MIT |
| [stitch-skills](https://github.com/google-labs-code/stitch-skills) | Library or SDK | Apache-2.0 |
| [Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) | Integration | MIT |
| [gsd-core](https://github.com/open-gsd/gsd-core) | CLI, Integration | MIT |
| [loop-engineering](https://github.com/cobusgreyling/loop-engineering) | CLI, Integration | MIT |
| [openskills](https://github.com/numman-ali/openskills) | CLI | Not specified |
| [pstack](https://github.com/backnotprop/pstack) | Integration | MIT |
| [gentle-ai](https://github.com/Gentleman-Programming/gentle-ai) | CLI, Integration | MIT |
| [claude-code-infrastructure-showcase](https://github.com/diet103/claude-code-infrastructure-showcase) | Integration | MIT |
| [skills](https://github.com/trailofbits/skills) | Integration | CC-BY-SA-4.0 |
| [superpowers-zh](https://github.com/jnMetaCode/superpowers-zh) | Integration | MIT |
| [ccpm](https://github.com/automazeio/ccpm) | Integration | MIT |
| [skills-manager](https://github.com/xingkongliang/skills-manager) | Desktop app | MIT |
| [autoharness](https://github.com/tigerless-labs/autoharness) | Integration | MIT |
| [aidlc-workflows](https://github.com/awslabs/aidlc-workflows) | CLI, Integration | Other |
| [TrueForge](https://github.com/truefoundry/trueforge) | Web UI, Server or daemon, Library or SDK | MIT |
| [agent-skills](https://github.com/tech-leads-club/agent-skills) | Integration, Server or daemon | Not specified |
| [autoresearch](https://github.com/uditgoenka/autoresearch) | Integration | MIT |
| [dev-browser](https://github.com/SawyerHood/dev-browser) | Integration | MIT |
| [agent-os](https://github.com/buildermethods/agent-os) | Integration | MIT |
| [conductor](https://github.com/gemini-cli-extensions/conductor) | Integration | Apache-2.0 |
| [skills](https://github.com/cloudflare/skills) | Integration | Apache-2.0 |
| [cc-sdd](https://github.com/gotalab/cc-sdd) | Integration | MIT |
| [vibium](https://github.com/VibiumDev/vibium) | CLI, Server or daemon, Library or SDK | Apache-2.0 |
| [Sculptor](https://github.com/imbue-ai/sculptor) | Desktop app | MIT |

### Planning & spec

Turns goals into specifications, plans, and task boards before or during agent runs.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [superpowers](https://github.com/obra/superpowers) | Integration | MIT |
| [spec-kit](https://github.com/github/spec-kit) | CLI, Integration | MIT |
| [agent-skills](https://github.com/addyosmani/agent-skills) | Integration | MIT |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | CLI | MIT |
| [multica](https://github.com/multica-ai/multica) | Web UI, Server or daemon, Desktop app | Not specified |
| [BMad Method](https://github.com/bmad-code-org/BMAD-METHOD) | CLI | Not specified |
| [beads](https://github.com/gastownhall/beads) | CLI | MIT |
| [vibe-kanban](https://github.com/BloopAI/vibe-kanban) | Web UI, Server or daemon | Apache-2.0 |
| [planning-with-files](https://github.com/OthmanAdi/planning-with-files) | Integration | MIT |
| [Taskmaster](https://github.com/eyaltoledano/claude-task-master) | CLI, Server or daemon, Integration | Not specified |
| [Gas Town](https://github.com/gastownhall/gastown) | CLI | MIT |
| [plannotator](https://github.com/backnotprop/plannotator) | Web UI, CLI | Apache-2.0 |
| [Trellis](https://github.com/mindfold-ai/Trellis) | CLI, Integration | AGPL-3.0 |
| [Aperant](https://github.com/AndyMik90/Aperant) | Desktop app | AGPL-3.0 |
| [gsd-core](https://github.com/open-gsd/gsd-core) | CLI, Integration | MIT |
| [superpowers-zh](https://github.com/jnMetaCode/superpowers-zh) | Integration | MIT |
| [thinkrail](https://github.com/JetBrains/thinkrail) | Desktop app, CLI | Apache-2.0 |
| [ccpm](https://github.com/automazeio/ccpm) | Integration | MIT |
| [yao](https://github.com/YaoApp/yao) | Desktop app, Mobile app, Web UI, Server or daemon | Not specified |
| [Backlog.md](https://github.com/MrLesk/Backlog.md) | CLI, TUI, Web UI | MIT |
| [aidlc-workflows](https://github.com/awslabs/aidlc-workflows) | CLI, Integration | Other |
| [agent-os](https://github.com/buildermethods/agent-os) | Integration | MIT |
| [spec-workflow-mcp](https://github.com/Pimzino/spec-workflow-mcp) | Server or daemon, Editor extension | GPL-3.0 |
| [conductor](https://github.com/gemini-cli-extensions/conductor) | Integration | Apache-2.0 |
| [cc-sdd](https://github.com/gotalab/cc-sdd) | Integration | MIT |
| [Automaker](https://github.com/AutoMaker-Org/automaker) | Desktop app, Web UI, Server or daemon | Not specified |
| [ralph-tui](https://github.com/subsy/ralph-tui) | TUI, CLI | MIT |
| [spec-kitty](https://github.com/open-kitty/spec-kitty) | CLI | EUPL-1.2 |
| [Gas City](https://github.com/gastownhall/gascity) | CLI, Web UI, Server or daemon, Library or SDK | MIT |
| [amux](https://github.com/mixpeek/amux) | Web UI, Server or daemon, Desktop app, Mobile app | Not specified |
| [RPG-ZeroRepo](https://github.com/microsoft/RPG-ZeroRepo) | Integration, CLI, Library or SDK | MIT |
| [Dodaios](https://github.com/Dodaios/Dodaios) | Desktop app | Apache-2.0 |
| [Dorothy](https://github.com/Charlie85270/Dorothy) | Desktop app | MIT |
| [LoopTroop](https://github.com/looptroop-ai/LoopTroop) | Web UI, Server or daemon, CLI | MIT |
| [ccswarm](https://github.com/nwiizo/ccswarm) | CLI | MIT |
| [Intentic](https://github.com/intentic/intentic) | Web UI, Desktop app, Mobile app, Server or daemon | MIT |

### Review & quality

Reviews agent output and gates what ships: review agents, QA loops, security audits, and guardrails.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [orca](https://github.com/stablyai/orca) | Desktop app, Mobile app, CLI | MIT |
| [gstack](https://github.com/garrytan/gstack) | Integration | MIT |
| [agent-skills](https://github.com/addyosmani/agent-skills) | Integration | MIT |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Integration | MIT |
| [open-code-review](https://github.com/alibaba/open-code-review) | CLI, Integration | Apache-2.0 |
| [codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) | Server or daemon | MIT |
| [SkillSpector](https://github.com/NVIDIA/SkillSpector) | CLI, Library or SDK | Apache-2.0 |
| [symphony](https://github.com/openai/symphony) | Server or daemon | Apache-2.0 |
| [plannotator](https://github.com/backnotprop/plannotator) | Web UI, CLI | Apache-2.0 |
| [pr-agent](https://github.com/The-PR-Agent/pr-agent) | CLI, Integration, Server or daemon | MIT |
| [codex-security](https://github.com/openai/codex-security) | CLI, Integration, Library or SDK | Apache-2.0 |
| [Aperant](https://github.com/AndyMik90/Aperant) | Desktop app | AGPL-3.0 |
| [failproofai](https://github.com/FailproofAI/failproofai) | CLI, Integration | Not specified |
| [gentle-ai](https://github.com/Gentleman-Programming/gentle-ai) | CLI, Integration | MIT |
| [hunk](https://github.com/modem-dev/hunk) | TUI, Web UI | MIT |
| [skills](https://github.com/trailofbits/skills) | Integration | CC-BY-SA-4.0 |
| [deepsec](https://github.com/vercel-labs/deepsec) | CLI | Apache-2.0 |
| [repowise](https://github.com/repowise-dev/repowise) | CLI, Server or daemon | AGPL-3.0 |
| [claude-code-security-review](https://github.com/anthropics/claude-code-security-review) | Integration | MIT |
| [DeepAudit](https://github.com/lintsinghua/DeepAudit) | CLI, Web UI | AGPL-3.0 |
| [LoopForge](https://github.com/Tencent/LoopForge) | Web UI, Server or daemon | Not specified |
| [anti-slop](https://github.com/dmmulroy/anti-slop) | Integration | MIT |
| [destructive&#95;command&#95;guard](https://github.com/Dicklesworthstone/destructive_command_guard) | CLI | Not specified |
| [nono](https://github.com/nolabs-ai/nono) | CLI, Library or SDK | Apache-2.0 |
| [SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) | CLI, Library or SDK | Apache-2.0 |
| [desloppify](https://github.com/peteromallet/desloppify) | CLI | Not specified |
| [stop-that-shit](https://github.com/lennney/stop-that-shit) | Integration | MIT |
| [cc-sdd](https://github.com/gotalab/cc-sdd) | Integration | MIT |
| [agent-scan](https://github.com/snyk/agent-scan) | CLI | Apache-2.0 |
| [mantis](https://github.com/google/mantis) | Library or SDK | Apache-2.0 |
| [vibium](https://github.com/VibiumDev/vibium) | CLI, Server or daemon, Library or SDK | Apache-2.0 |
| [Sheprd](https://github.com/sheprd-labs/sheprd) | Desktop app, Mobile app, CLI | Apache-2.0 |
| [Nimbalyst](https://github.com/nimbalyst/nimbalyst) | Desktop app, Mobile app | MIT |
| [spec-kitty](https://github.com/open-kitty/spec-kitty) | CLI | EUPL-1.2 |
| [Gas City](https://github.com/gastownhall/gascity) | CLI, Web UI, Server or daemon, Library or SDK | MIT |
| [Crit](https://github.com/tomasz-tomczyk/crit) | CLI, Web UI, Integration | MIT |
| [Parallel Code](https://github.com/johannesjo/parallel-code) | Desktop app, Mobile app | MIT |
| [security](https://github.com/gemini-cli-extensions/security) | Integration | Apache-2.0 |
| [agent-manager](https://github.com/wainmann/agent-manager) | TUI, CLI | Apache-2.0 |
| [code-review](https://github.com/gemini-cli-extensions/code-review) | Integration | Apache-2.0 |
| [Dodaios](https://github.com/Dodaios/Dodaios) | Desktop app | Apache-2.0 |
| [RepoAudit](https://github.com/PurCL/RepoAudit) | CLI, Library or SDK | Not specified |
| [LoopTroop](https://github.com/looptroop-ai/LoopTroop) | Web UI, Server or daemon, CLI | MIT |
| [ccswarm](https://github.com/nwiizo/ccswarm) | CLI | MIT |
| [Superagent](https://github.com/pungme/superagent-desktop) | Desktop app, Mobile app | MIT |
| [Mergestorm MCP](https://github.com/marginsystems/mergestorm-mcp) | Server or daemon, Integration | MIT |

### Workflow integration

Connects agents to issue trackers, pull requests, CI, and chat platforms.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [orca](https://github.com/stablyai/orca) | Desktop app, Mobile app, CLI | MIT |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Integration | MIT |
| [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | Mobile app, Desktop app | AGPL-3.0 |
| [multica](https://github.com/multica-ai/multica) | Web UI, Server or daemon, Desktop app | Not specified |
| [open-code-review](https://github.com/alibaba/open-code-review) | CLI, Integration | Apache-2.0 |
| [Agno](https://github.com/agno-agi/agno) | Library or SDK, Server or daemon | Apache-2.0 |
| [github-mcp-server](https://github.com/github/github-mcp-server) | Server or daemon | MIT |
| [beads](https://github.com/gastownhall/beads) | CLI | MIT |
| [symphony](https://github.com/openai/symphony) | Server or daemon | Apache-2.0 |
| [pr-agent](https://github.com/The-PR-Agent/pr-agent) | CLI, Integration, Server or daemon | MIT |
| [cc-connect](https://github.com/chenhg5/cc-connect) | Server or daemon, CLI | Not specified |
| [Trellis](https://github.com/mindfold-ai/Trellis) | CLI, Integration | AGPL-3.0 |
| [codex-security](https://github.com/openai/codex-security) | CLI, Integration, Library or SDK | Apache-2.0 |
| [Aperant](https://github.com/AndyMik90/Aperant) | Desktop app | AGPL-3.0 |
| [loop-engineering](https://github.com/cobusgreyling/loop-engineering) | CLI, Integration | MIT |
| [open-swe](https://github.com/langchain-ai/open-swe) | Web UI, Server or daemon, Integration | MIT |
| [claude-code-action](https://github.com/anthropics/claude-code-action) | Integration | MIT |
| [atlas](https://github.com/tryatlas/atlas) | Desktop app, CLI | Apache-2.0 |
| [ccpm](https://github.com/automazeio/ccpm) | Integration | MIT |
| [agent-autoloop](https://github.com/KKKKhazix/agent-autoloop) | CLI, Server or daemon | MIT |
| [aidlc-workflows](https://github.com/awslabs/aidlc-workflows) | CLI, Integration | Other |
| [claude-code-security-review](https://github.com/anthropics/claude-code-security-review) | Integration | MIT |
| [LoopForge](https://github.com/Tencent/LoopForge) | Web UI, Server or daemon | Not specified |
| [loopx](https://github.com/loopx-project/loopx) | CLI, Server or daemon, Desktop app | Apache-2.0 |
| [gh-aw](https://github.com/github/gh-aw) | CLI, Integration | MIT |
| [switch](https://github.com/sandbox-quantum/switch) | Server or daemon, Web UI | Not specified |
| [cli](https://github.com/entireio/cli) | CLI, Server or daemon | MIT |
| [CodexMonitor](https://github.com/Dimillian/CodexMonitor) | Desktop app | MIT |
| [holmesgpt](https://github.com/HolmesGPT/holmesgpt) | Server or daemon | Apache-2.0 |
| [background-agents](https://github.com/open-inspect/background-agents) | Web UI, Server or daemon | MIT |
| [lark-coding-agent-bridge](https://github.com/zarazhangrui/lark-coding-agent-bridge) | CLI, Integration | MIT |
| [Claude-to-IM-skill](https://github.com/op7418/Claude-to-IM-skill) | Integration, Server or daemon | MIT |
| [run-gemini-cli](https://github.com/google-github-actions/run-gemini-cli) | Integration | Apache-2.0 |
| [dmux](https://github.com/standardagents/dmux) | TUI, CLI | MIT |
| [spec-kitty](https://github.com/open-kitty/spec-kitty) | CLI | EUPL-1.2 |
| [kimaki](https://github.com/remorses/kimaki) | Server or daemon | MIT |
| [codex-action](https://github.com/openai/codex-action) | Integration | Apache-2.0 |
| [takopi](https://github.com/banteg/takopi) | CLI, Integration | MIT |
| [Cyrus](https://github.com/cyrusagents/cyrus) | CLI, Server or daemon, Web UI | Apache-2.0 |
| [wechat-acp](https://github.com/formulahendry/wechat-acp) | CLI, Server or daemon | MIT |
| [Dorothy](https://github.com/Charlie85270/Dorothy) | Desktop app | MIT |
| [Remote SWE Agents](https://github.com/aws-samples/remote-swe-agents) | Web UI, Server or daemon, Integration | Other |
| [ClaudeClaw](https://github.com/sbusso/claudeclaw) | Integration | MIT |
| [ccswarm](https://github.com/nwiizo/ccswarm) | CLI | MIT |
| [Mergestorm MCP](https://github.com/marginsystems/mergestorm-mcp) | Server or daemon, Integration | MIT |

### Protocols & standards

Shared interfaces: MCP, ACP, agent instruction files, and skill formats.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [zed](https://github.com/zed-industries/zed) | IDE or editor | Not specified |
| [MCP reference servers](https://github.com/modelcontextprotocol/servers) | Server or daemon | Not specified |
| [context7](https://github.com/upstash/context7) | Server or daemon, CLI | MIT |
| [serena](https://github.com/oraios/serena) | Server or daemon, CLI | Not specified |
| [agentskills](https://github.com/agentskills/agentskills) | Web UI | Apache-2.0 |
| [xerj](https://github.com/xerj-org/xerj) | CLI, Server or daemon | Apache-2.0 |
| [agents.md](https://github.com/agentsmd/agents.md) | Web UI | MIT |
| [Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) | Server or daemon | MIT |
| [claude-context](https://github.com/zilliztech/claude-context) | Server or daemon | MIT |
| [modelcontextprotocol](https://github.com/modelcontextprotocol/modelcontextprotocol) | Web UI | Not specified |
| [semble](https://github.com/MinishLab/semble) | CLI, Server or daemon, Library or SDK | MIT |
| [agent-client-protocol](https://github.com/agentclientprotocol/agent-client-protocol) | Library or SDK | Apache-2.0 |
| [Agents-Anywhere](https://github.com/anywhere-labs/Agents-Anywhere) | Desktop app, Mobile app, Web UI, CLI | Apache-2.0 |
| [spec-workflow-mcp](https://github.com/Pimzino/spec-workflow-mcp) | Server or daemon, Editor extension | GPL-3.0 |
| [acpx](https://github.com/openclaw/acpx) | CLI | MIT |
| [opengap](https://github.com/open-gitagent/opengap) | CLI | MIT |
| [wechat-acp](https://github.com/formulahendry/wechat-acp) | CLI, Server or daemon | MIT |
| [codex-acp](https://github.com/agentclientprotocol/codex-acp) | Server or daemon | Not specified |
| [acp-ui](https://github.com/formulahendry/acp-ui) | Web UI, Desktop app, Mobile app | MIT |
| [vscode-acp](https://github.com/formulahendry/vscode-acp) | Editor extension | MIT |

### Observability & cost

Records what agents did and what it cost: tracing, session logs, and token accounting.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [claude-mem](https://github.com/thedotmack/claude-mem) | Integration, Server or daemon | Apache-2.0 |
| [Agno](https://github.com/agno-agi/agno) | Library or SDK, Server or daemon | Apache-2.0 |
| [claude-hud](https://github.com/jarrodwatts/claude-hud) | Integration | MIT |
| [ccusage](https://github.com/ccusage/ccusage) | CLI, TUI | MIT |
| [codeburn](https://github.com/getagentseal/codeburn) | CLI, TUI, Web UI | MIT |
| [VoltAgent](https://github.com/VoltAgent/voltagent) | Library or SDK | MIT |
| [failproofai](https://github.com/FailproofAI/failproofai) | CLI, Integration | Not specified |
| [TokenEconomizer](https://github.com/microsoft/TokenEconomizer) | Library or SDK | MIT |
| [atlas](https://github.com/tryatlas/atlas) | Desktop app, CLI | Apache-2.0 |
| [Claude Code Usage Monitor](https://github.com/Maciek-roboblog/Claude-Code-Usage-Monitor) | TUI, CLI | MIT |
| [flue](https://github.com/withastro/flue) | Library or SDK, CLI | Apache-2.0 |
| [pxpipe](https://github.com/teamchong/pxpipe) | Server or daemon | MIT |
| [Manifest](https://github.com/mnfst/llm-gateway) | Server or daemon, Web UI | MIT |
| [loopx](https://github.com/loopx-project/loopx) | CLI, Server or daemon, Desktop app | Apache-2.0 |
| [agentsview](https://github.com/kenn-io/agentsview) | CLI, TUI, Web UI | MIT |
| [mission-control](https://github.com/builderz-labs/mission-control) | Web UI, Server or daemon | MIT |
| [tokscale](https://github.com/junhoyeo/tokscale) | CLI, TUI | MIT |
| [cli](https://github.com/entireio/cli) | CLI, Server or daemon | MIT |
| [token-monitor](https://github.com/Javis603/token-monitor) | Desktop app | MIT |
| [quotio](https://github.com/nguyenphutrong/quotio) | Desktop app, CLI, Server or daemon | MIT |
| [holmesgpt](https://github.com/HolmesGPT/holmesgpt) | Server or daemon | Apache-2.0 |
| [claude-devtools](https://github.com/matt1398/claude-devtools) | Desktop app, Web UI | MIT |
| [abtop](https://github.com/graykode/abtop) | TUI | MIT |
| [claude-tap](https://github.com/liaohch3/claude-tap) | CLI, Web UI | MIT |
| [Sheprd](https://github.com/sheprd-labs/sheprd) | Desktop app, Mobile app, CLI | Apache-2.0 |
| [Dorothy](https://github.com/Charlie85270/Dorothy) | Desktop app | MIT |
| [Greywall](https://github.com/GreyhavenHQ/greywall) | CLI | Apache-2.0 |
| [ClaudeClaw](https://github.com/sbusso/claudeclaw) | Integration | MIT |
| [wsp](https://github.com/wsp-labs/wsp) | Desktop app, CLI | AGPL-3.0 |

### Evaluation

Benchmarks, harnesses, and leaderboards for coding agents and development environments.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [Cua](https://github.com/trycua/cua) | CLI, Library or SDK, Server or daemon, Desktop app | MIT |
| [Pydantic AI](https://github.com/pydantic/pydantic-ai) | Library or SDK, TUI | MIT |
| [harbor](https://github.com/harbor-framework/harbor) | CLI, Library or SDK | Apache-2.0 |
| [SWE-bench](https://github.com/SWE-bench/SWE-bench) | CLI, Library or SDK | MIT |
| [SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) | CLI, Library or SDK | Apache-2.0 |
| [terminal-bench-1](https://github.com/harbor-framework/terminal-bench-1) | CLI, Library or SDK | Apache-2.0 |
| [deep-swe](https://github.com/datacurve-ai/deep-swe) | CLI, Library or SDK | Apache-2.0 |
| [mle-bench](https://github.com/openai/mle-bench) | CLI, Library or SDK | Not specified |
| [skill-up](https://github.com/alibaba/skill-up) | CLI | Apache-2.0 |
| [Repo2RLEnv](https://github.com/huggingface/Repo2RLEnv) | CLI, Library or SDK | Apache-2.0 |
| [SWE-smith](https://github.com/SWE-bench/SWE-smith) | CLI, Library or SDK | MIT |
| [SWE-Gym](https://github.com/SWE-Gym/SWE-Gym) | Library or SDK | Apache-2.0 |
| [PostTrainBench](https://github.com/aisa-group/PostTrainBench) | CLI, Library or SDK | MIT |
| [SWE-bench&#95;Pro-os](https://github.com/scaleapi/SWE-bench_Pro-os) | CLI, Library or SDK | MIT |
| [multi-swe-bench](https://github.com/multi-swe-bench/multi-swe-bench) | CLI, Library or SDK | Apache-2.0 |
| [RepoLaunch](https://github.com/microsoft/RepoLaunch) | CLI, Library or SDK | MIT |

### Toolkit

Plugins, hooks, configuration managers, proxies, and utilities that extend or tune existing agents.

| Project | Packaging | License |
| :--- | :--- | :--- |
| [ECC](https://github.com/affaan-m/ECC) | Integration, CLI | MIT |
| [cc-switch](https://github.com/farion1231/cc-switch) | Desktop app | MIT |
| [gstack](https://github.com/garrytan/gstack) | Integration | MIT |
| [caveman](https://github.com/JuliusBrussee/caveman) | Integration, Server or daemon, Desktop app | Apache-2.0 |
| [Browser Use](https://github.com/browser-use/browser-use) | CLI, Library or SDK, Server or daemon | MIT |
| [MCP reference servers](https://github.com/modelcontextprotocol/servers) | Server or daemon | Not specified |
| [rtk](https://github.com/rtk-ai/rtk) | CLI | Apache-2.0 |
| [ruflo](https://github.com/ruvnet/ruflo) | CLI, TUI | MIT |
| [headroom](https://github.com/headroomlabs-ai/headroom) | Library or SDK, Server or daemon | Apache-2.0 |
| [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Server or daemon, CLI | BSD-3-Clause |
| [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) | Server or daemon, CLI | MIT |
| [magpie](https://github.com/yetone/magpie) | Server or daemon, CLI | MIT |
| [claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Integration | Apache-2.0 |
| [skills](https://github.com/vercel-labs/skills) | CLI | MIT |
| [context-mode](https://github.com/mksglu/context-mode) | Integration, Server or daemon | Not specified |
| [playwright-mcp](https://github.com/microsoft/playwright-mcp) | Server or daemon | Apache-2.0 |
| [claude-code-router](https://github.com/musistudio/claude-code-router) | Server or daemon, Desktop app | MIT |
| [Cua](https://github.com/trycua/cua) | CLI, Library or SDK, Server or daemon, Desktop app | MIT |
| [github-mcp-server](https://github.com/github/github-mcp-server) | Server or daemon | MIT |
| [claude-code-templates](https://github.com/davila7/claude-code-templates) | CLI, Integration | MIT |
| [claude-hud](https://github.com/jarrodwatts/claude-hud) | Integration | MIT |
| [Stagehand](https://github.com/browserbase/stagehand) | Library or SDK | MIT |
| [opcode](https://github.com/winfunc/opcode) | Desktop app | AGPL-3.0 |
| [theia](https://github.com/eclipse-theia/theia) | IDE or editor, Library or SDK, Web UI | EPL-2.0 |
| [loop-engineering](https://github.com/cobusgreyling/loop-engineering) | CLI, Integration | MIT |
| [mobile-mcp](https://github.com/mobile-next/mobile-mcp) | Server or daemon | Apache-2.0 |
| [openskills](https://github.com/numman-ali/openskills) | CLI | Not specified |
| [DesktopCommanderMCP](https://github.com/wonderwhy-er/DesktopCommanderMCP) | Server or daemon | MIT |
| [gentle-ai](https://github.com/Gentleman-Programming/gentle-ai) | CLI, Integration | MIT |
| [claude-code-infrastructure-showcase](https://github.com/diet103/claude-code-infrastructure-showcase) | Integration | MIT |
| [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | TUI | MIT |
| [TokenEconomizer](https://github.com/microsoft/TokenEconomizer) | Library or SDK | MIT |
| [web-access](https://github.com/eze-is/web-access) | Integration | Not specified |
| [skills-manager](https://github.com/xingkongliang/skills-manager) | Desktop app | MIT |
| [Steel](https://github.com/steel-dev/steel-browser) | Server or daemon, Web UI | Apache-2.0 |
| [pxpipe](https://github.com/teamchong/pxpipe) | Server or daemon | MIT |
| [react-grab](https://github.com/aidenybai/react-grab) | CLI, Integration | MIT |
| [Manifest](https://github.com/mnfst/llm-gateway) | Server or daemon, Web UI | MIT |
| [magic-mcp](https://github.com/21st-dev/magic-mcp) | Server or daemon | ISC |
| [agent-skills](https://github.com/tech-leads-club/agent-skills) | Integration, Server or daemon | Not specified |
| [cursor-talk-to-figma-mcp](https://github.com/grab/cursor-talk-to-figma-mcp) | Server or daemon, Integration | MIT |
| [dev-browser](https://github.com/SawyerHood/dev-browser) | Integration | MIT |
| [destructive&#95;command&#95;guard](https://github.com/Dicklesworthstone/destructive_command_guard) | CLI | Not specified |
| [agent-device](https://github.com/callstack/agent-device) | CLI, Server or daemon, Library or SDK | MIT |
| [quotio](https://github.com/nguyenphutrong/quotio) | Desktop app, CLI, Server or daemon | MIT |
| [stop-that-shit](https://github.com/lennney/stop-that-shit) | Integration | MIT |
| [playwriter](https://github.com/remorses/playwriter) | CLI, Server or daemon, Integration | MIT |
| [acpx](https://github.com/openclaw/acpx) | CLI | MIT |
| [claude-tap](https://github.com/liaohch3/claude-tap) | CLI, Web UI | MIT |
| [mantis](https://github.com/google/mantis) | Library or SDK | Apache-2.0 |

<!-- END GENERATED CATALOG -->

## How the collection is built

- **Sources.** Paper metadata comes from the arXiv API, citation counts and citation links from OpenAlex, and repository metadata from the GitHub API. `npm run sync` refreshes all three. The articles the website lists under *From the blog* are read from the feed of the author's blog (`npm run sync:blog`): an article there that carries the tag `ade` appears here by itself.
- **Curation.** Papers are arXiv preprints and published papers that study or build agentic software development, from the agent loop and its training data to context, memory, environments, verification, people, orchestration, workflow, security, evaluation, and adoption. Foundational benchmarks for LLM-coded software are included where later agentic work builds on them. Projects are repositories with public source code; a few are source-available under a non-OSI license or ship without a license file, and their summaries say so.
- **Summaries.** Each entry carries a summary written after reading the paper's abstract or the project's README, in English and Chinese, plus the numbers the authors report. Claims are theirs, not ours.
- **Labels.** Facet labels follow [`data/taxonomy.js`](data/taxonomy.js): contribution, layer, software task, human role, feedback signal, learning, scale of work, and evidence for papers; layer, packaging, agents, model access, isolation, and where it runs for projects. License, language, and star facets are read from GitHub.
- **Venues.** A conference label is recorded only when the arXiv record or the project's own documentation states that the paper was accepted. Everything else is listed as an arXiv preprint.
- **Lists.** This README, [PAPERS.md](PAPERS.md), and [PROJECTS.md](PROJECTS.md) are generated from the same data the website reads (`npm run readme`). The records under `data/` are the only thing edited by hand.

## Keeping it current

The scripts need Node.js 24 or later and have no dependencies of their own; only the website does.

```bash
npm run sync         # arXiv, GitHub, and OpenAlex metadata (needs GITHUB_TOKEN for GitHub)
npm run sync:blog    # the articles of the author's blog that carry the tag linking them to this collection
npm run validate     # the collection against the taxonomy and the synced metadata
npm run readme       # regenerate the counts and lists above, PAPERS.md, and PROJECTS.md
npm run forms        # regenerate the issue forms from the taxonomy
npm run assets       # regenerate the blog figures and the dark-theme artwork
npm test             # unit tests over the data, the generators, and the site's pure modules
cd site && npm install && npm run build   # the static website
```

Each generator also accepts `--check`, which fails when a generated file is stale; a CI workflow runs these checks on every pull request.

On GitHub, none of this is needed to add an entry: an issue form and a workflow make the draft pull request, a scheduled workflow refreshes the metadata every Monday and republishes the website, and every day the website picks up the articles the author publishes on the blog with the tag `ade`.

## Contributing

Found a missing paper or project, or a label that fits badly? Open an issue with the *Suggest a paper*, *Suggest a project*, or *Report an error* form: a workflow turns a suggestion into a draft pull request, and a maintainer merges it. The forms are in English and Chinese. 中文说明见 [CONTRIBUTING.md](CONTRIBUTING.md) 的「如何新增」一节；手动添加的步骤和收录标准也在其中。A step-by-step walkthrough of both paths is in [docs/submitting-an-entry.md](docs/submitting-an-entry.md).

## Author

[SkySeraph](https://github.com/skyseraph) · [blog](https://skyseraph.github.io/). Every entry is read by hand; the blog records what turns up along the way.

## License

The code in this repository is released under the [MIT License](LICENSE). The curated collection data under `data/` — summaries, labels, and taxonomy — is released under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Metadata under `data/meta/` is copied from arXiv, OpenAlex, and GitHub and remains subject to their terms; the papers and repositories listed here keep their own licenses.

## Acknowledgements

Citation data is from [OpenAlex](https://openalex.org), paper metadata from [arXiv](https://arxiv.org), and repository metadata from the [GitHub API](https://docs.github.com/rest).
