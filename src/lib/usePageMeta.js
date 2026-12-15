import { useEffect } from "react";
import { useLocation } from "react-router";
import { studio } from "../content/studio.js";

function setMeta(selector, createAttr, createVal, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(createAttr, createVal);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

// Updates document title, meta description, Open Graph tags, canonical link, and optional noindex.
export function usePageMeta(title, { description, noindex = false } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${studio.name}` : `${studio.name} | ${studio.tagline}`;
    const desc = description || studio.description;
    const base = studio.siteUrl ? studio.siteUrl.replace(/\/+$/, "") : "";
    const canonicalUrl = base ? `${base}${pathname === "/" ? "/" : pathname}` : "";

    document.title = fullTitle;
    setMeta('meta[name="description"]', "name", "description", desc);
    setMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMeta('meta[property="og:description"]', "property", "og:description", desc);
    if (canonicalUrl) {
      setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", canonicalUrl);
    }

    let tag = null;
    if (noindex) {
      tag = document.createElement("meta");
      tag.name = "robots";
      tag.content = "noindex, nofollow";
      document.head.appendChild(tag);
    }
    return () => tag?.remove();
  }, [title, description, noindex, pathname]);
}
