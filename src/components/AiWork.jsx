import { personal, production } from "../data/aiWork.js";
import { caseStudyHref } from "../routes.js";
import AiFlow from "./AiFlow.jsx";
import { ArrowRight } from "./icons.jsx";
import Section from "./Section.jsx";

export default function AiWork() {
  return (
    <Section id="ai" title="My AI experience" intro="What I have shipped in live apps, and what I build on my own to keep learning." wide>
      <div className="mb-8">
        <p className="text-lg font-semibold text-fresh">In production</p>
        <h3 className="display mt-1 text-2xl sm:text-3xl">Live in apps on the App Store and Google Play</h3>
      </div>
      <AiFlow items={production} />
      <div className="mt-14 grid gap-x-16 gap-y-8 rounded-xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-2">
        <div>
          <p className="text-lg font-semibold text-accent">{personal.label}</p>
          <h3 className="display mt-1 text-2xl sm:text-3xl">{personal.title}</h3>
          <p className="mt-4 text-lg leading-relaxed text-muted">{personal.detail}</p>
          <a href={caseStudyHref(personal.slug)} className="link mt-4">
            Read the case study<span className="sr-only">: DevMentor AI</span> <ArrowRight />
          </a>
        </div>
        <dl className="space-y-6">
          {personal.groups.map((group) => (
            <div key={group.name}>
              <dt className="text-lg text-muted">{group.name}</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg">
                  {group.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
