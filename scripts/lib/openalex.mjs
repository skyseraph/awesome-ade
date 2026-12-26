// Citation counts and references from OpenAlex. Works are looked up by their arXiv DOI, fifty at
// a time; references that point to another paper of the collection become citation edges.
// Without an API key OpenAlex allows a small daily budget per IP: set OPENALEX_API_KEY for more.
import { getJson, sleep } from "./http.mjs";

const API = "https://api.openalex.org/works";
const CHUNK = 50;
const SELECT = "id,doi,cited_by_count,referenced_works,locations";
const ARXIV_DOI = /^https:\/\/doi\.org\/10\.48550\/arxiv\.(\d{4}\.\d{4,5})$/i;

const key = process.env.OPENALEX_API_KEY;

// The arXiv id of a work: from its DOI, or else from an arXiv location.
export function arxivIdOf(work) {
  const doi = (work.doi ?? "").match(ARXIV_DOI);
  if (doi) return doi[1];
  for (const location of work.locations ?? []) {
    const landing = (location.landing_page_url ?? "").match(/arxiv\.org\/abs\/(\d{4}\.\d{4,5})/i);
    if (landing) return landing[1];
  }
  return null;
}

async function fetchWorks(ids) {
  const filter = `doi:${ids.map((id) => `10.48550/arxiv.${id}`).join("|")}`;
  const url = `${API}?filter=${encodeURIComponent(filter)}&select=${SELECT}&per-page=${CHUNK}${key ? `&api_key=${key}` : ""}`;
  const payload = await getJson(url, { retries: 8 });
  return payload.results ?? [];
}

// Returns counts by arXiv id and the edges among the requested ids.
export async function fetchCitations(ids, { log = () => {} } = {}) {
  const works = new Map();
  for (let start = 0; start < ids.length; start += CHUNK) {
    const chunk = ids.slice(start, start + CHUNK);
    for (const work of await fetchWorks(chunk)) {
      const id = arxivIdOf(work);
      if (id) works.set(id, work);
    }
    log(`OpenAlex ${Math.min(start + CHUNK, ids.length)}/${ids.length}`);
    await sleep(1_500);
  }
  const counts = {};
  const openalexToArxiv = new Map([...works].map(([id, work]) => [work.id.replace("https://openalex.org/", ""), id]));
  const edges = [];
  for (const [source, work] of works) {
    counts[source] = work.cited_by_count ?? 0;
    for (const reference of work.referenced_works ?? []) {
      const target = openalexToArxiv.get(reference.replace("https://openalex.org/", ""));
      if (target && target !== source) edges.push({ source, target, verifiedBy: "openalex" });
    }
  }
  return { counts, edges, found: works.size };
}
