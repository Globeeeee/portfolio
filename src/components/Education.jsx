import Section from "./Section";
import { certifications, education, leadership } from "../data/content";

export default function Education() {
  return (
    <Section id="education" title="Background">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--text-faint)]">
            Education
          </p>
          <h3 className="font-display mt-3 text-[1.4rem] font-semibold tracking-tight">{education.degree}</h3>
          <p className="mt-2 text-[15px] text-[var(--text-dim)]">{education.school}</p>
          <p className="mt-1 text-[14px] text-[var(--text-faint)]">
            {education.detail} · {education.dates}
          </p>
          <p className="mt-8 text-[15px] leading-relaxed text-[var(--text-dim)]">
            <span className="font-semibold text-[var(--text)]">Leadership &amp; awards. </span>
            {leadership}
          </p>
        </div>

        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--text-faint)]">
            Certifications
          </p>
          <ul className="mt-4 space-y-3">
            {certifications.map((c) => (
              <li key={c} className="border-b border-[var(--line)] pb-3 text-[14.5px] text-[var(--text-dim)] last:border-0">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
