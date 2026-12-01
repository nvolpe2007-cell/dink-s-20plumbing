import { useEffect } from "react";

// This is a client-side-rendered SPA (see client/App.tsx) with a single
// index.html shell, so <title>, the description meta, and the canonical
// link are otherwise identical on every route. That meant /book inherited
// the homepage's title and, worse, its canonical tag — telling search
// engines /book's canonical URL was "/", even though it's a distinct page
// listed in sitemap.xml. This hook lets each route set its own values on
// mount, the same direct-DOM-manipulation pattern already used for GTM/GA
// in Layout.tsx and Index.tsx.
interface SeoOptions {
  title: string;
  description?: string;
  /** Path for the canonical URL, e.g. "/" or "/book". */
  path: string;
}

const SITE_ORIGIN = "https://www.dinksplumbing.us";

export function useDocumentSeo({ title, description, path }: SeoOptions) {
  useEffect(() => {
    document.title = title;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `${SITE_ORIGIN}${path}`);
  }, [title, description, path]);
}
