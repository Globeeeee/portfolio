import { profile, projects } from "../data/content";

function HeroShowcase() {
  const icons = projects.slice(0, 4);

  return (
    <div className="hero-showcase relative mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:max-w-none">
      <div className="hero-showcase-glow" aria-hidden="true" />

      <div className="hero-showcase-panel relative overflow-hidden rounded-[1.75rem] border border-[var(--line)] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-faint)]">
              Featured apps
            </p>
            <p className="mt-1 text-[14px] font-medium text-[var(--text-dim)]">Shipped to the stores</p>
          </div>
          <span className="rounded-full bg-[var(--status-live-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--status-live)]">
            Live
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {icons.map((p, i) => (
            <div
              key={p.name}
              className="hero-tile group relative flex aspect-square flex-col items-center justify-center rounded-2xl p-4"
              style={{
                background: `linear-gradient(160deg, ${p.accentSoft}, color-mix(in srgb, ${p.accent} 14%, ${p.accentSoft}))`,
                animationDelay: `${i * 0.2}s`,
              }}
            >
              <img
                src={p.icon}
                alt=""
                aria-hidden="true"
                className="hero-tile-icon h-[58%] w-[58%] rounded-[22%] object-cover shadow-[0_14px_28px_rgba(11,21,38,0.18)]"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
              <p className="mt-3 max-w-full truncate text-center text-[12px] font-semibold text-[var(--text)] sm:text-[13px]">
                {p.name.split("—")[0].trim()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative border-b border-[var(--line)]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-14 md:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:py-16">
        <div className="min-w-0 text-center lg:text-left">
          <p className="animate-rise text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-dim)] sm:text-[13px]">
            {profile.location} · Open to work
          </p>

          <h1 className="animate-rise animate-rise-delay-1 font-display mt-3 text-[clamp(2.15rem,8.5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[var(--text)] sm:mt-4">
            <span className="block">Muhammad</span>
            <span className="block">Qasim</span>
          </h1>

          <p className="animate-rise animate-rise-delay-2 mx-auto mt-5 max-w-md text-[1.05rem] leading-relaxed text-[var(--text-dim)] sm:mt-6 sm:text-[1.18rem] lg:mx-0">
            Senior Flutter &amp; React Native developer shipping production apps with AI pipelines,
            offline-first sync, and real-time systems.
          </p>

          <div className="animate-rise animate-rise-delay-3 mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-[var(--accent)] px-5 py-2.5 text-[14px] font-semibold text-[var(--accent-ink)] transition hover:opacity-90 sm:text-[15px]"
            >
              Start a conversation
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 text-[14px] font-medium text-[var(--text)] transition hover:border-[var(--accent)] sm:text-[15px]"
            >
              See selected work
            </a>
          </div>
        </div>

        <div className="animate-rise animate-rise-delay-2 min-w-0">
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
