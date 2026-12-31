import { Fragment } from "react";

/** Architecture as connected boxes: left to right on wide screens, top to bottom on small ones. */
export default function Diagram({ layers }) {
  return (
    <ol className="diagram">
      {layers.map((layer, i) => (
        <Fragment key={layer.name}>
          {i > 0 && (
            <li className="edge">
              <span>{layer.via}</span>
            </li>
          )}
          <li className="node">
            <p className="display text-xl leading-tight">{layer.name}</p>
            <p className="mt-2 leading-snug text-muted">{layer.detail}</p>
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
