import Section from "./Section";
import { certifications, education, leadership, profile } from "../data/content";
import { useInView } from "../hooks/useInView";

function CertItem({ cert, index }) {
  const [ref, visible] = useInView({ threshold: 0.1 });

  return (
    <li
      ref={ref}
      className={`stack-reveal cert-item ${visible ? "is-visible" : ""}`}
      style={{ "--reveal-delay": `${Math.min(index, 8) * 40}ms` }}
    >
      <span className="cert-index" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="min-w-0">
        <p className="cert-title">{cert.title}</p>
        <p className="cert-meta">{cert.org}</p>
      </div>
      <span className="cert-year">{cert.year}</span>
    </li>
  );
}

export default function Education() {
  return (
    <Section
      id="education"
      title="Background"
      intro="Formal education, certifications, and competition experience that sit behind the shipping work."
    >
      <div className="bg-layout">
        <div className="info-panel edu-panel">
          <div className="edu-panel-glow" aria-hidden="true" />
          <p className="panel-kicker">Education</p>
          <h3 className="font-display mt-3 text-[1.4rem] font-semibold tracking-tight text-[var(--text)]">
            {education.degree}
          </h3>
          <p className="mt-2 text-[15px] text-[var(--text-dim)]">{education.school}</p>
          <div className="edu-badges">
            <span className="edu-badge edu-badge-accent">CGPA 3.61/4.0</span>
            <span className="edu-badge">Dean’s List</span>
            <span className="edu-badge">Chancellor’s List</span>
            <span className="edu-badge">{education.dates}</span>
          </div>

          {education.skills?.length > 0 && (
            <div className="edu-skills">
              <p className="panel-kicker">Focus areas</p>
              <ul className="edu-skill-list">
                {education.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="edu-award">
            <p className="panel-kicker">Leadership &amp; awards</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-dim)]">{leadership}</p>
          </div>
        </div>

        <div className="info-panel cert-panel">
          <div className="cert-panel-head">
            <p className="panel-kicker">Certifications</p>
            <span className="cert-count">{certifications.length}</span>
          </div>
          <ul className="cert-list">
            {certifications.map((c, index) => (
              <CertItem key={`${c.title}-${c.year}`} cert={c} index={index} />
            ))}
          </ul>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-linkedin"
          >
            View all on LinkedIn
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </Section>
  );
}
