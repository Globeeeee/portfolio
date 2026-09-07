import Section from "./Section";
import { experience } from "../data/content";
import { useInView } from "../hooks/useInView";

function ExperienceItem({ role, index }) {
  const [ref, visible] = useInView({ threshold: 0.05 });

  return (
    <li
      ref={ref}
      className={`exp-reveal exp-item ${visible ? "is-visible" : ""}`}
      style={{ "--reveal-delay": `${Math.min(index, 5) * 30}ms` }}
    >
      <div className="exp-rail" aria-hidden="true">
        <span className={`exp-dot ${role.current ? "exp-dot-current" : ""}`} />
      </div>

      <div className="min-w-0 text-[13px] leading-relaxed text-[var(--text-faint)] sm:pt-0.5">
        <div className="whitespace-normal font-medium text-[var(--text-dim)]">{role.dates}</div>
        <div className="mt-1 break-words">{role.location}</div>
        {role.current && (
          <div className="mt-2 inline-flex exp-current-badge">
            Current
          </div>
        )}
      </div>

      <div className="exp-body min-w-0">
        <h3 className="font-display text-[1.25rem] font-semibold tracking-tight text-[var(--text)]">
          {role.title}
        </h3>
        <p className="mt-1 text-[15px] text-[var(--text-dim)]">
          <span className="font-semibold text-[var(--text)]">{role.org}</span>
        </p>
        <ul className="mt-4 space-y-2.5">
          {role.bullets.map((b, i) => (
            <li key={i} className="relative pl-4 text-[15px] leading-relaxed text-[var(--text-dim)]">
              <span className="absolute left-0 top-[0.65em] h-1 w-1 rounded-sm bg-[var(--accent)]" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      intro="Production roles across Flutter and React Native — from feature delivery to store release."
    >
      <ol className="exp-list space-y-8 sm:space-y-10">
        {experience.map((role, index) => (
          <ExperienceItem key={`${role.org}-${role.dates}`} role={role} index={index} />
        ))}
      </ol>
    </Section>
  );
}
