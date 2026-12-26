// Refreshes data/meta/citations.json: citation counts and the citations among the collection's
// papers, from OpenAlex. Usage: [OPENALEX_API_KEY=…] node scripts/sync-citations.mjs
import { readFile, writeFile } from "node:fs/promises";
import { fetchCitations } from "./lib/openalex.mjs";

const target = new URL("../data/meta/citations.json", import.meta.url);
const notes = JSON.parse(await readFile(new URL("../data/papers.json", import.meta.url), "utf8"));
const ids = [...new Set(notes.map((note) => note.id))].sort();
const { counts, edges, found } = await fetchCitations(ids, { log: console.log });
const deduplicated = [...new Map(edges.map((edge) => [`${edge.source}>${edge.target}`, edge])).values()];
await writeFile(target, `${JSON.stringify({ synced: new Date().toISOString().slice(0, 10), source: "OpenAlex", counts, edges: deduplicated }, null, 0)}\n`);
console.log(`Wrote ${Object.keys(counts).length} citation counts (${found}/${ids.length} papers found) and ${deduplicated.length} citation edges.`);
