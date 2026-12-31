const stroke = {
  viewBox: "0 0 24 24",
  width: 18,
  height: 18,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const ArrowRight = () => (
  <svg {...stroke}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowLeft = () => (
  <svg {...stroke}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const External = () => (
  <svg {...stroke} width={14} height={14}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const Sun = (props) => (
  <svg {...stroke} {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const Moon = (props) => (
  <svg {...stroke} {...props}>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.500 10.500z" />
  </svg>
);

export const Menu = () => (
  <svg {...stroke} width={22} height={22}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

export const Close = () => (
  <svg {...stroke} width={22} height={22}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const Pause = () => (
  <svg {...stroke}>
    <path d="M9 6v12M15 6v12" />
  </svg>
);

export const Play = () => (
  <svg {...stroke}>
    <path d="M8 5.500v13l10.500-6.500z" />
  </svg>
);
