import { isHttpsUrl } from "../lib/format.js";

// External link that renders nothing when the URL is empty or invalid, so no dead links appear.
export default function ExtLink({ href, children, ...props }) {
  if (!isHttpsUrl(href) && !(typeof href === "string" && href.startsWith("mailto:"))) return null;
  const external = isHttpsUrl(href);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
      {children}
    </a>
  );
}
