// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont de l'Île-d'Orléans: green suspension bridge with deck-truss approaches on twin-shaft concrete piers.
import { roadKit } from './pont-ile-d-orleans-parts.js';
import { PROFILE, L, A, Z, TOWERS, BENTS, ANCHORS, PIERS, TRUSS, ROAD } from './pont-ile-d-orleans-profile.js';

export const LEG = 4.8, TOP = 74.4, FOOT = 9, DEPTH = 6.2, EDGE = 4.9;

export function create({ detail = 'near' } = {}) {
  const k = roadKit(PROFILE, detail), { near, H } = k, step = near ? 10 : 16;
  /** Square steel member between two points given as [station, offset, height]; four sides, no caps. */
  const member = (mat, a, b, w, lift = 1) => {
    const P = k.at(...a), Q = k.at(...b), u = Q.map((v, i) => v - P[i]), l = Math.hypot(...u) || 1, t = u.map((v) => v / l), ref = Math.abs(t[1]) > .95 ? [1, 0, 0] : [0, 1, 0], cross = (m, n) => [m[1] * n[2] - m[2] * n[1], m[2] * n[0] - m[0] * n[2], m[0] * n[1] - m[1] * n[0]];
    let e = cross(t, ref); const el = Math.hypot(...e); e = e.map((v) => v / el); const f = cross(e, t), c = [[1, 1], [1, -1], [-1, -1], [-1, 1]], O = (p, [i, j]) => p.map((v, q) => v + (e[q] * i + f[q] * j) * w / 2);
    for (let i = 0; i < 4; i++) { const [m, n] = [c[i], c[(i + 1) % 4]], h = e.map((v, q) => v * (m[0] + n[0]) + f[q] * (m[1] + n[1])); k.face(mat, [O(P, m), O(P, n), O(Q, n), O(Q, m)], h, lift); }
  };
  // road slab on two edge beams, walks and railings on both sides
  k.sweep('steel', A, Z, (s) => { const y = H(s); return [[-EDGE, y - .8], [EDGE, y - .8], [EDGE, y - .12], [-EDGE, y - .12]]; }, { step });
  k.pavement('asphalt', 0, L, ...ROAD[0], .14, { step });
  for (const [a, z, foot] of [[0, A, -.6], [A, Z, -.3], [Z, L, -.6]]) for (const e of [-1, 1]) k.bar('concrete', a, z, e * 3.25, e * 4.7, foot, near ? .2 : .45, { step });
  for (const e of [-1, 1]) k.rail('steel', 0, L, e * 4.42, { bars: [[1.2, .14], [.75, .1]], every: 5, top: 1.2 });
  // deck trusses of the approaches
  for (const [a, z] of TRUSS) for (const d of [-3.7, 3.7]) {
    const n = Math.round((z - a) / (near ? 7.6 : 15.2)), at = (i) => a + (z - a) * i / n, up = (s) => H(s) - 1, lo = (s) => H(s) - .8 - DEPTH;
    k.bar('steel', a, z, d - .3, d + .3, -.8 - DEPTH - .45, -.8 - DEPTH, { step });
    for (let i = 0; i < n; i++) { const [s, t] = [at(i), at(i + 1)]; member('steel', i % 2 ? [s, d, up(s)] : [s, d, lo(s)], i % 2 ? [t, d, lo(t)] : [t, d, up(t)], near ? .42 : .6); if (near || i % 3 === 0) member('steel', [s, d, up(s)], [s, d, lo(s)], .34); }
    if (near && d > 0) for (let i = 0; i <= n; i += 2) member('steel', [at(i), -3.4, lo(at(i))], [at(i), 3.4, lo(at(i))], .3);
  }
  // shallow plate girders of the short end spans
  for (const [a, z] of [[A, TRUSS[0][0]], [TRUSS[1][1], Z]]) for (const d of [-3.4, 3.4]) k.sweep('steel', a, z, (s) => { const top = H(s) - .8, low = Math.max(.05, H(s) - 2.6); return [[d - .25, low], [d + .25, low], [d + .25, top], [d - .25, top]]; }, { step });
  // suspended spans: low stiffening truss that rises beside the road
  for (const d of [-LEG, LEG]) {
    k.bar('steel', BENTS[0], BENTS[1], d - .28, d + .28, 1.5, 1.95, { step }); k.bar('steel', BENTS[0], BENTS[1], d - .28, d + .28, -1.75, -1.3, { step });
    const n = Math.round((BENTS[1] - BENTS[0]) / (near ? 5.1 : 15.3)), at = (i) => BENTS[0] + (BENTS[1] - BENTS[0]) * i / n;
    for (let i = 0; i < n; i++) { const [s, t] = [at(i), at(i + 1)]; member('steel', [s, d, H(s) + (i % 2 ? 1.6 : -1.4)], [t, d, H(t) + (i % 2 ? -1.4 : 1.6)], near ? .3 : .5); }
  }
  // towers: two slim steel legs with X-bracing on a concrete pier
  for (const s of TOWERS) {
    k.solid('concrete', s, k.rect(11, 19), 0, k.rect(9, 17), 3, { lift: 0 }); k.solid('concrete', s, k.rect(7.6, 15.4), 3, k.rect(7, 14.6), FOOT, { lift: 0 });
    const lift = (y) => Math.max(0, Math.min(1, (y - FOOT) / 12));
    for (const e of [-1, 1]) { k.solid('steel', s, k.rect(3, 1.5, e * (LEG + .55)), FOOT, k.rect(2.3, 1.3, e * (LEG + .35)), TOP, { lift }); k.solid('steel', s, k.rect(3, 1.7, e * (LEG + .35)), TOP, k.rect(1.8, 1.5, e * (LEG + .35)), TOP + .9, { lift: 1 }); }
    const deck = H(s) - 2.4, bars = [FOOT + 1.2, (FOOT + deck) / 2, deck, H(s) + 7.4, H(s) + 7.4 + (TOP - H(s) - 8) / 3, H(s) + 7.4 + (TOP - H(s) - 8) * 2 / 3, TOP - .6];
    for (const y of bars) member('steel', [s, -LEG, y], [s, LEG, y], y === deck ? 1.4 : .9, lift);
    for (const i of [0, 1, 3, 4, 5]) for (const e of [-1, 1]) member('steel', [s, -LEG * e, bars[i]], [s, LEG * e, bars[i + 1]], near ? .5 : .65, lift);
  }
  // cables: parabolas over the three spans, then a straight backstay down to the anchor block
  const [ta, tb] = TOWERS, mid = (ta + tb) / 2, half = (tb - ta) / 2, low = H(mid) + 2.9, peak = TOP + .7;
  const cableY = (s) => { if (s >= ta && s <= tb) return low + (peak - low) * ((s - mid) / half) ** 2; const [t, b] = s < ta ? [ta, BENTS[0]] : [tb, BENTS[1]], v = (s - t) / (b - t), end = H(b) + 1.9; return peak + (end - peak) * v - 4 * 5.2 * v * (1 - v); };
  for (const d of [-LEG, LEG]) {
    for (const [a, z, n] of [[BENTS[0], ta, near ? 9 : 7], [ta, tb, near ? 24 : 20], [tb, BENTS[1], near ? 9 : 7]]) for (let i = 0; i < n; i++) { const [s, t] = [a + (z - a) * i / n, a + (z - a) * (i + 1) / n]; const x = .12, m = (cableY(t) - cableY(s)) / (t - s); member('cable', [s - x, d, cableY(s) - m * x], [t + x, d, cableY(t) + m * x], near ? .3 : .6); }
    for (const [b, a] of [[BENTS[0], ANCHORS[0] + 5.5], [BENTS[1], ANCHORS[1] - 5.5]]) member('cable', [b, d, H(b) + 1.9], [a, d, 7.6], near ? .3 : .5);
    const every = near ? 9.9 : 29.7; for (let s = BENTS[0] + every; s < BENTS[1] - 4; s += every) { if (Math.min(Math.abs(s - ta), Math.abs(s - tb)) < 3 || cableY(s) - H(s) < 3.2) continue; member('cable', [s, d, cableY(s)], [s, d, H(s) + 1.7], near ? .12 : .32); }
  }
  // piers: two tapering shafts on a plinth, joined under the steel; the anchor blocks are faceted masses
  const deep = (s) => (s >= TRUSS[0][0] - 1 && s <= TRUSS[1][1] + 1 ? DEPTH + 1.3 : 2.62);
  const pier = (s, w, plinth, base) => {
    const y = H(s) - deep(s); if (y < 1.4) { k.solid('concrete', s, k.rect(2.4, 9.6), 0, k.rect(2.4, 9.6), Math.max(.4, y)); return; }
    const p = Math.min(plinth, y - 1.2); if (base) { k.solid('concrete', s, k.rect(w * 2, 13.6), 0, k.rect(w * 1.7, 12.6), p, { lift: 0 }); }
    for (const e of [-1, 1]) k.solid('concrete', s, k.rect(w * 1.15, 3.6, e * 3.9), p, k.rect(w * .85, 2.7, e * 3.7), y - 1, { top: false });
    k.solid('concrete', s, k.rect(w, 10.8), y - 1.1, k.rect(w, 10.8), y, { lift: 1, bottom: true });
  };
  for (const s of PIERS) pier(s, 2.6, 2.6, true);
  for (const s of BENTS) pier(s, 4, 2.6, true);
  for (const s of ANCHORS) {
    const poly = (l, w, c) => [[-l + c, -w], [l - c, -w], [l, -w + c], [l, w - c], [l - c, w], [-l + c, w], [-l, w - c], [-l, -w + c]];
    k.solid('concrete', s, poly(11, 12, 4), 0, poly(10, 11, 4), 5, { lift: 0 }); k.solid('concrete', s, poly(10, 11, 4), 5, poly(5, 7, 2), 9, { lift: 0 }); pier(s, 4, 9, false);
  }
  k.solid('concrete', A, k.rect(2.4, 9.2), 0, k.rect(2.4, 9.2), Math.max(.4, H(A) - .82)); k.solid('concrete', Z, k.rect(2.4, 10.4), 0, k.rect(2.4, 10.4), H(Z) - 2.62);
  // paint and lamps
  for (const d of [-.16, .16]) if (near) k.strip('paint', 4, L - 4, d - .06, d + .06, .12, { step }); if (!near) k.strip('paint', 4, L - 4, -.2, .2, .28, { step });
  for (let s = A + 10; s < Z; s += near ? 46 : 92) if (Math.min(...TOWERS.map((t) => Math.abs(t - s))) > 8) k.lamp(s, 4.4, 8.6, -2.2);
  k.approach(.5, A, -4.6, 4.6, { depth: 1.2 }); k.approach(Z, L - .5, -4.6, 4.6, { depth: 1.2 });
  return k.finish();
}
