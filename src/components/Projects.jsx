import { useInView } from "../hooks/useInView";
import Section from "./Section";
import { projects } from "../data/content";

function PlatformChips({ platform }) {
  if (!platform) return null;
  const parts = platform.split("·").map((p) => p.trim()).filter(Boolean);
  return (
    <span className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5 md:justify-start">
      {parts.map((part) => (
        <span
          key={part}
          className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[var(--text-dim)]"
        >
          {part}
        </span>
      ))}
    </span>
  );
}

function ProjectPhone({ project, index }) {
  const shortName = project.name.split("—")[0].trim();

  return (
    <div
      className="project-phone"
      style={{
        "--phone-accent": project.accent,
        "--phone-soft": project.accentSoft,
      }}
    >
      <div className="project-phone-bezel">
        <div className="project-phone-island" aria-hidden="true" />
        <div className="project-phone-screen">
          <div className="project-phone-status" aria-hidden="true">
            <span>9:41</span>
            <span className="project-phone-signal">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div
            className="project-phone-hero"
            style={{
              background: `radial-gradient(circle at 30% 20%, #fff8 0%, transparent 45%), linear-gradient(160deg, ${project.accentSoft}, color-mix(in srgb, ${project.accent} 26%, ${project.accentSoft}))`,
            }}
          >
            <img
              src={project.icon}
              alt={`${project.name} app icon`}
              loading="lazy"
              decoding="async"
              className={`project-phone-icon${project.iconFit === "contain" ? " is-contain" : ""}`}
              style={{ animationDelay: `${index * 0.25}s` }}
            />
          </div>
          <div className="project-phone-body">
            <p className="project-phone-label">{shortName}</p>
            <div className="project-phone-bars" aria-hidden="true">
              <span style={{ width: "86%", background: project.accent }} />
              <span style={{ width: "62%", background: `${project.accent}55` }} />
            </div>
            <div className="project-phone-cta" style={{ background: project.accent }}>
              Open
            </div>
          </div>
          <div className="project-phone-home" aria-hidden="true" />
        </div>
      </div>
      <div className="project-phone-glow" aria-hidden="true" style={{ background: project.accent }} />
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [ref, visible] = useInView();
  const RowTag = project.link ? "a" : "article";
  const rowProps = project.link
    ? {
        href: project.link,
        target: "_blank",
        rel: "noopener noreferrer",
      }
    : {};

  return (
    <li
      ref={ref}
      className={`project-reveal min-w-0 ${visible ? "is-visible" : ""}`}
      style={{ "--reveal-delay": `${Math.min(index, 6) * 70}ms` }}
    >
      <RowTag
        {...rowProps}
        className={`project-card group grid min-w-0 items-center gap-5 rounded-2xl border border-[var(--line)] p-4 sm:gap-6 sm:p-5 md:grid-cols-[150px_minmax(0,1fr)] md:gap-8 md:p-6 lg:grid-cols-[170px_minmax(0,1fr)] ${
          project.link ? "cursor-pointer" : ""
        }`}
      >
        <div className="project-phone-wrap mx-auto w-full max-w-[130px] md:max-w-none">
          <ProjectPhone project={project} index={index} />
        </div>

        <div className="min-w-0 text-center md:text-left">
          <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 md:justify-start">
            <h3 className="font-display text-[1.35rem] font-semibold tracking-tight text-[var(--text)] sm:text-[1.5rem]">
              {project.name}
            </h3>
            <span
              className={`shrink-0 text-[12px] font-medium ${
                project.badgeType === "live" ? "text-[var(--status-live)]" : "text-[var(--text-faint)]"
              }`}
            >
              {project.badge}
            </span>
          </div>
          <p className="mt-1 text-[13px] text-[var(--text-faint)]">{project.org}</p>
          <PlatformChips platform={project.platform} />
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-dim)]">{project.description}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md px-2.5 py-1 text-[12px] font-medium"
                style={{ background: project.accentSoft, color: project.accent }}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="project-arrow mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold transition-transform duration-300 group-hover:translate-x-1">
            {project.link ? (
              <>
                <span style={{ color: project.accent }}>{project.linkLabel}</span>
                <span aria-hidden="true" style={{ color: project.accent }}>
                  →
                </span>
              </>
            ) : project.badgeType === "live" ? (
              <span className="text-[var(--text-faint)]">Shipped · details on request</span>
            ) : (
              <span className="text-[var(--text-faint)]">In progress</span>
            )}
          </div>
        </div>
      </RowTag>
    </li>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Selected work"
      intro="Production mobile apps across memoir, community, workforce, and healthcare — built for phones first, shipped to the stores."
    >
      <ul className="grid gap-5 sm:gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </ul>
    </Section>
  );
}
