// Line drawings for the slider. pathLength="1" lets the stylesheet draw each stroke in.
const P = (props) => <path pathLength="1" {...props} />;
const C = (props) => <circle pathLength="1" {...props} />;
const R = (props) => <rect pathLength="1" {...props} />;

const wards = [44, 80, 176, 212];
const Hospital = () => (
  <>
    <P d="M30 162V62H104V26H168V62H242V162" />
    <P className="accent" d="M136 36V60M124 48H148" />
    {wards.flatMap((x, i) =>
      [80, 108].map((y) => <R key={`${x}-${y}`} className={(i + y) % 3 === 0 ? "warm-fill" : "faint"} x={x} y={y} width="18" height="14" rx="1" />),
    )}
    <P d="M118 162V122H154V162M136 122V162" />
    <P className="solid" d="M274 26H378a10 10 0 0 1 10 10V94a10 10 0 0 1-10 10H302L282 122V104H274a10 10 0 0 1-10-10V36a10 10 0 0 1 10-10z" />
    <P d="M282 48H362M282 64H344" />
    <P className="fresh" d="M282 84l7 7 13-15" />
    <P d="M10 162H390" />
  </>
);

const lit = new Set(["1-0", "3-1", "0-2", "2-3"]);
const Office = () => (
  <>
    <P d="M40 162V22H212V162M40 22L126 8 212 22" />
    {[0, 1, 2, 3].flatMap((x) =>
      [0, 1, 2, 3].map((y) => <R key={`${x}-${y}`} className={lit.has(`${x}-${y}`) ? "warm-fill" : "faint"} x={56 + x * 38} y={36 + y * 28} width="26" height="16" rx="1" />),
    )}
    <R className="solid" x="258" y="26" width="76" height="136" rx="11" />
    <P d="M286 36H306" />
    <P className="warm" d="M296 104c-15-20-20-27-20-37a20 20 0 0 1 40 0c0 10-5 17-20 37z" />
    <P className="fresh" d="M287 66l7 7 12-14" />
    <P d="M274 124H318M282 138H310" />
    <P d="M10 162H390" />
  </>
);

const frames = [214, 272, 330];
const Film = () => (
  <>
    <g transform="rotate(-4 90 90)">
      <R x="20" y="26" width="142" height="126" rx="3" />
      <R x="32" y="38" width="118" height="82" />
      <C className="warm-fill" cx="118" cy="64" r="11" />
      <P d="M32 108L66 74 92 102 112 86 150 116" />
    </g>
    <P className="accent" d="M174 88H198M190 80L198 88 190 96" />
    <P d="M208 40H390M208 136H390" />
    <P className="holes" d="M212 49H390M212 127H390" />
    {frames.map((x, i) => (
      <g key={x}>
        <R x={x} y="60" width="50" height="56" rx="2" />
        <C className="warm-fill" cx={x + 14 + i * 11} cy={88 - i * 8} r="6" />
        <P d={`M${x} 106L${x + 16} 92 ${x + 28} 104 ${x + 38} 97 ${x + 50} 109`} />
      </g>
    ))}
  </>
);

const Yacht = () => (
  <>
    <C className="warm-fill" cx="300" cy="116" r="26" />
    <P className="solid" d="M180 122V14Q236 62 246 122Z" />
    <P className="solid" d="M170 122V34Q128 82 116 122Z" />
    <P d="M175 134V8" />
    <P className="solid" d="M92 134H272L254 154H116Z" />
    <P d="M10 154Q30 146 50 154T90 154T130 154T170 154T210 154T250 154T290 154T330 154T370 154" />
    <P className="faint" d="M40 167Q56 161 72 167T104 167M236 167Q252 161 268 167T300 167T332 167" />
    <P className="accent" d="M44 26H96a8 8 0 0 1 8 8V54a8 8 0 0 1-8 8H66L52 74V62H44a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8zM50 40H90M50 50H76" />
  </>
);

const Days = () => (
  <>
    {Array.from({ length: 60 }, (_, i) => (
      <C key={i} className={i < 17 ? "warm-fill" : i === 17 ? "warm" : "faint"} cx={24 + (i % 10) * 23} cy={24 + Math.floor(i / 10) * 25} r="7" />
    ))}
    <P d="M282 34H372a10 10 0 0 1 10 10V96a10 10 0 0 1-10 10H308L290 122V106H282a10 10 0 0 1-10-10V44a10 10 0 0 1 10-10z" />
    <P className="accent" d="M290 58L300 66 290 74M308 76H324" />
    <P className="fresh" d="M338 66l8 8 16-17" />
  </>
);

const drawings = { smh: Hospital, "easy-clean": Office, lifescribe: Film, "yacht-week": Yacht, devmentor: Days };

export default function Drawing({ id, label }) {
  const Shape = drawings[id];
  return (
    <svg viewBox="0 -8 400 184" className="drawing" role="img" aria-label={label}>
      <Shape />
    </svg>
  );
}
