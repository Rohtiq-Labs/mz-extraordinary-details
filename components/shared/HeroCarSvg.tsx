export const HeroCarSvg = (): React.ReactNode => (
  <svg viewBox="0 0 1400 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M40 220 C 90 200, 150 195, 210 196 C 260 160, 340 118, 430 104 C 520 90, 610 88, 690 100 C 760 74, 860 58, 960 66 C 1060 74, 1140 108, 1190 150 C 1240 158, 1290 168, 1330 192 C 1350 200, 1358 210, 1360 220"
      stroke="url(#carGrad)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M40 220 L 1360 220"
      stroke="url(#carGrad)"
      strokeWidth="1.4"
      opacity=".5"
    />
    <circle cx="320" cy="222" r="46" stroke="url(#carGrad)" strokeWidth="2" />
    <circle cx="320" cy="222" r="16" stroke="url(#carGrad)" strokeWidth="1.4" opacity=".7" />
    <circle cx="1080" cy="222" r="46" stroke="url(#carGrad)" strokeWidth="2" />
    <circle cx="1080" cy="222" r="16" stroke="url(#carGrad)" strokeWidth="1.4" opacity=".7" />
    <defs>
      <linearGradient id="carGrad" x1="40" y1="80" x2="1360" y2="220" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#8a8a8a" stopOpacity=".15" />
        <stop offset=".5" stopColor="#E0CC3B" stopOpacity=".5" />
        <stop offset="1" stopColor="#8a8a8a" stopOpacity=".15" />
      </linearGradient>
    </defs>
  </svg>
);
