// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './tours-duo-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x east, z south, between the two towers. Corners [x, z] or [x, z, y] read on the national LiDAR surface.
const FOOT1 = [[37, 35], [12, 15], [7, 17], [-11, 5.6], [-17, 1.6], [-51, 16], [0, 67], [8, 59]];
const LOW1 = [[-14, 5, 0], [31, 33, 0], [6, 62, 0], [-1, 66.5, 0], [-50, 16.5, 0]], CUT1 = [[-16, 14, 129], [27, 37, 129], [3, 70, 129], [-6, 76, 129], [-45, 27, 129]];
const LOW2 = [[-17, 18, 133], [23, 36, 133], [2, 67, 133], [-44, 29, 133]], TOP2 = [[-18, 15.5, 162], [26, 34, 168.5], [3.5, 69.5, 178], [-48, 29.5, 169]];
/** Second tower: [y0, y1, ring], stepping back towards the south-east as it climbs. */
const TIERS = [
  [0, 18, [[-16, -27], [39, 5.5], [39, 12], [12.5, 30], [-20, -4], [-22, -12]]],
  [18, 28, [[-16, -27], [35, 3.14], [31, 12], [10, 27], [-20, -4], [-22, -12]]],
  [28, 75, [[-16, -27], [30, .18], [27, 9], [8, 25.5], [-20, -4], [-22, -12]]],
  [75, 96, [[-16, -27], [22, -4.55], [18, 6], [8, 19], [-5, 10], [-20, -4.4], [-22, -12]]],
  [96, 110, [[-16, -27], [14, -9.27], [11, 5], [5, 13], [-4, 7], [-20, -4.8], [-22, -12]]],
];
const PLATE = [[-17, -25.5, 127], [21, -4, 115.6], [11, 8, 116.6], [-16, -8, 125.4]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { green: 'metal', edge: 'metal' } }), { near } = k;
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, mix = (a, b, t) => a + (b - a) * t, mix3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t)), p3 = ([x, z, y]) => [x, y, z];
  /** A leaning glass face between a lower edge a0-b0 and an upper edge a1-b1 (outside on the left hand): panes in three tones behind proud floor lines. */
  const curtain = (a0, b0, a1, b1, floors, opt = {}) => {
    const L = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]), n = Math.max(1, Math.round(L / (near ? 4.2 : 8))), out = [(b0[1] - a0[1]) / L, -(b0[0] - a0[0]) / L], hint = [out[0], 0, out[1]], step = near ? 1 : 2, rows = Math.max(1, Math.round(floors / step));
    const at = (s, t, off = 0) => { const q = mix3(mix3(a0, b0, s), mix3(a1, b1, s), t); return [q[0] + out[0] * off, q[2], q[1] + out[1] * off]; };
    for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const v = rnd(), slot = opt.slot?.(i / n, r / rows); k.quad(slot ? 'slot' : opt.gold?.(i / n, r / rows, v) ? 'gold' : v < .28 ? 'deep' : v > .74 ? 'sheen' : 'glass', at(i / n, r / rows), at((i + 1) / n, r / rows), at((i + 1) / n, (r + 1) / rows), at(i / n, (r + 1) / rows), hint); }
    const o = near ? .2 : .75, h = (near ? .4 : 1.1) / (a1[2] - a0[2]); for (let r = near ? 1 : 1; r < rows; r++) k.quad('line', at(.004, r / rows, o), at(.996, r / rows, o), at(.996, r / rows + h, o), at(.004, r / rows + h, o), hint);
    if (near) for (let i = 0; i <= n; i++) { const s = Math.min(.997, Math.max(.003, i / n)), w = .16 / L; k.quad('line', at(s - w, 0, .32), at(s + w, 0, .32), at(s + w, 1, .32), at(s - w, 1, .32), hint); }
  };
  const loop = (lo, hi, floors, opts = []) => lo.forEach((p, i) => curtain(p, lo[(i + 1) % lo.length], hi[i], hi[(i + 1) % hi.length], floors, opts[i]));
  const lid = (mat, ring, up = 1) => k.poly(mat, ring.map(p3), [0, up, 0]);

  // ---- Tower 1, 180 m: a leaning prism cut through at 129 m, with a second block set back on top of the cut.
  k.prism('deep', FOOT1, 0, 10.4, { cap: 'metal' }); if (near) { k.band('line', FOOT1, 4.8, 5.4, .2); k.band('metal', FOOT1, 10.4, 11.2, .12, { lid: true }); }
  const mid = LOW1.map((p, i) => mix3(p, CUT1[i], 10.4 / 129));
  const slotNE = (s, t) => (s > .3 && s < .75 && Math.abs(t - (.56 - (s - .3) * .05)) < .012) || (s > .15 && s < .62 && Math.abs(t - .5) < .012) || (s > .32 && s < .7 && Math.abs(t - .29) < .012);
  const slotSW = (s, t) => (s > .2 && s < .6 && Math.abs(t - .66) < .012) || (s > .35 && s < .8 && Math.abs(t - .57) < .012);
  loop(mid, CUT1, 30, [{ slot: near ? slotNE : undefined }, {}, {}, { slot: near ? slotSW : undefined, gold: near ? (s, t, v) => t < .5 && v > .28 && v < .28 + .2 * (.5 - t) : undefined }, {}]);
  lid('roof', CUT1); const neck = LOW2.map(([x, z]) => [x + (-9 - x) * .07, z + (38 - z) * .07]); k.prism('slot', neck, 129, 133, { top: false });
  lid('slot', LOW2, -1); loop(LOW2, TOP2, 9); lid('roof', TOP2.map(([x, z, y]) => [x, z, y - 1.4]));
  TOP2.forEach((p, i) => { const q = TOP2[(i + 1) % 4]; const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / L * .6, (q[0] - p[0]) / L * .6]; k.quad('line', p3(p), p3(q), [q[0] + n[0], q[2], q[1] + n[1]], [p[0] + n[0], p[2], p[1] + n[1]], [0, 1, 0]); k.quad('line', [p[0] + n[0], p[2] - 1.4, p[1] + n[1]], [q[0] + n[0], q[2] - 1.4, q[1] + n[1]], [q[0] + n[0], q[2], q[1] + n[1]], [p[0] + n[0], p[2], p[1] + n[1]], [n[0], 0, n[1]]); });
  // Dark joints and the glazed disc on the sloping roof.
  if (near) { const onRoof = (s, t, up = .15) => { const q = mix3(mix3(TOP2[3], TOP2[0], s), mix3(TOP2[2], TOP2[1], s), t); return [q[0], q[2] - 1.4 + up, q[1]]; }; for (const [s0, t0, s1, t1] of [[.5, .03, .5, .97], [.03, .3, .97, .3], [.03, .62, .97, .62]]) { const w = .008; k.quad('slot', onRoof(s0 - (s0 === s1 ? w : 0), t0 - (t0 === t1 ? w : 0)), onRoof(s1 - (s0 === s1 ? w : 0), t1 - (t0 === t1 ? w : 0)), onRoof(s1 + (s0 === s1 ? w : 0), t1 + (t0 === t1 ? w : 0)), onRoof(s0 + (s0 === s1 ? w : 0), t0 + (t0 === t1 ? w : 0)), [0, 1, 0]); } k.poly('glass', Array.from({ length: 16 }, (_, i) => { const a = i / 8 * Math.PI; return onRoof(.27 + .17 * Math.cos(a), .8 + .13 * Math.sin(a), .3); }), [0, 1, 0]); }

  // ---- Tower 2, 122 m, stepping back floor by floor under a slanted dark plate.
  k.within({ x: -65, z: -22 }, () => {
    { const low = [[-35, -18], [-16.4, -26.6], [-22.4, -12], [-20.4, -4.2]]; k.prism('deep', low, 0, 8, { cap: 'roof' }); for (const y of near ? [3.6, 7.2] : [6.8]) k.band('metal', low, y, y + (near ? .7 : 1.2), near ? .2 : .55); }
    TIERS.forEach(([y0, y1, ring], t) => {
      const fl = Math.round((y1 - y0) / 3.6), up = TIERS[t + 1]?.[2]; k.flat('roof', ring, y1);
      ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], west = n[0] < -.8, end = i === ring.length - 1 || west;
        if (end) { // Brown louvred end towards the railway.
          k.wall('brown', a, b, y0, y1, []); const st = near ? 1 : 3; for (let f = 0; f < fl; f += st) { const y = y0 + (f + .35) * (y1 - y0) / fl, o = near ? .12 : .4, h = near ? 1.5 : 5; if (y + h < y1) k.quad('deep', [a[0] + n[0] * o + (b[0] - a[0]) * .05, y, a[1] + n[1] * o + (b[1] - a[1]) * .05], [b[0] + n[0] * o - (b[0] - a[0]) * .05, y, b[1] + n[1] * o - (b[1] - a[1]) * .05], [b[0] + n[0] * o - (b[0] - a[0]) * .05, y + h, b[1] + n[1] * o - (b[1] - a[1]) * .05], [a[0] + n[0] * o + (b[0] - a[0]) * .05, y + h, a[1] + n[1] * o + (b[1] - a[1]) * .05], [n[0], 0, n[1]]); } return; }
        const cols = Math.max(1, Math.round(L / (near ? 5 : 7))), rows = near ? fl : Math.max(1, Math.round(fl / 2)), dy = (y1 - y0) / rows;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const v = rnd(), P = (s, y) => [mix(a[0], b[0], s), y, mix(a[1], b[1], s)]; k.quad(v < .4 ? 'deep' : v > .8 ? 'sheen' : 'glass', P(c / cols, y0 + r * dy), P((c + 1) / cols, y0 + r * dy), P((c + 1) / cols, y0 + (r + 1) * dy), P(c / cols, y0 + (r + 1) * dy), [n[0], 0, n[1]]); }
        // Undulating metal sills, one a floor: deep and wavy on the railway side, plain on the others.
        const wavy = n[1] > .4 && n[0] < 0, segs = near ? Math.max(1, Math.round(L / (wavy ? 4 : 12))) : wavy ? Math.max(1, Math.round(L / 12)) : 1, h = near ? 1.05 : 2; for (let r = 0; r < rows; r++) { const y = y0 + r * dy, off = (s) => (wavy ? (near ? .75 : .55) + .4 * Math.sin(s * L * .22 + r * (near ? .55 : 1.6)) : .3) + (near ? 0 : .3), lift = (s) => (wavy && near ? .45 * Math.sin(s * L * .16 + r * .8) : 0) * (r ? 1 : 0); for (let c = 0; c < segs; c++) { const Q = (s, yy, o) => [mix(a[0], b[0], s) + n[0] * o, yy + lift(s), mix(a[1], b[1], s) + n[1] * o], s0 = c / segs, s1 = (c + 1) / segs; k.quad('metal', Q(s0, y, off(s0)), Q(s1, y, off(s1)), Q(s1, y + h, off(s1)), Q(s0, y + h, off(s0)), [n[0], 0, n[1]]); if (near && wavy) { k.quad('edge', Q(s0, y + h, off(s0)), Q(s1, y + h, off(s1)), Q(s1, y + h, 0), Q(s0, y + h, 0), [0, 1, 0]); if (r) k.quad('metal', Q(s0, y, off(s0)), Q(s1, y, off(s1)), Q(s1, y, 0), Q(s0, y, 0), [0, -1, 0]); } } }
      });
      // Planted edges of the terraces.
      if (near && up) for (let i = 1; i < 4; i++) { const p = ring[i], q = ring[(i + 1) % ring.length]; for (let j = 0; j < 7; j++) { const s = (j + .5) / 7, x = mix(p[0], q[0], s), z = mix(p[1], q[1], s), cx = -4, cz = -4, d = Math.hypot(x - cx, z - cz), w = 1.1 + rnd() * .9; k.block('green', [x - (x - cx) / d * 1.7, y1 + .5 + w * .3, z - (z - cz) / d * 1.7], [w * 1.3, 1 + w * .6, w], { r: .53 }); } }
    });
    const glassTop = [[-14.5, -23.5], [11, -8.43], [8, 3.4], [3, 9], [-3.4, 4.6], [-17, -6], [-18.6, -12]], under = ([x, z]) => 126.2 - (x + 17) * .3 + (z + 25) * .02 - 1.4;
    glassTop.forEach((a, i) => { const b = glassTop[(i + 1) % glassTop.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / (near ? 2.6 : 9))), o = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]; for (let j = 0; j < n; j++) { const p = [mix(a[0], b[0], j / n), mix(a[1], b[1], j / n)], q = [mix(a[0], b[0], (j + 1) / n), mix(a[1], b[1], (j + 1) / n)]; k.quad(j % 3 ? 'glass' : 'deep', [p[0], 110, p[1]], [q[0], 110, q[1]], [q[0], under(q) , q[1]], [p[0], under(p), p[1]], [o[0], 0, o[1]]); if (near) k.quad('line', [p[0] + o[0] * .2 - o[1] * -.12, 110, p[1] + o[1] * .2 - o[0] * .12], [p[0] + o[0] * .2 + o[1] * -.12, 110, p[1] + o[1] * .2 + o[0] * .12], [p[0] + o[0] * .2 + o[1] * -.12, under(p), p[1] + o[1] * .2 + o[0] * .12], [p[0] + o[0] * .2 - o[1] * -.12, under(p), p[1] + o[1] * .2 - o[0] * .12], [o[0], 0, o[1]]); } });
    lid('roof', glassTop.map((p) => [p[0], p[1], under(p)])); // the crown is closed under the plate
    const lower = PLATE.map(([x, z, y]) => [x, z, y - 1.5]); lid('slot', PLATE); lid('slot', lower, -1); PLATE.forEach((p, i) => { const q = PLATE[(i + 1) % 4]; k.quad('slot', p3(lower[i]), p3(lower[(i + 1) % 4]), p3(q), p3(p), [q[1] - p[1], 0, p[0] - q[0]]); });
    if (near) for (let r = 0; r < 3; r++) { const P = (s, t) => { const q = mix3(mix3(PLATE[0], PLATE[1], s), mix3(PLATE[3], PLATE[2], s), t); return [q[0], q[2] + .2, q[1]]; }, t = .12 + r * .29; k.quad('deep', P(.08, t), P(.92, t), P(.92, t + .19), P(.08, t + .19), [0, 1, 0]); }
  });
  return k.finish();
}
