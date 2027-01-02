// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, rect } from './roazhon-park-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, mix = (a, b, t) => a + (b - a) * t;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { fin: 'concrete', stair: 'panel' }, far: { fin: 'concrete', stair: 'concrete', girder: 'steel', truss: 'steel', dark: 'steel', ground: 'concrete', membrane: 'panel' } }), { near } = k, q = classic(k, { trim: 'concrete' });
  k.within({ x: -25, z: 0, r: -21 * DEG }, () => {
    // Pitch and its markings.
    k.flat('ground', rect(112, 75, 1, 10.5), .06); k.flat('grass', rect(107, 70, 1, 10.5), .18);
    if (near) { const line = (x, z, w, d) => k.flat('line', rect(w, d, x, z), .3); for (const s of [-1, 1]) { line(1, 10.5 + s * 34, 105, .3); line(1 + s * 52.5, 10.5, .3, 68); line(1 + s * 36, 10.5, .3, 40.3); for (const d of [-1, 1]) line(1 + s * 44.25, 10.5 + d * 20.15, 16.5, .3); } line(1, 10.5, .3, 68); for (let i = 0; i < 20; i++) { const t = i * 18 * DEG, c = 18 * DEG, p = (r, a) => [1 + r * Math.cos(a), .3, 10.5 + r * Math.sin(a)]; k.quad('line', p(9, t), p(9, t + c), p(9.3, t + c), p(9.3, t), [0, 1, 0]); } for (const s of [-1, 1]) { k.block('line', [1 + s * 53, 1.25, 6.85], [.15, 2.44, .15], { skip: 'b' }); k.block('line', [1 + s * 53, 1.25, 14.15], [.15, 2.44, .15], { skip: 'b' }); k.block('line', [1 + s * 53, 2.5, 10.5], [.15, .15, 7.4], { skip: '' }); } }
    // Two runs of raked seating: the three tall stands in one run, the lower river stand with round corners in another.
    const arc = (x, z, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = mix(a, b, i / n) * DEG; return [x + r * Math.cos(t), z + r * Math.sin(t)]; }), c = near ? 7 : 4;
    const RUNS = [
      { top: 21, inn: [[-54.5, 47], [-54.5, -22], [-52, -26.4], [54, -26.4], [56.5, -22], [56.5, 47]], out: [[-96.5, 47], [-96.5, -25], [-88, -56.5], [92, -56.5], [98.5, -21], [98.5, 47]] },
      { top: 16.2, inn: [[59, 48], ...arc(56, 46, 3, 20, 90, c - 1), [-54, 49], ...arc(-54, 46, 3, 90, 160, c - 1), [-57, 48]].filter((_, i, a) => a.length), out: [[91, 48], ...arc(66, 48, 25, 15, 90, c - 1), [-58, 73], ...arc(-58, 48, 25, 90, 165, c - 1), [-83, 48]] },
    ];
    const up = (v, y) => [v[0], y, v[1]];
    for (const { top, inn, out } of RUNS) {
      const n = inn.length, at = (i, t) => [mix(inn[i][0], out[i][0], t), mix(inn[i][1], out[i][1], t)], back = .86, cut = .36;
      for (let i = 0; i < n - 1; i++) {
        const strip = (mat, t0, y0, t1, y1, hint = null) => { const a = at(i, t0), b = at(i + 1, t0), d = at(i + 1, t1), e = at(i, t1), m = [inn[i][0] + inn[i + 1][0] - out[i][0] - out[i + 1][0], inn[i][1] + inn[i + 1][1] - out[i][1] - out[i + 1][1]], l = Math.hypot(...m); if (Math.hypot(b[0] - a[0], b[1] - a[1]) < .01 && Math.hypot(d[0] - e[0], d[1] - e[1]) < .01) return; k.quad(mat, up(a, y0), up(b, y0), up(d, y1), up(e, y1), hint || (y0 === y1 ? [0, 1, 0] : [m[0] / l, .8, m[1] / l])); };
        strip('dark', 0, .06, 0.001, 1.3); const steps = near ? 5 : 2, h = 6.4;
        for (let s = 0; s < steps; s++) { const f = (v) => mix(0, cut, v), y = (v) => mix(1.3, h, v); strip('seat', f(s / steps), y(s / steps), f((s + .86) / steps), y((s + .86) / steps)); strip('concrete', f((s + .86) / steps), y((s + .86) / steps), f((s + 1) / steps), y((s + 1) / steps)); }
        strip('dark', cut, h, cut + .001, 8.6); strip('concrete', cut + .001, 8.6, cut + .03, 8.6);
        for (let s = 0; s < steps; s++) { const f = (v) => mix(cut + .03, back, v), y = (v) => mix(8.6, top, v); strip('seat', f(s / steps), y(s / steps), f((s + .9) / steps), y((s + .9) / steps)); strip('concrete', f((s + .9) / steps), y((s + .9) / steps), f((s + 1) / steps), y((s + 1) / steps)); }
        // Outer skin: grey panels, a dark clad storey with long windows, concrete fins to the roof.
        const a = out[i], b = out[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1) continue; const lid = top + (top > 20 ? 5.4 : 3.6), P = [a, b], ribs = Math.max(1, Math.round(L / (near ? 9 : 18)));
        const w0 = at(i, .93), w1 = at(i + 1, .93); k.wall('panel', w0, w1, 0, lid);
        q.along(...P, () => {
          k.block('dark', [L / 2, 10.6, .3], [L, 3.6, 1.4], { skip: 'ew' }); for (let r = 0; r < ribs; r++) k.block('glass', [(r + .5) * L / ribs, 11, -.46], [L / ribs - (near ? 2.4 : 4), 1.2, .12], { skip: 's' });
          for (let r = 0; r <= ribs; r++) { const u = r * L / ribs; if (r === ribs && i < n - 2 && L < 20) continue; k.block('fin', [u, lid / 2, .8], [near ? .8 : 1.4, lid, 2], { skip: 'sb' }); }
          if (near && L > 40) for (let r = 1; r < ribs; r += 3) { const u = r * L / ribs + .6; q.beam('stair', [u, .4, -1.4], [u + 6.6, 5, -1.4], 2, 1.1, { ends: true }); q.beam('stair', [u + 6.6, 5, -1.4], [u + 1, 9.2, -1.4], 2, 1.1, { ends: true }); k.block('stair', [u + 7.4, 4.9, -.9], [2.2, 1.1, 3], { skip: '' }); k.block('stair', [u, 9.1, -.9], [2.2, 1.1, 3], { skip: '' }); k.block('stair', [u + 7.4, 2.2, -1.6], [.5, 4.4, .5], { skip: 'bt' }); }
          if (near && L > 40) for (let r = 0; r < ribs; r++) k.block('dark', [(r + .5) * L / ribs, 2.2, 2.1], [L / ribs - 1.4, 4.4, .5], { skip: 'sb' });
          if (top < 20) for (const y of near ? [5.6, 8] : [7]) k.block('fin', [L / 2, y, .5], [L, near ? .9 : 1.8, 1], { skip: 'sew' });
        });
        const wv = [out[i][0] - inn[i][0], out[i][1] - inn[i][1]], wl = Math.hypot(...wv); k.quad('panel', up(at(i, back), top), up(at(i + 1, back), top), up(at(i + 1, back), lid), up(at(i, back), lid), [-wv[0] / wl, 0, -wv[1] / wl]); k.quad('concrete', up(at(i, back), top), up(at(i + 1, back), top), up(at(i + 1, .93), top), up(at(i, .93), top), [0, 1, 0]);
      }
      // Cheek walls where each run ends.
      for (const i of [0, n - 1]) { const S = [[0, 0], [0, 1.3], [cut, 6.4], [cut, 8.6], [back, top], [back, top + 3], [.93, top + 3], [.93, 0]].map(([t, y]) => up(at(i, t), y)); k.poly('panel', S, [0, 0, top > 20 ? 1 : -1]); }
    }
    // Roof planes with a pale upper skin, dark soffit and ribs carried past the outer edge.
    const slab = (P, mat, t = .7) => { k.poly(mat, P, [0, 1, 0]); k.poly('steel', P.map(([x, y, z]) => [x, y - t, z]), [0, -1, 0]); const g = P.reduce((s, p) => [s[0] + p[0] / P.length, s[1] + p[2] / P.length], [0, 0]); P.forEach((p, i) => { const e = P[(i + 1) % P.length]; k.quad('steel', [p[0], p[1] - t, p[2]], [e[0], e[1] - t, e[2]], e, p, [(p[0] + e[0]) / 2 - g[0], 0, (p[2] + e[2]) / 2 - g[1]]); }); };
    slab([[-93, 27, -50.5], [95, 26, -50.5], [95, 21.4, -62], [-93, 22.7, -62]], 'metal'); slab([[-93, 28.8, -28], [95, 28.6, -28], [95, 26, -50.5], [-93, 27, -50.5]], 'metal');
    slab([[-69.5, 30.6, -24], [-69.5, 30.6, 47.5], [-101.5, 27.4, 47.5], [-101.5, 27.4, -24]], 'metal'); slab([[69, 32.2, -21], [103.5, 27.9, -21], [103.5, 27.9, 48.5], [69, 32.2, 48.5]], 'metal');
    slab([[-58, 23.7, 48.6], [66, 23.7, 48.6], [66, 20.4, 77], [-58, 20.4, 77]], 'metal'); for (const [x, a, b] of [[66, 0, 90], [-58, 90, 180]]) { const o = arc(x, 48.6, 28.4, a, b, c); for (let i = 0; i < c; i++) slab([[x, 23.7, 48.6], up(o[i], 20.4), up(o[i + 1], 20.4)], 'membrane'); }
    const rib = (x0, z0, y0, x1, z1, y1) => q.beam('girder', [x0, y0, z0], [x1, y1, z1], .45, .9, { ends: true }), m = near ? 9 : 18;
    for (let x = -88; x <= 92; x += m) rib(x, -29, 27.5, x, -61, 21.6); for (let z = -20; z <= 46; z += m) { rib(-70.5, z, 29.3, -100.5, z, 26.3); rib(70, z, 30.9, 102.5, z, 26.8); } for (let x = -56; x <= 66; x += m) rib(x, 49.4, 22.4, x, 76, 19.3);
    // Lattice girder along the whole main stand.
    const G = near ? 18 : 9, X = (i) => mix(-77, 89, i / G), z = -51.4, w = near ? .7 : 1; q.beam('truss', [-77, 27, z], [89, 26, z], w, w, { ends: true }); q.beam('truss', [X(.5), 36, z], [X(G - .5), 35.6, z], w, w, { ends: true });
    for (let i = 0; i < G; i++) { q.beam('truss', [X(i), 26.9, z], [X(i + .5), 35.7, z], near ? .4 : .7, near ? .4 : .7); q.beam('truss', [X(i + .5), 35.7, z], [X(i + 1), 26.5, z], near ? .4 : .7, near ? .4 : .7); if (near && i % 3 === 1) q.beam('truss', [X(i + .5), 35.7, z], [X(i + .5), 28.6, z + 15], .25, .25); }
    for (const x of [-77, 89]) k.block('truss', [x, 13.2, z], [1.4, 26.4, 1.4], { skip: 'b' });
  });
  return k.finish();
}
