import Section from "./Section";
import { stack } from "../data/content";

export default function Stack() {
  return (
    <Section
      id="stack"
      title="Tools I reach for"
      intro="Not a badge wall — just the stack I use to ship."
    >
      <dl className="grid gap-8 sm:grid-cols-2">
        {stack.map((row) => (
          <div key={row.key} className="border-t border-[var(--line)] pt-5">
            <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--text-faint)]">
              {row.key}
            </dt>
            <dd className="mt-3 text-[1.02rem] leading-relaxed text-[var(--text-dim)]">
              {row.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
