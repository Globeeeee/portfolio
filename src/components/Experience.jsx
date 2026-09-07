import Section from "./Section";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      intro="Roles where the work left the laptop and landed on phones."
    >
      <ol className="space-y-12">
        {experience.map((role) => (
          <li
            key={`${role.org}-${role.dates}`}
            className="grid min-w-0 gap-3 sm:grid-cols-[minmax(7.5rem,11rem)_minmax(0,1fr)] sm:gap-8 lg:gap-10"
          >
            <div className="min-w-0 text-[13px] leading-relaxed text-[var(--text-faint)] sm:pt-1">
              <div className="whitespace-normal">{role.dates}</div>
              <div className="mt-1 break-words">{role.location}</div>
              {role.current && (
                <div className="mt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  Now
                </div>
              )}
            </div>

            <div className="min-w-0">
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
        ))}
      </ol>
    </Section>
  );
}
