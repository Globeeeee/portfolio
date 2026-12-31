import { External } from "./icons.jsx";

/** Link that opens in a new tab and says so to screen readers. */
export default function ExternalLink({ href, children, className = "link", label }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
      <External />
      <span className="sr-only">{label ? `${label}, ` : ""}opens in a new tab</span>
    </a>
  );
}
