import { experience } from "../data/content.js";
import Section from "./Section.jsx";

export default function Experience() {
  return (
    <Section id="experience" title="Experience" wide>
      <ol className="border-t border-line">
        {experience.map((job) => (
          <li key={job.org + job.dates} className="grid gap-x-10 gap-y-4 border-b border-line py-8 last:border-0 last:pb-0 lg:grid-cols-12">
            <p className="text-muted lg:col-span-2">{job.dates}</p>
            <div className="lg:col-span-4">
              <h3 className="display text-2xl leading-tight">{job.title}</h3>
              <p className="mt-1">
                {job.org}
                <span className="text-muted">, {job.place}</span>
              </p>
            </div>
            <ul className="space-y-2.5 lg:col-span-6">
              {job.points.map((point) => (
                <li key={point} className="relative pl-5 leading-relaxed text-muted before:absolute before:top-[0.7em] before:left-0 before:h-0.5 before:w-2.5 before:bg-accent">
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
