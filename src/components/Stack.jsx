import Section from "./Section";
import { stack } from "../data/content";
import { useInView } from "../hooks/useInView";

function StackCard({ row, index }) {
  const [ref, visible] = useInView({ threshold: 0.12 });

  return (
    <div
      ref={ref}
      className={`stack-reveal stack-card ${row.featured ? "stack-card-featured" : ""} ${
        visible ? "is-visible" : ""
      }`}
      style={{
        "--reveal-delay": `${index * 55}ms`,
        "--stack-accent": row.accent,
        "--stack-soft": row.accentSoft,
      }}
    >
      <div className="stack-card-accent" aria-hidden="true" />
      <div className="stack-card-top">
        <dt className="stack-card-title">{row.key}</dt>
        {row.featured && <span className="stack-card-badge">Core</span>}
      </div>
      {row.blurb && <p className="stack-card-blurb">{row.blurb}</p>}
      <dd className="stack-card-chips">
        {row.items.map((item) => (
          <span key={item} className="stack-chip">
            {item}
          </span>
        ))}
      </dd>
    </div>
  );
}

export default function Stack() {
  const featured = stack.filter((row) => row.featured);
  const rest = stack.filter((row) => !row.featured);

  return (
    <Section
      id="stack"
      title="Stack"
      intro="What I reach for to design, build, and ship production mobile products — grouped by how I actually use them."
    >
      <dl className="stack-layout">
        {featured.map((row, index) => (
          <StackCard key={row.key} row={row} index={index} />
        ))}
        <div className="stack-grid">
          {rest.map((row, index) => (
            <StackCard key={row.key} row={row} index={index + featured.length} />
          ))}
        </div>
      </dl>
    </Section>
  );
}
