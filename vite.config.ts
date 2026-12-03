import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

const SITE_URL = "https://mridul3301.github.io";
const JSONLD_MARKER = "<!-- SEO_PUBLICATIONS_JSONLD -->";

function normalizeBasePath(value: string | undefined) {
  if (!value) return "/";
  if (value === "/") return value;
  const withLeadingSlash = value.startsWith("/") ? value : `/${value}`;
  return withLeadingSlash.endsWith("/") ? withLeadingSlash : `${withLeadingSlash}/`;
}

interface PublicationRecord {
  title: string;
  authors: string;
  venue: string;
  year: number;
  abstract?: string;
  tags?: string[];
  doi?: string;
  resources?: {
    arxiv?: string;
    page?: string;
    code?: string;
    data?: string;
    models?: string;
    blogs?: string[];
    video?: string;
  };
}

function cleanAuthorName(name: string) {
  return name.replace(/[*†‡]/g, "").replace(/\s+/g, " ").trim();
}

function publicationAuthors(authors: string) {
  return authors
    .split(",")
    .map(cleanAuthorName)
    .filter((name) => name.length > 0 && name !== "..." && name !== "et al." && name !== "and")
    .map((name) =>
      /Mridul Sharma/i.test(name)
        ? {
            "@type": "Person",
            name: "Mridul Sharma",
            url: `${SITE_URL}/`,
          }
        : { "@type": "Person", name },
    );
}

function publicationsSeoPlugin(): Plugin {
  return {
    name: "mridul-publications-jsonld",
    transformIndexHtml(html) {
      if (!html.includes(JSONLD_MARKER)) return html;

      const file = resolve(process.cwd(), "src/data/publications.json");
      const publications = JSON.parse(readFileSync(file, "utf8")) as PublicationRecord[];

      const articles = publications.map((pub) => {
        const links = [
          pub.resources?.page,
          pub.resources?.arxiv,
          pub.resources?.code,
          pub.resources?.data,
          pub.resources?.models,
          ...(pub.resources?.blogs ?? []),
        ].filter((link): link is string => Boolean(link));

        return {
          "@type": "ScholarlyArticle",
          headline: pub.title,
          name: pub.title,
          datePublished: String(pub.year),
          author: publicationAuthors(pub.authors),
          keywords: (pub.tags ?? []).join(", "),
          abstract: pub.abstract,
          isPartOf: {
            "@type": "Periodical",
            name: pub.venue,
          },
          ...(pub.doi ? { identifier: `https://doi.org/${pub.doi}` } : {}),
          ...(links.length > 0
            ? { url: links[0], sameAs: Array.from(new Set(links)) }
            : { url: `${SITE_URL}/publications` }),
        };
      });

      const graph = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ItemList",
            "@id": `${SITE_URL}/publications#list`,
            name: "Publications by Mridul Sharma",
            numberOfItems: articles.length,
            itemListElement: articles.map((article, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: article,
            })),
          },
        ],
      };

      const script = `<script type="application/ld+json">${JSON.stringify(graph).replace(
        /</g,
        "\\u003c",
      )}</script>`;

      return html.replace(JSONLD_MARKER, script);
    },
  };
}

export default defineConfig({
  base: normalizeBasePath(process.env.VITE_BASE_PATH),
  plugins: [TanStackRouterVite(), react(), tailwindcss(), tsconfigPaths(), publicationsSeoPlugin()],
});
