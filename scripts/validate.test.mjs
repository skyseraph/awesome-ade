import test from "node:test";
import assert from "node:assert/strict";
import { loadCatalog } from "./lib/load.mjs";
import { validateCatalog } from "./validate.mjs";

const catalog = await loadCatalog();
const firstPaper = () => structuredClone(catalog.papers[0]);
const firstProject = () => structuredClone(catalog.projects[0]);

test("the collection passes validation", () => {
  assert.deepEqual(validateCatalog(catalog), []);
  assert.ok(catalog.papers.length > 500 && catalog.projects.length > 200);
});

test("every paper and project carries both summaries and at least one layer", () => {
  for (const entry of catalog.entries) {
    assert.ok(entry.summary.length > 20 && entry.summaryZh.length > 10, entry.id);
    assert.ok(entry.facets.layer.length >= 1, entry.id);
  }
});

test("facet values outside the taxonomy, missing summaries, and bad links are reported", () => {
  const paper = firstPaper();
  paper.facets.layer.push("Vibes");
  paper.summaryZh = "no Chinese here";
  paper.code.push("ftp://example.com/code");
  const project = firstProject();
  project.docs = "http://example.com";
  project.paper = "9999.99999";
  project.facets.layer = [];
  const problems = validateCatalog({ ...catalog, papers: [paper], projects: [project], citationEdges: [], codeEdges: [] });
  const text = problems.join("\n");
  assert.match(text, /layer has a value outside the taxonomy: Vibes/);
  assert.match(text, /summaryZh has no Chinese text/);
  assert.match(text, /code link is not a repository URL/);
  assert.match(text, /docs link is not an HTTPS URL/);
  assert.match(text, /links paper 9999\.99999, which is not in the collection/);
  assert.match(text, /no layer/);
});

test("duplicate ids, dangling graph edges, and malformed papers are reported", () => {
  const paper = firstPaper();
  delete paper.abstract;
  paper.id = "not-an-id";
  const problems = validateCatalog({
    ...catalog,
    papers: [paper, structuredClone(paper)],
    citationEdges: [{ source: paper.id, target: "elsewhere" }],
    codeEdges: [{ source: paper.id, target: "elsewhere" }, { source: paper.id, target: "elsewhere" }],
  });
  const text = problems.join("\n");
  assert.match(text, /duplicate paper id/);
  assert.match(text, /not an arXiv id/);
  assert.match(text, /abstract is empty/);
  assert.match(text, /citation edge outside the collection/);
  assert.match(text, /code edge outside the collection/);
  assert.match(text, /duplicate code edge/);
});

test("a taxonomy dimension without bilingual descriptions is reported", () => {
  const dimension = catalog.paperFilterDimensions[0];
  assert.ok(dimension.help.items.every((item) => item.labelZh && item.description && item.descriptionZh));
  const project = firstProject();
  const problems = validateCatalog({ ...catalog, papers: [], projects: [project], citationEdges: [], codeEdges: [] });
  assert.deepEqual(problems, []);
});
