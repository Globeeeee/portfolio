import { navLinks, profile } from "../data/content";
import { ArrowUpIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="site-footer" data-footer>
      <div className="site-footer-glow" aria-hidden="true" />
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <a href="#top" className="site-footer-logo font-display">
              {profile.name.split(" ").slice(-1)[0]}
              <span className="site-footer-dot">.</span>
            </a>
            <p className="site-footer-tagline">
              Production mobile apps for iOS &amp; Android — from brief to store release.
            </p>
            <p className="site-footer-place">
              <span className="site-footer-place-dot" aria-hidden="true" />
              {profile.location} · {profile.timezone}
            </p>
          </div>

          <div className="site-footer-cta">
            <a
              href={profile.emailHref}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer-primary"
            >
              Send a brief
            </a>
            <div className="site-footer-socials" aria-label="Social links">
              <a
                href={profile.emailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-social"
                aria-label="Email"
                title="Email"
              >
                <MailIcon size={17} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-social"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon size={16} />
              </a>
              <a
                href={`https://wa.me/${profile.phoneHref.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-social"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <WhatsAppIcon size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer-divider" aria-hidden="true" />

        <div className="site-footer-bottom">
          <nav className="site-footer-nav" aria-label="Footer">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="site-footer-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="site-footer-end">
            <p className="site-footer-copy">
              © {new Date().getFullYear()} {profile.name}
            </p>
            <a href="#top" className="site-footer-top-link">
              Back to top
              <ArrowUpIcon size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
