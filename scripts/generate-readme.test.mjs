import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { anchor, escape, renderCatalog, renderCounts, renderLists, renderPages, renderReadme, replaceSection } from "./generate-readme.mjs";
import { loadCatalog } from "./lib/load.mjs";

const catalog = await loadCatalog();
const markdown = await readFile(new URL("../README.md", import.meta.url), "utf8");

test("the counts line reports the size of both collections", () => {
  assert.equal(renderCounts(catalog), `**${catalog.papers.length} research papers · ${catalog.projects.length} open-source projects**`);
});

test("every paper and project appears once under each of its layers", () => {
  const text = renderCatalog(catalog);
  for (const paper of catalog.papers) {
    assert.equal(text.split(`](${paper.arxiv})`).length - 1, paper.facets.layer.length, paper.title);
  }
  for (const project of catalog.projects) {
    assert.equal(text.split(`](${project.url})`).length - 1, project.facets.layer.length, project.nickname);
  }
  for (const { value } of catalog.paperFilterDimensions.find(({ id }) => id === "layer").options) {
    assert.ok(text.includes(`### ${value}\n`), value);
  }
  for (const { value } of catalog.projectFilterDimensions.find(({ id }) => id === "layer").options) {
    assert.ok(text.includes(`### ${value}\n`), value);
  }
});

test("generated sections preserve all hand-written content and are idempotent", () => {
  const generated = renderReadme(markdown, catalog);
  const strip = (text) => text.replace(/(<!-- BEGIN GENERATED (\w+) -->)[\s\S]*?(<!-- END GENERATED \2 -->)/g, "$1$3");
  assert.equal(strip(generated), strip(markdown));
  assert.equal(renderReadme(generated, catalog), generated);
});

test("every jump link above the catalog points at a heading of the catalog", () => {
  const text = renderCatalog(catalog);
  const headings = new Set(text.split("\n").filter((line) => line.startsWith("### ")).map((line) => anchor(line.slice(4))));
  const jumpLinks = markdown.slice(markdown.indexOf("## ADE map"), markdown.indexOf("<!-- BEGIN GENERATED CATALOG")).matchAll(/\]\(#([^)]+)\)/g);
  const targets = [...jumpLinks].map(([, id]) => id);
  assert.ok(targets.length >= 25);
  for (const target of targets) assert.ok(headings.has(target), `no heading for #${target}`);
  // A paper title or a GitHub description never breaks the table it sits in.
  for (const line of text.split("\n")) {
    if (/^\| \[/.test(line)) assert.equal(line.split("|").length - 1, 4, line.slice(0, 80));
  }
});

test("all generated data rows have the expected number of table cells", () => {
  let columns;
  for (const line of renderCatalog(catalog).split("\n")) {
    if (!line.startsWith("|")) { columns = undefined; continue; }
    const count = line.split("|").length;
    if (columns === undefined) columns = count;
    assert.equal(count, columns, line.slice(0, 120));
  }
});

test("anchors follow GitHub's heading rules", () => {
  assert.equal(anchor("Agent & harness"), "agent--harness");
  assert.equal(anchor("Isolation & runtime"), "isolation--runtime");
  assert.equal(anchor("Open-source projects"), "open-source-projects");
  assert.equal(anchor("What's new?"), "whats-new");
});

test("missing, repeated, or reversed markers fail instead of overwriting prose", () => {
  const start = "<!-- BEGIN GENERATED COUNTS -->";
  const end = "<!-- END GENERATED COUNTS -->";
  for (const text of ["", start, `${start}${start}${end}`, `${start}${end}${end}`, `${end}${start}`]) {
    assert.throws(() => replaceSection(text, "COUNTS", "new"));
  }
  assert.equal(replaceSection(`${start} old ${end}`, "COUNTS", "new"), `${start}\n\nnew\n\n${end}`);
});

test("the complete lists show every entry once, with its summary", () => {
  const lists = renderLists(catalog);
  const rows = (text) => text.split("\n").filter((line) => line.startsWith("| [") || line.startsWith("| **"));
  assert.equal(rows(lists["PAPERS.md"]).length, catalog.papers.length);
  assert.equal(rows(lists["PROJECTS.md"]).length, catalog.projects.length);
  for (const paper of catalog.papers) {
    assert.equal(lists["PAPERS.md"].split(`](${paper.arxiv})`).length - 1, 1, paper.title);
    assert.ok(lists["PAPERS.md"].includes(`| ${escape(paper.summary)} |`), paper.title);
  }
  for (const project of catalog.projects) {
    assert.equal(lists["PROJECTS.md"].split(`](${project.url})`).length - 1, 1, project.nickname);
    assert.ok(lists["PROJECTS.md"].includes(`| ${escape(project.summary)} |`), project.nickname);
  }
  // Newest papers and most-starred projects lead their lists.
  const first = (text) => text.match(/^\| (?:\*\*[^*]+\*\* · )?\[.+?\]\(([^)]+)\)/m)?.[1];
  assert.equal(first(lists["PAPERS.md"]), [...catalog.papers].sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title))[0].arxiv);
  assert.equal(first(lists["PROJECTS.md"]), [...catalog.projects].sort((a, b) => b.stars - a.stars || a.nickname.localeCompare(b.nickname))[0].url);
});

test("README.md, PAPERS.md, and PROJECTS.md on disk are what the generator writes", async () => {
  const pages = renderPages(await readFile(new URL("../README.md", import.meta.url), "utf8"), catalog);
  for (const [name, content] of Object.entries(pages)) {
    assert.equal(await readFile(new URL(`../${name}`, import.meta.url), "utf8"), content, `${name} is stale`);
  }
});
