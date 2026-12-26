import test from "node:test";
import assert from "node:assert/strict";
import { citationGraph, codeGraph, starGraph } from "../site/src/lib/catalog.js";
import { BASE, detailPath, filterPath, graphPath, postPath, routeFromPath } from "../site/src/lib/navigation.js";
import { projectDimensionsFor } from "../site/src/lib/taxonomy.js";
import { blogPosts } from "../site/src/data/posts.js";
import { loadCatalog } from "./lib/load.mjs";

const ORIGIN = "https://example.org";

test("every route resolves to the page that shows it", () => {
  assert.equal(BASE, "/awesome-ade/");
  assert.deepEqual(routeFromPath("/awesome-ade/"), { tab: "home" });
  assert.deepEqual(routeFromPath("/awesome-ade"), { tab: "home" });
  assert.deepEqual(routeFromPath("/awesome-ade/papers/"), { tab: "papers" });
  assert.deepEqual(routeFromPath("/awesome-ade/projects/"), { tab: "projects" });
  assert.deepEqual(routeFromPath("/awesome-ade/papers/2310.06770/"), { tab: "papers", detail: { collection: "papers", id: "2310.06770" } });
  assert.deepEqual(routeFromPath("/awesome-ade/projects/swe-bench/"), { tab: "projects", detail: { collection: "projects", id: "swe-bench" } });
  assert.deepEqual(routeFromPath("/awesome-ade/graph/"), { tab: "graph", graph: "citations" });
  assert.deepEqual(routeFromPath("/awesome-ade/graph/code/"), { tab: "graph", graph: "code" });
  assert.deepEqual(routeFromPath("/awesome-ade/graph/stars/"), { tab: "graph", graph: "stars" });
  assert.deepEqual(routeFromPath("/awesome-ade/blog/landscape-2026/"), { tab: "blog", postId: "landscape-2026" });
});

test("paths outside the site or below a detail page are not found", () => {
  for (const path of ["/", "/other/", "https://example.com/awesome-ade/", "/awesome-ade/papers/2310.06770/extra/", "/awesome-ade/blog/", "/awesome-ade/graph/other/", "/awesome-ade/unknown/"]) {
    assert.deepEqual(routeFromPath(path), { tab: "notFound" }, path);
  }
});

test("paths are built under the site base and keep ids intact", () => {
  assert.equal(detailPath("papers", "2310.06770"), "/awesome-ade/papers/2310.06770/");
  assert.equal(postPath("understanding-ade"), "/awesome-ade/blog/understanding-ade/");
  assert.equal(filterPath("projects", "layer", "Orchestrator"), "/awesome-ade/projects/?layer=Orchestrator");
  assert.equal(graphPath("code"), "/awesome-ade/graph/code/");
  assert.equal(graphPath("stars"), "/awesome-ade/graph/stars/");
  assert.equal(graphPath("citations", "a b"), "/awesome-ade/graph/?node=a%20b");
  assert.deepEqual(routeFromPath(detailPath("projects", "swe bench")), { tab: "projects", detail: { collection: "projects", id: "swe bench" } });
});

// The pages build their links from the collection: an entry's page, a filter, a graph opened on one node, a post.
test("every link built from the collection leads back to what it names", async () => {
  const catalog = await loadCatalog();
  for (const list of [catalog.papers, catalog.projects]) {
    for (const entry of list) {
      assert.deepEqual(routeFromPath(new URL(entry.href, ORIGIN).pathname), { tab: entry.collection, detail: { collection: entry.collection, id: entry.id } }, entry.href);
    }
  }
  for (const [collection, dimensions] of [["papers", catalog.paperFilterDimensions], ["projects", projectDimensionsFor(catalog.projects)]]) {
    for (const dimension of dimensions) {
      for (const { value } of dimension.options) {
        const url = new URL(filterPath(collection, dimension.id, value), ORIGIN);
        assert.deepEqual(routeFromPath(url.pathname), { tab: collection }, `${collection}: ${dimension.id}=${value}`);
        assert.deepEqual([...url.searchParams.entries()], [[dimension.id, value]]);
      }
    }
  }
  for (const [graph, network] of [["citations", citationGraph(catalog)], ["code", codeGraph(catalog)], ["stars", starGraph(catalog)]]) {
    for (const node of network.nodes) {
      const url = new URL(graphPath(graph, node.id), ORIGIN);
      assert.deepEqual(routeFromPath(url.pathname), { tab: "graph", graph }, node.id);
      assert.equal(url.searchParams.get("node"), node.id);
    }
  }
  for (const post of blogPosts) {
    assert.deepEqual(routeFromPath(new URL(postPath(post.id), ORIGIN).pathname), { tab: "blog", postId: post.id });
  }
});
