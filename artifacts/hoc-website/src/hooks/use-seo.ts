import { useEffect } from "react";

const SITE = "Hands On Creatives";
const ORIGIN = "https://www.handsoncreatives.co.za";

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    const [kind, name] = selector.replace(/\[|\]|"/g, "").split("=");
    el.setAttribute(kind, name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr === "content" ? "content" : attr, value);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Per-route SEO: sets the document title, meta description, canonical URL,
 * Open Graph tags and (optionally) a JSON-LD script. Google renders
 * JavaScript, so these client-side updates are indexed.
 */
export function useSeo({
  title,
  description,
  path,
  jsonLd,
  robots,
}: {
  title: string;
  description: string;
  path: string;
  jsonLd?: object;
  robots?: string;
}) {
  useEffect(() => {
    const fullTitle = title.includes(SITE) ? title : `${title} | ${SITE}`;
    const url = `${ORIGIN}${path}`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", fullTitle);
    setMeta('meta[name="twitter:description"]', "content", description);
    setLink("canonical", url);
    if (robots) setMeta('meta[name="robots"]', "content", robots);

    let script: HTMLScriptElement | null = null;
    if (jsonLd) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.routeSeo = "true";
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
    return () => {
      if (script) script.remove();
    };
  }, [title, description, path, jsonLd]);
}
