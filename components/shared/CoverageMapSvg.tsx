export const CoverageMapSvg = (): React.ReactNode => (
  <svg viewBox="0 0 500 410" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="mapGlow" cx="50%" cy="50%" r="60%">
        <stop offset="0" stopColor="#161616" />
        <stop offset="1" stopColor="#020202" />
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="500" height="410" rx="6" fill="url(#mapGlow)" />
    <g stroke="rgba(245,247,250,.09)" strokeWidth="1">
      <path d="M40 40 L460 370" />
      <path d="M40 90 L410 370" />
      <path d="M40 150 L340 370" />
      <path d="M40 220 L260 370" />
      <path d="M460 40 L40 300" />
      <path d="M460 100 L110 370" />
      <path d="M460 170 L190 370" />
    </g>
    <g>
      <circle className="pin" cx="220" cy="180" r="4" fill="#E0CC3B" />
      <text x="232" y="184" fill="#ffffff" fontFamily="Space Mono" fontSize="11">
        Dallas
      </text>
      <circle
        className="pin"
        cx="120"
        cy="210"
        r="4"
        fill="#E0CC3B"
        style={{ animationDelay: ".3s" }}
      />
      <text x="132" y="214" fill="#ffffff" fontFamily="Space Mono" fontSize="11">
        Fort Worth
      </text>
      <circle
        className="pin"
        cx="250"
        cy="110"
        r="3.5"
        fill="#E0CC3B"
        style={{ animationDelay: ".6s" }}
      />
      <text x="262" y="114" fill="#999999" fontFamily="Space Mono" fontSize="10">
        Plano
      </text>
      <circle
        className="pin"
        cx="270"
        cy="80"
        r="3.5"
        fill="#E0CC3B"
        style={{ animationDelay: ".9s" }}
      />
      <text x="282" y="84" fill="#999999" fontFamily="Space Mono" fontSize="10">
        Frisco
      </text>
      <circle
        className="pin"
        cx="150"
        cy="140"
        r="3.5"
        fill="#E0CC3B"
        style={{ animationDelay: "1.2s" }}
      />
      <text x="162" y="144" fill="#999999" fontFamily="Space Mono" fontSize="10">
        Southlake
      </text>
      <circle
        className="pin"
        cx="230"
        cy="260"
        r="3.5"
        fill="#E0CC3B"
        style={{ animationDelay: "1.5s" }}
      />
      <text x="242" y="264" fill="#999999" fontFamily="Space Mono" fontSize="10">
        Arlington
      </text>
    </g>
  </svg>
);
