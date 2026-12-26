// Small HTTP helpers for the sync scripts: GET a URL as text, retrying transient failures, and
// curl alongside Node's fetch, which stalls indefinitely on some networks.
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const HEDGE = 4_000; // curl is sent too when fetch has not answered after this long

async function viaFetch(url, headers, timeout) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(timeout) });
  if (response.ok) return await response.text();
  throw Object.assign(new Error(`${response.status} ${response.statusText} for ${url}`), { status: response.status });
}

async function viaCurl(url, headers, timeout) {
  const args = ["-g", "-sS", "--fail", "-L", "-m", String(Math.round(timeout / 1000)), url];
  for (const [name, value] of Object.entries(headers)) args.push("-H", `${name}: ${value}`);
  const { stdout } = await run("curl", args, { maxBuffer: 64 * 1024 * 1024 });
  return stdout;
}

const settled = (request) => request.then((text) => ({ text }), (error) => ({ error }));
const permanent = (error) => error.status && error.status < 500 && error.status !== 429;

// Runs fetch and, after HEDGE, curl as well; the first body wins.
async function hedged(url, headers, timeout) {
  let pending = [settled(viaFetch(url, headers, timeout))];
  const timer = setTimeout(() => pending.push(settled(viaCurl(url, headers, timeout))), HEDGE);
  let last;
  try {
    while (pending.length) {
      const first = await Promise.race(pending);
      pending = pending.filter((request) => request !== first);
      if ("text" in first) return first.text;
      last = first.error;
      if (permanent(first.error)) throw first.error;
    }
  } finally {
    clearTimeout(timer);
  }
  throw last;
}

// GET a URL and return the body as text. Retries transient failures with backoff; a permanent
// client error (404, 422) is reported at once.
export async function getText(url, { headers = {}, timeout = 60_000, retries = 6, fallbackToCurl = true } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    if (attempt > 0) await sleep(10_000 * Math.min(attempt, 6));
    try {
      return fallbackToCurl ? await hedged(url, headers, timeout) : await viaFetch(url, headers, timeout);
    } catch (error) {
      if (permanent(error)) throw error;
      lastError = error;
    }
  }
  throw lastError;
}

export const getJson = async (url, options) => JSON.parse(await getText(url, options));

// Decodes the handful of XML/HTML entities these feeds use.
export const decodeEntities = (text = "") => text
  .replaceAll("&lt;", "<")
  .replaceAll("&gt;", ">")
  .replaceAll("&quot;", '"')
  .replaceAll("&apos;", "'")
  .replaceAll("&#39;", "'")
  .replaceAll("&amp;", "&");

// The first match of a regex with one capture group, or "".
export const field = (text, pattern) => (text.match(pattern)?.[1] ?? "").trim();

export const squash = (text) => text.replace(/\s+/g, " ").trim();
