import { useInView } from "../hooks/useInView";

export default function Section({ id, title, children, intro }) {
  const [ref, visible] = useInView();

  return (
    <section
      id={id}
      ref={ref}
      className={`site-section section-reveal scroll-mt-20 border-b border-[var(--line)] py-14 sm:py-16 lg:py-20 ${
        visible ? "is-visible" : ""
      }`}
    >
      <div className="site-section-glow" aria-hidden="true" />
      <div className="relative mx-auto site-shell">
        <div className="section-reveal-item max-w-2xl" style={{ "--reveal-delay": "0ms" }}>
          <h2 className="font-display text-[clamp(1.55rem,4vw,2.5rem)] font-bold tracking-tight text-[var(--text)]">
            {title}
          </h2>
          <div className="section-title-rule" aria-hidden="true" />
          {intro && (
            <p className="mt-4 text-[0.98rem] leading-relaxed text-[var(--text-dim)] sm:text-[1.05rem]">
              {intro}
            </p>
          )}
        </div>
        <div className="section-reveal-item mt-9 min-w-0 sm:mt-11" style={{ "--reveal-delay": "120ms" }}>
          {children}
        </div>
      </div>
    </section>
  );
}
