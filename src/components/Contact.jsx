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
  { label: "What to send", value: "Role, timeline, and stack", icon: MailIcon },
];

const channels = [
  {
    key: "email",
    label: "Email",
    value: profile.email,
    href: profile.emailHref,
    hint: "Roles, briefs, and formal intros",
    cta: "Send a brief",
    icon: MailIcon,
    tone: "coral",
    featured: true,
    external: true,
    copyValue: profile.email,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    value: "muhammad-qasim--",
    href: profile.linkedin,
    hint: "Background, recommendations, DMs",
    cta: "View profile",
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
    hint: "Short follow-ups after email",
    cta: "Message",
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
      title="Let’s talk about your product"
      intro="Hiring for Flutter or React Native? Share the role, timeline, and stack — you’ll get a clear reply on fit and next steps."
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
              Need a mobile engineer who ships
              <span className="contact-hero-dot" aria-hidden="true">
                .
              </span>
            </h3>
            <p className="contact-hero-text">
              Start with email for roles and project briefs. Use LinkedIn or WhatsApp if you need a faster follow-up.
            </p>
          </div>
          <div className="contact-hero-actions">
            <a
              href={profile.emailHref}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-primary-cta"
            >
              Send the brief
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-secondary-cta"
            >
              View LinkedIn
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
                      {row.featured && <em>Best first step</em>}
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
