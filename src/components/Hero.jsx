import { profile, projects } from "../data/content";
import { AndroidIcon, AppleIcon } from "./icons";

function PhoneMock({ project, className = "", delay = 0, tilt = 0, offsetX = "0%" }) {
  const shortName = project.name.split("—")[0].trim();
  const platformShort = (project.platform || "").split("·")[0].trim();

  return (
    <div
      className={`phone-frame ${className}`}
      style={{
        "--phone-tilt": `${tilt}deg`,
        "--phone-x": offsetX,
        "--float-delay": `${delay}s`,
      }}
    >
      <div className="phone-bezel">
        <div className="phone-notch" aria-hidden="true" />
        <div className="phone-screen">
          <div className="phone-status" aria-hidden="true">
            <span>9:41</span>
            <span className="phone-status-dots">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="phone-app">
            <div
              className="phone-app-hero"
              style={{
                background: `linear-gradient(160deg, ${project.accentSoft}, color-mix(in srgb, ${project.accent} 28%, ${project.accentSoft}))`,
              }}
            >
              <img
                src={project.icon}
                alt=""
                aria-hidden="true"
                className={`phone-app-icon${project.iconFit === "contain" ? " is-contain" : ""}`}
              />
            </div>
            <div className="phone-app-body">
              <p className="phone-app-name" title={shortName}>
                {shortName}
              </p>
              <p className="phone-app-meta">{platformShort}</p>
              <div className="phone-app-bars" aria-hidden="true">
                <span style={{ width: "88%", background: project.accent }} />
                <span style={{ width: "64%", background: `${project.accent}55` }} />
              </div>
              <div className="phone-app-cta" style={{ background: project.accent }}>
                Open app
              </div>
            </div>
          </div>
          <div className="phone-home" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function HeroPhones() {
  const [primary, secondary, tertiary] = projects;

  return (
    <div className="hero-phones mx-auto w-full max-w-[380px] sm:max-w-[420px] lg:mx-0 lg:max-w-none">
      <div className="hero-phones-stage relative mx-auto h-[320px] w-full sm:h-[335px] lg:h-[345px]">
        <div className="hero-phones-glow" aria-hidden="true" />
        <PhoneMock
          project={tertiary}
          className="phone-back absolute left-[4%] top-[6%] z-[1] scale-[0.78] opacity-75 sm:left-[10%]"
          delay={0.4}
          tilt={-12}
        />
        <PhoneMock
          project={secondary}
          className="phone-mid absolute right-[2%] top-[1%] z-[2] scale-[0.84] sm:right-[8%]"
          delay={0.15}
          tilt={9}
        />
        <PhoneMock
          project={primary}
          className="phone-front absolute left-1/2 top-0 z-[3]"
          delay={0}
          tilt={-2}
          offsetX="-50%"
        />
      </div>
      <div className="hero-platform relative z-10 mx-auto mt-2 flex w-fit max-w-full items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-dim)] sm:mt-2.5 sm:text-[12px]">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-live)]" aria-hidden="true" />
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <AppleIcon size={13} />
          iOS
        </span>
        <span className="text-[var(--text-faint)]" aria-hidden="true">
          ·
        </span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <AndroidIcon size={13} />
          Android
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative border-b border-[var(--line)]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="blob absolute -left-24 top-10 h-72 w-72 rounded-full bg-[var(--hero-glow-a)] blur-3xl" />
        <div className="blob-slow absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-[var(--hero-glow-b)] blur-3xl" />
      </div>

      <div className="hero-grid relative mx-auto grid site-shell items-center gap-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:py-20">
        <div className="min-w-0 text-center lg:text-left">
          <p className="animate-rise text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-dim)] sm:text-[13px]">
            {profile.role} · {profile.location}
          </p>

          <h1 className="animate-rise animate-rise-delay-1 font-display mt-3 text-[clamp(2.2rem,8.5vw,4.15rem)] font-extrabold leading-[1.02] tracking-[-0.038em] text-[var(--text)] sm:mt-4">
            <span className="block">Muhammad</span>
            <span className="block">
              Qasim<span className="text-[var(--accent)]">.</span>
            </span>
          </h1>

          <p className="animate-rise animate-rise-delay-2 mx-auto mt-5 max-w-md text-[1.05rem] leading-relaxed text-[var(--text-dim)] sm:mt-6 sm:text-[1.18rem] lg:mx-0">
            {profile.tagline}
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
              View selected work
            </a>
          </div>
        </div>

        <div className="animate-rise animate-rise-delay-2 min-w-0">
          <HeroPhones />
        </div>
      </div>
    </section>
  );
}
