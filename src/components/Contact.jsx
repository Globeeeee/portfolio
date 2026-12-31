import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content.js";
import ExternalLink from "./ExternalLink.jsx";

function CopyEmail() {
  const [status, setStatus] = useState("idle");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <>
      <button type="button" onClick={copy} className="button">
        {{ idle: "Copy email", copied: "Email copied", failed: "Copy it from the card" }[status]}
      </button>
      <span role="status" className="sr-only">
        {{ idle: "", copied: "Email copied", failed: "Could not copy. The address is written on the card." }[status]}
      </span>
    </>
  );
}

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "numeric", minute: "2-digit", hour12: true });

/** Filled in after load, because the page is built ahead of time. */
function LahoreTime() {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);
  return <span>{time ?? profile.timezone}</span>;
}

const channels = [
  { name: "LinkedIn", note: "My work history", href: profile.linkedin },
  { name: "GitHub", note: "My code", href: profile.github },
  { name: "WhatsApp", note: "A quick message", href: profile.whatsapp },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-14 sm:py-20">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h2 id="contact-title" className="display text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.02]">
            Need an engineer who can ship AI in a real product?
          </h2>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted">
            I am open to software engineering roles, on AI products or mobile apps. Tell me what you are building.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={profile.emailHref} target="_blank" rel="noreferrer" className="button button-primary">
              Email me<span className="sr-only">, opens Gmail in a new tab</span>
            </a>
            <CopyEmail />
            {profile.cv && (
              <a href={profile.cv} download className="button">
                Download CV
              </a>
            )}
          </div>
        </div>
        <div className="contact-card min-w-0 lg:col-span-5">
          <div className="p-6 sm:p-8">
            <p className="flex flex-wrap justify-between gap-x-6 text-muted">
              <span>{profile.location}</span>
              <LahoreTime />
            </p>
            <p className="mt-5 text-muted">Email is the best way to reach me</p>
            <p className="mt-1 text-lg font-semibold break-words select-all sm:text-xl">{profile.email}</p>
          </div>
          <ul>
            {channels.map((c) => (
              <li key={c.name}>
                <ExternalLink href={c.href} className="channel">
                  <span className="display text-xl">{c.name}</span>
                  <span className="ml-auto text-right text-muted">{c.note}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
