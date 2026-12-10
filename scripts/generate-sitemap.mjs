import { writeFile } from "node:fs/promises";
import site from "../shared/site.json" with { type: "json" };

const urls = site.routes
  .filter(route => route.indexable)
  .map(
    route =>
      `  <url><loc>${site.origin}${route.pathname === "/" ? "/" : route.pathname}</loc></url>`
  )
  .join("\n");

await writeFile(
  new URL("../dist/sitemap.xml", import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

await writeFile(
  new URL("../dist/robots.txt", import.meta.url),
  `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${site.origin}/sitemap.xml\n`
);
