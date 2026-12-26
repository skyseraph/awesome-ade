// arXiv metadata for a list of paper ids: title, abstract, authors, dates, comments, journal
// reference, and categories. The export API serves 100 ids per request; when it is unreachable,
// each record is read from the OAI-PMH endpoint instead.
import { decodeEntities, field, getText, sleep, squash } from "./http.mjs";

const API = "https://export.arxiv.org/api/query";
const OAI = "https://oaipmh.arxiv.org/oai";
const CHUNK = 100;
const PAUSE = 3_500; // arXiv asks for at most one request every three seconds
const ARXIV_ID = /^\d{4}\.\d{4,5}$/;

const parseDate = (value) => value.slice(0, 10);
const stripVersion = (url) => url.replace(/v\d+$/, "").split("/").pop();

// One <entry> of the Atom feed.
function parseEntry(entry) {
  return {
    id: stripVersion(field(entry, /<id>([^<]+)<\/id>/)),
    title: squash(decodeEntities(field(entry, /<title>([\s\S]*?)<\/title>/))),
    abstract: squash(decodeEntities(field(entry, /<summary>([\s\S]*?)<\/summary>/))),
    authors: [...entry.matchAll(/<author>\s*<name>([^<]+)<\/name>/g)].map((match) => decodeEntities(match[1].trim())),
    published: parseDate(field(entry, /<published>([^<]+)<\/published>/)),
    updated: parseDate(field(entry, /<updated>([^<]+)<\/updated>/)),
    comment: squash(decodeEntities(field(entry, /<arxiv:comment[^>]*>([\s\S]*?)<\/arxiv:comment>/))),
    journalRef: squash(decodeEntities(field(entry, /<arxiv:journal_ref[^>]*>([\s\S]*?)<\/arxiv:journal_ref>/))),
    primaryCategory: field(entry, /<arxiv:primary_category[^>]*term="([^"]+)"/),
    categories: [...entry.matchAll(/<category[^>]*term="([^"]+)"/g)].map((match) => match[1]),
    doi: field(entry, /<arxiv:doi[^>]*>([^<]+)<\/arxiv:doi>/),
  };
}

// One <record> of the OAI-PMH response, which carries the same fields under other names.
function parseRecord(record) {
  const authors = [...record.matchAll(/<author>\s*<keyname>([^<]*)<\/keyname>\s*(?:<forenames>([^<]*)<\/forenames>)?/g)]
    .map((match) => [decodeEntities(match[2] ?? ""), decodeEntities(match[1] ?? "")].map((part) => part.trim()).filter(Boolean).join(" "));
  return {
    id: field(record, /<arxiv:id>([^<]+)<\/arxiv:id>|<id>([^<]+)<\/id>/).split("/").pop(),
    title: squash(decodeEntities(field(record, /<title>([\s\S]*?)<\/title>/))),
    abstract: squash(decodeEntities(field(record, /<abstract>([\s\S]*?)<\/abstract>/))),
    authors,
    published: field(record, /<created>([^<]+)<\/created>/).slice(0, 10),
    updated: field(record, /<updated>([^<]+)<\/updated>/).slice(0, 10),
    comment: squash(decodeEntities(field(record, /<arxiv:comment>([\s\S]*?)<\/arxiv:comment>/))),
    journalRef: squash(decodeEntities(field(record, /<arxiv:journal_ref>([\s\S]*?)<\/arxiv:journal_ref>/))),
    primaryCategory: "",
    categories: field(record, /<categories>([^<]+)<\/categories>/).split(/\s+/).filter(Boolean),
    doi: field(record, /<arxiv:doi>([^<]+)<\/arxiv:doi>/),
  };
}

const parseFeed = (xml) => [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((match) => parseEntry(match[1]));

async function fetchChunk(ids) {
  const xml = await getText(`${API}?id_list=${ids.join(",")}&max_results=${ids.length}`, { fallbackToCurl: false, timeout: 40_000 });
  const papers = parseFeed(xml);
  if (papers.length === 0) throw new Error(`arXiv returned no entries for ${ids[0]}`);
  return papers;
}

async function fetchRecord(id) {
  const xml = await getText(`${OAI}?verb=GetRecord&identifier=oai:arXiv.org:${id}&metadataPrefix=arXiv`, { timeout: 120_000 });
  if (xml.includes("<error")) throw new Error(`arXiv OAI-PMH has no record ${id}`);
  return parseRecord(xml);
}

// Fetches every paper; ids that neither endpoint knows are reported in `missing`.
export async function fetchArxivPapers(ids, { log = () => {} } = {}) {
  const papers = {};
  const missing = [];
  for (let start = 0; start < ids.length; start += CHUNK) {
    const chunk = ids.slice(start, start + CHUNK).filter((id) => ARXIV_ID.test(id));
    let fetched = [];
    try {
      fetched = await fetchChunk(chunk);
    } catch (error) {
      log(`arXiv API failed for ${chunk[0]}… (${error.message}); falling back to OAI-PMH`);
      for (const id of chunk) {
        try {
          fetched.push(await fetchRecord(id));
          await sleep(3_000);
        } catch (recordError) {
          missing.push(id);
          log(`${id}: ${recordError.message}`);
        }
      }
    }
    for (const paper of fetched) papers[paper.id] = paper;
    for (const id of chunk) if (!papers[id]) missing.push(id);
    if (start + CHUNK < ids.length) await sleep(PAUSE);
  }
  return { papers, missing: [...new Set(missing)] };
}
