import { achievements, award, certifications, education } from "../data/content.js";
import Section from "./Section.jsx";

function CertificationList({ items }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((c) => (
        <li key={c.title} className="py-4">
          <p className="text-lg leading-snug">{c.title}</p>
          <p className="mt-0.5 text-muted">
            {c.org}, {c.year}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function Education() {
  return (
    <Section id="education" title="Education and achievements" wide>
      <div className="mb-12 border-l-2 border-warm py-2 pl-6 sm:pl-8">
        <h3 className="display max-w-4xl text-3xl leading-tight sm:text-4xl">{award.title}</h3>
        <p className="mt-3 text-lg text-muted">{award.detail}</p>
      </div>
      <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
        <div>
      <h3 className="text-xl font-semibold">{education.degree}</h3>
      <p className="mt-3 text-lg leading-relaxed">
        {education.school}
        <span className="text-muted">, {education.dates}</span>
      </p>
      <p className="mt-1 text-lg leading-relaxed text-muted">
        CGPA {education.gpa}. {education.honours}.
      </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Other achievements</h3>
          <ul className="mt-2 divide-y divide-line">
            {achievements.map((a) => (
              <li key={a.title} className="py-4">
                <p className="text-lg leading-snug">{a.title}</p>
                <p className="mt-0.5 text-muted">{a.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Certifications</h3>
          <div className="mt-2">
            <CertificationList items={certifications.slice(0, 4)} />
          </div>
          <details className="group border-t border-line">
            <summary className="flex min-h-11 items-center font-semibold hover:text-accent">
              <span aria-hidden="true" className="mr-2 text-accent group-open:hidden">+</span>
              <span aria-hidden="true" className="mr-2 hidden text-accent group-open:inline">-</span>
              {certifications.length - 4} more certifications
            </summary>
            <CertificationList items={certifications.slice(4)} />
          </details>
        </div>
      </div>
    </Section>
  );
}
