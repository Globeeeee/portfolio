import { useState } from "react";
import Section from "./Section";
import { profile } from "../data/content";
import {
  CheckIcon,
  ClockIcon,
  CopyIcon,
  LinkedInIcon,
  MailIcon,
  PinIcon,
  WhatsAppIcon,
} from "./icons";

const facts = [
  { label: "Based in", value: profile.location, icon: PinIcon },
  { label: "Timezone", value: profile.timezone, icon: ClockIcon },
  { label: "Best first step", value: "Email with role details", icon: MailIcon },
];

const channels = [
  {
    key: "email",
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}?subject=Hello%20Qasim%20—%20mobile%20role%20/%20project`,
    hint: "Best for roles & briefs",
    cta: "Send email",
    icon: MailIcon,
    tone: "coral",
    featured: true,
    copyValue: profile.email,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    value: "muhammad-qasim--",
    href: profile.linkedin,
    hint: "Profile, recommendations, DMs",
    cta: "Open profile",
    icon: LinkedInIcon,
    tone: "sea",
    external: true,
    copyValue: profile.linkedin,
  },
  {
    key: "phone",
    label: "WhatsApp",
    value: profile.phone,
    href: `https://wa.me/${profile.phoneHref.replace("+", "")}`,
    hint: "Quick calls after a short intro",
    cta: "Start chat",
    icon: WhatsAppIcon,
    tone: "wa",
    external: true,
    copyValue: profile.phone,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(null);

  const copy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  return (
    <Section
      id="contact"
      title="Let’s build something that ships"
      intro="Open to senior mobile roles and focused freelance work. Recruiters welcome — share context, timeline, and stack."
    >
      <div className="contact-shell">
        <div className="contact-hero">
          <div className="contact-hero-glow" aria-hidden="true" />
          <div className="contact-hero-copy">
            <div className="contact-status">
              <span className="contact-status-dot" aria-hidden="true" />
              {profile.status}
            </div>
            <h3 className="contact-hero-title font-display">
              Ready when you are<span className="text-[var(--accent)]">.</span>
            </h3>
            <p className="contact-hero-text">
              Prefer email for roles and briefs. LinkedIn and WhatsApp work for quicker follow-ups.
            </p>
          </div>
          <div className="contact-hero-actions">
            <a href={`mailto:${profile.email}`} className="contact-primary-cta">
              Email me
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-secondary-cta"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <ul className="contact-list">
          {channels.map((row, index) => {
            const Icon = row.icon;
            return (
              <li
                key={row.key}
                className={`contact-card contact-tone-${row.tone}${row.featured ? " is-featured" : ""}`}
                style={{ "--i": index }}
              >
                <span className="contact-card-accent" aria-hidden="true" />
                <a
                  href={row.href}
                  className="contact-card-main"
                  {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className="contact-card-icon">
                    <Icon size={20} />
                  </span>
                  <span className="contact-card-copy">
                    <span className="contact-card-label">
                      {row.label}
                      {row.featured && <em>Preferred</em>}
                    </span>
                    <span className="contact-card-value">{row.value}</span>
                    <span className="contact-card-hint">{row.hint}</span>
                  </span>
                </a>
                <div className="contact-card-actions">
                  <a
                    href={row.href}
                    className="contact-card-cta"
                    {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {row.cta}
                    <span aria-hidden="true">→</span>
                  </a>
                  <button
                    type="button"
                    className="contact-copy"
                    onClick={() => copy(row.key, row.copyValue)}
                    aria-label={`Copy ${row.label}`}
                  >
                    {copied === row.key ? <CheckIcon /> : <CopyIcon />}
                    <span>{copied === row.key ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <ul className="contact-facts">
          {facts.map((fact) => {
            const Icon = fact.icon;
            return (
              <li key={fact.label} className="contact-fact">
                <span className="contact-fact-icon">
                  <Icon size={16} />
                </span>
                <div>
                  <p className="contact-fact-label">{fact.label}</p>
                  <p className="contact-fact-value">{fact.value}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
