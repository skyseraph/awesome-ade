import test from "node:test";
import assert from "node:assert/strict";
import { blogPosts } from "../site/src/data/posts.js";
import { figures, generateFigures, readSnapshots, takeSnapshot } from "./generate-figures.mjs";

const snapshots = await readSnapshots();
const sum = (counts) => Object.values(counts).reduce((total, n) => total + n, 0);

test("the blog figures on disk are the ones the committed snapshots draw", async () => {
  // A new entry must not change a published post, so the check reads the snapshots, never the live catalog.
  assert.deepEqual(await generateFigures({ snapshots, check: true }), []);
});

test("every post with figures has its own dated snapshot, and each snapshot adds up", () => {
  const posts = [...new Set(figures.map(({ post }) => post))];
  for (const post of posts) assert.ok(snapshots[post], `no snapshot for ${post}`);
  assert.deepEqual(Object.keys(snapshots).sort(), posts.sort());
  // A post's figures are named in posts.js, so that a snapshot is never taken for a post that does not exist.
  for (const post of posts) assert.ok(blogPosts.some(({ id }) => id === post), post);
  for (const [post, snapshot] of Object.entries(snapshots)) {
    assert.match(snapshot.taken, /^\d{4}-\d{2}-\d{2}$/, post);
    assert.equal(sum(snapshot.papersByYear), snapshot.papers, post);
    // A paper can sit under several layers, so the layer counts add up to at least the number of papers.
    assert.ok(sum(snapshot.papersByLayer) >= snapshot.papers, post);
    assert.ok(sum(snapshot.projectsByLayer) >= snapshot.projects, post);
    assert.ok(snapshot.example.found <= snapshot.papers, post);
    assert.deepEqual(Object.keys(snapshot.example.facets).sort(), ["autonomy", "contribution", "evaluation", "feedback", "layer", "learning", "scale", "task"]);
  }
});

test("a figure without a snapshot, or a snapshot for an unknown post, is an error rather than a guess", async () => {
  await assert.rejects(generateFigures({ snapshots: {}, check: true }), /No snapshot for the post/);
  // Drawing one post leaves the figures of the other alone.
  assert.deepEqual(await generateFigures({ snapshots, check: true, posts: ["landscape-2026"] }), []);
});

test("a snapshot counts the collection it is given", () => {
  const paper = (id, year, layer, evaluation = "Other or none") => ({ id, year, nickname: id, facets: { layer, evaluation, task: ["Issue resolution"], autonomy: ["Autonomous"] } });
  const catalog = {
    synced: { arxiv: "2026-01-02", github: "2026-01-03", citations: "2026-01-01" },
    papers: [paper("2405.15793", 2024, ["Agent & harness"], "Public benchmark"), paper("1.10001", 2026, ["Agent & harness", "Memory & skills"], "Public benchmark"), paper("2.20002", 2026, ["Orchestration"])],
    projects: [{ id: "a", facets: { layer: ["Toolkit", "Surface"] } }, { id: "b", facets: { layer: ["Surface"] } }],
  };
  const taken = takeSnapshot(catalog);
  assert.equal(taken.taken, "2026-01-03");
  assert.deepEqual(taken.papersByYear, { 2024: 1, 2026: 2 });
  assert.equal(taken.papersByLayer["Agent & harness"], 2);
  assert.equal(taken.papersByLayer["Orchestration"], 1);
  assert.equal(taken.papersByLayer["Model & training"], 0);
  // Every layer of the taxonomy is listed, in its order, so that a layer without entries keeps its row.
  assert.equal(Object.keys(taken.projectsByLayer).length, 13);
  assert.equal(taken.projectsByLayer.Surface, 2);
  assert.equal(taken.projectsByLayer.Toolkit, 1);
  assert.equal(taken.projectsByLayer.Orchestrator, 0);
  // The guide's filter, counted on the papers that carry all four of its labels.
  assert.equal(taken.example.found, 2);
  assert.deepEqual(taken.example.facets.layer, ["Agent & harness"]);
  assert.equal(taken.example.nickname, "2405.15793");
});
