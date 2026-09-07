export default function Section({ id, title, children, intro }) {
  return (
    <section id={id} className="scroll-mt-20 border-b border-[var(--line)] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.55rem,4vw,2.5rem)] font-bold tracking-tight text-[var(--text)]">
            {title}
          </h2>
          {intro && (
            <p className="mt-3 text-[0.98rem] leading-relaxed text-[var(--text-dim)] sm:text-[1.05rem]">
              {intro}
            </p>
          )}
        </div>
        <div className="mt-8 min-w-0 sm:mt-10">{children}</div>
      </div>
    </section>
  );
}
