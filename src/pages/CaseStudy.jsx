import { caseStudyHref, studies } from "../routes.js";
import Diagram from "../components/Diagram.jsx";
import ExternalLink from "../components/ExternalLink.jsx";
import Section from "../components/Section.jsx";
import ProjectVisual from "../components/ProjectVisual.jsx";
import { ArrowLeft, ArrowRight } from "../components/icons.jsx";

const prose = "max-w-4xl text-xl leading-relaxed text-muted";

function Fact({ label, children }) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-semibold">{children}</dd>
    </div>
  );
}

export default function CaseStudy({ study }) {
  const next = studies[(studies.indexOf(study) + 1) % studies.length];

  return (
    <article>
      <header>
      <div className="wrap grid gap-x-16 gap-y-12 pt-8 pb-8 sm:pt-12 sm:pb-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
        <a href="/#work" className="link">
          <ArrowLeft /> All projects
        </a>
        <p className="mt-8 text-lg text-muted">{study.category}</p>
        <h1 className="display mt-3 text-[clamp(2.75rem,6vw,5rem)] leading-none">{study.name}</h1>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-muted">{study.summary}</p>
        {study.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {study.links.map((l) => (
              <ExternalLink key={l.href} href={l.href} className="button">
                {l.label}
              </ExternalLink>
            ))}
          </div>
        )}
        </div>
        <div className="lg:col-span-5">
        <dl className="grid gap-6 border-t border-line pt-6 sm:grid-cols-3 lg:grid-cols-1">
          <Fact label="My role">{study.role}</Fact>
          <Fact label="When">{study.period}</Fact>
          <Fact label="Status">{study.status}</Fact>
        </dl>
        <p className="mt-6 text-muted">{study.tech.join(", ")}</p>
        </div>
      </div>
      </header>

      <section aria-label="Product visuals" className="pb-2 sm:pb-4">
        <div className={`wrap ${study.posters || study.screens || study.phones ? "" : "[&>figure]:mx-auto [&>figure]:max-w-2xl"}`}>
          <ProjectVisual study={study} />
        </div>
      </section>

      <Section id="overview" title="Overview">
        <p className={prose}>{study.overview}</p>
      </Section>

      <Section id="problem" title="The problem">
        <p className={prose}>{study.problem}</p>
      </Section>

      <Section id="responsibilities" title="My work" intro={study.contribution}>
        <ul className="divide-y divide-line">
          {study.responsibilities.map((r) => (
            <li key={r} className="py-4 text-lg leading-relaxed first:pt-0 last:pb-0">
              {r}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="architecture" title={study.architecture.title ?? "Architecture"} intro={study.architecture.intro} wide>
        <Diagram layers={study.architecture.layers} />
      </Section>

      <Section id="decisions" title="Technical decisions">
        <ul className="grid gap-x-10 gap-y-8 lg:grid-cols-3">
          {study.decisions.map((d) => (
            <li key={d.title}>
              <h3 className="text-lg font-semibold">{d.title}</h3>
              <p className="mt-1.5 max-w-2xl leading-relaxed text-muted">{d.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="challenges" title="Challenges and solutions">
        <ul className="border-t border-line">
          {study.challenges.map((c) => (
            <li key={c.problem} className="grid gap-x-10 gap-y-2 border-b border-line py-6 last:border-0 last:pb-0 lg:grid-cols-2">
              <h3 className="max-w-2xl text-lg leading-snug font-semibold">{c.problem}</h3>
              <p className="max-w-2xl leading-relaxed text-muted">{c.solution}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="results" title="Results">
        <ul className="space-y-3 text-lg leading-relaxed">
          {study.results.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Section>

      <nav aria-label="Next case study" className="border-t border-line bg-surface">
        <a href={caseStudyHref(next.slug)} className="block py-12 sm:py-14">
          <span className="wrap flex items-center justify-between gap-6">
            <span>
              <span className="block text-muted">Next case study</span>
              <span className="display mt-2 block text-4xl sm:text-6xl">{next.name}</span>
            </span>
            <ArrowRight />
          </span>
        </a>
      </nav>
    </article>
  );
}
