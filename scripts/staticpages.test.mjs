import test from "node:test";
import assert from "node:assert/strict";
import { pageHtml, robotsTxt, sitemapXml, staticPages } from "../site/src/lib/staticPages.js";

const copy = { pageTitle: "Awesome ADE", pageDescription: "A collection.", tabs: { papers: "Papers", projects: "Projects" }, graphs: { citations: "Citations", code: "Code" } };
const origin = "https://example.org";
const pages = staticPages({ entries: [], copy, posts: [], siteOrigin: origin });

test("the sitemap lists every page the build writes", () => {
  const xml = sitemapXml(pages, origin);
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.equal(xml.match(/<url><loc>/g).length, pages.length, "one <url> per page");
  for (const page of pages) assert.match(xml, new RegExp(`<loc>${origin}${page.path.replace(/\?/g, "\\?")}</loc>`));
  assert.doesNotMatch(xml, /\n\n/, "no blank lines inside the file");
});

test("robots.txt allows crawlers and points at the sitemap", () => {
  const txt = robotsTxt(origin);
  assert.match(txt, /^User-agent: \*\nAllow: \/\n\nSitemap: https:\/\/example\.org\/awesome-ade\/sitemap\.xml\n$/);
});

test("every page carries the share-preview image tags", () => {
  const template = `<html><head><title>a</title><meta name="description" content="b" /></head><body></body></html>`;
  const html = pageHtml(template, pages[0], origin);
  assert.match(html, /<meta property="og:image" content="https:\/\/example\.org\/awesome-ade\/og-image\.png" \/>/);
  assert.match(html, /<meta property="og:image:width" content="1200" \/>/);
  assert.match(html, /<meta property="og:image:height" content="630" \/>/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image" \/>/);
  assert.match(html, /<meta name="twitter:image" content="https:\/\/example\.org\/awesome-ade\/og-image\.png" \/>/);
});
