// Illustrations, drawn as SVG: the cover scene and one small scene per day.
// Everything here is original art for this trip. Numbers are deterministic so every build is identical.
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const f = (n) => Math.round(n * 10) / 10;

function stars(n, w, h) {
  seed = 7; let s = '';
  for (let i = 0; i < n; i++) {
    const x = f(rnd() * w), y = f(rnd() * h), r = f(0.6 + rnd() * 1.5), o = f(0.35 + rnd() * 0.6);
    s += `<circle cx="${x}" cy="${y}" r="${r}" opacity="${o}"/>`;
  }
  return `<g fill="#fff">${s}</g>`;
}

// a palm: curved trunk from (x, base) up to a crown, with drooping fronds
function palm(x, base, height, lean, scale, lights) {
  const cx = x + lean, cy = base - height, w = 9 * scale;
  let s = `<path d="M${f(x - w)} ${base} Q${f(x + lean * 0.2 - w)} ${f(base - height * 0.55)} ${f(cx - w * 0.45)} ${f(cy)} L${f(cx + w * 0.45)} ${f(cy)} Q${f(x + lean * 0.2 + w)} ${f(base - height * 0.55)} ${f(x + w)} ${base}Z"/>`;
  const fr = [[-168, 150], [-140, 165], [-112, 150], [-84, 135], [-58, 150], [-30, 165], [-8, 150], [14, 120], [-190, 120]];
  fr.forEach(([deg, len]) => {
    const a = deg * Math.PI / 180, L = len * scale;
    const tx = cx + Math.cos(a) * L, ty = cy + Math.sin(a) * L * 0.72 + L * 0.38;
    const mx = cx + Math.cos(a) * L * 0.55, my = cy + Math.sin(a) * L * 0.9 - L * 0.12;
    s += `<path d="M${f(cx)} ${f(cy)} Q${f(mx)} ${f(my - 14 * scale)} ${f(tx)} ${f(ty)} Q${f(mx)} ${f(my + 12 * scale)} ${f(cx)} ${f(cy + 5 * scale)}Z"/>`;
  });
  let g = `<g fill="#070b18">${s}</g>`;
  if (lights) {
    const cols = ['#ffd27a', '#ff7a6b', '#8fe3b0', '#ffd27a', '#9cc3ff'];
    let d = '';
    for (let i = 0; i < 9; i++) {
      const t = 0.12 + i * 0.095, px = x + lean * t * t + (i % 2 ? w * 0.8 : -w * 0.8) * (1 - t * 0.5), py = base - height * t;
      d += `<circle cx="${f(px)}" cy="${f(py)}" r="${f(3.2 * scale)}" fill="${cols[i % cols.length]}"/>`;
    }
    g += `<g>${d}</g>`;
  }
  return g;
}

function van(x, y, s) {
  // a small van heading right, a Christmas tree tied on the roof
  return `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M34 -4 Q70 2 116 0 L118 6 L32 6Z" fill="#ffe6a8" opacity=".5"/>
<path d="M0 0v-15q0-7 7-7h17l9 9h3q4 0 4 4v9z" fill="#070b18"/>
<path d="M19 -19h5l6 6h-11z" fill="#ffd98a" opacity=".9"/><path d="M5 -19h10v6h-10z" fill="#ffd98a" opacity=".55"/>
<circle cx="9" cy="1" r="4.2" fill="#070b18"/><circle cx="30" cy="1" r="4.2" fill="#070b18"/>
<path d="M4 -22l20 -5 -1 5z M24 -27l-9 -3 1 5z" fill="#123524"/><circle cx="24.5" cy="-27.5" r="1.6" fill="#ffd27a"/>
<circle cx="39.5" cy="-6" r="1.8" fill="#fff3c9"/>
</g>`;
}

const defsSky = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;

exports.cover = function () {
  const W = 1200, H = 620, hz = 334, sx = 700;
  let streaks = '';
  seed = 11;
  for (let i = 0; i < 29; i++) {
    const y = hz + 8 + i * 9.6, half = 24 + i * 4.6 + rnd() * 24, x = sx + (rnd() - 0.5) * 22;
    streaks += `<rect x="${f(x - half)}" y="${f(y)}" width="${f(half * 2)}" height="${f(2 + i * 0.12)}" rx="1.5" opacity="${f(0.36 - i * 0.009)}"/>`;
  }
  let piers = '';
  for (let x = 222; x <= 1200; x += 58) piers += `<rect x="${x}" y="${hz - 24}" width="5" height="28"/>`;
  return `<svg class="scene" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>${defsSky('cs', [[0, '#080d22'], [0.38, '#141a45'], [0.62, '#43295f'], [0.8, '#9c4553'], [0.93, '#e58a4d'], [1, '#f6bf6e']])}
${defsSky('cw', [[0, '#3a2a55'], [0.25, '#1c1e44'], [1, '#080c1c']])}
<radialGradient id="cg" cx="${sx}" cy="${hz}" r="330" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd68a" stop-opacity=".95"/><stop offset=".35" stop-color="#ff9c5a" stop-opacity=".45"/><stop offset="1" stop-color="#ff9c5a" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${hz}" fill="url(#cs)"/>
${stars(90, W, 300)}
<path d="M455 58a34 34 0 1 0 30 50a27 27 0 1 1 -30 -50z" fill="#fff4d6"/>
<rect width="${W}" height="${hz}" fill="url(#cg)"/>
<circle cx="${sx}" cy="${hz + 6}" r="34" fill="#ffe2a0"/>
<path d="M0 ${hz} L0 ${hz - 12} Q60 ${hz - 20} 120 ${hz - 14} T250 ${hz - 16} Q300 ${hz - 24} 360 ${hz - 12} L420 ${hz}Z M880 ${hz} Q930 ${hz - 18} 990 ${hz - 12} T1110 ${hz - 18} Q1160 ${hz - 24} 1200 ${hz - 16} L1200 ${hz}Z" fill="#0b1024"/>
<rect y="${hz}" width="${W}" height="${H - hz}" fill="url(#cw)"/>
<g fill="#ffcf85">${streaks}</g>
<g fill="#070b18"><path d="M200 ${hz - 20} Q700 ${hz - 52} 1200 ${hz - 32} L1200 ${hz - 24} Q700 ${hz - 43} 200 ${hz - 12}Z"/>${piers}</g>
${van(498, hz - 41, 1.25)}
${palm(852, 640, 470, -66, 1.05, true)}
${palm(1085, 640, 300, 40, 0.95, false)}
${palm(150, 640, 330, 55, 1.0, false)}
</svg>`;
};

// day openers, 800 x 420, used as <img src="data:...">
function scene(kind) {
  const W = 800, H = 420;
  let body = '';
  if (kind === 'night') {
    body = `<defs>${defsSky('s', [[0, '#060a1c'], [0.7, '#131a40'], [1, '#2a2552']])}</defs><rect width="${W}" height="${H}" fill="url(#s)"/>${stars(70, W, 250)}
<path d="M0 262 Q90 236 160 250 T330 244 Q420 232 520 248 T700 240 L800 250V420H0Z" fill="#080c1a"/>
<path d="M330 420 L392 262 L408 262 L470 420Z" fill="#141a2e"/>
<g fill="#f2d48a">${[0, 1, 2, 3, 4].map((i) => `<path d="M${f(399 - 1 - i * 1.6)} ${270 + i * 30} h${f(2 + i * 3.2)} l${f(1 + i * 0.8)} ${14 + i * 2} h-${f(4 + i * 4.8)}z"/>`).join('')}</g>
<circle cx="400" cy="258" r="46" fill="#ffd98a" opacity=".12"/><circle cx="393" cy="259" r="3" fill="#fff3c9"/><circle cx="407" cy="259" r="3" fill="#fff3c9"/>
<path d="M600 70a26 26 0 1 0 23 38a21 21 0 1 1 -23 -38z" fill="#fff4d6"/>`;
  } else if (kind === 'dawn') {
    let pines = '';
    seed = 5;
    for (let x = -10; x < 820; x += 34) { const h = 60 + rnd() * 70; pines += `<path d="M${x} 300 l17 -${f(h)} l17 ${f(h)}z"/>`; }
    body = `<defs>${defsSky('s', [[0, '#1a2150'], [0.45, '#6a3c72'], [0.75, '#e0785a'], [1, '#ffd08a']])}</defs><rect width="${W}" height="${H}" fill="url(#s)"/>
<circle cx="520" cy="300" r="70" fill="#ffe7ad"/><circle cx="520" cy="300" r="150" fill="#ffd08a" opacity=".22"/>
<g fill="#111a2c">${pines}</g><rect y="296" width="${W}" height="124" fill="#0e1526"/>
<path d="M250 420 L384 300 L416 300 L550 420Z" fill="#1b2338"/>
<g fill="#f2d48a">${[0, 1, 2].map((i) => `<path d="M${f(398 - i * 3)} ${312 + i * 34} h${f(4 + i * 6)} l${f(2 + i * 2)} 18 h-${f(8 + i * 10)}z"/>`).join('')}</g>`;
  } else if (kind === 'fireworks') {
    const burst = (cx, cy, r, col) => { let s = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; s += `<path d="M${f(cx + Math.cos(a) * r * 0.25)} ${f(cy + Math.sin(a) * r * 0.25)} L${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${f(cx + Math.cos(a) * r * 1.12)}" cy="${f(cy + Math.sin(a) * r * 1.12)}" r="2.4" fill="${col}"/>`; } return s; };
    let trees = '';
    seed = 9;
    for (let x = -20; x < 830; x += 46) { const r = 30 + rnd() * 24; trees += `<circle cx="${x}" cy="${f(318 - r * 0.3)}" r="${f(r)}"/>`; }
    body = `<defs>${defsSky('s', [[0, '#070b20'], [0.7, '#1a1f4c'], [1, '#3a2a5c']])}</defs><rect width="${W}" height="${H}" fill="url(#s)"/>${stars(50, W, 220)}
${burst(250, 120, 78, '#ffd27a')}${burst(520, 92, 62, '#ff8f7a')}${burst(640, 170, 48, '#9cc3ff')}${burst(390, 190, 40, '#8fe3b0')}
<g fill="#080c1a">${trees}</g><rect y="318" width="${W}" height="102" fill="#0b1024"/>`;
  } else if (kind === 'shore') {
    body = `<defs>${defsSky('s', [[0, '#2f86c9'], [1, '#bfe4f2']])}${defsSky('w', [[0, '#2fb7b0'], [1, '#1c7fa6']])}</defs><rect width="${W}" height="232" fill="url(#s)"/>
<circle cx="610" cy="86" r="42" fill="#fff3c4"/><g fill="#fff" opacity=".88"><ellipse cx="170" cy="80" rx="70" ry="16"/><ellipse cx="225" cy="66" rx="48" ry="14"/><ellipse cx="450" cy="132" rx="60" ry="12"/></g>
<rect y="230" width="${W}" height="92" fill="url(#w)"/><path d="M0 300 Q200 284 400 300 T800 292 V420 H0Z" fill="#f1dfb5"/><path d="M0 300 Q200 284 400 300 T800 292" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>
<g transform="translate(250 336)"><path d="M0 0 L-6 -118" stroke="#5b4630" stroke-width="5"/><path d="M-96 -92 Q-6 -178 84 -100 Q-6 -124 -96 -92Z" fill="#e4572e"/><path d="M-50 -112 Q-6 -162 36 -117 Q-6 -129 -50 -112Z" fill="#fff3e0"/></g>
${palm(668, 440, 300, -40, 0.9, false)}`;
  } else if (kind === 'road') {
    body = `<defs>${defsSky('s', [[0, '#3c8fd0'], [1, '#cfe9f5']])}</defs><rect width="${W}" height="${H}" fill="url(#s)"/>
<g fill="#fff" opacity=".9"><ellipse cx="150" cy="90" rx="80" ry="18"/><ellipse cx="210" cy="74" rx="52" ry="16"/><ellipse cx="610" cy="120" rx="90" ry="18"/><ellipse cx="560" cy="104" rx="50" ry="15"/></g>
<path d="M0 262 Q120 232 240 250 T480 240 Q620 226 800 252 V420 H0Z" fill="#2f6b4a"/><path d="M0 290 Q200 270 400 284 T800 276 V420 H0Z" fill="#3f8a5c"/>
<path d="M300 420 L388 262 L412 262 L500 420Z" fill="#3a3f4b"/>
<g fill="#f4e7b0">${[0, 1, 2, 3, 4].map((i) => `<path d="M${f(399 - 1 - i * 1.6)} ${270 + i * 30} h${f(2 + i * 3.2)} l${f(1 + i * 0.8)} ${14 + i * 2} h-${f(4 + i * 4.8)}z"/>`).join('')}</g>`;
  } else if (kind === 'home') {
    body = `<defs>${defsSky('s', [[0, '#0d1533'], [0.7, '#27305e'], [1, '#56507a']])}</defs><rect width="${W}" height="${H}" fill="url(#s)"/>${stars(80, W, 300)}
<path d="M0 300 Q200 276 400 292 T800 284 V420 H0Z" fill="#dfe7f2"/><path d="M0 334 Q220 312 440 328 T800 320 V420 H0Z" fill="#c9d4e6"/>
<g fill="#0f1a2c"><path d="M110 302 l34 -122 l34 122z"/><path d="M186 308 l26 -92 l26 92z"/><path d="M672 298 l30 -106 l30 106z"/></g>
<g transform="translate(450 192)"><path d="M0 104 V46 L64 0 L128 46 V104Z" fill="#141a2e"/><rect x="18" y="58" width="28" height="26" fill="#ffd98a"/><rect x="82" y="58" width="28" height="26" fill="#ffd98a"/><rect x="54" y="68" width="20" height="36" fill="#0b1024"/><path d="M-8 48 L64 -4 L136 48" fill="none" stroke="#eef3fa" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  } else {
    body = `<defs>${defsSky('s', [[0, '#1b2a5e'], [0.5, '#7a4a78'], [0.8, '#f08a5a'], [1, '#ffd58f']])}${defsSky('w', [[0, '#5a4a78'], [1, '#141a3a']])}</defs><rect width="${W}" height="262" fill="url(#s)"/>
<circle cx="300" cy="262" r="56" fill="#ffe9b0"/><rect y="262" width="${W}" height="98" fill="url(#w)"/>
<g fill="#ffd58f" opacity=".7"><rect x="250" y="274" width="100" height="3" rx="1.5"/><rect x="232" y="290" width="136" height="3" rx="1.5"/><rect x="262" y="308" width="76" height="3" rx="1.5"/></g>
<path d="M0 352 Q200 330 420 348 T800 336 V420 H0Z" fill="#e9d3a6"/><path d="M0 372 Q240 352 480 370 T800 360 V420 H0Z" fill="#d8bd8c"/>
${palm(640, 430, 300, -50, 0.95, false)}${palm(725, 430, 220, 30, 0.75, false)}`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
}
exports.dayImage = (kind) => 'data:image/svg+xml,' + encodeURIComponent(scene(kind)).replace(/'/g, '%27');
