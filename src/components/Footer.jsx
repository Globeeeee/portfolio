import { profile } from "../data/content.js";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-canvas py-6 text-sm text-muted">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <p>
          {profile.name}, {profile.location} ({profile.timezone})
        </p>
        <a href="#main" className="inline-flex min-h-11 items-center hover:text-ink">
          Back to top
        </a>
      </div>
    </footer>
  );
}
