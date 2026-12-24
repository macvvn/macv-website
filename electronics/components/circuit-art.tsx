// Decorative PCB illustration for the hero. Pure SVG: no image files to source.

const traces = [
  // from the main IC, left side
  "M240 200 H170 L140 170 V110 H110",
  "M240 220 H160 L120 260 V340 H95",
  "M240 240 H180 L150 270 V420",
  // top side
  "M280 180 V120 L320 80 H440",
  "M300 180 V60 H560",
  "M320 180 V140 L350 110 H470 V100",
  // right side
  "M360 210 H430 L460 240 V330",
  "M360 230 H410 L440 260 V300 L470 330",
  "M360 250 H390 L410 270 V440 H560",
  // bottom side
  "M280 300 V370 L250 400 H40",
  "M300 300 V350 L330 380 H420",
  "M320 300 V330 L340 350 H520 L540 330 V200 H600",
]

const vias: [number, number][] = [
  [110, 110], [95, 340], [150, 420], [440, 80], [560, 60], [470, 100], [460, 330],
  [470, 330], [560, 440], [40, 400], [420, 380], [600, 200], [200, 60], [60, 200], [520, 160],
]

export default function CircuitArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 480" className={className} role="img" aria-label="Illustration of a printed circuit board">
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="oklch(0.32 0.014 170)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="600" height="480" fill="oklch(0.2 0.012 170)" />
      <rect width="600" height="480" fill="url(#grid)" />

      <g fill="none" stroke="oklch(0.68 0.13 45)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {traces.map((d, i) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            className="trace"
            style={{ ["--len" as string]: 1, animationDelay: `${i * 90}ms` }}
          />
        ))}
      </g>

      {vias.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="6" fill="oklch(0.68 0.13 45)" />
          <circle cx={x} cy={y} r="2.4" fill="oklch(0.2 0.012 170)" />
        </g>
      ))}

      {/* Main IC */}
      <g>
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} fill="oklch(0.8 0.02 80)">
            <rect x={262 + i * 16} y="170" width="6" height="12" />
            <rect x={262 + i * 16} y="298" width="6" height="12" />
            <rect x="230" y={192 + i * 16} width="12" height="6" />
            <rect x="358" y={192 + i * 16} width="12" height="6" />
          </g>
        ))}
        <rect x="240" y="180" width="120" height="120" fill="oklch(0.14 0.005 60)" />
        <circle cx="256" cy="196" r="4" fill="oklch(0.3 0.005 60)" />
        <text x="300" y="244" textAnchor="middle" fill="oklch(0.6 0.01 80)" fontSize="13" fontFamily="monospace" letterSpacing="2">
          MACV
        </text>
        <text x="300" y="262" textAnchor="middle" fill="oklch(0.45 0.01 80)" fontSize="9" fontFamily="monospace" letterSpacing="1.5">
          EMS-VN
        </text>
      </g>

      {/* Secondary chips */}
      <rect x="60" y="40" width="70" height="36" fill="oklch(0.14 0.005 60)" />
      <rect x="430" y="300" width="90" height="56" fill="oklch(0.14 0.005 60)" />
      <rect x="60" y="250" width="44" height="64" fill="oklch(0.14 0.005 60)" />

      {/* Passives */}
      {[
        [190, 130], [205, 130], [400, 160], [400, 175], [180, 330], [195, 330], [500, 250], [500, 265], [380, 410], [395, 410],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="5" height="8" fill="oklch(0.8 0.02 80)" />
          <rect x={x + 5} y={y} width="8" height="8" fill="oklch(0.55 0.05 60)" />
          <rect x={x + 13} y={y} width="5" height="8" fill="oklch(0.8 0.02 80)" />
        </g>
      ))}

      <text x="22" y="462" fill="oklch(0.5 0.014 170)" fontSize="10" fontFamily="monospace" letterSpacing="2">
        REV A · 4L · FR-4
      </text>
    </svg>
  )
}
