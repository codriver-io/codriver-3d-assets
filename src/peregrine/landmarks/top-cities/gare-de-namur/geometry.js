// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Namur: the long 19th century station front in pale stone, and behind it the deck
// over the tracks with lit glass sides, carrying the bus station under a white framed roof.
// The front to the square faces -Z.
import { masonry, rect, bays, circle } from './gare-de-namur-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { dial: 'white' }, far: { trim: 'stone', dial: 'white', asphalt: 'slate', zinc: 'slate', pale: 'panel' } }), { near } = k, N = (a, b) => (near ? a : b);
  const arch = (u, w, y1, o = {}) => ({ u, w, y0: 1.02, y1, arch: true, depth: .5, mull: 2, bar: .12, ...o }), sq = (u, w, y0, y1, m = 1) => ({ u, w, y0, y1, depth: .4, mull: m, bar: .1 });
  // Wall from a to c with strings, keystones and arch rings drawn in its own frame.
  function face(a, c, h, list, strings = []) {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('stone', a, c, 0, h, list);
    k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { for (const [y, t, by] of strings) k.block('trim', [L / 2, y, -by / 2], [L + by, t, by], { skip: 's' }); if (near) for (const o of list) { if (o.arch) { k.archivolt('trim', [0, 0], [L, 0], o.u, o.y1 - o.w / 2, o.w / 2, .4, .18, { steps: 8 }); k.block('trim', [o.u, o.y1 + .3, -.2], [.5, .8, .4], { skip: 's' }); } else k.block('trim', [o.u, o.y0 - .15, -.12], [o.w + .5, .25, .24], { skip: 's' }); } });
  }
  k.within({ r: 173.4 * Math.PI / 180 }, () => {
    // ================= long wings with slate mansards =================
    for (const [x0, x1, z] of [[-51.6, -7.9, -14.7], [15.1, 58.4, -13.8]]) k.within({ x: x0, z }, () => {
      const L = x1 - x0, m = L / 2, us = bays(9, .4, L - .4, {}).map((o) => o.u), D = 13.2, h = 8.4, out = us.filter((u) => Math.abs(u - m) > 2);
      face([0, 0], [L, 0], h, out.flatMap((u) => [arch(u, 2.7, 4.3), sq(u, 1.9, 5.6, 7.3)]), [[.5, 1, .2], [4.95, .35, .3], [h - .3, .6, .55]]); k.wall('stone', [L, D], [0, D], 0, h, out.map((u) => sq(L - u, 1.9, 5.4, 7.3)));
      k.loft('slate', [[0, -.4], [L, -.4], [L, D + .2], [0, D + .2]], h, [[0, 1.5], [L, 1.5], [L, D - 1.7], [0, D - 1.7]], 11.4); k.within({ x: m, z: D / 2 - .1 }, () => k.roof('slate', L, D - 3.2, 11.4, .8, {}));
      // Half-round dormers in the slope and shields between the arches.
      for (const u of out) { const n = N(12, 8), y = 9.05, p = Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI; return [u + 1.35 * Math.cos(a), y + .98 * Math.max(0, Math.sin(a))]; }); k.poly('glass', p.map(([x, q]) => [x, q, -.12]), [0, 0, -1]); p.forEach((q, i) => { const r = p[(i + 1) % n]; k.quad('slate', [q[0], q[1], -.2], [r[0], r[1], -.2], [r[0], r[1] + .1, 1.5], [q[0], q[1] + .1, 1.5], [(q[0] + r[0]) / 2 - u, (q[1] + r[1]) / 2 - y, 0]); if (near) k.bar('slate', [q[0], q[1], -.18], [r[0], r[1], -.18], .2, .2); }); }
      if (near) for (let i = 0; i + 1 < us.length; i++) k.boss('trim', (us[i] + us[i + 1]) / 2, 3.7, -.04, .45, .6, .2);
      // Raised middle bay: tall arched window under a small pediment.
      k.within({ x: m - 3.2, z: -1 }, () => { face([0, 0], [6.4, 0], 9.6, [arch(3.2, 3.8, 8.2, { y0: 0, mull: 3 })], [[9.5, .5, .4]]); for (const s of [0, 1]) k.quad('stone', [s * 6.4, 0, 0], [s * 6.4, 9.6, 0], [s * 6.4, 9.6, 3], [s * 6.4, 0, 3], [s ? 1 : -1, 0, 0]); k.pediment('trim', 3.2, 0, 6.8, 9.7, 1.9, .4, { over: .35, back: 3, tymp: 'stone' }); });
    });
    // ================= three-storey end pavilions =================
    for (const [x0, x1, z0, z1] of [[-69.4, -51.6, -17.2, 0], [58.4, 76.1, -16.2, .5]]) {
      const w = x1 - x0, h = 14.6, strings = [[.5, 1, .22], [4.9, .4, .35], [8.1, .35, .3], [h - .5, .9, .6]], list = (L) => bays(3, 1.6, L - 1.6, {}).flatMap((o) => [arch(o.u, 2.5, 4.3), sq(o.u, 2, 5.6, 7.2), sq(o.u, 2.1, 9, 12.8)]);
      const r = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]; r.forEach((p, i) => { const q = r[(i + 1) % 4]; face(p, q, h, list(Math.hypot(q[0] - p[0], q[1] - p[1])), strings); });
      k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2 }, () => { k.roof('slate', w + .8, z1 - z0 + .8, h, 3.4, { hip: 8 }); });
      k.within({ x: (x0 + x1) / 2, z: z0 }, () => { k.pediment('trim', 0, -.1, 12.4, h, 2.9, .45, { over: .5, back: 6, tymp: 'stone' }); if (near) { const c = circle(.62, 12); k.poly('glass', c.map(([x, y]) => [x, h + 1.25 + y, -.14]), [0, 0, -1]); for (const x of [-7.9, -2.55, 2.55, 7.9]) k.pilaster('trim', x, 0, .8, 8.3, h - 1, .2, {}); for (const u of [-5, 0, 5]) k.balustrade('trim', [u - 1.2, -.2], [u + 1.2, -.2], 8.3, .8, { pitch: .4, t: .25 }); } });
    }
    // ================= central hall: three great arches, clock gable, hipped roof =================
    k.within({ x: 3.6, z: -18.9 }, () => {
      const X = 11.5, D = 18, h = 13.3, st = [[10.4, .35, .3], [h - 1.6, .5, .4], [h - .35, .7, .8]];
      face([-X, 0], [X, 0], h, [-6.4, 0, 6.4].map((u) => arch(X + u, 4.3, 9.4, { y0: 0, mull: 3, depth: .9 })), st); face([X, 0], [X, D], h, [4.5, 13].map((u) => arch(u, 3, 9, { y0: 0 })), st); face([-X, D], [-X, 0], h, [5, 13.5].map((u) => arch(u, 3, 9, { y0: 0 })), st); k.wall('stone', [X, D], [-X, D], 0, h);
      for (const x of N([-10.6, -9.4, -3.75, -2.65, 2.65, 3.75, 9.4, 10.6], [-10, -3.2, 3.2, 10])) k.pilaster('trim', x, 0, N(.85, 1.5), 1, h - 2, .38, {}); if (near) { for (let i = 0; i < 26; i++) k.block('trim', [-10.9 + i * .872, h - .95, -.35], [.32, .5, .7], { skip: 'st' }); for (const u of [-6.4, 0, 6.4]) k.boss('trim', u, 10.1, -.1, .6, .7, .35); }
      for (const s of [-1, 1]) k.block('trim', [s * 10, h + .5, .6], [2.6, 1, 1.4], {});
      k.within({ z: D / 2 }, () => k.roof('slate', 2 * X + .6, D + .6, h, 5.2, { hip: 6.5 }));
      // Clock gable with scrolls, pediment and crest.
      k.within({ z: .1 }, () => { const w = 3.6; k.block('stone', [0, h + 2.9, .9], [2 * w, 5.8, 1.8], {}); k.block('trim', [0, h + .4, .8], [2 * w + .6, .8, 2.2], {}); for (const s of [-1, 1]) { k.block('trim', [s * (w - .5), h + 3.1, -.12], [.9, 4.6, .24], { skip: 's' }); k.poly('trim', [[s * w, h, .3], [s * (w + 2.2), h, .3], [s * (w + 1.7), h + 1.2, .3], [s * (w + .7), h + 1.9, .3], [s * w, h + 3.8, .3]], [0, 0, -1]); k.poly('trim', [[s * (w + 2.2), h, .3], [s * (w + 1.7), h + 1.2, .3], [s * (w + 1.7), h + 1.2, 1.4], [s * (w + 2.2), h, 1.4]], [s, .4, 0]); k.poly('trim', [[s * (w + 1.7), h + 1.2, .3], [s * (w + .7), h + 1.9, .3], [s * (w + .7), h + 1.9, 1.4], [s * (w + 1.7), h + 1.2, 1.4]], [s, 1, 0]); k.poly('trim', [[s * (w + .7), h + 1.9, .3], [s * w, h + 3.8, .3], [s * w, h + 3.8, 1.4], [s * (w + .7), h + 1.9, 1.4]], [s, .5, 0]); } k.pediment('trim', 0, 0, 2 * w + .5, h + 5.8, 1.7, .5, { over: .4, back: 1.8, tymp: 'stone' }); k.lathe('trim', 0, .6, [[.9, h + 7], [.6, h + 7.9], [.95, h + 8.6], [.3, h + 9.3], [.05, h + 9.8]], N(8, 5));
        const n = N(20, 10), y = h + 3, c = (r) => Array.from({ length: n }, (_, i) => [r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI)]); k.poly('glass', c(1.75).map(([a, b]) => [a, b, -.1]), [0, 0, -1]); if (near) { const o = c(1.9); o.forEach((p, i) => k.bar('trim', [...p, -.14], [...o[(i + 1) % n], -.14], .34, .36)); k.poly('dial', c(.75).map(([a, b]) => [a, b, -.17]), [0, 0, -1]); for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI; k.bar('trim', [.7 * Math.cos(a), y + .7 * Math.sin(a), -.15], [1.75 * Math.cos(a), y + 1.75 * Math.sin(a), -.15], .1, .1); } for (const [a, l] of [[1.1, .65], [2.9, .45]]) k.bar('glass', [0, y, -.21], [l * Math.cos(a), y + l * Math.sin(a), -.21], .1, .06); } });
    });
    // Glazed link from the hall up to the deck.
    { k.block('concrete', [3.6, 5.9, 2.7], [8.6, .3, 7.4], { skip: '' }); const n = N(8, 4), q = (i, z) => { const a = Math.PI * i / n; return [3.6 + 4.2 * Math.cos(a), 11.6 + 3.6 * Math.sin(a), z]; }; for (let i = 0; i < n; i++) k.quad('glass', q(i, -1), q(i + 1, -1), q(i + 1, 6), q(i, 6), [Math.cos(Math.PI * (i + .5) / n), Math.sin(Math.PI * (i + .5) / n), 0]); if (near) for (const z of [-.6, 1.6, 3.8, 5.8]) for (let i = 0; i < n; i++) k.bar('white', q(i, z), q(i + 1, z), .14, .14); for (const s of [-1, 1]) k.quad('glass', [3.6 + s * 4.2, 6, -1], [3.6 + s * 4.2, 11.6, -1], [3.6 + s * 4.2, 11.6, 6], [3.6 + s * 4.2, 6, 6], [s, 0, 0]); }

    // ================= deck over the tracks =================
    const dk = [[-70, 6.4], [77, 6.4], [77, 88.7], [-70, 88.7]], y0 = 8, y1 = 14.6; k.flat('asphalt', dk, y1); k.flat('concrete', dk, y0, false);
    k.walls('panel', dk, y0 + .3, y1 + .5, null); k.band('white', dk, y1 + .4, y1 + 1.1, .25, { under: true }); k.band('white', dk, y0 - .1, y0 + .35, .25, { under: true, solid: true });
    if (near) dk.forEach((p, i) => { const q = dk[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / 3); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { for (let j = 1; j < n; j++) k.block('white', [j * L / n, (y0 + y1) / 2 + .4, -.06], [.12, y1 - y0, .12], { skip: 'sbt' }); }); });
    for (let i = 0; i < N(11, 6); i++) for (let j = 0; j < N(6, 4); j++) k.block('concrete', [-68 + i * 143 / N(10, 5), y0 / 2, 9 + j * 77 / N(5, 3)], [.9, y0, .9], { skip: 'bt' });
    // Bus lanes: painted edges and a few platforms on the deck.
    if (near) { for (const x of [-62, -49.5, 55, 72]) k.block('white', [x, y1 + .06, 47], [.25, .12, 52], {}); for (const z of [14.5, 79]) k.block('white', [3, y1 + .06, z], [86, .12, .25], {}); }

    // ================= bus station: glazed hall under a shallow framed roof =================
    k.within({ x: 3.25, z: 46.5 }, () => {
      const X = 42.2, Z = 28.6, e = 19.3, c = 21.2, hall = rect(76, 46); k.walls('glass', hall, y1, e, null); if (near) hall.forEach((p, i) => { const q = hall[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / 3.8); for (let j = 0; j <= n; j++) { const t = j / n, x = p[0] + (q[0] - p[0]) * t, z = p[1] + (q[1] - p[1]) * t; k.bar('white', [x, y1, z], [x, e, z], .22); } });
      const o = [[-X, -Z + 3], [-X + 3, -Z], [X - 3, -Z], [X, -Z + 3], [X, Z - 3], [X - 3, Z], [-X + 3, Z], [-X, Z - 3]], f = (x, z) => c - (c - e) * Math.max(Math.abs(x) / X, Math.abs(z) / Z);
      o.forEach((p, i) => { const q = o[(i + 1) % 8]; k.poly('solar', [[p[0], f(...p), p[1]], [q[0], f(...q), q[1]], [0, c, 0]], [0, 1, 0]); k.poly('white', [[p[0], f(...p) - .3, p[1]], [q[0], f(...q) - .3, q[1]], [0, c - .3, 0]], [0, -1, 0]); k.bar('white', [p[0], f(...p) + .1, p[1]], [q[0], f(...q) + .1, q[1]], .5, .6); });
      // White ribs laid as nested lozenges, and the zigzag truss round the edge.
      const clip = (x, z) => [x, f(x, z) + .08, z]; for (let i = 1; i <= N(9, 5); i++) { const t = i / N(9, 5) * 2, x = X * t, z = Z * t, seg = (sx, sz) => { const a = t <= 1 ? [sx * x, 0] : [sx * X, sz * (Z * (t - 1))], b = t <= 1 ? [0, sz * z] : [sx * (X * (t - 1)), sz * Z]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 1) { const m = clip(sx * X * t / 2, sz * Z * t / 2); k.bar('white', clip(...a), m, N(.3, .5), .2); k.bar('white', m, clip(...b), N(.3, .5), .2); } }; for (const sx of [-1, 1]) for (const sz of [-1, 1]) seg(sx, sz); }
      for (const s of [-1, 1]) { k.bar('white', [0, c + .05, 0], [s * X, e + .05, 0], .35, .25); k.bar('white', [0, c + .05, 0], [0, e + .05, s * Z], .35, .25); }
      if (near) for (const s of [-1, 1]) { for (let i = 0; i < 26; i++) { const x = -39 + i * 3, a = i % 2; k.bar('white', [x, a ? e + .1 : e - 1.6, s * (Z - (a ? 0 : 1.8))], [x + 3, a ? e - 1.6 : e + .1, s * (Z - (a ? 1.8 : 0))], .16); } for (let i = 0; i < 17; i++) { const z = -25.5 + i * 3, a = i % 2; k.bar('white', [s * (X - (a ? 0 : 1.8)), a ? e + .1 : e - 1.6, z], [s * (X - (a ? 1.8 : 0)), a ? e - 1.6 : e + .1, z + 3], .16); } }
    });
    // Two rounded shelters over the outer bus platforms.
    for (const [x, z] of [[65.2, 47], [-56.5, 46.5]]) k.within({ x, z }, () => { const n = N(6, 3), L = 26, p = (i, w) => { const a = Math.PI * (.12 + .76 * i / n); return [w * Math.cos(a), y1 + 1.9 + 1.7 * Math.sin(a)]; }; for (let i = 0; i < n; i++) { const a = p(i, 4), b = p(i + 1, 4); k.quad('pale', [...a, -L], [...b, -L], [...b, L], [...a, L], [a[0] + b[0], 4, 0]); k.quad('pale', [a[0], a[1] - .1, -L], [b[0], b[1] - .1, -L], [b[0], b[1] - .1, L], [a[0], a[1] - .1, L], [-(a[0] + b[0]), -4, 0]); } for (let i = 0; i < N(9, 4); i++) { const zz = -24 + i * 48 / N(8, 3); k.bar('white', [0, y1, zz], [0, y1 + 3.5, zz], .3); if (near) for (let j = 0; j < n; j++) k.bar('white', [...p(j, 4.05), zz], [...p(j + 1, 4.05), zz], .14, .14); } });
  });
  return k.finish();
}
