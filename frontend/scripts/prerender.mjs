/* Runs after `vite build`. Writes a complete HTML file for every page, so
   search engines and link previews get the real text, title and canonical
   without running JavaScript. Also writes 404.html and sitemap.xml. */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssr = join(root, "dist-ssr");
const { ALL_PATHS, getSeo, getSchema, render, SCENES, SITE } = await import(
  pathToFileURL(join(ssr, "entry-server.js")).href
);
const template = readFileSync(join(dist, "index.html"), "utf8");
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`);
  return html.replace(pattern, () => value);
}
function page(path) {
  const seo = getSeo(path);
  const t = esc(seo.title);
  const d = esc(seo.description);
  const meta = (html, key, name, v) =>
    swap(
      html,
      new RegExp(`<meta ${key}="${name}" content="[^"]*" />`),
      `<meta ${key}="${name}" content="${v}" />`,
    );
  let h = swap(template, /<title>[^<]*<\/title>/, `<title>${t}</title>`);
  h = meta(h, "name", "description", d);
  h = meta(h, "property", "og:title", t);
  h = meta(h, "property", "og:description", d);
  h = meta(h, "name", "twitter:title", t);
  h = meta(h, "name", "twitter:description", d);
  h = meta(h, "property", "og:url", seo.canonical || SITE);
  h = meta(h, "name", "twitter:url", seo.canonical || SITE);
  h = meta(h, "property", "og:image", seo.image);
  h = meta(h, "name", "twitter:image", seo.image);
  if (!seo.image.endsWith("/og-image.png"))
    h = h.replace(/\s*<meta property="og:image:(width|height|alt)"[^>]*>/g, "");
  if (seo.noindex) h = meta(h, "name", "robots", "noindex, follow");
  h = swap(
    h,
    /<link rel="canonical" href="[^"]*" \/>/,
    seo.canonical ? `<link rel="canonical" href="${seo.canonical}" />` : "",
  );
  const ld = getSchema(path)
    .map(
      (s) =>
        `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, "\\u003c")}</script>`,
    )
    .join("\n    ");
  h = swap(h, /<\/head>/, `  ${ld}\n  </head>`);
  /* The first section's colour, so the page is right before JavaScript runs */
  const body = render(path);
  const scene = SCENES[/data-scene="([^"]+)"/.exec(body)?.[1]] || SCENES.none;
  h = swap(h, /<html lang="en">/, `<html lang="en" data-ink="${scene.text}" style="--ground:${scene.ground}">`);
  return swap(
    h,
    /<div id="root"><\/div>/,
    `<div id="root">${body}</div>`,
  );
}
for (const path of ALL_PATHS) {
  const file = join(dist, path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(path));
}
writeFileSync(join(dist, "404.html"), page("/404"));
const urls = ALL_PATHS.filter((p) => !getSeo(p).noindex);
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((p) => `  <url><loc>${SITE}${p}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);
rmSync(ssr, { recursive: true, force: true });
console.log(`Prerendered ${ALL_PATHS.length} pages, 404.html and sitemap.xml`);
