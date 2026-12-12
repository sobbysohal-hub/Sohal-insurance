import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const root = process.cwd();
const outputDirectory = path.join(root, "dist");
const vite = await createServer({
  configFile: path.join(root, "vite.config.js"),
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

function escapeXml(value) {
  return value.replace(/[<>&'"]/g, (character) => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    "'": "&apos;",
    '"': "&quot;",
  })[character]);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function setMeta(html, key, attribute, value) {
  const selector = new RegExp(`<meta\\s+[^>]*${attribute}=["']${escapeRegExp(key)}["'][^>]*>`, "i");
  const tag = `<meta ${attribute}="${key}" content="${escapeXml(value)}" />`;
  return selector.test(html) ? html.replace(selector, tag) : html.replace("</head>", `    ${tag}\n  </head>`);
}

function setCanonical(html, href) {
  const selector = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i;
  const tag = `<link rel="canonical" href="${escapeXml(href)}" />`;
  return selector.test(html) ? html.replace(selector, tag) : html.replace("</head>", `    ${tag}\n  </head>`);
}

function withPageMetadata(template, page, siteConfig) {
  const title = page.metaTitle || page.title;
  const description = page.metaDescription || page.description;
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeXml(title)}</title>`);
  const meta = [
    ["name", "description", description],
    ["name", "robots", page.robots],
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["property", "og:type", "website"],
    ["property", "og:site_name", "Sohal Insurance"],
    ["property", "og:locale", "en_IN"],
    ["property", "og:url", page.canonical],
    ["property", "og:image", page.image],
    ["property", "og:image:alt", "Sohal Insurance, Hajipur, Punjab"],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", title],
    ["name", "twitter:description", description],
    ["name", "twitter:image", page.image],
    ["name", "twitter:image:alt", "Sohal Insurance, Hajipur, Punjab"],
  ];
  for (const [attribute, key, value] of meta) html = setMeta(html, key, attribute, value);
  for (const [name, content] of Object.entries({
    google: siteConfig.seo.googleVerification,
    bing: siteConfig.seo.bingVerification,
  })) {
    if (content) html = setMeta(html, `${name}-site-verification`, "name", content);
  }
  return setCanonical(html, page.canonical);
}

try {
  const [{ default: App }, { sitePages }, { siteConfig }] = await Promise.all([
    vite.ssrLoadModule("/src/App.jsx"),
    vite.ssrLoadModule("/src/data/pages.js"),
    vite.ssrLoadModule("/src/config/siteConfig.js"),
  ]);
  let template = await readFile(path.join(outputDirectory, "index.html"), "utf8");
  const assets = await readdir(path.join(outputDirectory, "assets"));
  const fontFiles = ["inter-latin-wght-normal", "manrope-latin-wght-normal"].map((prefix) => (
    assets.find((asset) => asset.startsWith(prefix) && asset.endsWith(".woff2"))
  ));
  if (fontFiles.some((file) => !file)) throw new Error("Expected Latin Inter and Manrope font files in dist/assets.");
  const fontPreloads = fontFiles.map((file) => (
    `    <link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`
  )).join("\n");
  template = template.replace("</head>", `${fontPreloads}\n  </head>`);
  const renderedPages = new Map();

  for (const page of sitePages) {
    const app = createElement(App, { initialPath: page.path });
    const markup = renderToString(app);
    const html = withPageMetadata(template, page, siteConfig).replace(
      '<div id="root"></div>',
      `<div id="root">${markup}</div>`,
    );
    const relativeDirectory = page.path === "/" ? "" : page.path.slice(1);
    const destinationDirectory = path.join(outputDirectory, relativeDirectory);
    await mkdir(destinationDirectory, { recursive: true });
    await writeFile(path.join(destinationDirectory, "index.html"), html);
    if (page.path !== "/") {
      await writeFile(path.join(outputDirectory, `${page.path.slice(1)}.html`), html);
    }
    renderedPages.set(page.path, page);
    if (page.path === "/404") await writeFile(path.join(outputDirectory, "404.html"), html);
  }

  const sitemapEntries = sitePages
    .filter((page) => page.indexable)
    .map((page) => [
      "  <url>",
      `    <loc>${escapeXml(page.canonical)}</loc>`,
      ...(page.lastReviewed ? [`    <lastmod>${escapeXml(page.lastReviewed)}</lastmod>`] : []),
      "  </url>",
    ].join("\n"))
    .join("\n");
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    sitemapEntries,
    "</urlset>",
    "",
  ].join("\n");
  await writeFile(path.join(root, "public", "sitemap.xml"), sitemap);
  await writeFile(path.join(outputDirectory, "sitemap.xml"), sitemap);
  const robots = (await readFile(path.join(root, "public", "robots.txt"), "utf8"))
    .replace(/^\s*Sitemap:.*(?:\r?\n)?/gim, "")
    .trimEnd();
  await writeFile(path.join(outputDirectory, "robots.txt"), `${robots}\n\nSitemap: ${siteConfig.website}/sitemap.xml\n`);
  const llms = [
    `# ${siteConfig.businessName}`,
    "",
    `> ${siteConfig.businessName} is based at ${siteConfig.address}. Office hours: ${siteConfig.businessHours}. Local service areas: ${siteConfig.areasServed.join(", ")}. ${siteConfig.ownerName} provides consultancy and facilitation; insurers determine products, eligibility, terms, premiums and claims.`,
    "",
    "## Key pages",
    ...sitePages.filter((page) => page.indexable).map((page) => `- [${page.title}](${page.canonical})`),
    "",
    "## Contact",
    `- Website: ${siteConfig.website}`,
    `- Phone: +91 ${siteConfig.phone}`,
    `- WhatsApp: ${siteConfig.website}/contact`,
    `- Address: ${siteConfig.address}`,
    "",
  ].join("\n");
  await writeFile(path.join(root, "public", "llms.txt"), llms);
  await writeFile(path.join(outputDirectory, "llms.txt"), llms);
  console.log(`Prerendered ${renderedPages.size} routes and ${sitePages.filter((page) => page.indexable).length} sitemap URLs.`);
} finally {
  await vite.close();
}
