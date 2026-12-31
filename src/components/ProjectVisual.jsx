import { SharedList } from "./Illustrations.jsx";
import Phone from "./Phone.jsx";

const illustrations = { "asaan-kharidari": SharedList };

/** Three tilted frames, the first one in front. They float, spread on hover, and the one under the pointer comes forward. */
function Fan({ screens, alt, id, ...frame }) {
  return (
    <div role="img" aria-label={alt} className={`fan fan-${id}`}>
      {screens.map((screen, i) => (
        <div key={screen} className="fan-card" style={{ "--i": [0, -1, 1][i] }}>
          <div className="fan-float">
            <Phone screens={[screen]} alt="" {...frame} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProjectVisual({ study }) {
  const Illustration = illustrations[study.slug];
  if (Illustration) return <Illustration />;
  if (study.phones) return <Fan id={study.slug} screens={study.phones} alt={study.screensAlt} />;
  if (study.screens) return <Fan id={study.slug} screens={study.screens} alt={study.screensAlt} className="wide" />;
  return (
    <Fan
      id={study.slug}
      screens={study.posters.map((p) => `${p.src}-800`)}
      alt={`${study.name} store artwork: ${study.posters.map((p) => p.alt).join("; ")}`}
      folder="posters"
      className="poster"
    />
  );
}
