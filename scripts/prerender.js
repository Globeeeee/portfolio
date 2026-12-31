// Writes static HTML for every page, plus 404.html, sitemap.xml and robots.txt.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const ssrDir = resolve(root, "dist-ssr");

const { render, pages, notFoundPage, site } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);
const template = await readFile(resolve(dist, "index.html"), "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function head({ path, title, description, jsonLd, noindex }) {
  const url = site.url + path;
  const image = `${site.url}/og.jpg`;
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    jsonLd && `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
}

const HEAD = /<!--head:start-->[\s\S]*<!--head:end-->/;
if (!HEAD.test(template) || !template.includes("<!--app-->")) {
  throw new Error("index.html is missing its head or app markers");
}

async function write(file, page) {
  // Function replacements, so "$" in the content is never read as a pattern.
  const html = template.replace(HEAD, () => head(page)).replace("<!--app-->", () => render(page.path));
  const out = resolve(dist, file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);
}

for (const page of pages) await write(`${page.path.slice(1)}index.html`, page);
await write("404.html", notFoundPage);

const urls = pages.map((p) => `  <url><loc>${site.url}${p.path}</loc></url>`).join("\n");
await writeFile(
  resolve(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
await rm(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered ${pages.length} pages and 404.html`);
