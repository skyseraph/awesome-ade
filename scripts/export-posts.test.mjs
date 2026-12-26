import assert from "node:assert/strict";
import test from "node:test";
import { BASE } from "../site/src/lib/navigation.js";
import { blogPosts } from "../site/src/data/posts.js";
import { OWNER } from "../site/src/lib/site.js";
import { blogPost, forBlog } from "./export-posts.mjs";

const site = `https://${OWNER}.github.io${BASE}`.replace(/\/$/, "");

test("forBlog shows a figure by its caption, at the address of the published website", () => {
  const out = forBlog("![A bar chart, from 1 to 309|Research papers by year.](blog/papers-by-year.zh.svg)");
  assert.equal(out, `![Research papers by year.](${site}/blog/papers-by-year.zh.svg)`);
  // Without the bar, the alternative text is all the figure says about itself.
  assert.equal(forBlog("![Five rows.](blog/from-ide-to-ade.zh.svg)"), `![Five rows.](${site}/blog/from-ide-to-ade.zh.svg)`);
});

test("forBlog makes every link of the website absolute", () => {
  const out = forBlog("[SWE-agent](paper:2405.15793) and [OpenCode](project:opencode); [the list](papers/?layer=Surface), [outside](https://arxiv.org), [here](#part)");
  assert.equal(out, `[SWE-agent](${site}/papers/2405.15793/) and [OpenCode](${site}/projects/opencode/); [the list](${site}/papers/?layer=Surface), [outside](https://arxiv.org), [here](#part)`);
});

test("forBlog names the collection where a post says 本站 or this site", () => {
  assert.equal(forBlog("本站收录了 568 篇论文。"), "Awesome ADE 合集收录了 568 篇论文。");
  assert.equal(forBlog("This site collects papers; this site lists them."), "Awesome ADE collects papers; Awesome ADE lists them.");
});

test("blogPost writes the header of the blog and opens with where the text comes from", () => {
  const post = blogPosts.find(({ id }) => id === "landscape-2026");
  const [zhHeader, zhNote, zhBody] = blogPost(post, "zh", "本站收录了论文。\n", { taken: "2026-12-24" }).split("\n---\n");
  for (const line of ['title: "2026 年末的 ADE 技术栈：论文与项目告诉我们什么"', "date: 2026-12-24T09:00:00+08:00", 'categories: ["技术"]', 'tags: ["ADE", "Agentic", "AI Coding"]', "toc: true", "draft: true"]) assert.ok(zhHeader.includes(line), line);
  assert.ok(zhNote.startsWith("> 作者：SkySeraph  \n"), zhNote);
  assert.ok(zhNote.includes(`(${site}/blog/landscape-2026/)`), zhNote);
  // The other language of the post sits on the blog too, under its own address.
  assert.ok(zhNote.includes("(https://skyseraph.github.io/posts/2026/landscape-2026-en/)"), zhNote);
  assert.equal(zhBody.trim(), "Awesome ADE 合集收录了论文。");

  const [enHeader, enNote, enBody] = blogPost(post, "en", "This site collects papers.\n", { taken: "2026-12-24" }).split("\n---\n");
  assert.ok(enHeader.includes('title: "The ADE stack in late 2026: what the papers and projects show"'), enHeader);
  assert.ok(enNote.startsWith("> Author: SkySeraph  \n"), enNote);
  assert.ok(enNote.includes("(https://skyseraph.github.io/posts/2026/landscape-2026/)"), enNote);
  assert.equal(enBody.trim(), "Awesome ADE collects papers.");
});
