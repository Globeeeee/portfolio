import { exploring } from "../data/content.js";
import { caseStudyHref } from "../routes.js";
import { ArrowRight } from "./icons.jsx";
import Section from "./Section.jsx";

export default function Exploring() {
  const { project } = exploring;
  return (
    <Section id="exploring" title="Learning now" intro={exploring.intro}>
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
        <dl className="space-y-6">
          {exploring.groups.map((g) => (
            <div key={g.level}>
              <dt className="text-muted">{g.level}</dt>
              <dd className="display mt-1 text-2xl leading-snug">{g.topics.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <div className="border-l-2 border-accent pl-6">
          <p className="text-muted">{project.label}</p>
          <h3 className="display mt-1 text-2xl">{project.name}</h3>
          <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
          <a href={caseStudyHref("devmentor-ai")} className="link mt-2">
            See the project <ArrowRight />
          </a>
        </div>
      </div>
    </Section>
  );
}
