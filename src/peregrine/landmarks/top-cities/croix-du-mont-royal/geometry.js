// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './croix-du-mont-royal-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: the upright stands on (0, 0), the arms run along X and the faces look to -Z
// (turned to bearing 50°, north-east over the city).
const A = 1.15;                      // half side of the square upright (and half depth of the arms)
const SPAN = 5.5, Y0 = 26, Y1 = 28.3, TOP = 31.4;
const COLLAR = { y0: 9.2, r0: 2.75, y1: 10.6, r1: 4.2 };
const SKIRT = [[.6, 6.6], [4.4, 3.7], [COLLAR.y0, COLLAR.r0]]; // [y, circumradius]
const oct = (r, i) => { const t = Math.PI / 8 + i * Math.PI / 4; return [r * Math.cos(t), r * Math.sin(t)]; };
const radius = (y) => { const i = y < SKIRT[1][0] ? 0 : 1, [a, ra] = SKIRT[i], [c, rc] = SKIRT[i + 1]; return ra + (rc - ra) * (y - a) / (c - a); };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k;
  const W = near ? .24 : .46, B = near ? .11 : .26; // chord and brace sections
  const bar = (a, c, w = B) => k.beam('steel', a, c, w, w);
  /** A lattice face between two rails p and q: rungs at every station and an X in every bay. */
  const lace = (p, q, n, w = B) => { for (let i = 0; i <= n; i++) bar(p(i / n), q(i / n), w); for (let i = 0; i < n; i++) { bar(p(i / n), q((i + 1) / n), w); bar(q(i / n), p((i + 1) / n), w); } };
  const mix = (a, c) => (t) => a.map((v, i) => v + (c[i] - v) * t);
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  /** Four-sided mast section from half width h0 at y0 to h1 at y1. */
  const mast = (y0, h0, y1, h1, n, chord = W) => corners.forEach(([x, z], i) => {
    const [u, v] = corners[(i + 1) % 4], p = mix([x * h0, y0, z * h0], [x * h1, y1, z * h1]), q = mix([u * h0, y0, v * h0], [u * h1, y1, v * h1]);
    bar(p(0), p(1), chord); lace(p, q, n);
  });

  k.within({ r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // The cross: upright in three stages, then the two box arms.
    mast(15.8, A, Y0, A, near ? 7 : 4); mast(Y0, A, Y1, A, 1); mast(Y1, A, TOP - .2, A, near ? 2 : 1);
    for (const x of [-A, A]) bar([x, TOP - .2, -A], [x, TOP - .2, A], W);
    for (const s of [-1, 1]) {
      const n = near ? 4 : 3, rail = (y, z) => mix([s * A, y, z], [s * SPAN, y, z]);
      for (const y of [Y0, Y1]) for (const z of [-A, A]) bar(rail(y, z)(0), rail(y, z)(1), W);
      for (const z of [-A, A]) lace(rail(Y0, z), rail(Y1, z), n);
      for (const y of [Y0, Y1]) lace(rail(y, -A), rail(y, A), n);
      const e = s * SPAN;
      for (const z of [-A, A]) bar([e, Y0, z], [e, Y1, z], W);
      for (const y of [Y0, Y1]) bar([e, y, -A], [e, y, A], W);
      bar([e, Y0, -A], [e, Y1, A]); bar([e, Y1, -A], [e, Y0, A]);
    }
    // Splayed foot of the mast above the collar, with its outer stays.
    mast(COLLAR.y0, 1.75, 15.8, A, near ? 4 : 2);
    for (const [x, z] of corners) bar([x * 2.35, COLLAR.y1 - .1, z * 2.35], [x * A, 17.2, z * A], near ? .1 : .24);
    // The splayed legs inside the base, seen through the arches and the window.
    mast(.55, 2.6, COLLAR.y0, 1.75, near ? 4 : 2, near ? .28 : .4);
    if (near) bar([0, .6, 0], [0, Y0, 0], .14); // the service ladder's spine

    // Base: eight flared ribs, perforated sheets between them, two arched ways through.
    const sheet = (pts, hint) => { k.poly('screen', pts, hint); if (near) k.poly('screen', pts.map(([x, y, z]) => [x * .985, y, z * .985]), hint.map((v) => -v)); };
    for (let i = 0; i < 8; i++) {
      const p = oct(1, i), q = oct(1, i + 1), mid = (i + 1) * Math.PI / 4, hint = [Math.cos(mid), .5, Math.sin(mid)];
      const at = (t, y, proud = 0) => { const r = radius(y) + proud; return [r * (p[0] + (q[0] - p[0]) * t), y, r * (p[1] + (q[1] - p[1]) * t)]; };
      for (let s = 0; s < 2; s++) k.beam('concrete', [p[0] * (SKIRT[s][1] + .06), SKIRT[s][0], p[1] * (SKIRT[s][1] + .06)], [p[0] * (SKIRT[s + 1][1] + .06), SKIRT[s + 1][0], p[1] * (SKIRT[s + 1][1] + .06)], near ? .36 : .5);
      const gate = i === 5 || i === 1; // the faces the cross looks to and from
      const crown = (t) => 2.7 + 1.25 * Math.sin(Math.PI * t);
      const rows = [[.6, 2.5], [2.5, 4.4], [4.4, 5.6], [5.6, 7.6], [7.6, COLLAR.y0]];
      for (const [j, [y0, y1]] of rows.entries()) {
        if (gate && j < 2) continue;
        if (gate && j === 3) { // framed window on to the lattice
          for (const [a, c] of [[.02, .2], [.8, .98]]) sheet([at(a, y0 + .05), at(c, y0 + .05), at(c, y1 - .05), at(a, y1 - .05)], hint);
          for (const t of [.2, .5, .8]) bar(at(t, y0), at(t, y1), near ? .1 : .2);
          bar(at(.2, y0), at(.8, y1)); bar(at(.8, y0), at(.2, y1)); continue;
        }
        for (const [a, c] of near ? [[.015, .485], [.515, .985]] : [[.01, .99]]) sheet([at(a, y0 + .06), at(c, y0 + .06), at(c, y1 - .06), at(a, y1 - .06)], hint);
      }
      if (gate) {
        const n = near ? 10 : 5;
        for (let j = 0; j < n; j++) { const a = j / n, c = (j + 1) / n; sheet([at(a, crown(a)), at(c, crown(c)), at(c, 4.4), at(a, 4.4)], hint); k.beam('concrete', at(a, crown(a), .04), at(c, crown(c), .04), near ? .22 : .34); }
      }
      // Collar: a flared ring of open frames under the mast.
      const lo = [p[0] * COLLAR.r0, COLLAR.y0, p[1] * COLLAR.r0], lq = [q[0] * COLLAR.r0, COLLAR.y0, q[1] * COLLAR.r0], hi = [p[0] * COLLAR.r1, COLLAR.y1, p[1] * COLLAR.r1], hq = [q[0] * COLLAR.r1, COLLAR.y1, q[1] * COLLAR.r1];
      bar(lo, lq, near ? .18 : .3); k.beam('concrete', hi, hq, near ? .3 : .42); k.beam('concrete', lo, hi, near ? .22 : .34);
      bar(mix(lo, lq)(.5), mix(hi, hq)(.5), near ? .1 : .22);
      const lip = (t) => mix(mix(lo, lq)(t), mix(hi, hq)(t));
      for (const [a, c] of [[0, .22], [.78, 1]]) { const pts = [lip(0)(a), lip(0)(c), lip(1)(c), lip(1)(a)]; k.poly('screen', pts, [Math.cos(mid), -.8, Math.sin(mid)]); if (near) k.poly('screen', pts.map(([x, y, z]) => [x, y + .06, z]), [-Math.cos(mid), .8, -Math.sin(mid)]); }
      // Footing: the concrete shoe under each rib.
      k.block('concrete', [p[0] * 6.75, .5, p[1] * 6.75], [1, 1, .75], { r: Math.atan2(p[1], p[0]) });
    }
    // Low stone footing all round, open at the two passages only in its height.
    k.prism('stone', Array.from({ length: 8 }, (_, i) => oct(6.85, i)), 0, .6);

    // Lamps along the outline of both faces.
    const outline = [[-A, 16], [-A, Y0], [-SPAN, Y0], [-SPAN, Y1], [-A, Y1], [-A, TOP - .18], [A, TOP - .18], [A, Y1], [SPAN, Y1], [SPAN, Y0], [A, Y0], [A, 16]];
    const R = near ? .33 : .54, step = near ? .75 : 1.45;
    const lamp = (x, y, z) => { const v = [[x + R, y, z], [x, y + R, z], [x - R, y, z], [x, y - R, z]]; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) k.poly('lamp', [v[i], v[(i + 1) % 4], [x, y, z + s * R]], [v[i][0] + v[(i + 1) % 4][0] - 2 * x, v[i][1] + v[(i + 1) % 4][1] - 2 * y, s]); };
    for (let i = 0; i + 1 < outline.length; i++) {
      const [a, b] = outline[i], [c, d] = outline[i + 1], n = Math.max(1, Math.round(Math.hypot(c - a, d - b) / step));
      for (let j = 0; j < n; j++) for (const z of [-A - .17, A + .17]) lamp(a + (c - a) * j / n, b + (d - b) * j / n, z);
    }
  });
  return k.finish();
}
