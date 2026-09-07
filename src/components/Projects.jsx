import { useEffect, useRef, useState } from "react";
import Section from "./Section";
import { projects } from "../data/content";

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -30px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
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
        className={`project-card group grid min-w-0 items-center gap-5 rounded-2xl border border-[var(--line)] p-4 sm:gap-6 sm:p-5 md:grid-cols-[200px_minmax(0,1fr)] md:gap-7 md:p-6 lg:grid-cols-[220px_minmax(0,1fr)] ${
          project.link ? "cursor-pointer" : ""
        }`}
      >
        <div
          className="icon-stage relative mx-auto flex aspect-square w-full max-w-[200px] items-center justify-center overflow-hidden rounded-2xl md:max-w-none"
          style={{
            background: `radial-gradient(circle at 30% 25%, #fff9 0%, transparent 42%), linear-gradient(145deg, ${project.accentSoft}, color-mix(in srgb, ${project.accent} 16%, ${project.accentSoft}))`,
          }}
        >
          <div className="icon-orbit" aria-hidden="true" style={{ borderColor: `${project.accent}40` }} />
          <img
            src={project.icon}
            alt={`${project.name} app icon`}
            loading="lazy"
            decoding="async"
            className="project-icon relative z-10 h-[52%] w-[52%] rounded-[22%] object-cover shadow-[0_16px_34px_rgba(11,21,38,0.2)]"
            style={{ animationDelay: `${index * 0.3}s` }}
          />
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
              <span className="text-[var(--text-faint)]">Coming soon</span>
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
      intro="Production apps across memoir, social, workforce, and healthcare — shown with generic product icons."
    >
      <ul className="grid gap-4 sm:gap-5">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </ul>
    </Section>
  );
}
