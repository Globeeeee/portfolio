import Section from "./Section";
import { about, stats } from "../data/content";

export default function About() {
  return (
    <Section
      id="about"
      title="How I work"
      intro="I care about the unglamorous parts of mobile: background jobs that don't stall the UI, sync that survives flaky networks, and architectures teams can still change six months later."
    >
      <div className="grid min-w-0 gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="min-w-0">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="mb-5 text-[1.02rem] leading-[1.7] text-[var(--text-dim)] last:mb-0">
              {p}
            </p>
          ))}
          <blockquote className="mt-10 border-l-[3px] border-[var(--accent)] pl-5">
            <p className="font-display text-[1.15rem] leading-snug text-[var(--text)] sm:text-[1.3rem]">
              “{about.quote.text}”
            </p>
            <cite className="mt-4 block text-[13px] not-italic text-[var(--text-faint)]">
              — {about.quote.cite}
            </cite>
          </blockquote>
        </div>

        <aside className="min-w-0 lg:pt-1">
          <ul className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-1 lg:space-y-0">
            {stats.map((s) => (
              <li key={s.l} className="border-t border-[var(--line)] pt-4 sm:pt-5 lg:first:border-t-0 lg:first:pt-0">
                <div className="font-display text-[2rem] font-bold leading-none tracking-tight text-[var(--accent)] sm:text-[2.4rem]">
                  {s.n}
                </div>
                <div className="mt-2 text-[13px] leading-snug text-[var(--text-dim)] sm:text-[14px]">{s.l}</div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
