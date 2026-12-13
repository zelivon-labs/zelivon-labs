import { useEffect } from "react";
import { studio } from "../content/studio.js";

// Sets the document title and, optionally, a robots noindex directive for the current page.
export function usePageMeta(title, { noindex = false } = {}) {
  useEffect(() => {
    document.title = title ? `${title} | ${studio.name}` : `${studio.name} | ${studio.tagline}`;
    let tag = null;
    if (noindex) {
      tag = document.createElement("meta");
      tag.name = "robots";
      tag.content = "noindex, nofollow";
      document.head.appendChild(tag);
    }
    return () => tag?.remove();
  }, [title, noindex]);
}
