// Maps for the Map screen, drawn as SVG at build time.
// Route maps use state outlines from the US Census Bureau (via the us-atlas package).
// The Magic Kingdom and resort maps are drawn from OpenStreetMap data (c) OpenStreetMap contributors, ODbL.
// src/geo/*.json are made by the scripts noted in the README. Pins and times here mirror src/trip.js.
const fs = require('fs');
const path = require('path');
const G = (n) => JSON.parse(fs.readFileSync(path.join(__dirname, 'geo', n + '.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
const f = (n) => Math.round(n * 10) / 10;
const W = 400;

const pinSvg = (x, y, n, star) => `<g class="pin${star ? ' gold' : ''}"><circle cx="${x}" cy="${y}" r="${String(n).length > 1 ? 8 : 7.5}"/><text x="${x}" y="${f(y + 3.1)}">${esc(n)}</text></g>`;
const legend = (pins) => '<ol class="fx-legend">' + pins.filter((p) => p.name).map((p) => `<li><span class="fx-n">${esc(p.n)}</span><div><b>${esc(p.name)}</b>${p.sub ? `<small>${esc(p.sub)}</small>` : ''}</div></li>`).join('') + '</ol>';

// ---------- route maps ----------
const LBL = { IL: [-89.3, 40.1], IN: [-86.1, 39.4], KY: [-84.9, 37.6], TN: [-87.6, 35.75], GA: [-83.1, 32.2], FL: [-81.55, 27.6], AL: [-86.8, 32.8], OH: [-82.8, 40.3], WI: [-89.8, 42.75], MI: [-85.0, 42.5], SC: [-80.9, 33.9], NC: [-80.0, 35.5], MS: [-89.7, 32.7], MO: [-91.0, 38.3] };
function routeMap(o) {
  const my = (lat) => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * 180 / Math.PI;
  const [w, s, e, n] = o.bbox, k = W / (e - w), H = Math.round((my(n) - my(s)) * k);
  const X = (lon) => f((lon - w) * k), Y = (lat) => f((my(n) - my(lat)) * k);
  const ring = (a) => { let d = ''; for (let i = 0; i < a.length; i += 2) d += (i ? 'L' : 'M') + X(a[i]) + ' ' + Y(a[i + 1]); return d + 'Z'; };
  let land = '', on = '';
  for (const st of G('states')) {
    const d = st.rings.map(ring).join('');
    if (o.on.includes(st.id)) on += d; else land += d;
  }
  const labels = Object.keys(LBL).filter((id) => LBL[id][0] > w + 0.4 && LBL[id][0] < e - 0.4 && LBL[id][1] > s + 0.3 && LBL[id][1] < n - 0.3)
    .map((id) => `<text class="st${o.on.includes(id) ? ' on' : ''}" x="${X(LBL[id][0])}" y="${Y(LBL[id][1])}">${id}</text>`).join('');
  const line = (pts) => pts.map((q, i) => (i ? 'L' : 'M') + X(q[0]) + ' ' + Y(q[1])).join('');
  const lines = (o.lines || []).map((l) => `<path class="rt${l.back ? ' back' : ''}" d="${line(l.pts)}"/>`).join('');
  const pins = o.pins.map((p) => {
    const x = X(p.at[0]), y = Y(p.at[1]), left = p.side === 'l';
    const tag = p.tag ? `<text class="tag" x="${f(x + (left ? -11 : 11))}" y="${f(y + 3)}"${left ? ' text-anchor="end"' : ''}>${esc(p.tag)}</text>` : '';
    return (p.n ? pinSvg(x, y, p.n, p.star) : `<circle class="dot" cx="${x}" cy="${y}" r="3.2"/>`) + tag;
  }).join('');
  return `<svg class="fx-map sea" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label)}"><path class="land" d="${land}"/><path class="land on" d="${on}"/>${labels}${lines}${pins}</svg>`;
}

// places along the way: [longitude, latitude]
const BAR = [-88.136, 42.154], FJ = [-86.473, 40.032], SG = [-86.212, 37.040], AD = [-84.917, 34.441], FV = [-83.740, 32.584], LOVES = [-82.598, 30.003], PILOT = [-82.095, 28.874], POR = [-81.537, 28.386], PC = [-82.051, 27.017], MARCO = [-81.72, 25.94];
const NORTH = [BAR, [-87.90, 41.98], [-87.72, 41.62], [-87.33, 41.57], [-87.18, 40.95], [-86.87, 40.42], FJ, [-86.16, 39.77], [-85.92, 39.2], [-85.76, 38.26], [-85.86, 37.69], SG];
const MID = [SG, [-86.45, 36.97], [-86.78, 36.16], [-86.39, 35.85], [-85.84, 35.24], [-85.31, 35.05], [-84.97, 34.77], AD, [-84.39, 33.75], [-83.80, 32.95], FV, [-83.51, 31.45], [-83.32, 30.83], [-82.69, 30.18], LOVES, [-82.40, 29.65], [-82.18, 29.19], PILOT];
const TO_POR = [PILOT, [-81.90, 28.70], [-81.62, 28.54], [-81.46, 28.47], POR];
const POR_MARCO = [POR, [-81.95, 28.04], [-82.33, 27.96], [-82.40, 27.44], [-82.41, 27.25], [-82.33, 27.08], PC, [-81.80, 26.60], [-81.72, 26.19], [-81.687, 26.153], MARCO];
const PILOT_TAMPA = [PILOT, [-82.19, 28.55], [-82.33, 28.23], [-82.33, 27.96]];
const rev = (a) => a.slice().reverse();
const HOME_SOUTH = rev(POR_MARCO.slice(2)).concat(rev(PILOT_TAMPA).slice(1));      // Marco Island up to Wildwood
const UPPER = [-91, 36.3, -82.5, 42.8];

exports.overview = () => routeMap({
  label: 'The whole route, Barrington to Marco Island', bbox: [-93, 25.2, -77, 42.9], on: ['IL', 'IN', 'KY', 'TN', 'GA', 'FL'],
  lines: [{ pts: NORTH.concat(MID.slice(1), TO_POR.slice(1), POR_MARCO.slice(1)) }, { pts: HOME_SOUTH, back: true }],
  pins: [{ at: BAR, n: '★', star: true, tag: 'Barrington' }, { at: FJ, tag: 'Lebanon' }, { at: SG, tag: 'Smiths Grove', side: 'l' }, { at: [-85.31, 35.05], tag: 'Chattanooga' }, { at: AD, tag: 'Adairsville', side: 'l' }, { at: FV, tag: 'Fort Valley' }, { at: LOVES, tag: 'Lake City' }, { at: PILOT, tag: 'Wildwood', side: 'l' }, { at: POR, n: '★', star: true, tag: 'Disney' }, { at: MARCO, n: '★', star: true, tag: 'Marco Island' }]
});

// ---------- local maps from OpenStreetMap ----------
function localMap(name, o) {
  const d = G(name), c = o.crop || [0, 0, d.w, d.h], k = W / (c[2] - c[0]), H = Math.round((c[3] - c[1]) * k), L = d.layers;
  const X = (x) => f((x - c[0]) * k), Y = (y) => f((c[3] - y) * k);
  const line = (a) => { let s = ''; for (let i = 0; i < a.length; i += 2) s += (i ? 'L' : 'M') + X(a[i]) + ' ' + Y(a[i + 1]); return s; };
  const shape = (rings) => rings.map((r) => line(r) + 'Z').join('');
  const P = (cls, arr, fn, rule) => arr.length ? `<path class="${cls}"${rule ? ' fill-rule="evenodd"' : ''} d="${arr.map(fn).join('')}"/>` : '';
  const at = (p) => Array.isArray(p.at) ? p.at : d.pois[p.at];
  const pins = o.pins.map((p) => { const q = at(p); if (!q) throw new Error('No such place on the map: ' + p.at); return p.n ? pinSvg(X(q[0]), Y(q[1]), p.n, p.star) : `<rect class="sq" x="${f(X(q[0]) - 3.5)}" y="${f(Y(q[1]) - 3.5)}" width="7" height="7" rx="1.5"/>`; }).join('');
  const names = (o.names || []).map(([t, x, y]) => `<text class="area" x="${X(x)}" y="${Y(y)}">${esc(t)}</text>`).join('');
  return `<svg class="fx-map" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label)}">${P('green', L.green, shape)}${P('water', L.water, shape, true)}${P('stream', L.stream, line)}${P('road', L.road, line)}${P('ped', L.ped, shape, true)}${P('path', L.path, line)}${P('bldg', L.bldg, shape)}${P('rail', L.rail, line)}${names}${pins}</svg>`;
}
const OSM = '<p class="cap">Map data © OpenStreetMap contributors. North is up.</p>';

exports.days = () => {
  const d1 = [{ at: BAR, n: 1, tag: 'Barrington', name: 'Barrington', sub: 'Leave 6:00 PM CT' }, { at: FJ, n: 2, tag: 'Lebanon', name: 'Flying J, Lebanon, Indiana', sub: '9:55 PM ET · 20 min' }, { at: SG, n: 3, tag: 'Smiths Grove', name: "Buc-ee's, Smiths Grove, Kentucky", sub: '12:55 AM CT, after midnight' }];
  const d2 = [{ at: SG, n: 1, tag: 'Smiths Grove', side: 'l', name: "Buc-ee's, Smiths Grove", sub: '12:55 AM CT' }, { at: AD, n: 2, tag: 'Adairsville', side: 'l', name: "Buc-ee's, Adairsville", sub: '6:25 AM' }, { at: FV, n: 3, tag: 'Fort Valley', name: "Buc-ee's, Fort Valley", sub: '9:20 AM · Christmas breakfast' }, { at: LOVES, n: 4, tag: 'Lake City', name: "Love's, Lake City", sub: '12:55 PM' }, { at: POR, n: 5, star: true, tag: 'Disney', name: 'Port Orleans Riverside', sub: '3:30 PM' }];
  const resort = [{ at: 'Riverside Mill Food Court', n: 'A', name: "Lobby, food court and Boatwright's", sub: 'The main building' }, { at: [792, 625], n: 'B', name: "Ol' Man Island pool", sub: 'The main pool, with the slide' }, { at: [776, 536], n: 'C', name: 'Boat to Disney Springs', sub: 'The dock behind the main building' }, { at: 'Port Orleans Riverside South Terminal', name: 'Bus stops', sub: 'The four squares: South, West, North and East. Use the one nearest your room.' }, { at: 'Port Orleans Riverside West Terminal' }, { at: 'Port Orleans Riverside North Terminal' }, { at: 'Port Orleans Riverside East Terminal' }];
  resort[3].n = '';
  const park = [
    { at: 'Magic Kingdom Bus Station', n: 1, name: 'Bus station', sub: '7:15 AM in, and home after the fireworks' },
    { at: 'Main Street Station', n: 2, name: 'Gates and Main Street Station', sub: '7:45 AM · strollers rent under the station' },
    { at: 'Seven Dwarfs Mine Train', n: 3, name: 'Seven Dwarfs Mine Train', sub: '8:30 AM · one adult and Audrey' },
    { at: '"it\'s a small world"', n: 4, name: "“it's a small world”", sub: '8:30 AM · everyone else' },
    { at: "Peter Pan's Flight", n: 5, name: "Peter Pan's Flight", sub: 'Lightning Lane, 9:00 to 10:00' },
    { at: 'The Many Adventures of Winnie the Pooh', n: 6, name: 'Winnie the Pooh', sub: 'Lightning Lane, mid-morning' },
    { at: 'Under the Sea: Journey of the Little Mermaid', n: 7, name: 'Under the Sea, then Dumbo', sub: 'As the lines allow' },
    { at: 'Pinocchio Village Haus', n: 8, name: 'Pinocchio Village Haus', sub: '10:45 AM · lunch' },
    { at: [470, 505], n: 9, name: 'Parade curb, Liberty Square', sub: 'Noon parade · be there by 11:30' },
    { at: "Cosmic Ray's Starlight Café", n: 10, name: "Cosmic Ray's", sub: '6:00 PM · dinner' },
    { at: "Buzz Lightyear's Space Ranger Spin", n: 11, name: 'Buzz Lightyear', sub: 'Evening Lightning Lane' },
    { at: [618, 300], n: 12, star: true, name: 'Fireworks spot, Main Street', sub: '8:00 PM · claim it by 7:15' },
    { at: 'Baby Care Center', name: 'Baby Care Center', sub: 'The square, next to The Crystal Palace' }
  ];
  park[12].n = '';
  const d4 = [{ at: POR, n: 1, tag: 'Riverside', name: 'Port Orleans Riverside', sub: 'Leave 9:45 AM' }, { at: PC, n: 2, tag: 'Port Charlotte', name: 'Lunch, Port Charlotte', sub: '12:00 PM · I-75 exit 170' }, { at: MARCO, n: 3, star: true, tag: 'Marco Island', side: 'l', name: 'Marco Island', sub: 'About 2:30 PM' }];
  const d6 = [{ at: MARCO, n: 1, tag: 'Marco Island', name: 'Marco Island', sub: 'Leave 9:00 AM' }, { at: PILOT, n: 2, tag: 'Wildwood', side: 'l', name: 'Pilot, Wildwood, Florida', sub: '12:35 PM · lunch' }, { at: FV, n: 3, tag: 'Fort Valley', name: "Buc-ee's, Fort Valley", sub: '5:20 PM · dinner' }, { at: AD, n: 4, tag: 'Adairsville', side: 'l', name: "Buc-ee's, Adairsville", sub: '8:35 PM' }, { at: SG, n: 5, tag: 'Smiths Grove', side: 'l', name: "Buc-ee's, Smiths Grove", sub: '11:50 PM CT' }];
  const d7 = [{ at: SG, n: 1, tag: 'Smiths Grove', name: "Buc-ee's, Smiths Grove", sub: 'Leave about 12:15 AM CT' }, { at: FJ, n: 2, tag: 'Lebanon', name: 'Flying J, Lebanon, Indiana', sub: '4:50 AM ET' }, { at: BAR, n: 3, star: true, tag: 'Barrington', name: 'Home', sub: 'About 7:00 AM CT' }];
  return [
    routeMap({ label: 'Barrington to Smiths Grove', bbox: UPPER, on: ['IL', 'IN', 'KY'], lines: [{ pts: NORTH }], pins: d1 }) + legend(d1),
    routeMap({ label: 'Smiths Grove to Port Orleans Riverside', bbox: [-90, 27.6, -78.5, 37.8], on: ['KY', 'TN', 'GA', 'FL'], lines: [{ pts: MID.concat(TO_POR.slice(1)) }], pins: d2 }) + legend(d2)
      + '<h2 style="margin-top:36px">At the resort</h2>' + localMap('riverside', { label: 'Port Orleans Riverside', crop: [330, 300, 1230, 1060], pins: resort }) + legend(resort.slice(0, 4).map((p) => p.n ? p : Object.assign({}, p, { n: '■' }))) + OSM,
    localMap('mk', { label: 'Magic Kingdom, with the stops for the day', pins: park, names: [['FANTASYLAND', 640, 760], ['TOMORROWLAND', 850, 300], ['LIBERTY SQ.', 440, 560], ['FRONTIERLAND', 200, 470], ['ADVENTURELAND', 330, 300], ['MAIN STREET', 690, 240]] }) + legend(park.map((p) => p.n ? p : Object.assign({}, p, { n: '■' }))) + OSM,
    routeMap({ label: 'Port Orleans Riverside to Marco Island', bbox: [-84.3, 25.4, -80.0, 28.9], on: ['FL'], lines: [{ pts: POR_MARCO }], pins: d4 }) + legend(d4),
    '',
    routeMap({ label: 'Marco Island to Smiths Grove', bbox: [-91, 25.3, -78, 37.6], on: ['FL', 'GA', 'TN', 'KY'], lines: [{ pts: HOME_SOUTH.concat(rev(MID).slice(1)) }], pins: d6 }) + legend(d6),
    routeMap({ label: 'Smiths Grove to Barrington', bbox: UPPER, on: ['KY', 'IN', 'IL'], lines: [{ pts: rev(NORTH) }], pins: d7 }) + legend(d7)
  ];
};
