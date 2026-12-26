// GitHub repository metadata for the project collection: description, stars, forks, language,
// license, topics, dates, and the latest release. Reads GITHUB_TOKEN from the environment when
// set; without it GitHub allows 60 requests per hour, enough for a small collection.
import { getJson } from "./http.mjs";

const API = "https://api.github.com";
const token = process.env.GITHUB_TOKEN ?? "";
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "awesome-ade-sync",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

const notFound = (error) => /^404/.test(error.message);

export async function fetchRepo(repo) {
  const item = await getJson(`${API}/repos/${repo}`, { headers });
  return {
    description: item.description ?? "",
    stars: item.stargazers_count,
    forks: item.forks_count,
    language: item.language,
    license: item.license?.spdx_id && item.license.spdx_id !== "NOASSERTION" ? item.license.spdx_id : null,
    topics: item.topics ?? [],
    created: item.created_at.slice(0, 10),
    pushed: item.pushed_at.slice(0, 10),
    homepage: item.homepage?.trim() ? item.homepage.trim() : null,
    archived: item.archived,
  };
}

// The latest published release; repositories without releases have none.
export async function fetchRelease(repo) {
  try {
    const release = await getJson(`${API}/repos/${repo}/releases/latest`, { headers });
    return release.tag_name ? { tag: release.tag_name, published: (release.published_at ?? "").slice(0, 10) } : null;
  } catch (error) {
    if (notFound(error)) return null;
    throw error;
  }
}

// The README as text, for reading during curation.
export async function fetchReadme(repo) {
  try {
    const readme = await getJson(`${API}/repos/${repo}/readme`, { headers });
    return Buffer.from(readme.content.replaceAll("\n", ""), "base64").toString("utf8");
  } catch (error) {
    if (notFound(error)) return "";
    throw error;
  }
}

