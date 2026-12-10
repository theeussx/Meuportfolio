import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { render } from "../node_modules/.portfolio-prerender/entry-server.js";
import site from "../shared/site.json" with { type: "json" };

const home = new URL("../dist/index.html", import.meta.url);
const template = await readFile(home, "utf8");
const placeholder = '<div id="root"></div>';

if (!template.includes(placeholder)) {
  throw new Error("The HTML template is missing its prerender target.");
}

const escapeHtml = value =>
  value.replace(
    /[&<>\"']/g,
    character =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character]
  );

function jsonLd(route) {
  if (route.pathname === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": `${site.origin}/#mateus`,
          name: "Mateus Henrique",
          alternateName: "Theeussx",
          jobTitle: "Desenvolvedor web e automações",
          url: `${site.origin}/`,
          image: `${site.origin}${site.socialImage}`,
          address: {
            "@type": "PostalAddress",
            addressRegion: "Pernambuco",
            addressCountry: "BR",
          },
          sameAs: [
            "https://github.com/theeussx",
            "https://instagram.com/theeussx_",
          ],
        },
        {
          "@type": "WebSite",
          "@id": `${site.origin}/#website`,
          url: `${site.origin}/`,
          name: site.siteName,
          inLanguage: ["pt-BR", "en"],
          author: { "@id": `${site.origin}/#mateus` },
        },
      ],
    };
  }
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.origin}${route.pathname}#webpage`,
    url: `${site.origin}${route.pathname}`,
    name: route.title,
    description: route.description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": `${site.origin}/#website` },
  };
}

function metadata(html, route, notFound = false) {
  let result = html
    .replace(
      /<title>.*?<\/title>/s,
      `<title>${escapeHtml(route.title)}</title>`
    )
    .replace(
      /<meta\s+name="description"[^>]*>/,
      `<meta name="description" content="${escapeHtml(route.description)}" />`
    )
    .replace(
      /<meta\s+name="robots"[^>]*>/,
      `<meta name="robots" content="${notFound ? "noindex, nofollow" : "index, follow"}" />`
    )
    .replace(
      /<link\s+rel="canonical"[^>]*>/,
      notFound
        ? ""
        : `<link rel="canonical" href="${site.origin}${route.pathname}" />`
    )
    .replace(
      /<meta\s+property="og:type"[^>]*>/,
      `<meta property="og:type" content="${route.type ?? "website"}" />`
    )
    .replace(
      /<meta\s+property="og:url"[^>]*>/,
      `<meta property="og:url" content="${site.origin}${route.pathname}" />`
    )
    .replace(
      /<meta\s+property="og:title"[^>]*>/,
      `<meta property="og:title" content="${escapeHtml(route.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[^>]*>/,
      `<meta property="og:description" content="${escapeHtml(route.description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[^>]*>/,
      `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[^>]*>/,
      `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
    )
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      notFound
        ? ""
        : `<script type="application/ld+json">${JSON.stringify(jsonLd(route))}</script>`
    );
  if (notFound)
    result = result.replace(
      /\s*<meta\s+(?:property="og:[^"]+"|name="twitter:[^"]+")[^>]*>/g,
      ""
    );
  return result;
}

async function writeRoute(route, filename, page, notFound = false) {
  const target = new URL(`../dist/${filename}`, import.meta.url);
  await mkdir(dirname(target.pathname), { recursive: true });
  const html = metadata(template, route, notFound).replace(
    placeholder,
    () => `<div id="root" data-page="${page}">${render(route.pathname)}</div>`
  );
  await writeFile(target, html);
}

for (const route of site.routes) {
  const filename =
    route.pathname === "/"
      ? "index.html"
      : `${route.pathname.slice(1)}/index.html`;
  await writeRoute(
    route,
    filename,
    route.pathname === "/" ? "home" : "privacy"
  );
}

await writeRoute(
  { pathname: "/404", ...site.notFound },
  "404.html",
  "not-found",
  true
);
