import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { paperDimensions, projectDimensions } from "../data/taxonomy.js";
import { blogPosts } from "../site/src/data/posts.js";
import { loadCatalog } from "./lib/load.mjs";

// Figures for the blog posts. The diagrams use the taxonomy's own labels. The charts count the
// collection as it stood when their post was written: the numbers are read from that post's own
// snapshot (site/src/data/blog/snapshot.json), not from the live catalog, so that adding an entry
// never rewrites a published post, and a new post never changes an older one. Each figure belongs
// to one post; `--snapshot <post>` takes a new snapshot for it from the live catalog, and the prose
// of a post is written against the same snapshot. Every figure is written in English and Chinese;
// scripts/generate-themes.mjs derives its dark variant.
const OUT = new URL("../site/public/blog/", import.meta.url);
const SNAPSHOT = new URL("../site/src/data/blog/snapshot.json", import.meta.url);

// The light palette of the website. generate-themes.mjs maps each of these colors to its dark twin.
const C = {
  canvas: "#ffffff", ink: "#0f172a", body: "#3f4a5f", muted: "#64748b",
  accent: "#4f46e5", accentDeep: "#3730a3", accentSoft: "#c7d2fe",
  tint: "#e9e9ff", tint2: "#f3f3ff", panel: "#f5f6fb", band: "#f7f8fc",
  line: "#e4e8ef", line2: "#cbd5e1",
  amber: "#b45309", blue: "#1d4ed8", teal: "#0f766e", rose: "#be123c",
};

const FONT = {
  en: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
  zh: "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans CJK SC', 'Source Han Sans SC', -apple-system, sans-serif",
};
const MONO = "ui-monospace, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";

const escapeXml = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// A text line; anchor is "start", "middle", or "end".
const text = (x, y, value, { size = 14, fill = C.ink, weight = 500, anchor, spacing, mono } = {}) =>
  `    <text x="${x}" y="${y}"${mono ? ` font-family="${MONO}"` : ""} font-size="${size}" font-weight="${weight}" fill="${fill}"${anchor ? ` text-anchor="${anchor}"` : ""}${spacing ? ` letter-spacing="${spacing}"` : ""}>${escapeXml(value)}</text>`;

// Several lines under each other.
const block = (x, y, values, { leading, ...style }) => values.map((value, index) => text(x, y + index * leading, value, style)).join("\n");

const arrowRight = (x1, x2, y, color = C.accent) => [
  `    <path d="M${x1} ${y}H${x2 - 8}" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>`,
  `    <path d="M${x2 - 8} ${y - 7} ${x2} ${y} ${x2 - 8} ${y + 7}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
].join("\n");

const box = (x, y, width, height, fill, stroke = C.line, radius = 12) =>
  `    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;

function svg(lang, width, height, title, description, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(title)}</title>
  <desc id="desc">${escapeXml(description)}</desc>
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="18" fill="${C.canvas}" stroke="${C.line}"/>
  <g font-family="${FONT[lang]}">
${body}
  </g>
</svg>
`;
}

const paperLayer = paperDimensions.find(({ id }) => id === "layer");
const projectLayer = projectDimensions.find(({ id }) => id === "layer");

// The paper the guide uses to show how labels become a filter, and the filter it explains.
const EXAMPLE = {
  id: "2405.15793",
  query: [["layer", "Agent & harness"], ["task", "Issue resolution"], ["autonomy", "Autonomous"], ["evaluation", "Public benchmark"]],
};

// The numbers a post's charts show, taken from the collection on one day.
export function takeSnapshot(catalog) {
  const tally = (items, keyOf) => {
    const counts = {};
    for (const item of items) counts[keyOf(item)] = (counts[keyOf(item)] ?? 0) + 1;
    return counts;
  };
  const perLayer = (items, dimension) => Object.fromEntries(dimension.options.map(({ value }) => [value, items.filter((item) => item.facets.layer.includes(value)).length]));
  const example = catalog.papers.find(({ id }) => id === EXAMPLE.id);
  if (!example) throw new Error(`The facet figure expects paper ${EXAMPLE.id} (SWE-agent) in the collection`);
  const query = Object.fromEntries(EXAMPLE.query);
  const examplePaper = {
    id: example.id,
    nickname: example.nickname,
    year: example.year,
    facets: Object.fromEntries(paperDimensions.filter(({ id }) => id !== "artifact").map(({ id }) => [id, example.facets[id]])),
    found: catalog.papers.filter((entry) => Object.entries(query).every(([id, value]) => entry.facets[id].includes(value))).length,
  };
  return {
    taken: [...Object.values(catalog.synced)].sort().at(-1),
    papers: catalog.papers.length,
    projects: catalog.projects.length,
    papersByYear: tally(catalog.papers, (paper) => paper.year),
    papersByLayer: perLayer(catalog.papers, paperLayer),
    projectsByLayer: perLayer(catalog.projects, projectLayer),
    example: examplePaper,
  };
}

// The committed snapshots, by post id.
export async function readSnapshots() {
  return JSON.parse(await readFile(SNAPSHOT, "utf8"));
}

// The taxonomy's own label for a facet value, in the figure's language.
const labelOf = (dimension, value, lang) => (lang === "zh"
  ? dimension.help.items.find((item) => item.value === value)?.labelZh
  : dimension.options.find((option) => option.value === value)?.label) ?? value;

function papersByYear(snapshot, lang) {
  const zh = lang === "zh";
  const counts = new Map(Object.entries(snapshot.papersByYear).map(([year, n]) => [Number(year), n]).sort(([a], [b]) => a - b));
  const years = [...counts.keys()];
  const top = 96, bottom = 350, left = 72, right = 928, max = Math.ceil(Math.max(...counts.values()) / 100) * 100;
  const step = (right - left) / years.length, bar = 104;
  const parts = [text(32, 54, zh ? "各年份的论文数" : "Research papers per year", { size: 18, weight: 700 })];
  parts.push(text(928, 54, zh ? `共 ${snapshot.papers} 篇` : `${snapshot.papers} papers`, { size: 13.5, fill: C.muted, anchor: "end" }));
  for (let value = 0; value <= max; value += 100) {
    const y = bottom - (value / max) * (bottom - top);
    parts.push(`    <path d="M${left} ${y}H${right}" stroke="${C.line}"/>`);
    parts.push(text(left - 12, y + 4, String(value), { size: 12, fill: C.muted, anchor: "end" }));
  }
  years.forEach((year, index) => {
    const n = counts.get(year);
    const height = (n / max) * (bottom - top);
    const x = left + index * step + (step - bar) / 2;
    parts.push(`    <rect x="${x.toFixed(1)}" y="${(bottom - height).toFixed(1)}" width="${bar}" height="${height.toFixed(1)}" rx="8" fill="${C.accent}"/>`);
    parts.push(text(x + bar / 2, bottom - height - 10, String(n), { size: 16, weight: 700, anchor: "middle" }));
    parts.push(text(x + bar / 2, bottom + 28, String(year), { size: 14, fill: C.body, anchor: "middle" }));
  });
  const description = zh
    ? `按提交年份统计的柱状图：${years.map((year) => `${year} 年 ${counts.get(year)} 篇`).join("，")}。`
    : `A bar chart by submission year: ${years.map((year) => `${counts.get(year)} in ${year}`).join(", ")}.`;
  return svg(lang, 960, 400, zh ? "各年份的论文数" : "Research papers per year", description, parts.join("\n"));
}

function layerBars(snapshot, lang, kind) {
  const zh = lang === "zh";
  const papers = kind === "papers";
  const counts = papers ? snapshot.papersByLayer : snapshot.projectsByLayer;
  const total = papers ? snapshot.papers : snapshot.projects;
  const dimension = papers ? paperLayer : projectLayer;
  const rows = Object.entries(counts)
    .map(([value, n]) => ({ value, n }))
    .sort((a, b) => b.n - a.n || a.value.localeCompare(b.value));
  const noun = papers ? (zh ? "论文" : "papers") : (zh ? "项目" : "projects");
  const title = papers
    ? (zh ? "各技术栈层的论文数" : "Research papers by ADE layer")
    : (zh ? "各技术栈层的项目数" : "Open-source projects by ADE layer");
  const top = 104, pitch = 34, barX = 268, barMax = 600, barHeight = 16, max = rows[0].n;
  const height = top + rows.length * pitch + 20;
  const parts = [
    text(32, 54, title, { size: 18, weight: 700 }),
    text(32, 78, papers
      ? (zh ? "一篇论文可以属于多个层" : "A paper can carry several layers")
      : (zh ? "一个项目可以跨越多个层" : "A project can span several layers"), { size: 12.5, fill: C.muted }),
    text(928, 54, zh ? `共 ${total} ${noun}` : `${total} ${noun}`, { size: 13.5, fill: C.muted, anchor: "end" }),
  ];
  rows.forEach(({ value, n }, index) => {
    const y = top + index * pitch;
    const width = (n / max) * barMax;
    parts.push(text(32, y + 13, labelOf(dimension, value, lang), { size: 14, fill: C.body }));
    parts.push(`    <rect x="${barX}" y="${y}" width="${width.toFixed(1)}" height="${barHeight}" rx="5" fill="${C.accent}"/>`);
    parts.push(text(barX + width + 10, y + 13, String(n), { size: 13.5, weight: 700 }));
  });
  const description = zh
    ? `按技术栈层排列的${noun}条形图：${rows.map(({ value, n }) => `${labelOf(dimension, value, lang)} ${n}`).join("，")}。一个条目可以计入多个层。`
    : `A bar chart of ${noun} by ADE layer: ${rows.map(({ value, n }) => `${n} ${labelOf(dimension, value, lang)}`).join(", ")}. An entry can count under several layers.`;
  return svg(lang, 960, height, title, description, parts.join("\n"));
}

// The ADE stack: the paper layers drawn as a system, with feedback flowing back into the loop.
function adeStack(lang) {
  const zh = lang === "zh";
  const L = (en, cn) => (zh ? cn : en);
  const name = (...values) => values.map((value) => labelOf(paperLayer, value, lang)).join(" · ");
  const bands = [
    { title: name("Human-agent collaboration"), fill: C.tint2, bar: C.amber, text: L("The developer steers, reviews, and merges the result", "开发者引导、审查并合并结果") },
    { title: name("Orchestration", "Workflow & lifecycle"), fill: C.band, bar: C.accent, text: L("Specs, tasks, branches, and pull requests; agents in parallel", "规格、任务、分支与 pull request；多个智能体并行") },
    { title: name("Agent & harness"), fill: C.tint, bar: C.accent, text: L("Reads context, calls tools, and decides the next step", "读取上下文、调用工具并决定下一步") },
    { title: name("Context & code intelligence", "Memory & skills"), fill: C.band, bar: C.accent, text: L("Retrieval, repository graphs, memory, and reusable skills", "检索、代码库图谱、记忆与可复用技能") },
    { title: name("Model & training"), fill: C.band, bar: C.accent, text: L("The model behind the loop, and the training that adapts it", "循环背后的模型，以及让它适应仓库级工作的训练") },
    { title: name("Environment & execution"), fill: C.band, bar: C.accent, text: L("The sandbox, terminal, file system, and git where actions run", "沙箱、终端、文件系统与 git：动作真正发生的地方") },
  ];
  // The three layers that cut across the stack; titles break where the narrow column needs it.
  const sides = [
    { lines: L(["Security &", "safety"], [name("Security & safety")]), color: C.rose, text: L(["Prompt injection,", "unsafe commands,", "leaked secrets."], ["提示注入、危险", "操作、密钥泄露"]) },
    { lines: L(["Evaluation &", "measurement"], [name("Evaluation & measurement")]), color: C.blue, text: L(["Benchmarks, harness", "comparisons, and cost."], ["基准测试、Harness", "对比与成本"]) },
    { lines: L(["Adoption &", "impact"], [name("Adoption & impact")]), color: C.teal, text: L(["How teams use agents", "and what changes in", "their work."], ["团队如何使用智能", "体，工作有何改变"]) },
  ];
  const X = 196, W = 548, TOP = 88, BH = 72, GAP = 10, RX = 764, RW = 164;
  const parts = [
    text(X, 62, L("The stack, from the bottom up", "技术栈：自下而上"), { size: 13.5, fill: C.muted, weight: 650 }),
    text(RX, 62, L("Across every layer", "贯穿所有层"), { size: 13.5, fill: C.muted, weight: 650 }),
  ];
  bands.forEach((band, index) => {
    const y = TOP + index * (BH + GAP);
    parts.push(box(X, y, W, BH, band.fill));
    parts.push(`    <rect x="${X}" y="${y}" width="5" height="${BH}" rx="2.5" fill="${band.bar}"/>`);
    parts.push(text(X + 22, y + 30, band.title, { size: 17, weight: 700, fill: C.accentDeep }));
    parts.push(text(X + 22, y + 55, band.text, { size: 13.5, fill: C.body }));
  });
  // Results leave the environment and return to the loop.
  const from = TOP + 5 * (BH + GAP) + BH / 2, to = TOP + 2 * (BH + GAP) + BH / 2;
  parts.push(`    <path d="M${X} ${from}H44V${to}H186" fill="none" stroke="${C.accent}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`);
  parts.push(`    <path d="M179 ${to - 7} 186 ${to} 179 ${to + 7}" fill="none" stroke="${C.accent}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`);
  parts.push(block(56, 392, zh ? [name("Feedback & verification")] : ["Feedback &", "verification"], { leading: 18, size: 14, weight: 700, fill: C.accentDeep }));
  parts.push(block(56, 436, L(["Tests, builds,", "review, and", "execution output", "flow back into", "the loop"], ["测试、构建、", "审查结果与执行", "输出回流到循环"]), { leading: 17, size: 12, fill: C.muted }));
  const sideHeights = [152, 152, 158];
  sides.forEach((side, index) => {
    const y = TOP + index * 162;
    parts.push(box(RX, y, RW, sideHeights[index], C.band));
    parts.push(`    <rect x="${RX}" y="${y}" width="5" height="${sideHeights[index]}" rx="2.5" fill="${side.color}"/>`);
    parts.push(block(RX + 18, y + 30, side.lines, { leading: 19, size: 15, weight: 700 }));
    parts.push(block(RX + 18, y + (zh ? 60 : 82), side.text, { leading: 17, size: 12, fill: C.muted }));
  });
  parts.push(text(32, 606, L("Layer names are the ADE layer facet used across this collection.", "层名与本合集通用的「ADE 技术栈层」标签一致。"), { size: 12, fill: C.muted }));
  return svg(lang, 960, 624, L("The ADE stack", "ADE 技术栈"), L("Six layers from the environment at the bottom to the developer at the top, with feedback flowing from the environment back into the agent loop, and security, evaluation, and adoption cutting across every layer.", "自下而上依次是环境、模型、上下文与记忆、智能体与 Harness、编排与工作流、人机协作六层；反馈从环境回流到智能体循环；安全、评测与采用贯穿所有层。"), parts.join("\n"));
}

function fromIdeToAde(lang) {
  const zh = lang === "zh";
  const L = (en, cn) => (zh ? cn : en);
  const rows = [
    [L("Completion proposes the next few tokens", "补全建议接下来的几个 token"), L("An agent plans and writes the whole change", "智能体规划并写出整个变更")],
    [L("The compiler and type checker report errors", "编译器与类型检查器报告错误"), L("Tests, builds, and review verify the result", "测试、构建与审查验证结果")],
    [L("Extensions add commands to the editor", "扩展为编辑器添加命令"), L("Skills, tools, and MCP servers add abilities", "技能、工具与 MCP 服务器添加能力")],
    [L("The debugger shows what a program did", "调试器展示程序做了什么"), L("Traces and logs show what the agent did", "会话轨迹与日志展示智能体做了什么")],
    [L("The developer edits every file", "开发者编辑每一个文件"), L("You steer, review, and merge", "你来引导、审查并合并")],
  ];
  const CW = 420, TOP = 84, RH = 60, GAP = 10;
  const parts = [
    text(52, 60, L("IDE: you write, the tool assists", "IDE：你来写，工具辅助"), { size: 17, weight: 700 }),
    text(528, 60, L("ADE: the agent writes, you steer", "ADE：智能体来写，你来掌舵"), { size: 17, weight: 700, fill: C.accentDeep }),
  ];
  rows.forEach(([ide, ade], index) => {
    const y = TOP + index * (RH + GAP);
    parts.push(box(32, y, CW, RH, C.band));
    parts.push(box(508, y, CW, RH, C.tint));
    parts.push(text(52, y + 35, ide, { size: 14.5, fill: C.body }));
    parts.push(text(528, y + 35, ade, { size: 14.5, weight: 650 }));
    parts.push(arrowRight(464, 496, y + RH / 2));
  });
  parts.push(text(32, 458, L("The unit of work grows from an edit to a task; verification and review move into the loop.", "工作单元从一个编辑变成一个任务；验证与审查进入循环内部。"), { size: 12, fill: C.muted }));
  return svg(lang, 960, 484, L("From IDE to ADE", "从 IDE 到 ADE"), L("Five rows compare an IDE with an agentic development environment: completion becomes an agent that writes the change, compiler errors become tests and review, extensions become skills and tools, the debugger becomes traces and logs, and the developer moves from editing to steering and merging.", "五行对比 IDE 与智能体开发环境：补全变成写出变更的智能体，编译错误变成测试与审查，扩展变成技能与工具，调试器变成轨迹与日志，开发者从编辑文件变成引导与合并。"), parts.join("\n"));
}

// How the labels on an entry become a filter, using a real paper and the result count of its day.
function readingTheFacets(snapshot, lang) {
  const zh = lang === "zh";
  const L = (en, cn) => (zh ? cn : en);
  const paper = snapshot.example;
  const query = Object.fromEntries(EXAMPLE.query);
  // The primary dimension is newer than every dated snapshot; a post written before it keeps its
  // eight labels, so the teaching figure leaves it out.
  const dimensions = paperDimensions.filter(({ id }) => id !== "artifact" && id !== "dimension");
  const parts = [
    text(52, 60, L("A paper carries eight labels", "每篇论文带有八个标签"), { size: 17, weight: 700 }),
    text(528, 60, L("A filter is a set of labels", "筛选就是一组标签"), { size: 17, weight: 700 }),
    box(32, 76, 420, 500, C.canvas, C.line2),
    box(508, 76, 420, 500, C.canvas, C.line2),
    text(52, 110, paper.nickname, { size: 17, weight: 700, fill: C.accentDeep }),
    text(52, 132, zh ? `${paper.year} · arXiv 预印本` : `${paper.year} · arXiv preprint`, { size: 12.5, fill: C.muted }),
  ];
  dimensions.forEach((dimension, index) => {
    const y = 172 + index * 49;
    parts.push(text(52, y, zh ? dimension.labelZh : dimension.label, { size: 12, fill: C.muted, weight: 600 }));
    parts.push(text(52, y + 18, paper.facets[dimension.id].map((value) => labelOf(dimension, value, lang)).join(" + "), { size: 13.5, weight: 650 }));
  });
  parts.push(arrowRight(464, 496, 300));
  Object.entries(query).forEach(([id, value], index) => {
    const dimension = paperDimensions.find(({ id: dimensionId }) => dimensionId === id);
    parts.push(text(528, 126 + index * 46, `${zh ? dimension.labelZh : dimension.label}: ${labelOf(dimension, value, lang)}`, { size: 13.5, weight: 700, fill: C.accentDeep }));
  });
  const fraction = paper.found / snapshot.papers;
  parts.push(text(528, 372, String(paper.found), { size: 40, weight: 750 }));
  parts.push(text(528 + (String(paper.found).length * 25 + 12), 372, zh ? "篇论文" : "papers", { size: 15, fill: C.body }));
  parts.push(box(528, 392, 380, 10, C.line, C.line, 5));
  parts.push(box(528, 392, Math.max(10, 380 * fraction).toFixed(1), 10, C.accent, C.accent, 5));
  parts.push(text(528, 428, zh ? `占全部 ${snapshot.papers} 篇论文` : `out of ${snapshot.papers} papers`, { size: 12.5, fill: C.muted }));
  parts.push(`    <path d="M528 452H908" stroke="${C.line}"/>`);
  parts.push(text(528, 480, zh ? "同一个筛选可以直接打开：" : "The same filter opens as a link:", { size: 12.5, fill: C.muted }));
  parts.push(block(528, 507, ["papers/?layer=Agent+%26+harness", "&task=Issue+resolution&autonomy=Autonomous", "&evaluation=Public+benchmark"], { leading: 19, size: 11.5, fill: C.body, mono: true, weight: 500 }));
  return svg(lang, 960, 608, L("Reading the labels", "读懂标签"), L(`The paper ${paper.nickname} with its eight labels on the left, and on the right the filter Agent & harness, Issue resolution, Autonomous, Public benchmark, which matches ${paper.found} of ${snapshot.papers} papers.`, `左侧是论文 ${paper.nickname} 及其八个标签；右侧是「智能体与 Harness、Issue 解决、自主、公开基准」这一筛选，匹配 ${snapshot.papers} 篇论文中的 ${paper.found} 篇。`), parts.join("\n"));
}

// Every figure, the post it belongs to, and what it draws from that post's snapshot.
export const figures = [
  { name: "ade-stack", post: "understanding-ade", draw: (_, lang) => adeStack(lang) },
  { name: "from-ide-to-ade", post: "understanding-ade", draw: (_, lang) => fromIdeToAde(lang) },
  { name: "reading-the-facets", post: "understanding-ade", draw: readingTheFacets },
  { name: "papers-by-year", post: "landscape-2026", draw: papersByYear },
  { name: "papers-by-layer", post: "landscape-2026", draw: (snapshot, lang) => layerBars(snapshot, lang, "papers") },
  { name: "projects-by-layer", post: "landscape-2026", draw: (snapshot, lang) => layerBars(snapshot, lang, "projects") },
];

// Draws every figure from its post's snapshot and returns the files whose content differs; `check`
// leaves them as they are, and `posts` limits the work to those posts.
export async function generateFigures({ snapshots = undefined, check = false, posts } = {}) {
  snapshots ??= await readSnapshots();
  const report = [];
  await mkdir(OUT, { recursive: true });
  for (const { name, post, draw } of figures) {
    if (posts && !posts.includes(post)) continue;
    if (!snapshots[post]) throw new Error(`No snapshot for the post "${post}". Take one with: node scripts/generate-figures.mjs --snapshot ${post}`);
    for (const lang of ["en", "zh"]) {
      const file = new URL(`${name}.${lang}.svg`, OUT);
      const generated = draw(snapshots[post], lang);
      let current;
      try { current = await readFile(file, "utf8"); }
      catch (error) { if (error.code !== "ENOENT") throw error; }
      if (current === generated) continue;
      report.push(file.pathname);
      if (!check) await writeFile(file, generated);
    }
  }
  return report;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const taking = args[0] === "--snapshot";
  const usage = "Usage: node scripts/generate-figures.mjs [--check | --snapshot <post id>]";
  if ((args.length && args[0] !== "--check" && !taking) || (args[0] === "--check" && args.length > 1) || (taking && args.length !== 2)) throw new Error(usage);
  if (taking) {
    const post = args[1];
    if (!blogPosts.some(({ id }) => id === post)) throw new Error(`There is no post "${post}" among ${blogPosts.map(({ id }) => id).join(", ")}`);
    // Only this post's snapshot is taken again; the other posts keep theirs.
    const snapshots = { ...await readSnapshots(), [post]: takeSnapshot(await loadCatalog()) };
    await writeFile(SNAPSHOT, `${JSON.stringify(snapshots, null, 1)}\n`);
    console.log(`Took the snapshot of ${snapshots[post].taken} for "${post}": ${snapshots[post].papers} papers, ${snapshots[post].projects} projects. Write the post's numbers against it.`);
    for (const file of await generateFigures({ snapshots, posts: [post] })) console.log(`Updated ${file.split("/").at(-1)}`);
  } else {
    const stale = await generateFigures({ check: args[0] === "--check" });
    for (const file of stale) {
      if (args[0] === "--check") console.error(`${file.split("/").at(-1)} is stale. Run: node scripts/generate-figures.mjs`);
      else console.log(`Updated ${file.split("/").at(-1)}`);
    }
    if (args[0] === "--check" && stale.length) process.exitCode = 1;
  }
}
