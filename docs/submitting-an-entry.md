# Submitting an entry · 提交条目指南

This guide is for anyone who wants a paper or an open-source project listed in [Awesome ADE](../README.md) — including your own work. The first path needs no git knowledge: a form and a workflow do the mechanical part. English and Chinese are both welcome throughout.

[跳转到中文版](#提交条目指南-1)

## 1. Check that it belongs

The collection is about **agentic development environments (ADE)**: environments in which a coding agent plans, edits files, runs commands, manages git, and fixes failing tests while a developer steers, reviews, and merges.

- **A paper** belongs when its main subject is agents doing software-engineering work, the parts such agents are built from (harnesses, context, memory, sandboxes…), the questions around them (evaluation, collaboration, security, adoption), or foundations that later agent work builds on. It must be readable — on arXiv, or from a conference or journal.
- **A project** belongs when it is a public, cloneable repository, with an open-source (or source-available) license, that runs a coding agent or sits around one: harnesses, editors and terminals, orchestrators, sandboxes, context and memory tools, skills, review and security tools, integrations, protocols, observability, benchmarks. Archived repositories and projects that no longer work for a new user are left out.

The full criteria, with the edge cases, are in [CONTRIBUTING.md](../CONTRIBUTING.md) under *What belongs here*.

## 2. The easy way: an issue form

1. Sign in to GitHub and open [the Issues page](https://github.com/skyseraph/awesome-ade/issues/new/choose).
2. Choose **Suggest a paper** or **Suggest a project**. Both forms are in English and Chinese.
3. Fill it in:
   - For a paper: the arXiv link or id and an English summary are required; everything else — short name, labels, Chinese summary, official code repository, venue — is optional or can be left for the maintainer.
   - For a project: the GitHub repository and an English summary are required. The repository must be public, have source code, and not be archived.
   - The summary is one or two sentences: what the work does and what it found, numbers as the authors report them, no praise and no predictions. If you leave the Chinese summary empty, a maintainer writes it.
   - The first label group is the primary dimension — what the entry itself is: a place (Environment), a lifecycle stage (Process), or a facility (Component). Pick exactly one; the layers below then say where inside it the entry sits.
4. Submit the issue. Within a minute, a workflow takes over:
   - If something required is missing, it comments on the issue and labels it `needs-info`. Add the missing parts, then **close and reopen the issue** — the draft is made again.
   - Otherwise it fetches the metadata from arXiv, GitHub, and OpenAlex, adds the record, regenerates the README and the complete lists, runs the checks, builds the website, and opens a **draft pull request**, linked back in a comment on your issue.
5. A maintainer reads the paper or the repository, completes what the form left open (usually the Chinese summary and a few labels), and merges. The website is rebuilt and published when the change lands. One issue per entry, please.

## 3. The git way: a pull request

The same path, by hand, for comfortable git users:

1. Fork and clone the repository. Node.js 24 or later; the scripts outside `site/` need no dependencies.
2. Add one record to `data/papers.json` (newest first by first submission) or `data/projects.json` (by stars). The field-by-field rules, the summary style, and the label definitions are in [CONTRIBUTING.md](../CONTRIBUTING.md).
   - Or use the same script the workflow uses, with a JSON file of form answers:
     ```bash
     npm run add -- --answers answers.json --kind paper --dry-run   # prints the result, writes nothing
     npm run add -- --answers answers.json --kind paper
     ```
3. Synchronize the metadata:
   ```bash
   npm run sync:papers && npm run sync:citations      # for a paper
   GITHUB_TOKEN=… npm run sync:projects               # for a project
   ```
4. Run the checks and commit what changed — the record under `data/`, the metadata under `data/meta/`, and the regenerated `README.md`, `PAPERS.md`, `PROJECTS.md`:
   ```bash
   npm run validate && npm run readme && npm test
   ```
   The full list, including the checks for the issue forms and the artwork, is in CONTRIBUTING under *Before you open a pull request*.
5. Open the pull request.

## 4. Corrections

A wrong summary, a label that fits badly, or a dead link: open an issue with the **Report an error / 纠错** form, linking the entry, quoting what is wrong, and saying what it should say. No workflow runs for this one — a maintainer handles it by hand. A pull request works too.

## 5. What happens to your contribution

Your record becomes part of the curated data: it appears in the README's lists, in `PAPERS.md` or `PROJECTS.md`, on the website with its own detail page and filters, and — once the metadata is synced — in the citation or paper–project graph. Summaries and labels are edited to follow the collection's style; the style rules are in CONTRIBUTING, and they aim to keep every summary saying what the source says.

By contributing you agree that your contributions to the code are licensed under the MIT License, and your contributions to the curated data under `data/` — summaries, labels, and taxonomy — under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

---

# 提交条目指南

这份指南写给想让一篇论文或一个开源项目进入 [Awesome ADE](../README.md) 的人——包括你自己的工作。第一种方式不需要任何 git 基础：表单和工作流会完成机械的部分。英文和中文同样欢迎。

## 1. 先确认适合收录

合集的主题是**智能体开发环境（ADE）**：编程智能体在其中规划、改文件、跑命令、管理 git、修失败的测试，而开发者掌舵、审查并合并。

- **论文**：主题是做软件工程工作的智能体、这类智能体的组成部分（harness、上下文、记忆、沙箱……）、围绕它们的问题（评测、协作、安全、采用），或后续智能体工作所依赖的基础。要能读到原文——在 arXiv 上，或来自会议与期刊。
- **开源项目**：一个公开、可克隆的仓库，带开源（或源码可得）许可证，运行编程智能体或围绕它工作：harness、编辑器与终端、编排器、沙箱、上下文与记忆工具、技能、审查与安全工具、集成、协议、可观测性、基准。已归档的仓库、对新用户已不能用的项目不收。

完整的收录标准和边界情况见 [CONTRIBUTING.md](../CONTRIBUTING.md) 的 *What belongs here* 一节。

## 2. 简单方式：Issue 表单

1. 登录 GitHub，打开 [Issues 页面](https://github.com/skyseraph/awesome-ade/issues/new/choose)。
2. 选择**推荐论文（Suggest a paper）**或**推荐开源项目（Suggest a project）**，两个表单都是中英双语的。
3. 填写：
   - 论文：arXiv 链接或编号、英文摘要为必填；其余——简称、标签、中文摘要、官方代码仓库、发表处——可以留空，由维护者补齐。
   - 项目：GitHub 仓库和英文摘要为必填。仓库必须公开、有源码、未归档。
   - 摘要写一两句话：这项工作做了什么、发现了什么，数字按作者报告的写，不夸奖、不预测。中文摘要留空时由维护者撰写。
   - 第一组标签是主维度——条目本身是什么：场所（环境）、生命周期阶段（过程），还是设施（构件）。只选一个；下面的技术栈层再说明它在维度内的位置。
4. 提交 Issue，一分钟后工作流接管：
   - 若缺必填项，它会在 Issue 下评论并打上 `needs-info` 标签。补全后**关闭再重新打开**该 Issue，草稿会重新生成。
   - 否则它会抓取 arXiv、GitHub、OpenAlex 上的元数据，写入记录，重新生成 README 与全量清单，跑完检查、构建网站，并开一个**草稿 PR**，链接回帖在你的 Issue 下。
5. 维护者阅读论文或仓库，补全表单留下的空缺（通常是中文摘要和少量标签）后合并。变更合入后网站自动重新构建发布。一个 Issue 对应一个条目。

## 3. git 方式：直接提 PR

同一条路，手动走一遍，适合熟悉 git 的贡献者：

1. Fork 并克隆仓库。需要 Node.js 24 或更高；`site/` 之外的脚本没有任何依赖。
2. 向 `data/papers.json`（按首次提交时间从新到旧）或 `data/projects.json`（按星标）加一条记录。逐字段的规则、摘要风格、标签定义都在 [CONTRIBUTING.md](../CONTRIBUTING.md)。
   - 也可以用工作流用的同一个脚本，传入表单答案的 JSON 文件：
     ```bash
     npm run add -- --answers answers.json --kind paper --dry-run   # 只打印结果，不写任何文件
     npm run add -- --answers answers.json --kind paper
     ```
3. 同步元数据：
   ```bash
   npm run sync:papers && npm run sync:citations      # 论文
   GITHUB_TOKEN=… npm run sync:projects               # 项目
   ```
4. 跑检查并提交变化——`data/` 下的记录、`data/meta/` 下的元数据、重新生成的 `README.md`、`PAPERS.md`、`PROJECTS.md`：
   ```bash
   npm run validate && npm run readme && npm test
   ```
   完整的检查清单（含 Issue 表单与图片的检查）见 CONTRIBUTING 的 *Before you open a pull request*。
5. 开 PR。

## 4. 纠错

摘要有误、标签不当、链接失效：用**纠错（Report an error）**表单开一个 Issue，写清是哪个条目、引用有误的原句、给出修改建议。纠错不触发工作流，由维护者手工处理；直接提 PR 也可以。

## 5. 你的贡献会变成什么

你提交的记录会成为合集数据的一部分：出现在 README 的清单、`PAPERS.md` 或 `PROJECTS.md`、网站的详情页和筛选里；元数据同步后，还会进入引用图谱或论文–项目图谱。摘要和标签会被按合集的风格编辑；风格规则在 CONTRIBUTING 里，目标只有一个：每条摘要都说原文所说的话。

参与贡献即表示：你贡献的代码以 MIT 许可发布，贡献的合集数据（`data/` 下的摘要、标签、分类体系）以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 发布。
