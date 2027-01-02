// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont Olivier-Charbonneau: cable-stayed steel deck between four free-standing towers, then a plate-girder viaduct.
import { roadKit } from './pont-olivier-charbonneau-parts.js';
import { PROFILE, L, A, Z, JOINTS, TOWERS, STAYED, ROAD } from './pont-olivier-charbonneau-profile.js';

export const LEGS = [-16.6, 15.4], TOP = 61.3, CABLES = 11;
const EAST = -20.7, WEST = 17; // outer edges beside the cables; the viaduct is narrower
const VE = -17.9, VW = 14.9;
/** 1 beside the cables, 0 on the viaduct: the cycle path swings round the outside of the east towers. */
const out = (s) => { const v = Math.max(0, Math.min(1, (STAYED + 30 - s) / 30)); return v * v * (3 - 2 * v); };
const LEFT = ROAD[0][0], RIGHT = ROAD[1][1], edge = (s) => VE + (EAST - VE) * out(s);
export const PATH = [(s) => edge(s) + .5, (s) => -14.9 - 3.2 * out(s)];

export function create({ detail = 'near' } = {}) {
  const k = roadKit(PROFILE, detail), { near, H } = k, step = near ? 12 : 30, circle = (r, d, n = near ? 8 : 5) => Array.from({ length: n }, (_, i) => [r * Math.cos(i / n * Math.PI * 2), d + r * Math.sin(i / n * Math.PI * 2)]);
  // stayed section: thin deck on two edge girders and dark cross-beams
  k.sweep('steel', A, STAYED, (s) => { const y = H(s); return [[EAST, y - .9], [WEST, y - .9], [WEST, y - .1], [EAST, y - .1]]; }, { step, extra: TOWERS });
  for (const [a, b] of [[-17.2, -14.4], [13.4, 16]]) k.bar('steel', A, STAYED, a, b, -2.7, -.8, { step });
  for (let s = A + 6; s < STAYED - 2; s += near ? 6 : 24) k.bar('shadow', s - .25, s + .25, -14.4, 13.4, near ? -2.3 : -2.2, -.92, { step: 50 });
  // viaduct: five deep plate girders under a slab
  k.sweep('steel', STAYED, Z, (s) => { const y = H(s); return [[edge(s) + .1, y - .45], [-15.9, y - 1.1], [12.9, y - 1.1], [VW, y - .45], [VW, y - .1], [edge(s) + .1, y - .1]]; }, { step }); // the cantilevers taper down to the outer girders
  const depth = (s) => (s > JOINTS[10] ? 1.7 : 3.4);
  for (const [a, z] of [[STAYED, JOINTS[10]], [JOINTS[10], Z]]) for (const d of near ? [-15.6, -8.6, -1.6, 5.6, 12.6] : [-15.6, -1.6, 12.6]) k.bar(Math.abs(d) > 12 ? 'steel' : 'shadow', a, z, d - .35, d + .35, -.45 - depth(a + 1), -.35, { step });
  // towers: separate tapering legs on their own pile caps, tied under the deck only
  for (const s of TOWERS) {
    for (const d of LEGS) {
      k.solid(near ? 'stone' : 'concrete', s, k.rect(11, 9, d), 0, k.rect(11, 9, d), 2.4, { lift: 0 });
      k.solid('concrete', s, k.rect(4.6, 2.9, d), 2.4, k.rect(3.5, 2.5, d), TOP, { lift: (y) => Math.max(0, Math.min(1, (y - 2.4) / 8)) });
    }
    k.bar('concrete', s - 1.6, s + 1.6, LEGS[0] + 1.4, LEGS[1] - 1.4, -5.2, -2.72, { step: 50 });
  }
  // stays: a semi-fan on both sides of every leg, with a thick anchor on the deck's edge
  const cable = (s0, d0, y0, s1, y1, mat = 'cable', w = near ? .13 : .26, w0 = w) => { const a = k.at(s0, d0, y0), b = k.at(s1, d0, y1), q = PROFILE.bridgePoint(s1); const X = [-q.tz * w, 0, q.tx * w], Y = [0, w, 0], add = (p, m, i, j) => p.map((v, e) => v + (X[e] * i + Y[e] * j) * m); for (const [i, j, i2, j2, h] of [[-1, 0, 0, 1, [-X[0], w, -X[2]]], [0, 1, 1, 0, [X[0], w, X[2]]], [1, 0, 0, -1, [X[0], -w, X[2]]], [0, -1, -1, 0, [-X[0], -w, -X[2]]]]) k.face(mat, [add(a, w0 / w, i, j), add(b, 1, i, j), add(b, 1, i2, j2), add(a, w0 / w, i2, j2)], h); };
  for (const s of TOWERS) for (const d of LEGS) for (const e of [-1, 1]) {
    const main = (e > 0) === (s === TOWERS[0]), reach = main ? 134 : 111, first = main ? 14 : 13;
    for (let i = 0; i < CABLES; i += near ? 1 : 2) { const v = i / (CABLES - 1), t = s + e * (first + (reach - first) * v); const u = s + e * 1.7, y = 36 + 23 * Math.pow(v, .8), f = 4.2 / Math.hypot(t - u, y - H(t)); cable(u, d, y, t, H(t) + .2);
      // blue socket on the last metres of the cable, propped by a small frame on its tower side
      if (near) { cable(t + (u - t) * f, d, H(t) + (y - H(t)) * f, t - (u - t) * f * .2, H(t) - (y - H(t)) * f * .2, 'steel', .4, .16); k.post('steel', t - e * 1.5, d, H(t) - .1, H(t) + 1.3 * (y - H(t)) / Math.abs(t - u) + .1, .3, .5); } else k.post('steel', t, d, H(t) - .1, H(t) + 1, .8, .8); }
  }
  // columns of the viaduct: five round shafts under a cap beam
  for (const s of [STAYED, ...JOINTS.slice(4, -1)]) {
    const y = H(s) - .45 - Math.max(depth(s - 1), depth(s + 1)); k.solid('concrete', s, k.rect(2.4, 30.5, -1.5), y - 1.7, k.rect(2.4, 30.5, -1.5), y - .02, { lift: 1, bottom: true });
    for (const d of [-14.9, -8.2, -1.5, 5.2, 11.9]) k.solid('concrete', s, circle(near ? 1 : 1.05, d), 0, circle(near ? 1 : 1.05, d), y - 1.7, { top: false });
  }
  k.solid('concrete', A, k.rect(3, 34, -1.3), 0, k.rect(3, 34, -1.3), H(A) - 2.75); k.solid('concrete', Z, k.rect(3, 32, -1.5), 0, k.rect(3, 32, -1.5), H(Z) - 2.2);
  // two carriageways, the cycle path on the downstream side, concrete barriers and the median
  k.pavement('asphalt', 0, L, LEFT, RIGHT, .14, { step });
  k.pavement(near ? 'path' : 'asphalt', 0, L, PATH[0], PATH[1], .14, { step });
  for (const [l, r, top] of [[-.42, .42, .95], [LEFT - 1.6, LEFT - .1, 1.05], [RIGHT + .1, RIGHT + 1.2, 1.05], [edge, (s) => edge(s) + .45, .35]]) k.bar('barrier', 0, L, l, r, -.3, top, { step });
  // the cycle path's own way is not on the map beyond the abutments: a barrier closes it
  for (const s of [.3, L - .3]) k.post('barrier', s, (PATH[0](s) + PATH[1](s)) / 2, H(s) - .1, H(s) + 1.05, .45, PATH[1](s) - PATH[0](s));
  // plain strips under the cables, between the path, the barriers and the outer edge
  for (const [l, r] of [[(s) => PATH[1](s) + .02, ROAD[0][0] - 1.62], [ROAD[1][1] + 1.22, WEST]]) k.bar('barrier', A, STAYED, l, r, -.3, near ? .04 : .12, { step });
  k.rail(near ? 'rail' : 'steel', 0, L, (s) => edge(s) + .22, { bars: [[1.5, .12], [1.05, .08], [.7, .08]], top: 1.5, every: 4 });
  if (near) for (let s = 8; s < L - 8; s += 12) for (const d of [-8.9, -5.2, 5.2, 8.9]) k.strip('paint', s, s + 3, d - .07, d + .07, .12, { step: 12 });
  for (const d of [LEFT + .35, -.85, .85, RIGHT - .35]) k.strip('paint', 4, L - 4, d - .07, d + .07, near ? .12 : .28, { step });
  for (let s = 40; s < L - 20; s += near ? 48 : 96) for (const e of [-1, 1]) k.lamp(s + e * .02, 0, 12.5, e * 3.4, { bend: [[0, -1.6], [.3, -.75], [.65, -.2], [1, 0]] });
  return k.finish();
}
