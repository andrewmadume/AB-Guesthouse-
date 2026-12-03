import { readFile, writeFile, mkdir } from "node:fs/promises";
const config = await readFile("src/config/site.ts", "utf8");
const origin =
  process.env.SITE_URL || config.match(/siteUrl:\s*'([^']*)'/)?.[1] || "";
const routes = [
  "/",
  "/about",
  "/accommodation",
  "/facilities",
  "/gallery",
  "/experiences",
  "/contact",
  "/booking",
  "/privacy",
  "/terms",
];
const html = await readFile("dist/index.html", "utf8");
const titles = [
  "A beautifully considered stay",
  "About Us",
  "Accommodation",
  "Facilities & Amenities",
  "Gallery",
  "Experiences",
  "Contact Us",
  "Book Your Stay",
  "Privacy Policy",
  "Terms & Conditions",
];
for (const [i, route] of routes.entries()) {
  const canonical = origin
    ? `<link rel="canonical" href="${origin}${route}"/><meta property="og:url" content="${origin}${route}"/><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "LodgingBusiness", name: "AB Guesthouse", url: origin + "/" })}</script>`
    : "";
  const page = html
    .replace(
      /<title>.*?<\/title>/,
      `<title>${titles[i]} | AB Guesthouse</title>`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${titles[i]} | AB Guesthouse"/>`,
    )
    .replace("</head>", canonical + "</head>");
  const directory = route === "/" ? "dist" : `dist${route}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/index.html`, page);
}
await writeFile(
  "dist/404.html",
  html.replace("</head>", '<meta name="robots" content="noindex"/></head>'),
);
if (origin) {
  const url = new URL(origin);
  if (url.protocol !== "https:") throw Error("SITE_URL must use HTTPS");
  await writeFile(
    "dist/robots.txt",
    `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
  );
  await writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((r) => `<url><loc>${origin}${r}</loc></url>`).join("")}</urlset>`,
  );
} else {
  await writeFile("dist/robots.txt", "User-agent: *\nDisallow: /\n");
  console.log(
    "Indexing paused: set siteUrl or SITE_URL to generate canonical sitemap.",
  );
}
console.log(
  `Generated ${routes.length} static route entrypoints and custom 404.`,
);
