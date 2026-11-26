"""Turn an OpenStreetMap extract (.osm XML) into a small JSON of map layers, in whole metres from the south-west corner.
Usage: geo_prep.py in.osm out.json west south east north
Map data (c) OpenStreetMap contributors, ODbL."""
import xml.etree.ElementTree as ET, json, math, sys

src, out, W, S, E, N = sys.argv[1], sys.argv[2], *map(float, sys.argv[3:7])
root = ET.parse(src).getroot()
kx, ky = math.cos(math.radians((S + N) / 2)) * 111320.0, 110540.0
P = lambda lon, lat: ((lon - W) * kx, (lat - S) * ky)
nodes = {n.get('id'): P(float(n.get('lon')), float(n.get('lat'))) for n in root.findall('node')}
tags = lambda el: {t.get('k'): t.get('v') for t in el.findall('tag')}
ways = {}
for w in root.findall('way'):
    pts = [nodes[nd.get('ref')] for nd in w.findall('nd') if nd.get('ref') in nodes]
    if len(pts) > 1:
        ways[w.get('id')] = (tags(w), pts)


def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    L = math.hypot(dx, dy) or 1e-9
    best, idx = 0, 0
    for i in range(1, len(pts) - 1):
        d = abs(dy * (pts[i][0] - x1) - dx * (pts[i][1] - y1)) / L if L > 1e-6 else math.hypot(pts[i][0] - x1, pts[i][1] - y1)
        if d > best:
            best, idx = d, i
    if best <= eps:
        return [pts[0], pts[-1]]
    return rdp(pts[:idx + 1], eps)[:-1] + rdp(pts[idx:], eps)


def area(p):
    return abs(sum(p[i][0] * p[i + 1][1] - p[i + 1][0] * p[i][1] for i in range(len(p) - 1))) / 2


def centroid(p):
    return (sum(q[0] for q in p) / len(p), sum(q[1] for q in p) / len(p))


def flat(p, eps=1.5):
    r = rdp(p, eps)
    return [int(round(v)) for q in r for v in q]


def rings(member_ways):
    """join ways end to end into closed rings"""
    segs = [list(w) for w in member_ways]
    done = []
    while segs:
        cur = segs.pop(0)
        grew = True
        while cur[0] != cur[-1] and grew:
            grew = False
            for i, s in enumerate(segs):
                if s[0] == cur[-1]:
                    cur += s[1:]; segs.pop(i); grew = True; break
                if s[-1] == cur[-1]:
                    cur += s[-2::-1]; segs.pop(i); grew = True; break
        if cur[0] == cur[-1] and len(cur) > 3:
            done.append(cur)
    return done


def kind(t, closed):
    hw = t.get('highway')
    if t.get('natural') == 'water' or t.get('waterway') == 'riverbank' or t.get('leisure') == 'swimming_pool':
        return 'water' if closed else None
    if t.get('waterway') in ('canal', 'stream', 'river'):
        return 'stream'
    if t.get('landuse') in ('grass', 'forest', 'meadow') or t.get('leisure') in ('garden', 'park') or t.get('natural') in ('wood', 'scrub'):
        return 'green' if closed else None
    if hw in ('pedestrian', 'footway', 'path', 'steps', 'corridor'):
        return 'ped' if closed and (t.get('area') == 'yes' or hw == 'pedestrian') else 'path'
    if hw in ('service', 'residential', 'unclassified', 'tertiary', 'secondary', 'primary', 'primary_link', 'secondary_link', 'trunk', 'motorway'):
        return None if t.get('service') in ('parking_aisle', 'driveway') else 'road'
    if 'building' in t:
        return 'bldg' if closed else None
    if t.get('railway') in ('narrow_gauge', 'monorail', 'rail'):
        return 'rail'
    return None


L = {k: [] for k in ('water', 'stream', 'green', 'ped', 'path', 'road', 'bldg', 'rail')}
MIN = {'water': 25, 'green': 80, 'ped': 20, 'bldg': 45}
inrel = set()
for r in root.findall('relation'):
    t = tags(r)
    if t.get('type') != 'multipolygon':
        continue
    k = kind(t, True)
    if k not in ('water', 'ped', 'bldg', 'green'):
        continue
    outer = [ways[m.get('ref')][1] for m in r.findall('member') if m.get('type') == 'way' and m.get('role') != 'inner' and m.get('ref') in ways]
    inner = [ways[m.get('ref')][1] for m in r.findall('member') if m.get('type') == 'way' and m.get('role') == 'inner' and m.get('ref') in ways]
    for m in r.findall('member'):
        if m.get('role') != 'inner':
            inrel.add(m.get('ref'))
    ro = [x for x in rings(outer) if area(x) >= MIN[k]]
    if not ro:
        continue
    ri = [x for x in rings(inner) if area(x) >= 12] if k in ('ped', 'water') else []
    L[k].append([flat(x) for x in ro + ri])       # one shape, drawn even-odd so the holes show

for wid, (t, pts) in ways.items():
    closed = pts[0] == pts[-1] and len(pts) > 3
    k = kind(t, closed)
    if not k or (wid in inrel and not t.get('highway')):
        continue
    if k in MIN:
        if area(pts) >= MIN[k]:
            L[k].append([flat(pts)])
    else:
        L[k].append(flat(pts, 1.2))

pois = {}
for el in list(root.findall('node')) + list(root.findall('way')) + list(root.findall('relation')):
    t = tags(el)
    name = t.get('name')
    if not name or not any(k in t for k in ('tourism', 'amenity', 'attraction', 'leisure', 'public_transport', 'railway', 'building', 'highway', 'shop')):
        continue
    if el.tag == 'node':
        c = nodes.get(el.get('id'))
    elif el.tag == 'way':
        c = centroid(ways[el.get('id')][1]) if el.get('id') in ways else None
    else:
        pts = [q for m in el.findall('member') if m.get('type') == 'way' and m.get('ref') in ways for q in ways[m.get('ref')][1]]
        c = centroid(pts) if pts else None
    if c and name not in pois:
        pois[name] = [int(round(c[0])), int(round(c[1]))]

data = {'w': int(round((E - W) * kx)), 'h': int(round((N - S) * ky)), 'layers': L, 'pois': pois}
s = json.dumps(data, separators=(',', ':'), ensure_ascii=False)
open(out, 'w', encoding='utf-8').write(s)
print(out, len(s) // 1024, 'KB', {k: len(v) for k, v in L.items()}, 'pois', len(pois), 'size m', data['w'], data['h'])
