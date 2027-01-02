// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, outward, bays, offset } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// World axes for the two wings; the round chamber on place d'Iéna has its own turned frame.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { rail: 'trim' }, far: { trim: 'stone', lattice: 'panel', rail: 'stone', frame: 'glass' } }), { near } = k;
  const TOP = 15.2;
  // Perret's order: slender posts from the ground to a deep cornice, pink-grey infill, a low attic above.
  const front = (a, c, end = false) => k.edge(a, c, (L) => {
    const n = Math.max(2, Math.round(L / (end ? 4.2 : 5.6))), list = [];
    for (let i = 0; i < n; i++) { const u = L * (i + .5) / n, w = L / n - 1.9; if (end && i % 2 === 0) continue; list.push({ u, w, y0: 1.2, y1: 4.6, depth: .4, mull: near ? 2 : 0, bar: .07 }, { u, w, y0: 6.2, y1: 10.6, depth: .4, mull: near ? 2 : 0, bar: .07, glass: i % 5 === 2 ? 'lit' : 'glass' }); }
    k.wall('panel', [-L / 2, 0], [L / 2, 0], 0, 11.9, list);
    if (end) for (let i = 0; i < n; i += 2) { const x = L * ((i + .5) / n - .5), w = L / n - 1.4; k.quad('shade', [x - w / 2, 1.2, near ? -.1 : -.12], [x + w / 2, 1.2, near ? -.1 : -.12], [x + w / 2, 11, near ? -.1 : -.12], [x - w / 2, 11, near ? -.1 : -.12], [0, 0, -1]); if (near) { for (let j = 0; j <= 7; j++) k.block('lattice', [x, 1.2 + j * 1.4, -.24], [w, .14, .2], { skip: 's' }); for (let j = 0; j <= 3; j++) k.block('lattice', [x + w * (j / 3 - .5), 6.1, -.24], [.14, 9.8, .2], { skip: 's' }); for (let r = 0; r < 7; r++) for (let j = 0; j < 3; j++) { const X = x + w * ((j + .5) / 3 - .5), y = 1.35 + r * 1.4; k.poly('lattice', [[X - w / 7, y + 1.15, -.3], [X + w / 7, y + 1.15, -.3], [X, y + .1, -.3]], [0, 0, -1]); } } }
    k.pilasters('stone', Array.from({ length: n + 1 }, (_, i) => -L / 2 + .55 + i * (L - 1.1) / n), .95, 0, 11.9, .42, { plain: true });
    k.wall('stone', [-L / 2 + .5, .5], [L / 2 - .5, .5], near ? 12.7 : 12.9, TOP, near ? bays(n, 0, L - 1, { w: 2.3, y0: 13.4, y1: 14.4, depth: .3 }) : []);
  });
  const wing = (ring, faces) => { const r = outward(ring); r.forEach((a, i) => { const c = r[(i + 1) % r.length], f = faces.find(([p]) => Math.hypot(p[0] - a[0], p[1] - a[1]) < .1); if (f) front(a, c, f[1]); }); k.flat('roof', offset(r, -.5), TOP); return r; };
  const cornice = (r) => { k.band('trim', r, 11.9, 12.7, .95, { under: true, lid: true }); k.band('trim', offset(r, -.5), TOP - .35, TOP + .15, .45, { under: true }); };
  // The whole plan as one ring keeps the cornice running round every corner.
  const plan = outward([[-53.1, -14.2], [2.9, -36.6], [11.2, -40.1], [18.7, -45.1], [21.8, -46.3], [46, -12.9], [45.8, -11.2], [38.9, -3.1], [.7, 53.2], [-16.8, 41.6], [16.2, -3.7], [8.8, -9], [1.4, -22.1], [-48.2, -2.3]]);
  const face = [[-53.1, -14.2, false], [2.9, -36.6, false], [11.2, -40.1, false], [38.9, -3.1, false], [45.8, -11.2, false], [.7, 53.2, true], [-16.8, 41.6, false], [16.2, -3.7, false], [8.8, -9, false], [1.4, -22.1, false], [-48.2, -2.3, true]];
  wing(plan, face.map(([x, z, e]) => [[x, z], e])); cornice(plan);
  // Short plain walls that close the corners between the round chamber and the two wings.
  k.wall('stone', [18.7, -45.1], [21.8, -46.3], 0, 11.9); k.wall('stone', [46, -12.9], [45.8, -11.2], 0, 11.9);
  k.edge([21.8, -46.3], [46, -12.9], (L) => { for (const s of [-1, 1]) { const x = s * (L / 2 - 1.6); k.wall('panel', [x - 1.6, 0], [x + 1.6, 0], 0, 11.9); k.wall('stone', [x - (s < 0 ? 1.1 : 1.6), .5], [x + (s < 0 ? 1.6 : 1.1), .5], near ? 12.7 : 12.9, TOP); k.block('stone', [s * (L / 2 - .55), 5.95, -.2], [.95, 11.9, .42], { skip: 'sb' }); } });
  // Curved garden range added on the river side in the 1990s, plainer and lower.
  const annex = outward([[-62.4, -2.3], [-48.1, 21.2], [-36.3, 33.6], [-22.9, 44.3], [-16.8, 41.6], [-9.4, 32.2], [-13.6, 29.8], [-21.1, 23.3], [-30.1, 13.7], [-36, 5.1], [-50.8, 2.6]]);
  annex.forEach((a, i) => { const c = annex[(i + 1) % annex.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('stone', a, c, 0, 11.6, L > 8 ? [1, 4.6, 8.2].flatMap((y) => bays(Math.round(L / 4), 0, L, { w: 2.8, y0: y, y1: y + 2.3, depth: .3 })) : []); }); k.flat('roof', annex, 11.6); k.band('trim', annex, 11.1, 11.9, .5, { under: true });
  // Round chamber: a ring of tall fluted posts before glazed doors, white panels and a pierced frieze, under a low stepped dome.
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const R = 20.6, Rw = 18.2, n = 10, at = (r, t) => [r * Math.cos(t), r * Math.sin(t)], t0 = -Math.PI, sweep = Math.PI;
    for (let i = 0; i < n; i++) k.edge(at(Rw, t0 + sweep * i / n), at(Rw, t0 + sweep * (i + 1) / n), (L) => {
      k.wall('panel', [-L / 2, 0], [L / 2, 0], 0, 10, [{ u: L / 2, w: 3.7, y0: 0, y1: 4.6, depth: .4, mull: near ? 3 : 0, bar: .05, glass: 'glass' }]);
      k.block('white', [0, 6.7, near ? -.15 : -.28], [3.6, 2.9, near ? .3 : .55], { skip: 's' }); k.quad('shade', [-2.5, 8.6, near ? -.06 : -.1], [2.5, 8.6, near ? -.06 : -.1], [2.5, 9.7, near ? -.06 : -.1], [-2.5, 9.7, near ? -.06 : -.1], [0, 0, -1]);
      if (near) { for (const y of [8.55, 9.75]) k.block('lattice', [0, y, -.15], [5, .12, .2], { skip: 's' }); for (let j = 0; j < 6; j++) { const x = -2.1 + j * .84, s = j % 2 ? 1 : -1; k.poly('lattice', [[x - .36, 9.15 - s * .5, -.24], [x + .36, 9.15 - s * .5, -.24], [x, 9.15 + s * .5, -.24]], [0, 0, -1]); } }
    });
    for (let i = 0; i <= n; i++) { const [x, z] = at(R - .9, t0 + sweep * i / n); k.lathe('stone', x, z, near ? [[.52, 0], [.72, 9.2], [.95, 10]] : [[.55, 0], [.8, 10]], near ? 10 : 5, near ? { facet: true } : {}); }
    // Entablature, flat ring roof and dome as half turns closed against the wings.
    const seg = near ? 30 : 14, lathe = (m, p, o = {}) => k.lathe(m, 0, 0, p, seg, { from: -Math.PI, sweep: Math.PI, ...o });
    lathe('trim', [[Rw, 10], [R + .3, 10]], { crisp: true }); lathe('trim', [[R + .3, 10], [R + .3, 11.1], [R + 1, 11.4], [R + 1, 12], [15.6, 12.2]], { crisp: true }); lathe('stone', [[15.6, 12.2], [15.6, 13.6], [15.9, 13.7], [15.9, 14.1], [14.8, 14.1]], { crisp: true }); lathe('roof', [[14.8, 14.1], [11, 15.6], [7, 16.5], [3, 16.9], [0, 17]]);
    k.poly('stone', [[-15.6, 12, .02], [15.6, 12, .02], [14.8, 14.1, .02], [7, 16.5, .02], [0, 17, .02], [-7, 16.5, .02], [-14.8, 14.1, .02]], [0, 0, 1]);
    k.lathe('stone', 0, 0, [[4.2, 16.4], [4.2, 17.6], [0, 17.8]], near ? 16 : 8, { crisp: true });
    // Raised hall behind it.
    k.within({ x: .5, z: 12.1 }, () => { k.walls('stone', rect(32.6, 17), 12, 19.4, (i, L) => (near ? bays(Math.round(L / 4), 0, L, { w: 2.6, y0: 16.9, y1: 18.4, depth: .3 }) : [])); k.band('trim', rect(32.6, 17), 19.3, 20, .7, { under: true, lid: true }); if (near) for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) k.block('zinc', [-12 + i * 8, 20.2, -4 + j * 8], [6.4, .4, 6], {}); else k.block('zinc', [0, 20.3, 0], [29, .6, 14], {}); });
    k.limb('rail', [0, 17.8, 0], [0, 25, 0], .09, .06); if (near) for (const [x, m] of [[.5, 'blue'], [1.3, 'white'], [2.1, 'red']]) k.quad(m, [x - .4, 23, 0], [x + .4, 23, 0], [x + .4, 24.8, 0], [x - .4, 24.8, 0], [0, 0, -1]), k.quad(m, [x - .4, 23, 0], [x + .4, 23, 0], [x + .4, 24.8, 0], [x - .4, 24.8, 0], [0, 0, 1]);
  });
  return k.finish();
}
