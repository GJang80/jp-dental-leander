// sitemap.xml for search engines, with English/Korean alternates for every page.
import type { APIRoute } from "astro";
import { LANGS, PAGES, href } from "../lib/site";

export const GET: APIRoute = ({ site }) => {
  const origin = site!.origin;
  const urls = LANGS.flatMap((lang) =>
    PAGES.map((page) => {
      const alts = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${origin}${href(l, page)}"/>`).join("");
      return `<url><loc>${origin}${href(lang, page)}</loc>${alts}</url>`;
    }),
  );
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
    urls.join("") +
    "</urlset>";
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
