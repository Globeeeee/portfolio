import { useSeen } from "../hooks/useSeen.js";

const Tick = () => (
  <svg viewBox="0 0 28 28" className="tick" aria-hidden="true">
    <rect x="2" y="2" width="24" height="24" rx="5" fill="none" stroke="currentColor" strokeWidth="2" opacity=".45" />
    <path pathLength="1" d="M7 15l5 5L22 7" fill="none" stroke="var(--fresh)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const stationery = [
  ["Notebook", "کاپی"],
  ["Pencil", "پنسل"],
  ["Pen", "قلم"],
  ["Eraser", "ربڑ"],
  ["Ruler", "پیمانہ"],
];

/** Asaan Kharidari: one shared list in two languages, ticked together. */
export function SharedList() {
  return (
    <figure>
      <div
        {...useSeen()}
        role="img"
        aria-label="Illustration of one stationery list shared in English and Urdu, with items ticked on both sides"
        className="plate lists"
      >
        <div>
          <p className="display text-2xl">Stationery</p>
          <ul>
            {stationery.map(([en], i) => (
              <li key={en} style={{ "--i": i * 1.4 }}>
                <Tick />
                <span>{en}</span>
              </li>
            ))}
          </ul>
        </div>
        <div lang="ur" dir="rtl">
          <p className="urdu text-xl">اسٹیشنری</p>
          <ul>
            {stationery.map(([, ur], i) => (
              <li key={ur} style={{ "--i": i * 1.4 + 0.7 }}>
                <Tick />
                <span className="urdu">{ur}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption>Illustration. Asaan Kharidari isn't public yet.</figcaption>
    </figure>
  );
}

/** EV-Go: a ride drawn across a street map. */
export function Ride() {
  return (
    <svg {...useSeen()} viewBox="0 0 600 420" className="ride" role="img" aria-label="Illustration of a scooter route across a city map" preserveAspectRatio="xMidYMid slice">
      <g stroke="currentColor" strokeWidth="14" opacity=".14" fill="none">
        <path d="M-20 90 620 40M-20 210 620 190M-20 340 620 350M90-20 60 440M230-20 250 440M400-20 380 440M530-20 560 440" />
      </g>
      <path className="route" pathLength="1" d="M72 342 66 216 242 202 246 72 392 58 386 196 548 192" />
      <circle cx="72" cy="342" r="13" fill="currentColor" />
      <g className="pin">
        <path d="M548 192c-26-34-34-46-34-62a34 34 0 0 1 68 0c0 16-8 28-34 62z" fill="var(--accent)" />
        <circle cx="548" cy="130" r="12" fill="var(--canvas)" />
      </g>
    </svg>
  );
}
