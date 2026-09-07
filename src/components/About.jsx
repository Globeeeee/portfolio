import Section from "./Section";
import { about, stats } from "../data/content";
import { useInView } from "../hooks/useInView";

function StatItem({ stat, index }) {
  const [ref, visible] = useInView({ threshold: 0.2 });
  return (
    <li
      ref={ref}
      className={`stat-reveal stat-tile ${visible ? "is-visible" : ""}`}
      style={{ "--reveal-delay": `${index * 80}ms` }}
    >
      <div className="font-display text-[2rem] font-bold leading-none tracking-tight text-[var(--accent)] sm:text-[2.35rem]">
        {stat.n}
      </div>
      <div className="mt-2 text-[13px] leading-snug text-[var(--text-dim)] sm:text-[14px]">{stat.l}</div>
    </li>
  );
}

export default function About() {
  return (
    <Section
      id="about"
      title="How I build for mobile"
      intro="I focus on the parts of mobile that users feel and teams inherit: smooth UI under load, sync that survives bad networks, and architectures that stay editable six months later."
    >
      <div className="grid min-w-0 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="min-w-0">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="mb-5 text-[1.02rem] leading-[1.7] text-[var(--text-dim)] last:mb-0">
              {p}
            </p>
          ))}
          <blockquote className="quote-panel mt-10">
            <p className="font-display text-[1.12rem] leading-snug text-[var(--text)] sm:text-[1.28rem]">
              “{about.quote.text}”
            </p>
            <cite className="mt-4 block text-[13px] not-italic text-[var(--text-faint)]">
              — {about.quote.cite}
            </cite>
          </blockquote>
        </div>

        <aside className="min-w-0">
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-1">
            {stats.map((s, i) => (
              <StatItem key={s.l} stat={s} index={i} />
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
