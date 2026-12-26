# Contributing to Awesome ADE

Awesome ADE collects research papers and open-source projects on agentic development environments: environments in which a coding agent plans, edits files, runs commands, manages git, and fixes failing tests while a developer steers, reviews, and merges. Every entry was added by hand, after reading the paper or the repository, and carries a summary in English and Chinese.

Corrections are as welcome as additions. If a label fits badly, a summary is wrong, or a link is dead, open an issue or a pull request. Contributions written in English or Chinese are both fine.

The aim is a collection that covers the field completely and can be relied on. Completeness comes from comparing the collection with other curated lists and with what the papers cite; reliability from reading every entry before it is listed and from summaries that say what the source says — including when a project is no longer maintained or when its documentation makes a claim this collection has not verified.

## What belongs here

### Papers

A paper belongs in the collection when its main subject is one of these:

- **Agents that do software engineering work**: resolving issues in a repository, building features or whole projects, reviewing or testing changes, operating a terminal, or working across a development lifecycle.
- **The parts such agents are built from**: harnesses and agent loops, context retrieval and repository graphs, memory and skills, training for repository-scale work, execution environments and sandboxes.
- **The questions around them**: how the work is evaluated, how people collaborate with agents, what can go wrong and how it is secured, how teams adopt agents and what changes.
- **Foundations that later agent work builds on**: the models, benchmarks, and feedback methods for code that the papers above cite.

Papers come from arXiv, conferences, and journals. Industry papers are included; their numbers are reported as their authors report them.

A paper does not belong when coding is only an example of a general method, when it concerns a single model's benchmark score with nothing to say about agents or their environment, or when it cannot be read.

### Projects

A project belongs when it is a repository that someone can clone, and when it does one of these for coding agents:

- Runs an agent: harnesses and coding agents.
- Sits around an agent: editors, terminals, desktop and mobile apps, orchestrators, sandboxes, context and memory tools, skills, review and security tools, integrations with issue trackers and chat, protocols, cost and usage trackers, benchmarks and their harnesses, toolkits.

Projects are included with an open-source license, or with a source-available license when the summary says so. A project whose code is not published is left out, as is an archived repository. A project must still work for a new user: one that its maintainers have deprecated or put in maintenance mode is listed only when people still look for it, and its summary repeats what its README says about its status.

Agent frameworks that are not specific to coding are listed under the harness layer when their documentation presents them as harnesses — the agent loop, tools, sandboxed execution and hand-offs that a coding agent is built from. Their summaries say that they are general-purpose and what their documentation does or does not say about coding agents.

## How to add an entry / 如何新增

**The short way: open an issue.** On the [Issues page](https://github.com/skyseraph/awesome-ade/issues/new/choose), choose *Suggest a paper* or *Suggest a project* — both forms are in English and Chinese — and fill it in. A workflow reads the answers, fetches the metadata from arXiv or GitHub, and opens a **draft pull request** that holds the record, the synchronized metadata, the README, and the complete lists. A maintainer reviews it, completes what the form left open (usually the Chinese summary and a few labels), and merges. The website is rebuilt and published by every merge. If something is missing, the workflow says so on the issue; add it, then close and reopen the issue. Both paths are walked through step by step, without git knowledge, in [`docs/submitting-an-entry.md`](docs/submitting-an-entry.md).

简单方式：在 Issues 页选择「推荐论文」或「推荐开源项目」表单并提交。工作流会读取答案、抓取 arXiv 或 GitHub 上的元数据，并自动开一个**草稿 PR**（含条目、元数据、重新生成的 README 与全量清单）。维护者审阅并补全（通常是中文摘要和少量标签）后合并，网站随每次合并自动重新发布。若信息不全，工作流会在 Issue 下说明缺什么；补全后关闭再重新打开该 Issue 即可。

**By hand: edit the data.** Add the record to `data/papers.json` or `data/projects.json` as described below, synchronize the metadata, run the checks, and open a pull request. The script behind the workflow also runs locally: `npm run add -- --answers answers.json --kind paper` takes a JSON file with the same answers as the form (for a project, `--kind project`), and `--dry-run` shows the result without writing anything. A file of answers names the fields of the form:

   ```json
   {
     "arxiv": "2405.15793",
     "nickname": "SWE-agent",
     "facet-layer": ["Agent & harness", "Environment & execution"],
     "facet-contribution": ["System"],
     "facet-task": ["Issue resolution"],
     "summary": "SWE-agent treats language models as a new kind of end user that needs its own interface…",
     "summaryZh": "SWE-agent 把语言模型看作一类需要自己接口的新终端用户……",
     "code": "https://github.com/SWE-agent/SWE-agent",
     "confirmation": ["confirmed"]
   }
   ```

**What runs on its own.** A workflow refreshes stars, citation counts, and arXiv records every Monday, regenerates the lists, and republishes the website; it can also be started by hand from the Actions tab. Every day, a second workflow reads the feed of the tag that links an article of the author's blog to this collection, and the website lists such an article by itself. New entries always go through a pull request.

## Repository layout

| Path | What lives there |
| :--- | :--- |
| `data/papers.json` | The curated notes for every paper: id, short name, summaries, labels, venue, code links |
| `data/projects.json` | The curated notes for every project: repository, summaries, labels, docs link, linked paper |
| `data/meta/` | Metadata synchronized from arXiv, GitHub, and OpenAlex; not edited by hand |
| `data/blog.json` | The articles of the author's blog that carry the linking tag, read from the blog's tag feed; not edited by hand |
| `data/taxonomy.js` | The labels and their explanations, in English and Chinese |
| `scripts/` | Synchronization, validation, adding an entry, and the generators for the README and the lists, the issue forms, the figures, and the dark artwork |
| `site/` | The website: a Vite and React application that reads the same data |
| `README.md`, `PAPERS.md`, `PROJECTS.md` | Generated: the collection by ADE layer, and every paper and every project once, with its summary |
| `.github/ISSUE_TEMPLATE/` | The issue forms, generated from the taxonomy |
| `.github/workflows/` | The checks, the deployment, the intake of suggestions, the scheduled refresh, and the daily read of the blog |
| `assets/readme/` | The artwork of this README |

Add a paper to `data/papers.json` where it belongs by date of first submission, newest first, and a project to `data/projects.json` where it belongs by stars. The website and the generated lists sort themselves, but a file that is in order is easier to review.

## Adding a paper

The workflow described under *How to add an entry* does these steps for a suggestion made by issue. By hand:

1. Add one record to `data/papers.json`:

   ```json
   {
     "id": "2405.15793",
     "nickname": "SWE-agent",
     "added": "2026-12-24",
     "summary": "SWE-agent treats language models as a new kind of end user …",
     "summaryZh": "SWE-agent 把语言模型看作一类需要自己接口的新终端用户……",
     "facets": {
       "contribution": ["System"],
       "layer": ["Agent & harness", "Environment & execution"],
       "task": ["Issue resolution"],
       "autonomy": ["Autonomous"],
       "feedback": ["Execution"],
       "learning": ["Training-free"],
       "scale": ["Repository"],
       "evaluation": ["Public benchmark"]
     },
     "code": ["https://github.com/SWE-agent/SWE-agent"]
   }
   ```

   - `id` is the arXiv identifier. `nickname` is the short name the paper uses for its system or benchmark, or an empty string when it has none.
   - `facets` holds the labels, described below. Every value must be one of the options that `data/taxonomy.js` lists for that dimension.
   - `code` lists the official repository or repositories, as HTTPS links. Leave the list empty when the paper has none.
   - `venue` is optional: add it, as in `"venue": "ICML 2026"`, only when the arXiv record or the project's own README states that the paper was accepted.

2. Fetch the metadata of the paper and its citations:

   ```bash
   npm run sync:papers      # writes data/meta/arxiv.json
   npm run sync:citations   # writes data/meta/citations.json; OPENALEX_API_KEY is optional
   ```

   A paper that arXiv cannot be reached for keeps the metadata from the previous sync, so a failed sync never empties an entry.

3. Run the checks below, and commit the changed files under `data/` together with the regenerated README catalog.

## Adding a project

The workflow described under *How to add an entry* does these steps for a suggestion made by issue. By hand:

1. Add one record to `data/projects.json`:

   ```json
   {
     "id": "worktrunk",
     "repo": "max-sixty/worktrunk",
     "name": "worktrunk",
     "added": "2026-12-24",
     "summary": "Worktrunk (Apache-2.0) is a Rust CLI for git worktree management …",
     "summaryZh": "Worktrunk（Apache-2.0）是一个用 Rust 编写的 git worktree 管理 CLI……",
     "facets": {
       "layer": ["Isolation & runtime"],
       "package": ["CLI"],
       "agents": ["Claude Code", "Codex"],
       "models": ["Subscription login"],
       "isolation": ["Git worktree"],
       "runs": ["Local"]
     },
     "docs": "https://worktrunk.dev"
   }
   ```

   - `id` is unique within the collection and is used in the page address; `repo` is the `owner/name` on GitHub.
   - `docs` is an HTTPS link to the documentation, or the empty string to fall back to the repository homepage. Use `null` when the project has no documentation worth linking.
   - `paper` is optional: the arXiv id of a paper in the collection whose official code this repository hosts. Add it only when the paper itself names the repository.
   - `tagline` is optional and is shown only when GitHub has no description for the repository.

2. Fetch the repository metadata. GitHub allows 60 requests per hour without a token, which is not enough for the whole collection:

   ```bash
   GITHUB_TOKEN=… npm run sync:projects
   ```

3. Run the checks below, and commit the changed files under `data/` together with the regenerated README catalog.

## Writing the summaries

Each entry has two summaries, `summary` in English and `summaryZh` in Chinese, each one line of up to about 900 characters.

- Say what the work does and what it found. Give the key numbers as the authors report them, with the benchmark or setting they were measured on.
- Write in the third person and the present tense, and name the system as its paper or README names it.
- Do not praise, and do not predict: no "state-of-the-art" unless the paper claims it for a stated benchmark and date.
- Describe what the work claims, not whether the claim holds.
- For a project, start from what a user gets, mention who maintains it and under what license when that is unusual, and quote a claim as the project's own when it is one ("by its claim", "the README says").
- The Chinese summary carries the same content as the English one. Keep system names, product names, and established terms such as *pull request* and *harness* in English.

## Choosing the labels

Labels follow the dimensions in `data/taxonomy.js`, which also holds the explanation of every value, in both languages; the website shows the same texts next to each filter. Read them before labeling.

**The primary dimension comes first.** Every entry carries exactly one `dimension` — what the entry itself is: `Environment` (the place developers and agents share: IDEs, terminals, CLIs, workbenches, fleet managers, and studies of how people work with them), `Process` (the stages of the software development lifecycle it serves: requirements, design, implementation, build, verification, delivery, operations), or `Component` (the facilities that let an agent run: agent loops, tools and protocols, context, memory and skills, isolation, models and training, benchmarks). The layers then say where inside that dimension the entry sits. Pick what the entry itself is — a place, a stage, or a facility — not every layer it touches. A CLI developers face daily is `Environment`; a library or protocol others build with is `Component`; a tool that serves one lifecycle stage is `Process`.

For papers:

- **Contribution**: what the paper mainly adds. Several are allowed; a benchmark paper with a new agent system is both.
- **ADE layer**: the parts of the environment the paper studies. A paper can sit in several layers; label the ones it is about, not every layer it mentions.
- **Software task**: the tasks it targets, or `Task-agnostic` when the method is not tied to one.
- **Human role**: the part a person plays while the agent works. `No agent run` when the paper does not run an agent, as for most surveys and for benchmarks that only define tasks.
- **Feedback signal**: the signals that guide the agent during a run; `None` when there are none.
- **Learning**: what the system updates as it gains experience; `Training-free` when nothing is updated.
- **Scale of work**: the largest unit of software the agents work on.
- **Evidence**: how the paper supports its claims. `Public benchmark` for an existing benchmark, `New benchmark` when the paper introduces one, `Real-world deployment` only for a system that ran in production, `User study` and `Repository mining` as named, and `Other or none` for surveys, position papers, and studies backed only by a case study or self-built tasks.

For projects:

- **ADE layer**: the layers the project occupies; several are allowed.
- **Packaging**: every form in which the project is delivered.
- **Agents**: the coding agents the project works with. A harness is labeled only when its own agent is one of the options; use `Agent-agnostic` when the project works with any agent.
- **Model access**: how the project reaches a language model.
- **Isolation**: how it keeps concurrent agents from stepping on each other; leave it empty when the question does not apply.
- **Runs where**: where its agents execute.

## Before you open a pull request

Run the checks from the repository root. Node.js 24 or later is required; the scripts outside `site/` need no dependencies.

```bash
npm run validate                       # the collection against the taxonomy and the metadata
npm run readme                         # regenerate the README and the complete lists; --check fails when they are stale
npm run forms                          # regenerate the issue forms; --check fails when they are stale
npm run assets                         # regenerate the blog figures and the dark artwork; each script takes --check
npm test                               # unit tests over the data, the generators, and the site's pure modules
cd site && npm install && npm run build && cd ..   # the website builds
```

A pull request that changes the collection should contain the records under `data/`, the synchronized metadata under `data/meta/`, and the regenerated `README.md`, `PAPERS.md`, and `PROJECTS.md`.

The blog posts are a dated account of the collection: each post's charts are drawn from that post's own snapshot in `site/src/data/blog/snapshot.json`, so a new entry changes neither the charts nor the numbers in the text. When you write a new post with charts, `npm run figures -- --snapshot <post id>` takes its snapshot; write the post's numbers against that snapshot and commit it with the figures and their dark variants.

The website also lists articles of the author's blog, next to the posts written here. The link between the two is a tag: `npm run sync:blog` reads the feed of that tag (`ade`, set in `scripts/sync-blog.mjs`) and writes `data/blog.json`, and the daily workflow does the same. An article that carries the tag on the blog is listed after the next sync, with its title, its date, and the first sentences of its text; when the tag is removed there, the article disappears here. A copy of a post of this website, published on the blog under the same slug, is not listed twice: the website links it from its own post instead.

Please do not edit `README.md` between `<!-- BEGIN GENERATED COUNTS -->` and `<!-- END GENERATED CATALOG -->`, nor `PAPERS.md`, `PROJECTS.md`, the files in `.github/ISSUE_TEMPLATE/`, or any file ending in `-dark.svg`: all of them are generated, and the checks compare them with the generators' output.

## License

By contributing, you agree that your contributions to the code are licensed under the MIT License and your contributions to the curated data under `data/` — summaries, labels, and taxonomy — under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
