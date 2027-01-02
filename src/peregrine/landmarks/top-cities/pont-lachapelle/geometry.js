// Pont Lachapelle: a riveted cantilever truss of 1930 and, beside it, three tied arches of 1976, on shared river piers.
import { roadKit, steel } from './pont-lachapelle-parts.js';
import { PROFILE, L, A, Z, PIERS, ROAD, EDGES } from './pont-lachapelle-profile.js';

export const TRUSS = [-18, -6.1], ARCH = [3.5, 17]; // planes across the bridge
/** Top chord over the mapped river level, one value per panel point; the end posts slope down to the deck. */
const SIDE = [13.2, 13.8, 14.8, 16, 17.4, 18.9, 20.3], MAIN = [18.2, 16.5, 15.3, 14.6, 14.2, 14.1, 14.1, 14.2, 14.6, 15.3, 16.5, 18.2, 20.3];
export const ARCHES = [[A - 2, PIERS[0] - .6, 16.8], [PIERS[0] + .6, PIERS[1] - .6, 26], [PIERS[1] + .6, Z + 1, 16.6]];

export function create({ detail = 'near' } = {}) {
  const k = roadKit(PROFILE, detail), { near, H } = k, step = near ? 10 : 22, bar = (a, b, w, h, mat = 'steel') => steel(k, mat, a, b, w, h);
  const [p0, p1] = PIERS;
  // ---- Cantilever truss, upstream: Warren panels with verticals, peaks over the river piers.
  const nodes = [[A, null], ...SIDE.map((y, i) => [A + (p0 - A) * (i + 1) / 7, y]), ...MAIN.map((y, i) => [p0 + (p1 - p0) * (i + 1) / 13, y]), ...[...SIDE].reverse().slice(1).map((y, i) => [p1 + (Z - p1) * (i + 1) / 7, y]), [Z, null]];
  const low = (s) => H(s) - .75, W = near ? .5 : .75;
  for (const d of TRUSS) {
    k.bar('steel', A, Z, d - .3, d + .3, -1.1, -.4, { step });
    nodes.forEach(([s, y], i) => {
      if (i) { const [r, x] = nodes[i - 1], top = (q, v) => v ?? low(q); bar([r, d, top(r, x)], [s, d, top(s, y)], W + .1, W + .15);
        if (x !== null && y !== null) { const up = i % 2 === 0; bar([r, d, up ? low(r) : x], [s, d, up ? y : low(s)], near ? .42 : .6, near ? .34 : .5); if (near) { const m = [(r + s) / 2, d, ((up ? low(r) : x) + (up ? y : low(s))) / 2]; bar(m, [(r + s) / 2, d, low((r + s) / 2)], .22); } } }
      if (y !== null) bar([s, d, low(s)], [s, d, y], near ? .36 : .5, near ? .4 : .5);
    });
  }
  // Cross-frames and wind bracing between the top chords.
  nodes.forEach(([s, y], i) => { if (y === null) return; bar([s, TRUSS[0], y], [s, TRUSS[1], y], near ? .34 : .5, near ? .5 : .6); if (near) { bar([s, TRUSS[0], y - 1.5], [s, TRUSS[1], y - 1.5], .2); const n = nodes[i + 1]; if (n?.[1]) for (const e of [0, 1]) bar([s, TRUSS[e], y - .1], [n[0], TRUSS[1 - e], n[1] - .1], .16, .14); for (const e of [0, 1]) bar([s, TRUSS[e], y - 3], [s, TRUSS[e] + (e ? -2.4 : 2.4), y - 1.5], .16); } });
  for (const [a, c] of [[nodes[0], nodes[1]], [nodes.at(-1), nodes.at(-2)]]) { const t = .72, s = a[0] + (c[0] - a[0]) * t, y = low(a[0]) + (c[1] - low(a[0])) * t; bar([s, TRUSS[0], y], [s, TRUSS[1], y], .3, near ? .7 : .9); if (near) for (const e of [0, 1]) bar([s, TRUSS[e], y], [c[0], TRUSS[1 - e], c[1]], .2); }

  // ---- Three through arches, downstream: box ribs, plate hangers and a deep tie beside the road.
  for (const [a, b, top] of ARCHES) {
    const foot = (s) => H(s) + .25, mid = (a + b) / 2, half = (b - a) / 2, rise = top - .85 - foot(mid), y = (s) => foot(s) + rise * Math.max(0, 1 - ((s - mid) / half) ** 2), n = near ? (b - a > 100 ? 26 : 16) : (b - a > 100 ? 14 : 8);
    for (const d of ARCH) {
      k.sweep('steel', a, b, (s) => { const c = y(s), g = Math.atan(-2 * rise * (s - mid) / half / half), t = (near ? 1.7 : 1.8) / 2 / Math.cos(g); return [[d - .5, c - t], [d + .5, c - t], [d + .5, c + t], [d - .5, c + t]]; }, { step: (b - a) / n });
      k.bar('steel', a - .6, b + .6, d - .42, d + .42, -1.75, .32, { step });
      const m = Math.round((b - a) / (near ? 9.6 : 19.2)); for (let i = 1; i < m; i++) { const s = a + (b - a) * i / m; if (y(s) - H(s) > 2.4) k.solid('steel', s, k.rect(.95, .42, d), H(s), k.rect(.95, .42, d), y(s) - .7, { top: false, lift: 1 }); }
    }
    // Struts and K-bracing where the arch clears the traffic.
    const m = Math.round((b - a) / 9.6), at = (i) => a + (b - a) * i / m, clear = []; for (let i = 1; i < m; i++) if (y(at(i)) - H(at(i)) > 6.6) clear.push(at(i));
    clear.forEach((s, i) => { bar([s, ARCH[0], y(s)], [s, ARCH[1], y(s)], near ? .5 : .7, .7); const c = (ARCH[0] + ARCH[1]) / 2, q = i < clear.length / 2 ? s - 9.6 * .8 : s + 9.6 * .8; if (near || i === 0 || i === clear.length - 1) for (const d of ARCH) bar([s, c, y(s)], [q, d, y(q)], .42, .42); });
  }

  // ---- Decks: slab, floor beams, walks on brackets outside each bridge.
  const PLATE = [[-17.7, -6.5, -.85], [4, 16.5, -1.1]]; for (const [l, r, y] of PLATE) k.bar('shadow', A, Z, l, r, y, -.13, { step, skip: [2] });
  // The slab shows only beside the road; under it there is no second surface.
  PLATE.forEach(([l, r], i) => { k.strip('shadow', A, Z, l, ROAD[i][0], -.13, { step }); k.strip('shadow', A, Z, ROAD[i][1], r, -.13, { step }); });
  if (near) for (let i = 1; i < 28; i++) { const s = A + (Z - A) * i / 28; k.bar('steel', s - .2, s + .2, TRUSS[0], TRUSS[1], -1.7, -.84, { step: 50 }); k.bar('steel', s - .2, s + .2, ARCH[0], ARCH[1], -1.8, -1.08, { step: 50 }); for (const [d, e] of [[TRUSS[0], -2.5], [ARCH[1], 3.4]]) bar([s, d, H(s) - 1.2], [s, d + e, H(s) - .35], .2, .3); }
  for (const [l, r] of EDGES) k.pavement('asphalt', 0, L, l, r, .14, { step });
  for (const [l, r] of [[-21.2, -18.95], [17.55, 20.6]]) k.bar('walk', A, Z, l, r, -.3, near ? .16 : .3, { step });
  const outer = [-21.1, 20.5]; for (const d of outer) k.rail('rail', A, Z, d, { bars: [[1.25, .1], [.7, .08], [.35, .08]], top: 1.25, every: 3 });
  for (const [e, o] of [[EDGES[0][0], -.25], [EDGES[0][1], .25], [EDGES[1][0], -.25], [EDGES[1][1], .25]]) k.rail('rail', 2, L - 2, (s) => e(s) + o, { bars: [[.85, .3], [.45, .16]], top: .85, every: 4 });
  if (near) { for (const [l, r] of EDGES) for (const f of [1 / 3, 2 / 3]) { const d = (s) => l(s) + (r(s) - l(s)) * f; for (let s = 6; s < L - 8; s += 12) k.strip('paint', s, s + 3, (q) => d(q) - .07, (q) => d(q) + .07, .12, { step: 12 }); } }
  else for (const [l, r] of EDGES) for (const f of [1 / 3, 2 / 3]) { const d = (s) => l(s) + (r(s) - l(s)) * f; k.strip('paint', 6, L - 6, (q) => d(q) - .09, (q) => d(q) + .09, .28, { step }); }

  // ---- River piers carry both bridges; granite pylons stand at the ends of the old one.
  for (const s of PIERS) { const y = H(s) - 2.05, nose = (w, l0, l1) => [[-w, l0 + w], [0, l0], [w, l0 + w], [w, l1 - w], [0, l1], [-w, l1 - w]]; k.solid('stone', s, nose(2.4, -22.4, 21.4), 0, nose(2.1, -21.8, 20.8), y - .6, { lift: 0 }); k.solid('concrete', s, nose(2.4, -22, 21), y - .6, nose(2.4, -22, 21), y, { lift: 1, bottom: true }); for (const d of [...TRUSS, ...ARCH]) k.post('stone', s, d, y, H(s) - 1.05, 1.3, 1.2); }
  for (const [s, e] of [[A, -1], [Z, 1]]) {
    k.solid('stone', s + e * 1.6, k.rect(3.4, 42.6, -.3), 0, k.rect(3.4, 42.6, -.3), H(s) - 1.15); k.bar('stone', Math.min(s, s + e * 3.2), Math.max(s, s + e * 3.2), ROAD[0][1] + .6, ROAD[1][0] - .6, -1.2, -.1, { step: 50 });
    for (const d of [-20.4, -4.6]) { k.solid('stone', s + e * 2.2, k.rect(3.4, 2.4, d), H(s) - 1.2, k.rect(3.4, 2.4, d), H(s) + 1.9, { lift: 1 }); k.solid('concrete', s + e * 2.2, k.rect(3.9, 2.9, d), H(s) + 1.9, k.rect(3.5, 2.5, d), H(s) + 2.4, { lift: 1, bottom: true }); }
  }
  for (const [l, r] of EDGES) { const a = (s) => l(s) - .5, b = (s) => r(s) + .5; k.approach(near ? 0 : 10, A, a, b, { depth: 1.2, wall: 9 }); k.approach(Z, near ? L : L - 10, a, b, { depth: 1.2, wall: 9 }); }
  return k.finish();
}
