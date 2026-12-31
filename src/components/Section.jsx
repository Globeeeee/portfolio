/** Page section: heading beside the content on desktop, or above it when `wide`. */
export default function Section({ id, title, intro, children, wide = false }) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className="py-11 sm:py-14">
      <div className={`wrap ${wide ? "" : "lg:grid lg:grid-cols-12 lg:gap-10"}`}>
        <div className={wide ? "gap-16 lg:flex lg:items-end lg:justify-between" : "lg:col-span-3"}>
          <h2 id={headingId} className="display text-3xl leading-tight sm:text-[2.5rem]">
            {title}
          </h2>
          {intro && <p className={`mt-4 max-w-xl text-lg leading-relaxed text-muted ${wide ? "lg:mt-0" : ""}`}>{intro}</p>}
        </div>
        <div className={`mt-8 ${wide ? "" : "lg:col-span-9 lg:mt-1"}`}>{children}</div>
      </div>
    </section>
  );
}
