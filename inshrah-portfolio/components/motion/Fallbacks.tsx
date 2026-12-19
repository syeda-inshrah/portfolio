/** Static stand-ins for the WebGL scenes. Same composition, no motion. */

export function HeroSlabsFallback() {
  return (
    <svg className="scene-fallback" viewBox="0 0 600 700" preserveAspectRatio="xMidYMid meet">
      <g fill="#791D22" stroke="#b8474c" strokeWidth="1.5">
        <path d="M150 690 V250 A150 150 0 0 1 450 250 V690 Z" opacity="0.18" transform="translate(30 -30) rotate(-2 300 400)" fill="none" strokeWidth="14" />
        <path d="M170 660 V270 A130 130 0 0 1 430 270 V660 Z" opacity="0.55" />
        <rect x="70" y="250" width="70" height="420" opacity="0.45" fill="#531216" transform="rotate(-6 105 460)" />
        <path d="M470 430 L540 600 L460 650 Z" opacity="0.45" />
        <path d="M120 120 L175 95 L190 150 L135 170 Z" opacity="0.28" fill="#b8474c" />
      </g>
    </svg>
  );
}

const PANEL: [number, number][] = [
  [100, 100], [165, 62], [40, 52], [48, 150], [158, 150], [104, 22], [108, 182],
];
const PANEL_E: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 5], [2, 5], [3, 6], [4, 6], [1, 4], [2, 3],
];

export function HeroNeuralFallback() {
  return (
    <svg className="scene-fallback" viewBox="0 0 200 200">
      <g stroke="#791D22" strokeOpacity="0.45" strokeWidth="1.2">
        {PANEL_E.map(([a, b], i) => (
          <line key={i} x1={PANEL[a][0]} y1={PANEL[a][1]} x2={PANEL[b][0]} y2={PANEL[b][1]} />
        ))}
      </g>
      {PANEL.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 0 ? 9 : 5} fill={i === 0 ? "#791D22" : "#531216"} />
      ))}
    </svg>
  );
}

export function NetworkFallback({ selected = 0 }: { selected?: number }) {
  // Octahedron anchors projected flat, plus a ring of quiet nodes.
  const anchors: [number, number][] = [
    [200, 50], [345, 175], [250, 245], [55, 175], [150, 130], [200, 350],
  ];
  const ring = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const r = 140 + (i % 3) * 12;
    // Rounded so server and client render identical attribute strings.
    return [Math.round(200 + Math.cos(a) * r), Math.round(200 + Math.sin(a) * r * 0.92)] as [number, number];
  });
  return (
    <svg className="scene-fallback" viewBox="0 0 400 400">
      <circle cx="200" cy="200" r="150" fill="none" stroke="#F5EFE5" strokeOpacity="0.12" />
      <ellipse cx="200" cy="200" rx="150" ry="52" fill="none" stroke="#F5EFE5" strokeOpacity="0.1" />
      <g stroke="#c4474e" strokeOpacity="0.35">
        {anchors.map(([x, y], i) => (
          <line key={i} x1="200" y1="200" x2={x} y2={y} strokeOpacity={i === selected ? 0.9 : 0.3} />
        ))}
      </g>
      {ring.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" fill="#F5EFE5" fillOpacity="0.6" />
      ))}
      <circle cx="200" cy="200" r="8" fill="#791D22" />
      {anchors.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === selected ? 10 : 6} fill={i === selected ? "#e2676d" : "#9b2d33"} />
      ))}
    </svg>
  );
}
