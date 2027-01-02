// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Nouvelle Route du Littoral, La Réunion (2014-2022): the whole 5.4 km sea viaduct, a haunched
// prestressed box girder 28.9 m wide on 48 hollow elliptical piers. Frame: metres, +X east,
// +Z south, y=0 at sea level. The deck is curved, so everything is set out along alignment.js.
import * as THREE from 'three';
import { assetBuilder } from '../../asset-geometry.js';
import { SPEC, PALETTES } from './config.js';
import { LENGTH, STATIONS, START, END, PIERS, at as free, frameAt, deckY, depthAt, RAMP } from './alignment.js';

export const HALF = 14.45, BED = -.4;
/** Road surface: level across, so that the lane markings of the map lie on it (the real one falls 2.5 % to each edge). */
export const roadY = (s) => deckY(s);
const at = (s, v, y) => free(s, v, Math.max(BED, y));
/** Where the deck stands 10 m up: walls and fill below that, open viaduct above. */
export const SOLID = (() => { let a = 0, b = LENGTH; while (deckY(a) < 10) a += 2; while (deckY(b) < 10) b -= 2; return [a, b]; })();
const WEB_TOP = 9, TAN = Math.tan(Math.PI / 6);
const botHalf = (depth) => WEB_TOP - (depth - 0.4) * TAN;
const FOLD = { far: { barrier: 'concrete', rail: 'concrete', walk: 'asphalt', bearing: 'pier' } };
const CHUNKS = 5;

export function create({ detail = 'near' } = {}) {
  const b = assetBuilder({ ...SPEC, palette: PALETTES.light }, detail), near = detail === 'near', out = new Map();
  const chunkOf = (s) => (near ? Math.max(0, Math.min(CHUNKS - 1, Math.floor(s / LENGTH * CHUNKS))) : 0);
  const bucket = (mat, s) => { const m = FOLD[detail]?.[mat] || mat, key = `${chunkOf(s)}:${m}`; if (!out.has(key)) out.set(key, { mat: m, chunk: chunkOf(s), p: [], n: [], i: [] }); return out.get(key); };
  const sub = (a, c) => [a[0] - c[0], a[1] - c[1], a[2] - c[2]];
  const cross = (u, w) => [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
  /** Flat quad facing `hint`; s picks the chunk. */
  function quad(mat, s, pts, hint) {
    const d1 = sub(pts[2], pts[0]), d2 = sub(pts[3], pts[1]);
    let n = cross(d1, d2); const l = Math.hypot(...n); if (l < 1e-8) return;
    n = n.map((v) => v / l); if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) n = n.map((v) => -v);
    const o = bucket(mat, s), base = o.p.length / 3;
    for (const p of pts) { o.p.push(...p); o.n.push(...n); }
    for (const [i, j, k] of [[0, 1, 2], [0, 2, 3]]) {
      const c = cross(sub(pts[j], pts[i]), sub(pts[k], pts[i])); if (Math.hypot(...c) < 1e-8) continue;
      if (c[0] * n[0] + c[1] * n[1] + c[2] * n[2] > 0) o.i.push(base + i, base + j, base + k); else o.i.push(base + i, base + k, base + j);
    }
  }
  /** Outward directions of the cross-section: `side` towards +v (the sea), `up`. */
  const dir = (s, dv, dy) => { const f = frameAt(s); return [f.tz * dv, dy, -f.tx * dv]; };
  const stations = (step, extra = [], from = 0, to = LENGTH) => {
    const all = new Set([from, to]);
    for (let d = 25; d < RAMP; d += 25) for (const s of [d, LENGTH - d]) if (step > 15 && s > from && s < to) all.add(s);
    for (let s = from + step; s < to - 1; s += step) all.add(s);
    for (const s of [...STATIONS, ...extra]) if (s > from && s < to) all.add(s);
    return [...all].sort((a, c) => a - c).filter((s, i, a) => !i || s - a[i - 1] > 0.5 || s === to);
  };
  /** Sweeps the edge (v, y) p -> q, both functions of s, along the stations. */
  function sweep(mat, list, p, q, nv, ny) {
    for (let i = 1; i < list.length; i++) {
      const s = list[i - 1], t = list[i], m = (s + t) / 2, P = p(s), Q = q(s), R = q(t), S = p(t);
      quad(mat, m, [at(s, P[0], P[1]), at(s, Q[0], Q[1]), at(t, R[0], R[1]), at(t, S[0], S[1])], dir(m, nv, ny));
    }
  }

  // ---- Box girder: fascias, curved cantilever haunches, inclined webs, bottom slab.
  const fine = [];
  for (const p of PIERS) for (const d of near ? [0, 6, 13, 21, 31, 44, 60] : [0, 18, 60]) fine.push(p.s - d, p.s + d);
  const body = stations(near ? 20 : 60, fine);
  const soffit = (side) => {
    const edge = (v, dy) => (s) => [side * v, deckY(s) + dy];
    const lines = near
      ? [edge(HALF, 0), edge(HALF, -0.72), edge(12.2, -0.78), edge(10.2, -0.92), edge(9.1, -1.1), edge(8.48, -1.3)]
      : [edge(HALF, 0), edge(HALF, -0.72), edge(10.2, -0.92), edge(8.48, -1.3)];
    sweep('concrete', body, lines[0], lines[1], side, 0);
    for (let i = 2; i < lines.length; i++) sweep('concrete', body, lines[i - 1], lines[i], side * 0.2, -1);
    sweep('concrete', body, lines.at(-1), (s) => [side * botHalf(depthAt(s)), deckY(s) - depthAt(s)], side, -0.55);
  };
  soffit(1); soffit(-1);
  sweep('concrete', body, (s) => [-botHalf(depthAt(s)), deckY(s) - depthAt(s)], (s) => [botHalf(depthAt(s)), deckY(s) - depthAt(s)], 0, -1);

  // ---- Road surface: consecutive strips across the deck, so nothing is coplanar with anything.
  const top = stations(near ? 15 : 60);
  const strip = (mat, v0, v1, list = top) => {
    const mid = v0 < 0 && v1 > 0 ? [v0, 0, v1] : [v0, v1];
    for (let i = 1; i < mid.length; i++) sweep(mat, list, (s) => [mid[i - 1], roadY(s, mid[i - 1])], (s) => [mid[i], roadY(s, mid[i])], 0, 1);
  };
  // As built (BD ORTHO): two lanes and a wide outer lane each way.
  const LINES = near ? [-11.7, -7.2, -4.3, -1.4, 1.4, 3.7, 7.8, 12.7] : [];
  const DASHED = new Set([-7.2, -4.3, 3.7, 7.8]);
  const asphalt = (v0, v1) => {
    let from = v0;
    for (const v of LINES.filter((x) => x > v0 && x < v1)) {
      strip('asphalt', from, v - 0.08);
      if (!DASHED.has(v)) strip('paint', v - 0.08, v + 0.08);
      else {
        // 3 m painted, 10 m gap: the same strip changes material, so it never overlaps itself.
        for (let s = 0; s < LENGTH - 1; s += 13) {
          strip('paint', v - 0.08, v + 0.08, stations(20, [], s, Math.min(LENGTH, s + 3)));
          if (s + 3 < LENGTH - 1) strip('asphalt', v - 0.08, v + 0.08, stations(20, [], s + 3, Math.min(LENGTH, s + 13)));
        }
      }
      from = v + 0.08;
    }
    strip('asphalt', from, v1);
  };
  strip('concrete', -HALF, -12.1);  // path, sea side
  asphalt(-12.1, -1.1);             // towards La Possession
  asphalt(-1.1, 1.1);               // central reserve
  asphalt(1.1, 13.2);               // towards Saint-Denis
  strip('concrete', 13.2, HALF);

  // ---- Barriers: concrete, New Jersey where they divide traffic; a steel rail on the outer kerbs.
  const rails = stations(near ? 18 : 60);
  const barrier = (v, base, cap, h) => {
    const lo = (side, w, dy) => (s) => [v + side * w / 2, roadY(s, v) + dy];
    sweep('barrier', rails, lo(-1, base, 0), lo(-1, cap, h), -1, 0.25);
    sweep('barrier', rails, lo(1, base, 0), lo(1, cap, h), 1, 0.25);
    sweep('barrier', rails, lo(-1, cap, h), lo(1, cap, h), 0, 1);
  };
  barrier(0, 0.6, 0.24, 1.05);
  if (near) barrier(-12.35, 0.5, 0.2, 0.8);
  for (const side of [-1, 1]) {
    barrier(side * 14.08, 0.5, 0.4, 0.72);
    const v = side * 14.08;
    const tube = (y0, y1) => {
      sweep('rail', rails, (s) => [v - 0.07, roadY(s, v) + y0], (s) => [v - 0.07, roadY(s, v) + y1], -1, 0);
      sweep('rail', rails, (s) => [v + 0.07, roadY(s, v) + y0], (s) => [v + 0.07, roadY(s, v) + y1], 1, 0);
      sweep('rail', rails, (s) => [v - 0.07, roadY(s, v) + y1], (s) => [v + 0.07, roadY(s, v) + y1], 0, 1);
    };
    if (near) {
      tube(1.14, 1.3);
      for (let s = START + 2; s < END; s += 4) {
        const y = roadY(s, v), box = (ds, dv, yy) => at(s + ds, v + dv, yy);
        for (const [dv, hint] of [[-0.05, -1], [0.05, 1]]) quad('rail', s, [box(-0.06, dv, y + 0.72), box(0.06, dv, y + 0.72), box(0.06, dv, y + 1.14), box(-0.06, dv, y + 1.14)], dir(s, hint, 0));
        const f = frameAt(s);
        for (const [ds, hint] of [[-0.06, -1], [0.06, 1]]) quad('rail', s, [box(ds, -0.05, y + 0.72), box(ds, 0.05, y + 0.72), box(ds, 0.05, y + 1.14), box(ds, -0.05, y + 1.14)], [f.tx * hint, 0, f.tz * hint]);
      }
    }
  }

  // ---- Piers: elliptical shaft 10 m across x 7.4 m along, a 1.5 m rib on each narrow end flaring
  // into an 11 m head, two bearings (four on the joint piers) under the box.
  for (const pier of PIERS) {
    if (pier.s < SOLID[0] + 6 || pier.s > SOLID[1] - 6) continue;
    const s = pier.s, f = frameAt(s), y = deckY(s), under = y - 7.3, headTop = under - 0.35;
    const P = (along, v, yy) => [f.x + f.tz * v + f.tx * along, yy, f.z - f.tx * v + f.tz * along];
    const N = near ? 20 : 8, longHead = pier.joint ? 4.7 : 3.7;
    const ring = (av, al, yy) => Array.from({ length: N }, (_, i) => { const t = i / N * Math.PI * 2; return P(al * Math.sin(t), av * Math.cos(t), yy); });
    const levels = [[5, 3.7, BED], [5, 3.7, headTop - 5.2], [5.05, 3.7 + (longHead - 3.7) * 0.15, headTop - 3.4], [5.2, 3.7 + (longHead - 3.7) * 0.6, headTop - 2], [5.5, longHead, headTop - 1.1], [5.5, longHead, headTop]];
    const rings = levels.map(([av, al, yy]) => ring(av, al, yy));
    const shell = bucket('pier', s);
    // Smooth normals round the ellipse.
    rings.forEach((r, level) => {
      if (!level) return;
      const lo = rings[level - 1];
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N, pts = [lo[i], lo[j], r[j], r[i]], base = shell.p.length / 3;
        const nrm = (p) => { const along = (p[0] - f.x) * f.tx + (p[2] - f.z) * f.tz, v = (p[0] - f.x) * f.tz - (p[2] - f.z) * f.tx; const a = along / (3.7 * 3.7), c = v / 25, l = Math.hypot(a, c) || 1; return [(f.tz * c + f.tx * a) / l, 0, (-f.tx * c + f.tz * a) / l]; };
        pts.forEach((p) => { shell.p.push(...p); shell.n.push(...nrm(p)); });
        for (const [a, c, d] of [[0, 1, 2], [0, 2, 3]]) {
          const g = cross(sub(pts[c], pts[a]), sub(pts[d], pts[a])), m = nrm(pts[a]); if (Math.hypot(...g) < 1e-8) continue;
          if (g[0] * m[0] + g[2] * m[2] > 0) shell.i.push(base + a, base + c, base + d); else shell.i.push(base + a, base + d, base + c);
        }
      }
    });
    // Head top.
    const cap = bucket('pier', s), last = rings.at(-1), base = cap.p.length / 3;
    for (const p of last) { cap.p.push(...p); cap.n.push(0, 1, 0); }
    for (let i = 1; i < N - 1; i++) {
      const g = cross(sub(last[i], last[0]), sub(last[i + 1], last[0]));
      if (g[1] > 0) cap.i.push(base, base + i, base + i + 1); else cap.i.push(base, base + i + 1, base + i);
    }
    // Ribs: proud blades on the two ends of the long axis.
    if (near) for (const side of [-1, 1]) {
      const rib = [[5.22, 0.75, BED], [5.22, 0.75, headTop - 5.2], [5.3, 0.9, headTop - 3.4], [5.45, 1.3, headTop - 2], [5.68, 2.1, headTop - 1.1], [5.68, 2.1, headTop - 0.02]];
      for (let i = 1; i < rib.length; i++) {
        const [v0, w0, y0] = rib[i - 1], [v1, w1, y1] = rib[i];
        quad('pier', s, [P(-w0, side * v0, y0), P(w0, side * v0, y0), P(w1, side * v1, y1), P(-w1, side * v1, y1)], dir(s, side, 0));
        for (const k of [-1, 1]) quad('pier', s, [P(k * w0, side * 4.6, y0), P(k * w0, side * v0, y0), P(k * w1, side * v1, y1), P(k * w1, side * 4.6, y1)], [f.tx * k, 0, f.tz * k]);
      }
      quad('pier', s, [P(-2.1, side * 4.6, headTop - 0.02), P(2.1, side * 4.6, headTop - 0.02), P(2.1, side * 5.68, headTop - 0.02), P(-2.1, side * 5.68, headTop - 0.02)], [0, 1, 0]);
    }
    // Bearings.
    for (const ds of pier.joint ? [-2, 2] : [0]) for (const v of [-3, 3]) {
      const c = [[-0.8, -0.8], [0.8, -0.8], [0.8, 0.8], [-0.8, 0.8]];
      c.forEach(([a, w], i) => {
        const [a2, w2] = c[(i + 1) % 4];
        quad('bearing', s, [P(ds + a, v + w, headTop), P(ds + a2, v + w2, headTop), P(ds + a2, v + w2, under + 0.02), P(ds + a, v + w, under + 0.02)], dir(s, (w + w2) / 2, 0).map((n, k) => n + [f.tx, 0, f.tz][k] * (a + a2) / 2));
      });
    }
  }

  // ---- Abutments C0 (Saint-Denis) and C49 (La Possession), and the deck's end faces.
  for (const [s, into] of [[0, 1], [LENGTH, -1]]) {
    const y = deckY(s), f = frameAt(s), outHint = [-f.tx * into, 0, -f.tz * into], inHint = [f.tx * into, 0, f.tz * into];
    const V = 13.6, far = into > 0 ? SOLID[0] : SOLID[1];
    // Retaining walls under the slab as far as the deck stands 10 m up, closed by a cross wall.
    const walls = stations(near ? 20 : 30, [], Math.min(s, far), Math.max(s, far));
    for (const side of [-1, 1]) sweep('pier', walls, () => [side * V, BED], (q) => [side * V, deckY(q) - .7], side, 0);
    quad('pier', s, [at(far, -V, BED), at(far, V, BED), at(far, V, deckY(far) - .75), at(far, -V, deckY(far) - .75)], inHint);
    quad('concrete', s, [at(s, -HALF, BED), at(s, HALF, BED), at(s, HALF, y), at(s, -HALF, y)], outHint);
  }

  for (const o of out.values()) {
    if (!o.i.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(o.n, 3));
    g.setIndex(o.i);
    b.put(g, o.mat, o.chunk, (y) => (y < 0 ? 0 : 1));
  }
  return b.finish();
}
