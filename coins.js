/* Last Round — SVG coin renderer.
   One shared coin template; per-trade emblem + arc text swapped in.
   All gradients get per-instance IDs so multiple coins can coexist on one page. */

const TRADES = [
  {
    id: 'electrician',
    label: 'Electrician',
    arcTop: 'MASTER ELECTRICIAN',
    price: 99.99,
    emblem: `
      <path d="M14 -62 L-26 6 L-4 6 L-14 62 L30 -14 L6 -14 Z"
        fill="url(#EMBLEM)" stroke="rgba(60,40,10,.55)" stroke-width="2.5" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'lineman',
    label: 'Lineman',
    arcTop: 'JOURNEYMAN LINEMAN',
    price: 99.99,
    emblem: `
      <g stroke="url(#EMBLEM)" stroke-width="7" stroke-linecap="round" fill="none">
        <line x1="0" y1="-60" x2="0" y2="62"/>
        <line x1="-40" y1="-44" x2="40" y2="-44"/>
        <line x1="-28" y1="-20" x2="28" y2="-20"/>
        <line x1="-40" y1="-38" x2="-30" y2="-50"/>
        <line x1="40" y1="-38" x2="30" y2="-50"/>
      </g>
      <g fill="url(#EMBLEM)">
        <circle cx="-32" cy="-52" r="5"/>
        <circle cx="32" cy="-52" r="5"/>
        <circle cx="0" cy="-68" r="5"/>
      </g>
    `,
  },
  {
    id: 'nurse',
    label: 'Nurse',
    arcTop: 'REGISTERED NURSE',
    price: 99.99,
    emblem: `
      <path d="M-14 -58 L14 -58 L14 -26 L46 -26 L46 2 L14 2 L14 34 L-14 34 L-14 2 L-46 2 L-46 -26 L-14 -26 Z"
        fill="url(#EMBLEM)" stroke="rgba(60,40,10,.55)" stroke-width="2.5" stroke-linejoin="round"/>
      <polyline points="-46,52 -18,52 -8,36 4,64 12,52 46,52"
        fill="none" stroke="url(#EMBLEM)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'welder',
    label: 'Welder',
    arcTop: 'CERTIFIED WELDER',
    price: 99.99,
    emblem: `
      <path d="M-38 -54 L38 -54 Q46 -54 46 -46 L46 18 Q46 40 24 46 L-24 46 Q-46 40 -46 18 L-46 -46 Q-46 -54 -38 -54 Z"
        fill="url(#EMBLEM)" stroke="rgba(60,40,10,.55)" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="-30" y="-18" width="60" height="16" rx="6" fill="rgba(46,32,8,.78)"/>
      <g stroke="url(#EMBLEM)" stroke-width="4" stroke-linecap="round">
        <line x1="-12" y1="58" x2="-20" y2="70"/>
        <line x1="0" y1="60" x2="0" y2="74"/>
        <line x1="12" y1="58" x2="20" y2="70"/>
      </g>
    `,
  },
];

let coinUid = 0;

/* Render a coin SVG. opts: {trade, name, years, size} */
function renderCoin(slotEl, opts) {
  const trade = TRADES.find(t => t.id === opts.trade) || TRADES[0];
  const uid = 'c' + (++coinUid);
  const name = (opts.name || 'YOUR NAME HERE').toUpperCase();
  const years = opts.years || '1994–2026';
  const emblem = trade.emblem.replace(/url\(#EMBLEM\)/g, `url(#${uid}-emblem)`);

  slotEl.innerHTML = `
<svg viewBox="0 0 440 440" role="img" aria-label="${trade.label} retirement coin engraved ${name}, ${years}">
  <defs>
    <linearGradient id="${uid}-rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e9cf8b"/>
      <stop offset=".28" stop-color="#b8934a"/>
      <stop offset=".55" stop-color="#8a6a2e"/>
      <stop offset=".78" stop-color="#c9a55c"/>
      <stop offset="1" stop-color="#f0d99a"/>
    </linearGradient>
    <radialGradient id="${uid}-face" cx=".38" cy=".32" r=".95">
      <stop offset="0" stop-color="#f3dfa4"/>
      <stop offset=".45" stop-color="#d9b566"/>
      <stop offset=".8" stop-color="#b08c42"/>
      <stop offset="1" stop-color="#96742f"/>
    </radialGradient>
    <linearGradient id="${uid}-emblem" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fdf3cf"/>
      <stop offset=".5" stop-color="#eccf88"/>
      <stop offset="1" stop-color="#c49c4d"/>
    </linearGradient>
    <radialGradient id="${uid}-sheen" cx=".3" cy=".2" r=".7">
      <stop offset="0" stop-color="rgba(255,250,230,.55)"/>
      <stop offset=".5" stop-color="rgba(255,250,230,.08)"/>
      <stop offset="1" stop-color="rgba(255,250,230,0)"/>
    </radialGradient>
    <path id="${uid}-arcTop" d="M 55 220 A 165 165 0 0 1 385 220" fill="none"/>
    <path id="${uid}-arcBot" d="M 55 220 A 165 165 0 0 0 385 220" fill="none"/>
  </defs>

  <!-- drop shadow -->
  <ellipse cx="220" cy="418" rx="150" ry="14" fill="rgba(52,38,14,.18)"/>

  <!-- reeded rim -->
  <circle cx="220" cy="220" r="205" fill="url(#${uid}-rim)"/>
  <circle cx="220" cy="220" r="205" fill="none" stroke="rgba(70,50,15,.5)" stroke-width="3"/>
  <circle cx="220" cy="220" r="199" fill="none" stroke="rgba(60,42,12,.55)" stroke-width="7"
    stroke-dasharray="3 5"/>

  <!-- face -->
  <circle cx="220" cy="220" r="188" fill="url(#${uid}-face)"/>
  <circle cx="220" cy="220" r="188" fill="none" stroke="rgba(255,244,208,.6)" stroke-width="1.5"/>

  <!-- inner ring separating legend from center -->
  <circle cx="220" cy="220" r="146" fill="none" stroke="rgba(78,56,18,.45)" stroke-width="2.5"/>
  <circle cx="220" cy="220" r="141" fill="none" stroke="rgba(255,244,208,.5)" stroke-width="1"/>

  <!-- arc legends (in the band between inner ring and rim) -->
  <text class="coin-arc" font-size="21" letter-spacing="2.5" fill="#4a3410">
    <textPath href="#${uid}-arcTop" startOffset="50%" text-anchor="middle">${trade.arcTop}</textPath>
  </text>
  <text class="coin-arc" font-size="19" letter-spacing="3" fill="#4a3410">
    <textPath href="#${uid}-arcBot" startOffset="50%" text-anchor="middle">★ LAST ROUND ★</textPath>
  </text>

  <!-- trade emblem (upper half of inner circle) -->
  <g transform="translate(220 168) scale(.82)">${emblem}</g>

  <!-- engraved name & years (lower half of inner circle) -->
  <g text-anchor="middle">
    <rect x="130" y="248" width="180" height="2" fill="rgba(78,56,18,.4)"/>
    <text x="220" y="285" class="coin-engrave" font-size="${name.length > 12 ? 22 : 26}"
      letter-spacing="2" fill="#3d2b0c">${name}</text>
    <text x="220" y="316" class="coin-engrave" font-size="19" letter-spacing="2.5"
      fill="#4a3410">${years}</text>
  </g>

  <!-- sheen -->
  <circle cx="220" cy="220" r="188" fill="url(#${uid}-sheen)"/>
</svg>`;
}

