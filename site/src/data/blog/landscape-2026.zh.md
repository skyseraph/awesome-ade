本站收录了 568 篇关于智能体开发环境的研究论文和 270 个开源项目。单看数字说明不了一个领域在做什么，但放在一起读，能看出注意力流向了哪里。本文按 2026 年 12 月 24 日的同步数据走一遍合集：它如何增长，研究者研究什么，构建者在交付什么，以及两者在哪里并没有交汇。

每张图都由合集本身的数据绘制，大多数数字都可以用列表上的筛选来核对。

## 2026 年掉头向上的曲线

![各年份论文数的柱状图，从 2021 年的 1 篇到 2026 年的 309 篇|研究论文按首次提交 arXiv 的年份统计。](blog/papers-by-year.zh.svg)

超过一半的论文，也就是 568 篇中的 309 篇，是 2026 年出现在 arXiv 上的；近两年合计 439 篇。合集最早可以追溯到 2021 年 Codex 论文提出 [HumanEval](paper:2107.03374)，以及 2023 年 [SWE-bench](paper:2310.06770) 把真实的 GitHub issue 变成基准。这两篇至今仍是合集里被引最多的论文，分别有 17,200 次和 3,758 次引用。

项目更年轻。270 个项目中有 126 个创建于 2026 年，105 个创建于 2025 年；2024 年以前的只有 20 个，而且最早的是编辑器：2015 年的 [VS Code](project:vscode) 和 2021 年的 [Zed](project:zed)。270 个仓库中有 239 个在 2026 年 10 月 1 日之后还有过推送。

论文发表的速度还没跟上预印本。146 篇论文带有发表标注，意思是 arXiv 记录或项目 README 写明了录用它的会议或期刊。其余 422 篇标为预印本，其中仅 2026 年的就有 266 篇。

## 研究者在研究什么

![各技术栈层论文数的条形图，智能体与 Harness 以 180 篇居首|研究论文按 ADE 技术栈层统计。一篇论文可以属于多个层。](blog/papers-by-layer.zh.svg)

[智能体与 Harness](papers/?layer=Agent%20%26%20harness) 是最大的一层，有 180 篇论文，增长也最快：其中 112 篇来自 2026 年。其次是[评测与度量](papers/?layer=Evaluation%20%26%20measurement)，有 133 篇。两者合计刚刚过半：568 篇论文中有 293 篇落在这两层之一，也就是说略多于一半的论文要么在构建智能体循环，要么在测量它。

在层数之下，有三点值得注意。

**Issue 解决就是那个任务。** 96 篇论文以它为目标，多于任何其他具体任务；代码生成有 72 篇，项目构建和终端运维各 22 篇。基准也随之而来。[SWE-bench](paper:2310.06770) 之后出现了 [SWE-Bench Pro](paper:2509.16941)、[SWE-bench-Live](paper:2505.23419)、[SWE-rebench](paper:2505.20411) 和 [Multi-SWE-bench](paper:2504.02605)，每一个都弥补一个不同的缺陷；[DeepSWE](paper:2607.07946) 和 [Terminal-Bench](paper:2601.11868) 则把测量引向长时程和终端里的工作。

**智能体大多独自运行。** 338 篇论文让智能体自主工作。35 篇在运行过程中让人参与交互，25 篇让人在一旁监督。交互类论文以实证研究为主，35 篇里有 19 篇，其中 24 篇出现在 2025 或 2026 年；其中较新的基准 [Ambig-SWE](paper:2502.13069)、[HiL-Bench](paper:2604.09408) 和 [SWE-Interact](paper:2606.30573)，考察的都是智能体在该提问时是否会提问。

**反馈并不均衡。** 109 篇论文让智能体看到测试结果，67 篇看到执行结果，但 307 篇没有记录任何反馈信号。学习就更少：70 篇论文微调模型，51 篇跨运行积累经验，另有 450 篇免训练。

记忆与技能吸引了 85 篇论文，其中 70 篇在 2026 年。2023 年的 [Voyager](paper:2305.16291) 仍是其中被引最多的，有 5,103 次引用；2026 年的工作把技能当作可以优化的对象：[SkillOpt](paper:2605.23904) 像优化器修改权重那样修改一份技能文档，[EvoSkill](paper:2603.02766) 从执行失败中发现新技能。

安全与防护有 59 篇论文，其中 41 篇来自 2026 年。早期的工作问的是生成的代码是否安全、助手是否让人写出更不安全的代码（[Perry 等，CCS 2023](paper:2211.03622)）。近期的工作问的是一个拥有 shell 和文件系统的智能体会被诱导做什么：[MCP Safety Audit](paper:2504.03767)、[AdvCLI](paper:2510.06607) 和 [MalSkillBench](paper:2606.07131)。

### 证据长什么样

| 证据来源 | 论文数 |
| --- | --- |
| 公开基准 | 236 |
| 新基准 | 128 |
| 其他或无 | 112 |
| 仓库挖掘 | 63 |
| 用户研究 | 35 |
| 真实部署 | 21 |

一篇论文可以带有多种证据。基准占主导，有 110 篇论文贡献了基准，其中 60 篇在 2026 年。仓库挖掘已经自成一种方法，产出了真实世界中智能体活动的数据集：[AIDev](paper:2602.09185) 收集了五个智能体发起的 932,791 个 pull request，[SWE-chat](paper:2604.20779) 收集了近 18,000 个编程智能体会话。用户研究和真实部署很少，分别是 35 篇和 21 篇。这 21 篇里大多数描述的是在公司内部运行的系统：Atlassian、Meta 和字节跳动的自动化代码审查，Google 的一个 bug 复现智能体和一个演化式编程智能体，以及 Amazon 的一个沙箱服务。[Breaking the Silence](paper:2312.08055) 和 [AI Agents That Matter](paper:2407.01502) 都提醒：基准分数拿到容易，解读起来难。

## 构建者在交付什么

![各技术栈层项目数的条形图，交互界面以 55 个居首|开源项目按 ADE 技术栈层统计。一个项目可以跨越多个层。](blog/projects-by-layer.zh.svg)

项目各层讲的是另一个故事。[交互界面](projects/?layer=Surface) 是最大的一组，有 55 个项目，其次是 53 个[智能体 Harness](projects/?layer=Agent%20harness) 和 50 个[编排器](projects/?layer=Orchestrator)。[评测](projects/?layer=Evaluation)是论文里第二大的层，在项目里只有 14 个。

Harness 是高度集中的。[OpenCode](project:opencode)、[Claude Code](project:claude-code)、[Codex](project:codex)、[Pi](project:pi) 和 [Gemini CLI](project:gemini-cli) 每个都超过 10 万 star，其余大多数项目是为了与它们配合而构建的，而不是要取代它们。148 个项目把 Claude Code 列在支持的智能体之中，Codex 有 119 个，OpenCode 70 个，Cursor 59 个，GitHub Copilot 45 个，Gemini CLI 44 个。125 个项目支持两种及以上智能体，12 个与智能体无关。

接下来的三层是[技能与方法](projects/?layer=Skills%20%26%20methods)，46 个项目；[工具与扩展](projects/?layer=Toolkit)，41 个；以及[审查与质量](projects/?layer=Review%20%26%20quality)，35 个。每一层都是不改动 Harness 就能改进智能体的办法：[superpowers](project:superpowers) 是一套由技能构成的开发方法论，[gstack](project:gstack) 和 [security-audit-skill](project:security-audit-skill) 加上审查和审计环节，[chrome-devtools-mcp](project:chrome-devtools-mcp) 和 [playwright-mcp](project:playwright-mcp) 给智能体一个浏览器。

### 一个项目的样子

- **产品形态。** 136 个项目提供命令行工具，74 个提供服务或守护进程，70 个是与已有工具的集成，54 个是库或 SDK。53 个是桌面应用，44 个是网页界面。
- **语言。** TypeScript 105 个，Python 66 个，Rust 37 个，Go 25 个，JavaScript 19 个。
- **模型接入。** 85 个项目通过订阅登录，81 个接受 API Key；18 个接入自有模型，14 个可接入本地模型。
- **隔离方式。** 142 个项目在一个会话里只跑一个智能体。27 个使用容器，19 个使用 git worktree，14 个使用 microVM 或虚拟机，这对 50 个编排器最为要紧。
- **运行位置。** 262 个项目在开发者的机器上运行，52 个可以自托管，39 个提供云服务。
- **许可证。** MIT 128 个，Apache-2.0 89 个，AGPL-3.0 13 个，GPL-3.0 3 个；31 个没有声明。

## 研究与实践在哪里交汇

两个合集的重叠比它们的规模所暗示的要少。[代码图谱](graph/code/)把 24 篇论文连到托管其官方代码的 21 个项目，而有代码链接的论文一共 141 篇，也就是说大多数论文的代码存放在一些本身并不算项目的仓库里。

层数上可以看出三处错位。

**评测被研究得远多于被交付。** 133 篇论文位于评测层，110 篇贡献了基准，但做评测的项目只有 14 个，其中 9 个脱胎于论文：[SWE-bench](project:swe-bench)、[Terminal-Bench](project:terminal-bench-1)、[Multi-SWE-bench](project:multi-swe-bench) 和 [DeepSWE](project:deep-swe) 各有一篇。Terminal-Bench 团队的 [Harbor](project:harbor) 是例外，它是运行许多基准的框架，而不是一个基准。

**编排被交付得多于被研究。** 50 个项目是编排器，编排层有 39 篇论文，其中许多讲的是一个任务内部一组扮演不同角色的智能体。合集里的编排器做的是另一件事：在分开的任务上运行同一个现成智能体的多个副本。[claude-squad](project:claude-squad)、[vibe-kanban](project:vibe-kanban) 和 [Orca](project:orca) 都是让一个智能体待在一个 git worktree 里，把审查留给开发者。50 个里只有 4 个在合集中有对应论文，其中包括 [OpenHands](project:openhands)。

**规划先是一种实践，然后才成为研究话题。** 22 个项目在写任何代码之前先把请求变成规格说明，其中有 156,745 star 的 [spec-kit](project:spec-kit) 和 77,726 star 的 [OpenSpec](project:openspec)。工作流与生命周期层有 41 篇论文，而这 22 个规划类项目里只有一个，[RPG-ZeroRepo](project:rpg-zerorepo)，在合集中有对应论文。

安全则是另一个方向。59 篇论文研究它，35 个项目位于审查与质量层，但两边很少描述同一个系统：论文测量哪里会出错，项目交付的是 [nono](project:nono) 和 [destructive-command-guard](project:destructive-command-guard) 这样的防护。让各种工具互通的标准，[MCP](project:modelcontextprotocol)、[Agent Client Protocol](project:agent-client-protocol)、[Agent Skills](project:agentskills) 和 [AGENTS.md](project:agents-md)，是 19 个协议项目中的 4 个。就 MCP 而言，本合集中的研究是三篇论文：基准 [MCP-Bench](paper:2508.20453) 和 [MCP-Universe](paper:2508.14704)，以及 [MCP Safety Audit](paper:2504.03767)。

## 引文的图景

[引文图谱](graph/)在 568 篇论文中的 556 篇之间保存了 4,737 条链接。被引最多的是定义了一个任务或一个框架的早期论文：[HumanEval](paper:2107.03374) 17,200 次，[AutoGen](paper:2308.08155) 5,444 次，[MetaGPT](paper:2308.00352) 5,166 次，[Voyager](paper:2305.16291) 5,103 次，[SWE-bench](paper:2310.06770) 3,758 次，[ChatDev](paper:2307.07924) 3,208 次。引用数来自 OpenAlex，比 arXiv 滞后数月，所以 2026 年的论文被少算了。

## 值得关注的

- **Harness 之间的比较。** [HarnessTax](paper:2612.05657) 发现 Harness 对成本的影响大于对成功率的影响，[Harness-Bench](paper:2605.27922) 在相同预算下跨模型比较 Harness 配置。随着模型趋同，这类比较决定了一个 Harness 值多少。
- **技能作为改进单元。** 2026 年出现了 70 篇记忆与技能论文，技能如今被当作独立对象来优化、提炼和审计。
- **提问，而不是猜。** 交互类基准奖励的是能注意到自己不知道什么的智能体。
- **智能体改不了的记录。** [Truthgate](paper:2611.23335) 和 [Hearsay](paper:2609.32495) 都拿一份智能体无法更改的记录去核对它的声明。如果智能体继续给自己打分，记录就成了环境的一部分。
