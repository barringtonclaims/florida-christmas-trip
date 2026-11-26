// State outlines for the route maps, from the us-atlas package (US Census Bureau data, public domain).
// Usage: node states_prep.js out.json   (run where us-atlas and topojson-client are installed)
const fs = require("fs");
const topo = require("us-atlas/states-10m.json");
const { feature } = require("topojson-client");
const KEEP = { "17": "IL", "18": "IN", "21": "KY", "47": "TN", "13": "GA", "12": "FL", "55": "WI", "26": "MI", "39": "OH", "54": "WV", "51": "VA", "37": "NC", "45": "SC", "01": "AL", "28": "MS", "29": "MO", "19": "IA", "05": "AR", "22": "LA" };
function rdp(p, eps) {
  if (p.length < 3) return p;
  const [x1, y1] = p[0], [x2, y2] = p[p.length - 1], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1e-9;
  let best = 0, idx = 0;
  for (let i = 1; i < p.length - 1; i++) { const d = Math.abs(dy * (p[i][0] - x1) - dx * (p[i][1] - y1)) / L; if (d > best) { best = d; idx = i; } }
  if (best <= eps) return [p[0], p[p.length - 1]];
  return rdp(p.slice(0, idx + 1), eps).slice(0, -1).concat(rdp(p.slice(idx), eps));
}
const out = [];
for (const f of feature(topo, topo.objects.states).features) {
  const id = KEEP[String(f.id).padStart(2, "0")];
  if (!id) continue;
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  const rings = [];
  for (const poly of polys) {
    const ring = poly[0], xs = ring.map((q) => q[0]), ys = ring.map((q) => q[1]);
    const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    if (span < 0.12) continue;                                   // skip specks
    // a closed ring has to be simplified in two halves, or it collapses to a line
    const mid = Math.floor(ring.length / 2);
    const s = rdp(ring.slice(0, mid + 1), 0.012).slice(0, -1).concat(rdp(ring.slice(mid), 0.012));
    if (s.length > 3) rings.push(s.flatMap((q) => [Math.round(q[0] * 1000) / 1000, Math.round(q[1] * 1000) / 1000]));
  }
  out.push({ id, rings });
}
const s = JSON.stringify(out);
fs.writeFileSync(process.argv[2], s);
console.log(process.argv[2], Math.round(s.length / 1024) + " KB", out.map((x) => x.id + ":" + x.rings.length).join(" "));
