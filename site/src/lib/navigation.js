// Every page lives at a real path under the site base, and the build writes an HTML file for each
// (see vite.config.js), so a page's address is also its share link.
export const BASE = import.meta.env?.BASE_URL ?? "/awesome-ade/";

export const PATHS = {
  home: BASE,
  papers: `${BASE}papers/`,
  projects: `${BASE}projects/`,
  graph: `${BASE}graph/`,
  code: `${BASE}graph/code/`,
  stars: `${BASE}graph/stars/`,
};

export const NAV_TABS = ["home", "papers", "projects", "graph"];

// Detail pages sit under their list: papers/<id>/ and projects/<id>/.
const COLLECTIONS = { papers: "papers", projects: "projects" };
const GRAPHS = { "": "citations", code: "code", stars: "stars" };

// The page a path shows: { tab, detail?, graph?, postId? }, with tab "notFound" for anything else.
export function routeFromPath(pathname = BASE) {
  const base = BASE.replace(/\/$/, "");
  if (pathname !== base && !pathname.startsWith(BASE)) return { tab: "notFound" };
  const [section, item, ...rest] = pathname.slice(base.length).split("/").filter(Boolean).map(decodeURIComponent);
  if (!section) return { tab: "home" };
  if (rest.length) return { tab: "notFound" };
  if (section in COLLECTIONS) {
    return item ? { tab: COLLECTIONS[section], detail: { collection: section, id: item } } : { tab: COLLECTIONS[section] };
  }
  if (section === "graph" && (item ?? "") in GRAPHS) return { tab: "graph", graph: GRAPHS[item ?? ""] };
  if (section === "blog" && item) return { tab: "blog", postId: item };
  return { tab: "notFound" };
}

export const detailPath = (collection, id) => `${BASE}${collection}/${encodeURIComponent(id)}/`;
export const postPath = (id) => `${BASE}blog/${encodeURIComponent(id)}/`;
export const graphPath = (graph, focusId) => {
  const path = graph === "code" ? PATHS.code : graph === "stars" ? PATHS.stars : PATHS.graph;
  return focusId ? `${path}?node=${encodeURIComponent(focusId)}` : path;
};

// A list opened with one taxonomy label selected, e.g. projects/?layer=Orchestrator.
export const filterPath = (collection, dimension, value) => `${BASE}${collection}/?${new URLSearchParams({ [dimension]: value })}`;
