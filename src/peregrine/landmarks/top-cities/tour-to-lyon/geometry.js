// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, bays, rect, offset } from './tour-to-lyon-parts.js';
import { SPEC, PALETTES } from './config.js';

const hash = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
// Local frame: origin at the south-west corner of the base, +X along the south front, north is -Z.
const BASE = 50.2, DEEP = 45.8, COURT = 20.2, INNER = 67.3, NORTH = 87.7;
const TOWER = { w: 44, s: -7, n: -39 }, ROOF = 34.6, DECK = 33.8, BODY = 10.6, FLOOR = 3.735, CROWN = 162.4;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { plant: 'court', fin: 'skin' } }), { near } = k;
  const face = (a, c) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), x = (c[0] - a[0]) / L, z = (c[1] - a[1]) / L; return { L, dir: [x, 0, z], n: [z, 0, -x], at: (u, y, d = 0) => [a[0] + x * u - z * d, y, a[1] + z * u + x * d] }; };
  const pane = (id) => { const h = hash(id); return h < .13 ? 'lit' : h < .5 ? 'glass2' : 'glass'; };

  /** Office cladding: dark spandrels and a band of panes, every one folded in plan, each floor the other way. */
  function pleats(a, c, y0, floors, seed) {
    const f = face(a, c), n = Math.round(f.L / (near ? 1.57 : 4.9)), m = f.L / n, post = near ? .32 : .8, D = .34;
    const strip = (lo, hi) => k.quad('skin', f.at(0, lo), f.at(f.L, lo), f.at(f.L, hi), f.at(0, hi), f.n);
    let from = y0;
    for (let q = 0; q < floors; q++) {
      const lo = y0 + q * FLOOR + 1.35, hi = y0 + (q + 1) * FLOOR - .3, way = q % 2; strip(from, lo); from = hi;
      for (let i = 0; i < n; i++) {
        const l = i * m + post / 2, r = (i + 1) * m - post / 2, mat = pane(seed + q * 131 + i * 7);
        k.quad('skin', f.at(i ? r - m : 0, lo), f.at(l, lo), f.at(l, hi), f.at(i ? r - m : 0, hi), f.n);
        if (!near) { k.quad(mat, f.at(l, lo), f.at(r, lo), f.at(r, hi), f.at(l, hi), f.n); continue; }
        const dl = way ? D : 0, dr = way ? 0 : D, deep = way ? l : r, s = way ? 1 : -1;
        k.quad(mat, f.at(l, lo, dl), f.at(r, lo, dr), f.at(r, hi, dr), f.at(l, hi, dl), f.n);
        k.quad('fin', f.at(deep, lo), f.at(deep, lo, D), f.at(deep, hi, D), f.at(deep, hi), f.dir.map((v) => v * s));
        k.poly('plant', [f.at(l, lo), f.at(r, lo), f.at(deep, lo, D)], [0, 1, 0]); k.poly('fin', [f.at(l, hi), f.at(r, hi), f.at(deep, hi, D)], [0, -1, 0]);
      }
      k.quad('skin', f.at(f.L - post / 2, lo), f.at(f.L, lo), f.at(f.L, hi), f.at(f.L - post / 2, hi), f.n);
    }
    return { f, end: from, strip };
  }
  /** Hotel cladding: square windows punched one by one. */
  const punched = (mat, a, c, y0, y1, seed) => {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.round(L / (near ? 3.35 : 5)), rows = near ? 7 : 5, step = (ROOF - 1 - y0) / rows, list = [];
    for (let q = 0; q < rows; q++) for (const o of bays(n, .8, L - .8, { w: near ? 1.5 : 2.1, y0: y0 + q * step + .95, y1: y0 + q * step + (near ? 2.75 : 3.6), depth: .28, side: mat === 'court' ? 'court' : 'fin' })) list.push({ ...o, glass: pane(seed + q * 53 + Math.round(o.u * 3)) });
    k.wall(mat, a, c, y0, y1, list);
  };
  /** Two glazed ground storeys: tall shop bays under a lower row of windows. */
  const shops = (a, c, y0 = 0) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.round(L / (near ? 4.2 : 6)), w = (L - .8) / n; k.wall('skin', a, c, y0, BODY, [...bays(n, .4, L - .4, { w: w - .45, y0: y0 + .25, y1: 5.9, depth: .3, glass: 'shop', mull: 1, bar: .07, side: 'fin' }), ...bays(n, .4, L - .4, { w: w - .9, y0: 7.2, y1: 9.7, depth: .3, glass: 'glass2', side: 'fin' })]); };

  k.within({ x: -11.9, z: 34.3, r: -.1241 }, () => {
    const SW = [0, 0], SE = [BASE, 0], NW = [0, -NORTH], NE = [BASE, -NORTH], TW = [0, -DEEP], TE = [BASE, -DEEP], CI = [COURT, -DEEP], CO = [COURT, -INNER], CE = [BASE, -INNER];
    // West front to boulevard Vivier-Merle: offices, then the hotel, one flush plane.
    shops(SW, TW); shops(TW, NW); shops(NW, NE); shops(NE, CE); shops(TE, [BASE, -3.4]);
    const office = (a, c, seed) => { const p = pleats(a, c, BODY, 6, seed); p.strip(p.end, ROOF); };
    office(SW, TW, 11); office(TE, SE, 503); office(SE, SW, 907);
    punched('skin', TW, NW, BODY, ROOF, 41); punched('skin', NW, NE, BODY, ROOF, 77); punched('skin', NE, CE, BODY, ROOF, 99);
    // The hotel court opens east; its walls are pale.
    punched('court', CE, CO, 0, ROOF, 201); punched('court', CO, CI, 0, ROOF, 233); punched('court', CI, TE, 0, ROOF, 271);
    // South side: the body hangs over a recessed storey and a glazed hall.
    const hall = [[BASE - .01, -1.3], [0, -1.3]], back = [[BASE - .01, -3.4], [0, -3.4]], H = 6.4;
    k.wall('skin', ...hall, 0, H, bays(near ? 12 : 8, .3, BASE - .3, { w: near ? 3.7 : 5.4, y0: .25, y1: 5.8, depth: .3, glass: 'shop', mull: 1, bar: .07, side: 'fin' }));
    k.wall('skin', ...back, H, BODY, bays(near ? 12 : 8, .3, BASE - .3, { w: near ? 3.2 : 4.8, y0: 7.2, y1: 9.7, depth: .3, glass: 'glass2', side: 'fin' }));
    k.flat('fin', rect(BASE, 3.4, BASE / 2, -1.7), BODY, false); k.flat('deck', rect(BASE, 2.1, BASE / 2, -2.35), H);
    // Base roof with its parapet.
    const ring = [SW, TW, NW, NE, CE, CO, CI, TE, SE], inner = offset(ring, -.45);
    k.flat('skin', ring, ROOF, true, [[...inner].reverse()]); k.walls('skin', [...inner].reverse(), DECK, ROOF, null, { keep: true });
    k.flat('deck', inner, DECK);
    if (near) { for (let i = 0; i < 6; i++) { k.block('fin', [5 + i * 7.6, DECK + .25, -3.6], [3.2, .5, 3.4]); k.block('fin', [5 + i * 7.6, DECK + .25, -42.3], [3.2, .5, 3.4]); } }
    k.block('plant', [27, DECK + .55, -77.5], [34, 1.1, 5]); k.block('plant', [9, DECK + .55, -60], [4, 1.1, 20]);

    // The tower: flush with the base on the west, set back on the three other sides.
    const { w, s, n } = TOWER, A = [0, s], B = [0, n], C = [w, n], E = [w, s], START = ROOF + .4;
    for (const [a, c, seed, foot] of [[A, B, 1301, ROOF], [B, C, 2203, DECK], [C, E, 3109, DECK], [E, A, 4021, DECK]]) {
      const p = pleats(a, c, START, 34, seed), f = p.f; p.strip(foot, START); p.strip(p.end, CROWN);
      // Crown: tall ribbed screen round the plant.
      k.quad('crown', f.at(0, CROWN), f.at(f.L, CROWN), f.at(f.L, SPEC.height), f.at(0, SPEC.height), f.n);
      const ribs = Math.round(f.L / (near ? 1.57 : 4.4)), h = SPEC.height - CROWN;
      for (let i = 0; i < ribs; i++) { const u = (i + .5) * f.L / ribs, t = near ? .16 : .7, y = SPEC.height, d = near ? -.24 : -.6; k.quad('fin', f.at(u - t, y - h, d), f.at(u + t, y - h, d), f.at(u + t, y, d), f.at(u - t, y, d), f.n); if (near) { for (const q of [-1, 1]) k.quad('fin', f.at(u + q * t, y - h, d), f.at(u + q * t, y - h, 0), f.at(u + q * t, y, 0), f.at(u + q * t, y, d), f.dir.map((v) => v * q)); k.poly('fin', [f.at(u - t, y, d), f.at(u + t, y, d), f.at(u + t, y, 0), f.at(u - t, y, 0)], [0, 1, 0]); k.poly('fin', [f.at(u - t, y - h, d), f.at(u + t, y - h, d), f.at(u + t, y - h, 0), f.at(u - t, y - h, 0)], [0, -1, 0]); } }
    }
    const top = [A, B, C, E], lip = offset(top, -.6), D = SPEC.height - 5.2;
    k.flat('skin', top, SPEC.height, true, [[...lip].reverse()]); k.walls('crown', [...lip].reverse(), D, SPEC.height, null, { keep: true }); k.flat('deck', lip, D);
    // Roof plant, as on the aerial photograph.
    k.block('plant', [9, D + 1.6, -23], [7, 3.2, 21]); k.block('plant', [15.5, D + 1.1, -20], [6, 2.2, 11]); k.block('plant', [25, D + .9, -23], [6.4, 1.8, 13]); k.block('plant', [39.6, D + 1.2, -14], [1.6, 2.4, 9]); k.block('plant', [39.6, D + 1.2, -32], [1.6, 2.4, 9]);
    if (near) for (let i = 0; i < 4; i++) k.block('plant', [33.6, D + .8, -13 - i * 6], [3.6, 1.6, 3.4]);
  });
  return k.finish();
}
