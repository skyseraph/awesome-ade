// Long-form posts are written in Markdown and loaded with Vite's ?raw suffix. They live apart
// from the post metadata in posts.js, so the metadata can also be imported outside Vite.
import landscapeEn from "./blog/landscape-2026.en.md?raw";
import landscapeZh from "./blog/landscape-2026.zh.md?raw";
import guideEn from "./blog/understanding-ade.en.md?raw";
import guideZh from "./blog/understanding-ade.zh.md?raw";

export const blogMarkdown = {
  en: { "understanding-ade": guideEn, "landscape-2026": landscapeEn },
  zh: { "understanding-ade": guideZh, "landscape-2026": landscapeZh },
};
