import { caseStudies } from "../data/caseStudies.js";
import { caseStudyHref } from "../routes.js";
import ExternalLink from "./ExternalLink.jsx";
import { ArrowRight } from "./icons.jsx";
import ProjectVisual from "./ProjectVisual.jsx";

const Fact = ({ label, children }) => (
  <div>
    <dt>{label}</dt>
    <dd>{children}</dd>
  </div>
);

function Band({ study, index }) {
  const titleId = `${study.slug}-title`;
  const flip = index % 2 === 1;

  return (
    <article aria-labelledby={titleId} className="border-t border-line">
      <div className="wrap grid gap-x-16 gap-y-8 py-11 sm:py-14 lg:grid-cols-12 lg:items-center">
        <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
          <div>
            <p className="text-lg text-muted">
              {study.category}.{" "}
              <span className={study.status.startsWith("Live") ? "text-fresh" : ""}>{study.status}.</span>
            </p>
            <h3 id={titleId} className="display mt-3 text-[clamp(2.5rem,4.6vw,4rem)] leading-none">
              {study.name}
            </h3>
            <p className="mt-6 max-w-xl text-xl leading-relaxed">{study.summary}</p>
          </div>
          <div className="mt-8">
            <dl className="facts">
              <Fact label="My role">{study.contribution}</Fact>
              <Fact label="How it works">{study.how}</Fact>
              <Fact label="Challenge">{study.hardest}</Fact>
              <Fact label="Outcome">{study.outcome}</Fact>
              <Fact label="Built with">{study.tech.join(", ")}</Fact>
            </dl>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              {study.overview && (
                <a href={caseStudyHref(study.slug)} className="button">
                  Read the case study<span className="sr-only">: {study.name}</span> <ArrowRight />
                </a>
              )}
              {study.links.map((l) => (
                <ExternalLink key={l.href} href={l.href} label={study.name}>
                  {l.label}
                </ExternalLink>
              ))}
            </div>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-6">
          <ProjectVisual study={study} />
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="wrap display pt-11 pb-8 text-3xl leading-tight sm:pt-14 sm:text-[2.5rem]">
        Projects
      </h2>
      {caseStudies.map((study, i) => (
        <Band key={study.slug} study={study} index={i} />
      ))}
    </section>
  );
}
