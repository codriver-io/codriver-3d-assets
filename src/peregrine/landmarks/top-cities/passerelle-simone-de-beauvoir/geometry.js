// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './passerelle-simone-de-beauvoir-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x along the bridge from the library (-x) to the Parc de Bercy (+x). y = 0 is the level of the two quay streets.
// Walking levels read on LiDAR every ten metres: the middle path and the two outer paths weave through each other.
const MIDDLE = [[-173, 8.6], [-160, 8.5], [-150, 8.3], [-140, 7.85], [-130, 7], [-120, 5.9], [-110, 4.8], [-100, 3.8], [-90, 3.05], [-80, 3.6], [-70, 4.25], [-60, 4.8], [-50, 5.1], [-40, 5.3], [-30, 5.3], [-20, 5.1], [-10, 4.75], [0, 4.2], [10, 3.6], [20, 3], [30, 2.4], [40, 1.7], [50, .9], [59, .12]];
const OUTER = [[-151, .12], [-140, .9], [-130, 1.5], [-120, 1.95], [-110, 2.35], [-100, 2.7], [-90, 3], [-80, 2.6], [-70, 2.2], [-60, 1.85], [-50, 1.55], [-40, 1.42], [-30, 1.5], [-20, 1.65], [-10, 2], [0, 2.4], [10, 2.8], [20, 3.3], [30, 4.1], [40, 5.1], [50, 6.1], [60, 6.95], [70, 7.1], [80, 6.9], [90, 6.5], [104, 6]];
const M0 = -2.4, M1 = 3.2, O0 = -5.6, O1 = 6.4, GAP = .25;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k;
  const level = (line, u) => { let i = 1; while (i < line.length - 1 && line[i][0] < u) i++; const [a, b] = [line[i - 1], line[i]]; return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]); };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  const bar = (mat, a, b, w, d) => { const t = unit(sub(b, a)), s = Math.abs(t[1]) > .97 ? [0, 0, 1] : unit(cross([0, 1, 0], t)), n = unit(cross(t, s)), p = (o, i, j) => o.map((v, c) => v + s[c] * i * w / 2 + n[c] * j * d / 2); for (const [i, j, i2, j2, h] of [[-1, 1, 1, 1, n], [-1, -1, 1, -1, n.map((v) => -v)], [1, -1, 1, 1, s], [-1, -1, -1, 1, s.map((v) => -v)]]) k.quad(mat, p(a, i, j), p(b, i, j), p(b, i2, j2), p(a, i2, j2), h); };
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  // A path: boards, steel edge girders of a given depth, closed soffit and ends.
  const path = (line, z0, z1, depth, from = -999, to = 999) => {
    const pts = [[from, 0], ...line, [to, 0]].filter(([u], i, l) => i > 0 && i < l.length - 1 && u > from && u < to), P = [...(from > line[0][0] ? [[from, level(line, from)]] : []), ...pts, ...(to < line[line.length - 1][0] ? [[to, level(line, to)]] : [])];
    const under = (y) => Math.max(y - depth, -.4);
    P.slice(1).forEach(([u1, y1], i) => { const [u0, y0] = P[i]; k.quad('wood', [u0, y0, z0 + .12], [u1, y1, z0 + .12], [u1, y1, z1 - .12], [u0, y0, z1 - .12], [0, 1, 0]); k.quad('shade', [u0, under(y0), z0], [u1, under(y1), z0], [u1, under(y1), z1], [u0, under(y0), z1], [0, -1, 0]); for (const [z, s] of [[z0, -1], [z1, 1]]) { k.quad('steel', [u0, under(y0), z], [u1, under(y1), z], [u1, y1 + .1, z], [u0, y0 + .1, z], [0, 0, s]); k.quad('steel', [u0, y0 + .1, z], [u1, y1 + .1, z], [u1, y1 + .1, z - s * .12], [u0, y0 + .1, z - s * .12], [0, 1, 0]); } });
    for (const [[u, y], s] of [[P[0], -1], [P[P.length - 1], 1]]) k.quad('steel', [u, under(y), z0], [u, under(y), z1], [u, y, z1], [u, y, z0], [s, 0, 0]);
  };
  // Railing: inclined posts, a broad steel handrail and the cable net shown as thin lines.
  const rail = (line, z, from, to, s) => {
    const step = near ? 2.5 : 10, n = Math.round((to - from) / step), at = (i, h) => { const u = from + (to - from) * i / n; return [u, level(line, u) + h, z + s * h * .12]; };
    for (let i = 0; i <= n; i++) { bar('steel', at(i, .05), at(i, 1.12), near ? .09 : .16, near ? .14 : .2); if (i) { bar('rail', at(i - 1, 1.15), at(i, 1.15), near ? .22 : .34, near ? .1 : .2); if (near) for (const h of [.3, .57, .84]) bar('steel', at(i - 1, h), at(i, h), .035, .035); } }
  };

  k.within({ x: 30.2, z: -16.5, r: -39.7 * Math.PI / 180 }, () => {
    path(MIDDLE, M0, M1, .8); path(OUTER, O0, M0 - GAP, .6); path(OUTER, M1 + GAP, O1, .6);
    // Where the paths meet, narrow boards close the gaps; beyond the right quay the deck is one full width.
    path(OUTER, M0 - GAP, M1 + GAP, .55, 45, 104);
    for (const [a, b] of [[-93, -87], [14, 19]]) for (const [z0, z1] of [[M0 - GAP, M0], [M1, M1 + GAP]]) k.quad('wood', [a, level(OUTER, a) + .02, z0], [b, level(OUTER, b) + .02, z0], [b, level(MIDDLE, b) + .02, z1], [a, level(MIDDLE, a) + .02, z1], [0, 1, 0]);

    rail(MIDDLE, M0 + .06, -172, -94, 1); rail(MIDDLE, M1 - .06, -172, -94, -1); rail(MIDDLE, M0 + .06, -86, 13, 1); rail(MIDDLE, M1 - .06, -86, 13, -1);
    if (near) { rail(MIDDLE, M0 + .06, 20, 44, 1); rail(MIDDLE, M1 - .06, 20, 44, -1); }
    rail(OUTER, O0 + .06, -150, 103, 1); rail(OUTER, O1 - .06, -150, 103, -1);
    if (near) for (const [z, s] of [[M0 - GAP - .06, -1], [M1 + GAP + .06, 1]]) { rail(OUTER, z, -150, -94, s); rail(OUTER, z, 20, 45, s); }
    if (near) bar('rail', [45, level(OUTER, 45) + 1.15, M0 - GAP], [45, level(OUTER, 45) + 1.15, M1 + GAP], .22, .1);

    // The lens over the river: V posts and cross beams tie the arched middle path to the hanging outer paths.
    for (let u = -80; u <= 9; u += near ? 6.35 : 9.5) {
      const lo = level(OUTER, u), hi = level(MIDDLE, u); k.block('steel', [u, lo - .85, (O0 + O1) / 2], [.4, .5, O1 - O0 - .4], {});
      if (hi - .8 > lo + .25) for (const z of [M0 - GAP / 2, M1 + GAP / 2]) { const w = Math.min(near ? 1.2 : 2, (hi - lo) * (near ? .42 : .6)); for (const s of [-1, 1]) bar('steel', [u, lo - .5, z], [u + s * w, hi - .3, z], near ? .16 : .3, near ? .26 : .5); }
    }
    // Inclined legs on both quays.
    const legs = (u, y, zs) => zs.forEach((z) => { for (const s of [-1, 1]) bar('rail', [u + s * 1.9, -2.4, z], [u + s * .4, y, z], .75, .8); k.block('stone', [u, .1, z], [5.4, .5, 1.5], { skip: 'b' }); });
    legs(43, 4.75, [-4.2, 5]); legs(66, 6.45, [-4.2, 5]); legs(88, 5.95, [-4.2, 5]); legs(-118, 4.9, [-1.5, 2.3]); legs(-145, 7.3, [-1.5, 2.3]);
    for (const u of [43, 66, 88]) k.block('steel', [u, level(OUTER, u) - .8, (O0 + O1) / 2], [.7, .5, O1 - O0 - .4], {});

    // Landings: the library terrace with its wooden steps, and the terrace of the park.
    const steps = (x, dir, top, mat, z0, z1, n, run) => { for (let i = 0; i < n; i++) { const a = x + dir * i * run, h = top * (1 - (i + 1) / (n + 1)); box(mat, Math.min(a, a + dir * run), Math.max(a, a + dir * run), z0, z1, 0, h, dir > 0 ? 'bw' : 'be'); } };
    box('stone', -182, -173, -7, 7.8, 0, 8.58); steps(-182, -1, 8.58, 'wood', -7, 7.8, near ? 18 : 6, near ? .8 : 2.4);
    // Dark openings of the rooms under the terrace, on the river end and both sides.
    { const e = near ? .22 : .55, q = near ? .24 : .55; box('shade', -173, -173 + e, -5.4, 6.2, .6, 4.6, 'w'); box('shade', -181, -174, -7 - e, -7, .6, 4.6, 's'); box('shade', -181, -174, 7.8, 7.8 + e, .6, 4.6, 'n'); for (const x of near ? [-179.2, -177.5, -175.8] : [-177.5]) for (const [z0, z1] of [[-7 - e - q, -7], [7.8, 7.8 + e + q]]) box('stone', x - .25, x + .25, z0, z1, 0, 4.9, ''); box('stone', -182.2, -172.5, -7.5, 8.3, 7.9, 8.4, ''); }
    box('stone', 104, 112, -7, 7.8, 0, 5.98); steps(112, 1, 5.98, 'stone', -7, 7.8, near ? 14 : 5, near ? .85 : 2.4);
    for (const [a, b, y] of [[-182, -173, 8.58], [104, 112, 5.98]]) for (const z of [-6.8, 7.6]) { bar('rail', [a, y + 1.1, z], [b, y + 1.1, z], near ? .2 : .34, near ? .1 : .2); for (let i = 0; i <= (near ? 4 : 1); i++) bar('steel', [a + (b - a) * i / (near ? 4 : 1), y, z], [a + (b - a) * i / (near ? 4 : 1), y + 1.1, z], .12, .12); }
    // Glass lift from the lower quay.
    box('glass', 45.2, 47.6, 6.9, 9.3, 0, 9, ''); for (const x of [45.2, 47.6]) for (const z of [6.9, 9.3]) k.block('steel', [x, 4.6, z], [.26, 9.2, .26], { skip: 'b' }); box('steel', 45, 47.8, 6.7, 9.5, 9, 9.25, ''); for (const y of [2.2, 4.5, 6.8]) box('steel', 45.05, 47.75, 6.75, 9.45, y, y + (near ? .16 : .3), '');
  });
  return k.finish();
}
