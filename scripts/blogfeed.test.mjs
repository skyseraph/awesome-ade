import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { blogPosts } from "../site/src/data/posts.js";
import { OWNER } from "../site/src/lib/site.js";
import { clip, feedDate, locate, mergeTagFeeds, parseTagFeed, plainSummary } from "./lib/blogfeed.mjs";

// A tag feed as Hugo writes it: an item per post, its content as escaped HTML.
const esc = (html) => html.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const item = (title, url, date, html) => `<item><title>${title}</title><link>${url}</link><pubDate>${date}</pubDate><guid>${url}</guid><description>${esc(html)}</description></item>`;
const feed = (tag, items) => `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${tag} on SkySeraph</title><link>https://${OWNER}.github.io/</link><description>AI for All</description><generator>Hugo</generator><language>zh-CN</language><lastBuildDate>Fri, 04 Dec 2026 21:30:00 +0800</lastBuildDate><atom:link href="https://${OWNER}.github.io/tags/${tag}/index.xml" rel="self" type="application/rss+xml"/>${items.join("")}</channel></rss>`;

const ADE = item("当 IDE 降格为 agent 的 I/O 视图", "https://skyseraph.github.io/posts/2026/ade/", "Fri, 04 Dec 2026 21:30:00 +0800",
  "<blockquote><p>作者：SkySeraph<br>报告日期：2026-12-05</p></blockquote><hr><h2 id=\"一核心结论\">一、核心结论</h2><ol><li><strong>ADE 是 Warp 造的词</strong>。Warp 2025-06 首创术语，思想源头是 Yegge 的文章；品类定义者 Amp 却刻意不用这个词。</li><li>第二点。</li></ol>");

test("a tag feed becomes the posts that carry the tag, each with its place on the blog", () => {
  const parsed = parseTagFeed(feed("ade", [
    ADE,
    item("Skill 日报 #48", "https://skyseraph.github.io/series/skill-daily/2026/048/", "Thu, 24 Dec 2026 21:00:00 +0800", "<p>本期覆盖：过去 24h 的动态。</p>"),
    item("一个闪念", "https://skyseraph.github.io/thoughts/2026/harness/", "Wed, 23 Dec 2026 08:00:00 +0800", "<p>想法。</p>"),
  ]));
  assert.equal(parsed.title, "ade on SkySeraph");
  assert.equal(parsed.items.length, 3);
  const [ade, daily, thought] = parsed.items;
  assert.equal(ade.title, "当 IDE 降格为 agent 的 I/O 视图");
  assert.equal(ade.id, "posts/2026/ade");
  assert.equal(ade.slug, "ade");
  assert.equal(ade.section, "posts");
  assert.equal(ade.series, null);
  assert.equal(ade.published, "2026-12-04");
  // Headings and the theme's header box are left out of the summary.
  assert.equal(ade.summary, "ADE 是 Warp 造的词。Warp 2025-06 首创术语，思想源头是 Yegge 的文章；品类定义者 Amp 却刻意不用这个词。第二点。");
  assert.equal(daily.section, "series");
  assert.equal(daily.series, "skill-daily");
  assert.equal(thought.section, "thoughts");
  // An item without an address or a date is not a post.
  assert.equal(parseTagFeed(feed("x", ["<item><title>无链接</title></item>"])).items.length, 0);
});

test("the day of a post is read from its own timezone, not from UTC", () => {
  assert.equal(feedDate("Fri, 04 Dec 2026 21:30:00 +0800"), "2026-12-04");
  // Half past midnight in Shanghai is still that day there, though UTC is a day behind.
  assert.equal(feedDate("Sat, 05 Dec 2026 00:30:00 +0800"), "2026-12-05");
  assert.equal(feedDate("Tue, 1 Jan 2025 10:00:00 +0000"), "2025-01-01");
  assert.equal(feedDate("yesterday"), null);
});

test("a summary is plain text, cut at the end of a sentence", () => {
  // Where a tag stood, Chinese text closes up again.
  assert.equal(plainSummary("<p>第一句。第二句</p><p>第三句。</p>"), "第一句。第二句第三句。");
  assert.equal(plainSummary("<p>排版 的 空格。</p>"), "排版的空格。");
  assert.equal(plainSummary("<p>&nbsp;A &amp; B &#20320;</p>"), "A B");
  assert.equal(plainSummary(""), "");
  assert.equal(plainSummary(undefined), "");
  // A long first sentence is cut at a word boundary and marked.
  const long = plainSummary("<p>这是一个很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长的句子，后面还有。</p>", 24);
  assert.ok(long.endsWith("…"));
  assert.ok(long.length <= 25);
});

test("text is cut at a sentence end when it can be, and at a word otherwise", () => {
  assert.equal(clip("短句。", 40), "短句。");
  assert.equal(clip("这是一个足够长的开头句子，后面还有很多内容需要被截掉。再一句。", 28), "这是一个足够长的开头句子，后面还有很多内容需要被截掉。");
  assert.equal(clip("Version 1.2 shipped today with many more fixes after it", 24), "Version 1.2 shipped…");
  assert.equal(clip("无标点的一长串文字后面也没有任何可以停顿的地方", 10), "无标点的一长串文字后…");
});

test("the address of a page tells its section, and a series page its series", () => {
  assert.deepEqual(locate("https://skyseraph.github.io/posts/2026/ade/"), { id: "posts/2026/ade", slug: "ade", section: "posts", series: null });
  assert.deepEqual(locate("https://skyseraph.github.io/series/cc-source-code/2026/01-overview/"), { id: "series/cc-source-code/2026/01-overview", slug: "01-overview", section: "series", series: "cc-source-code" });
  assert.deepEqual(locate("https://skyseraph.github.io/life/2024/trip/"), { id: "life/2024/trip", slug: "trip", section: "life", series: null });
  assert.equal(locate("https://skyseraph.github.io/about/").section, null);
});

test("feeds are merged once per post, newest first, and a copy of a post from here points at it", () => {
  const guide = blogPosts.find(({ guide }) => guide);
  const landscape = blogPosts.find(({ guide }) => !guide);
  const merged = mergeTagFeeds([
    parseTagFeed(feed("ade", [ADE, item("指南的博客副本", `https://skyseraph.github.io/posts/2026/${guide.id}/`, "Tue, 23 Dec 2026 09:00:00 +0800", "<p>指南。</p>")])),
    parseTagFeed(feed("agentic", [item("同一篇再出现一次", "https://skyseraph.github.io/posts/2026/ade/", "Fri, 04 Dec 2026 21:30:00 +0800", "<p>重复。</p>"), item("英文副本", `https://skyseraph.github.io/posts/2026/${landscape.id}-en/`, "Thu, 24 Dec 2026 10:00:00 +0800", "<p>English.</p>")])),
  ]);
  assert.deepEqual(merged.map(({ slug }) => slug), [landscape.id + "-en", guide.id, "ade"]);
  assert.equal(merged.length, 3);
  assert.equal(merged.find(({ slug }) => slug === "ade").copyOf, null);
  assert.equal(merged.find(({ slug }) => slug === guide.id).copyOf, guide.id);
  assert.equal(merged.find(({ slug }) => slug === `${landscape.id}-en`).copyOf, landscape.id);
});

test("the committed list of the blog's posts is the shape the website reads", async () => {
  const { synced, source, tags, posts } = JSON.parse(await readFile(new URL("../data/blog.json", import.meta.url), "utf8"));
  assert.match(synced, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(source, `https://${OWNER}.github.io`);
  assert.ok(tags.length >= 1);
  const urls = new Set();
  for (const post of posts) {
    assert.match(post.published, /^\d{4}-\d{2}-\d{2}$/, post.id);
    assert.ok(post.title && post.summary && post.url.startsWith(`${source}/`), post.id);
    assert.equal(locate(post.url).id, post.id);
    assert.ok(post.copyOf === null || blogPosts.some(({ id }) => id === post.copyOf), post.id);
    assert.ok(!urls.has(post.id), `listed twice: ${post.id}`);
    urls.add(post.id);
  }
  for (let index = 1; index < posts.length; index += 1) assert.ok(posts[index - 1].published >= posts[index].published);
});
