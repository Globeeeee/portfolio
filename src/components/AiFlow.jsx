import { useSeen } from "../hooks/useSeen.js";

/** Items under a line that draws itself. */
export default function AiFlow({ items }) {
  return (
    <ul {...useSeen(0.15)} className="flow">
      {items.map((item, i) => (
        <li key={item.name} style={{ "--i": i }}>
          <span aria-hidden="true" className="flow-line" />
          <h4 className="display text-2xl">{item.name}</h4>
          <p className="mt-3 text-lg leading-relaxed">{item.detail}</p>
          <p className="mt-3 leading-relaxed text-muted">{item.note}</p>
        </li>
      ))}
    </ul>
  );
}
