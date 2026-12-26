# README artwork

Three drawings open the README: the logo, the website entry banner, and the ADE map. Each exists in a light and a dark file.

| File | Light | Dark |
| :--- | :--- | :--- |
| Logo | `logo.svg` | `logo-dark.svg` |
| Website entry | `website-entry.svg` | `website-entry-dark.svg` |
| ADE map | `ade-map.svg` | `ade-map-dark.svg` |

## How the two themes are kept

The light SVGs are the source of truth. Edit them: text, geometry, and colors.

The dark files are generated from the light files by `scripts/generate-themes.mjs`, which replaces every color through a fixed palette. Geometry and text are untouched, so the two variants always show the same drawing.

```bash
npm run themes          # rewrites every *-dark.svg
npm run themes -- --check   # fails when a dark file is stale
```

Use only colors that the generator's `darkPalette` maps; a new color stops the generator with a message asking for a mapping. Dark variants in the blog (`site/public/blog/`) come from the same script; their light files are written by `scripts/generate-figures.mjs`.

## Notes on the drawings

- **Logo.** A prompt chevron and an underscore with a linked node beside the wordmark. Rendered at 720×168; the README shows it 520 px wide.
- **Website entry.** A banner that links to the site. It names the collection's address (`skyseraph.github.io/awesome-ade`); change the address there and in `site/src/lib/site.js` together if the site moves.
- **ADE map.** A left-to-right tree of the paper dimension "ADE layer": four informal groups of three layers, each with example papers and projects. The four groups are an orientation aid; the lists in the README and the filters on the website use the twelve layer labels themselves. When the examples should change, edit the names in `ade-map.svg`, and keep every example a member of the collection.
