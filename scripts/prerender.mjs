import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function stripText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function applyRouteHead(template, { seo, canonical, jsonLd }) {
  const title = escapeHtmlText(seo.title);
  const titleAttr = escapeHtmlAttr(seo.title);
  const descAttr = escapeHtmlAttr(seo.description);
  const robotsAttr = escapeHtmlAttr(seo.robots ?? "index, follow");
  const ogTypeAttr = escapeHtmlAttr(seo.ogType ?? "website");
  const canonicalAttr = escapeHtmlAttr(canonical);
  const ldJson = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${descAttr}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${robotsAttr}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonicalAttr}" />`)
    .replace(/<meta property="og:type" content="[^"]*"\s*\/?>/, `<meta property="og:type" content="${ogTypeAttr}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonicalAttr}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${titleAttr}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${descAttr}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${titleAttr}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${descAttr}" />`)
    .replace(
      "<!--app-ld-->",
      `<script type="application/ld+json" data-route-ld="true">${ldJson}</script>`
    );
}

async function run() {
  const template = await fs.readFile(path.join(distDir, "index.html"), "utf8");
  const serverEntry = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
  const { render, prerenderRoutes } = serverEntry;

  if (!Array.isArray(prerenderRoutes) || prerenderRoutes.length === 0) {
    throw new Error("No prerenderRoutes exported from SSR entry.");
  }

  for (const route of prerenderRoutes) {
    const { html, seo, canonical, jsonLd } = render(route);
    const plainTextLength = stripText(html).length;
    if (plainTextLength < 200) {
      throw new Error(`Prerendered route ${route} produced unexpectedly little body text (${plainTextLength} chars).`);
    }

    let documentHtml = applyRouteHead(template, { seo, canonical, jsonLd });
    documentHtml = documentHtml.replace(
      '<div id="root"><!--app-html--></div>',
      `<div id="root" data-prerender-route="${escapeHtmlAttr(route)}">${html}</div>`
    );

    const outPath =
      route === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, `${route.replace(/^\/+/, "")}.html`);

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, documentHtml, "utf8");
  }

  await fs.rm(ssrDir, { recursive: true, force: true });
  console.log(`Prerendered ${prerenderRoutes.length} static SEO routes into dist/.`);
}

run().catch((error) => {
  console.error("Prerender failed:", error);
  process.exit(1);
});
