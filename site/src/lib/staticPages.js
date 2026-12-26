// The pages the build writes as HTML files (see vite.config.js). Each is a copy of index.html with
// its own title, description, canonical URL, and preview tags, so a link to any page previews that page.
import { escapeHtml } from "./html.js";
import { shorten } from "./format.js";
import { BASE, PATHS, detailPath, postPath } from "./navigation.js";
import { SITE_NAME, SITE_ORIGIN } from "./site.js";

const titled = (title) => `${title} — ${SITE_NAME}`;

// copy: { pageTitle, pageDescription, tabs, graphs }; posts: [{ id, title, summary }].
export function staticPages({ entries, copy, posts, siteOrigin = SITE_ORIGIN }) {
  return [
    { path: PATHS.home, title: copy.pageTitle, description: copy.pageDescription },
    { path: PATHS.papers, title: titled(copy.tabs.papers), description: `${entries.filter((entry) => entry.kind === "paper").length} research papers on agentic development environments, filterable by layer, task, human role, feedback, learning, and evidence.` },
    { path: PATHS.projects, title: titled(copy.tabs.projects), description: `${entries.filter((entry) => entry.kind === "project").length} open-source projects for agentic development environments, filterable by layer, packaging, isolation, agents, and license.` },
    { path: PATHS.graph, title: titled(copy.graphs.citations), description: "Citations among the papers in the collection." },
    { path: PATHS.code, title: titled(copy.graphs.code), description: "Links from papers to the open-source projects that host their official code." },
    { path: PATHS.stars, title: titled(copy.graphs.stars), description: "Every open-source project in the collection, its circle sized by GitHub stars." },
    ...entries.map((entry) => ({
      path: detailPath(entry.collection, entry.id),
      title: titled(entryTitle(entry)),
      description: entry.summary,
      type: "article",
    })),
    ...posts.map((post) => ({ path: postPath(post.id), title: titled(post.title), description: post.summary, type: "article" })),
  ];
}

// "Nickname: Title", or the title alone when the entry has no short name or the title already
// starts with it.
export const entryTitle = (entry) => {
  const title = shorten(entry.title);
  return !entry.nickname || title.toLowerCase().startsWith(entry.nickname.toLowerCase()) ? title : `${entry.nickname}: ${title}`;
};

// The card a social network shows next to a link: same drawing for every page, no numbers that
// would go stale between renders.
const CARD_IMAGE = `${BASE}og-image.png`;
const CARD_ALT = "The Awesome ADE wordmark: research papers and open-source projects for agentic development environments, mapped across the stack.";

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html has no match for ${pattern}`);
  return html.replace(pattern, replacement);
}

const tags = (page, origin) => [
  `<link rel="canonical" href="${origin}${page.path}" />`,
  `<meta property="og:type" content="${page.type ?? "website"}" />`,
  `<meta property="og:site_name" content="${SITE_NAME}" />`,
  `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
  `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
  `<meta property="og:url" content="${origin}${page.path}" />`,
  `<meta property="og:image" content="${origin}${CARD_IMAGE}" />`,
  `<meta property="og:image:width" content="1200" />`,
  `<meta property="og:image:height" content="630" />`,
  `<meta property="og:image:alt" content="${escapeHtml(CARD_ALT)}" />`,
  `<meta name="twitter:card" content="summary_large_image" />`,
  `<meta name="twitter:image" content="${origin}${CARD_IMAGE}" />`,
];

export function pageHtml(template, page, origin = SITE_ORIGIN) {
  let html = replaceOnce(template, /<title>[^<]*<\/title>/, () => `<title>${escapeHtml(page.title)}</title>`);
  html = replaceOnce(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, () => `<meta name="description" content="${escapeHtml(page.description)}" />`);
  return html.replace(/\s*<\/head>/, `\n${tags(page, origin).map((tag) => `    ${tag}\n`).join("")}  </head>`);
}

// GitHub Pages serves 404.html for any path without a file; the app then shows its not-found page.
export function notFoundHtml(template, title) {
  const html = replaceOnce(template, /<title>[^<]*<\/title>/, () => `<title>${titled(title)}</title>`);
  return html.replace(/\s*<\/head>/, `\n    <meta name="robots" content="noindex" />\n  </head>`);
}

// Every page the build writes, for crawlers: one <url> per page, and a robots.txt that points at it.
export function sitemapXml(pages, origin = SITE_ORIGIN) {
  const urls = pages.map((page) => `  <url><loc>${escapeHtml(`${origin}${page.path}`)}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt(origin = SITE_ORIGIN) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${origin}${BASE}sitemap.xml\n`;
}
