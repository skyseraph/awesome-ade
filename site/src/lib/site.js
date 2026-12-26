// Where the site is published. Change the owner or repository name to publish elsewhere; the
// GitHub Pages origin, the repository URL, and (with it) the base path in vite.config.js follow.
export const OWNER = "skyseraph";
export const REPOSITORY = "awesome-ade";
// The collection's author; the blog tells the story behind the entries.
export const AUTHOR_NAME = "SkySeraph";
export const AUTHOR_URL = `https://${OWNER}.github.io`;

export const SITE_ORIGIN = import.meta.env?.VITE_SITE_ORIGIN ?? `https://${OWNER}.github.io`;
export const REPO_URL = import.meta.env?.VITE_REPO_URL ?? `https://github.com/${OWNER}/${REPOSITORY}`;
export const SITE_NAME = "Awesome ADE";
