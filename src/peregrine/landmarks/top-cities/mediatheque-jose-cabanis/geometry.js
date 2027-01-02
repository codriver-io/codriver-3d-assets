// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, outward } from './mediatheque-jose-cabanis-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Terrace level over the two louvred blocks. */
const RED = 24.2;
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { pier: 'white', plant: 'steel', belly: 'glass', crown: 'terraDark' } }), { near } = k;
  const edge = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const q = (m, x0, x1, y0, y1, z = 0) => k.quad(m, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [0, 0, -1]);
  /** Terracotta louvre screen: bays between steel posts, every floor a field of slats over a shaded gap. */
  const louvres = (len, y0, y1, seed) => {
    const n = Math.max(1, Math.round(len / 3.9)), f = Math.round((y1 - y0) / 4), h = (y1 - y0) / f, rows = near ? 5 : 2;
    for (let j = 0; j < f; j++) { const a = y0 + j * h; for (let i = 0; i < n; i++) { const x0 = i * len / n, x1 = (i + 1) * len / n, open = (i * 7 + j * 5 + seed) % 11 === 0; if (open) { q('window', x0, x1, a, a + h - .7); q('terraDark', x0, x1, a + h - .7, a + h); continue; } for (let r = 0; r < rows; r++) { const b = a + (h - .7) * r / rows, c = a + (h - .7) * (r + 1) / rows, m = b + (c - b) * .72; q('terra', x0, x1, b, m); q('terraDark', x0, x1, m, c); } q('terraDark', x0, x1, a + h - .7, a + h); } }
    const step = near ? 1 : 2; for (let i = 0; i <= n; i += step) k.block('steel', [Math.min(len - .1, Math.max(.1, i * len / n)), (y0 + y1) / 2, near ? -.15 : -.3], [near ? .16 : .34, y1 - y0 - .1, near ? .3 : .6], { skip: 'bts' });
  };
  const ledge = (len, y, h = .45, out = .6) => k.block('white', [len / 2, y, -out / 2], [len + .02, h, out], { skip: 's' });
  /** Avenue screen: slats from the ground to the terrace, a ledge at each level; `gaps` opens a window slot in one storey. */
  const screen = (len, levels, gaps = {}) => {
    q('steel', 0, len, 0, .5); q('white', 0, len, RED - .4, RED); ledge(len, RED - .2);
    [.5, ...levels].forEach((a, j) => {
      const b = [...levels, RED - .4][j], n = Math.max(2, Math.round((b - a) / (near ? .8 : 2.6))), g = gaps[j], h = (b - a) / n; if (j) ledge(len, a);
      for (const [u0, u1] of g ? [[0, g[0]], [g[1], len]] : [[0, len]]) for (let r = 0; r < n; r++) { const y = a + r * h; q('terra', u0, u1, y, y + h * .74); q('terraDark', u0, u1, y + h * .74, y + h); }
      if (g) { q('window', ...g, a, b); for (let i = 0; i <= 3; i++) k.block('steel', [g[0] + i * (g[1] - g[0]) / 3, (a + b) / 2, near ? -.15 : -.3], [near ? .3 : .5, b - a - .1, near ? .3 : .6], { skip: 'bts' }); }
    });
    const n = Math.round(len / (near ? 3.9 : 7.8)); for (let i = 0; i <= n; i++) k.block('steel', [Math.min(len - .1, Math.max(.1, i * len / n)), RED / 2, near ? -.15 : -.3], [near ? .16 : .34, RED - .5, near ? .3 : .6], { skip: 'bts' });
  };
  /** Timber-clad wall of the passage with tall staggered windows. */
  const timber = (a, c, y1) => edge(a, c, (len) => { const W = []; for (let j = 0; j < Math.floor((y1 - 5) / 3.95); j++) for (let i = 0; i < Math.round(len / 5); i++) W.push({ u: 2.7 + i * 5 + (j % 2) * 1.1, w: 2, y0: 5 + j * 3.95, y1: 8 + j * 3.95, glass: 'window', depth: .25 }); q('glass', 0, len, 0, 4.2); q('white', 0, len, 4.2, 4.6); k.wall('wood', [0, 0], [len, 0], 4.6, y1, W); if (near) for (let i = 1; i < Math.round(len / 3); i++) k.block('steel', [i * 3, 2.1, -.13], [.14, 4.1, .26], { skip: 'bts' }); });

  // X runs along the front towards the south-east, +Z faces the avenue, -Z the square behind.
  k.within({ r: 46 * Math.PI / 180 }, () => {
    const B = -17, F = 21.6;
    for (const [x0, x1, s] of [[-38.3, -16.5, 2], [-1, 38.8, 5]]) {
      const inner = x0 < -20 ? x1 : x0;
      // Avenue side and outer end: louvres down to the pavement, cut by white ledges at uneven heights.
      const levels = x0 < -20 ? [5.1, 10, 13.5, 20.8] : [7.7, 17.4, 20.8], end = x0 < -20 ? [[x0, F], [x0, B]] : [[x1, B], [x1, F]];
      edge([x1, F], [x0, F], (len) => screen(len, levels, x0 < -20 ? {} : { 2: [25.9, 30.6], 3: [11.5, 16.3] }));
      edge(...end, (len) => screen(len, levels));
      // Side of the passage, then the wall above the rear block.
      const pass = x0 < -20 ? [[inner, B], [inner, F]] : [[inner, F], [inner, B]]; timber(...pass, RED);
      edge([x0, B], [x1, B], (len) => { q('terra', 0, len, 18.9, RED - .4); q('white', 0, len, RED - .4, RED); });
      k.flat('roof', outward(box(x0, x1, B, F)), RED);
      // Rear block, one step lower, towards the square.
      const r = box(x0 + (x0 < -20 ? 1 : 0), x1, -24.6, B); r.forEach((a, i) => { if (i === 2) return; const c = r[(i + 1) % 4]; edge(a, c, (len) => { q('glass', 0, len, 0, 3.6); q('white', 0, len, 3.6, 4.2); if (i === 0) louvres(len, 4.2, 18.4, s + 2); else q('terra', 0, len, 4.2, 18.4); q('white', 0, len, 18.4, 18.9); if (i === 0) ledge(len, 18.65, .5); }); });
      k.flat('plant', r, 18.9);
    }
    // Glazed crown over both blocks, with a dark bowed belly above the passage.
    const crown = box(-34.8, 35.6, -14.5, 18.4), gap = [-16.5, -1];
    crown.forEach((a, i) => { const c = crown[(i + 1) % 4]; edge(a, c, (len) => { q('white', 0, len, RED, RED + .5); const D = i === 2 ? (a[0] < c[0] ? [0, 14] : [len - 14, len]) : null, G = D ? (D[0] ? [0, D[0]] : [D[1], len]) : [0, len]; q('glass', ...G, RED + .5, 28.4); q('steel', 0, len, 28.4, 28.8); q('glass', ...G, 28.8, 32.4); if (D) for (const [y0, y1] of [[RED + .5, 28.4], [28.8, 32.4]]) q('crown', ...D, y0, y1); q('steel', 0, len, 32.4, 32.9); const n = Math.round(len / (near ? 2.6 : 7.8)); for (let j = 0; j <= n; j++) k.block('steel', [Math.min(len - .1, Math.max(.1, j * len / n)), 28.7, near ? -.14 : -.3], [near ? .13 : .3, 8.3, near ? .28 : .6], { skip: 'bts' }); if (i === 2) k.block('white', [len / 2, 28.6, -.3], [len, .3, .6], { skip: 's' }); }); });
    // The glazed box that hangs over the passage, with a dark belly bowed across it.
    { const S = near ? 8 : 4, [X0, X1] = gap, Z0 = -14.5, Z1 = 18.4, Y = 21.3, at = (i) => [X0 + (X1 - X0) * i / S, Y - 1 * Math.sin(Math.PI * i / S)];
      for (let i = 0; i < S; i++) { const [a, ya] = at(i), [c, yc] = at(i + 1); k.quad('belly', [a, ya, Z0], [c, yc, Z0], [c, yc, Z1], [a, ya, Z1], [0, -1, 0]); }
      for (const [z, s] of [[Z1, 1], [Z0, -1]]) { k.quad('glass', [X0, Y, z], [X1, Y, z], [X1, RED, z], [X0, RED, z], [0, 0, s]); k.poly('belly', Array.from({ length: S + 1 }, (_, i) => [...at(i), z]), [0, 0, s]); k.block('steel', [(X0 + X1) / 2, Y, z + s * .3], [X1 - X0, .3, .6], { skip: s > 0 ? 'n' : 's' }); const n = near ? 9 : 4; for (let i = 1; i < n; i++) k.block('steel', [X0 + i * (X1 - X0) / n, (Y + RED) / 2, z + s * (near ? .15 : .3)], [near ? .14 : .34, RED - Y - .3, near ? .3 : .6], { skip: 'tb' + (s > 0 ? 'n' : 's') }); } }
    for (const [z, s] of [[F, 1], [B, -1]]) k.block('white', [-8.75, RED - .2, z - s * .3], [15.5, .4, .6], { skip: 'tb' }); for (const [z0, z1] of [[B, -14.5], [18.4, F]]) for (const [y, up] of [[RED - .02, 1], [RED - .4, -1]]) k.quad('roof', [gap[0], y, z0], [gap[1], y, z0], [gap[1], y, z1], [gap[0], y, z1], [0, up, 0]);
    // Wide thin roof: a steel grid on slim columns, open over the patio.
    const roof = outward(box(-38, 39.6, -17.4, 26.8)), patio = box(18, 32, -11, -2); k.walls('steel', roof, 33.5, 34.2); k.flat('roof', roof, 34.2, true, [[...outward(patio)].reverse()]); k.flat('steel', roof, 33.5, false, [[...outward(patio)].reverse()]);
    patio.forEach((a, i) => { const c = patio[(i + 1) % 4], n = [-(25 - (a[0] + c[0]) / 2), 0, -(-6.5 - (a[1] + c[1]) / 2)]; k.quad('glass', [a[0], 24.9, a[1]], [c[0], 24.9, c[1]], [c[0], 34.2, c[1]], [a[0], 34.2, a[1]], n.map((v) => -v)); }); k.flat('plant', outward(patio), 24.9);
    k.flat('steel', outward(crown), 32.9);
    for (let x = -37.4; x <= 39.2; x += near ? 7.66 : 15.32) { k.block('steel', [x, (RED + 33.5) / 2, 21], [near ? .3 : .5, 33.5 - RED, near ? .3 : .5], { skip: 'bt' }); }
    if (near) { for (let x = -34; x < 39; x += 7.3) for (const z of [[-17.4, -11.2], [-1.8, 26.8]]) k.block('steel', [x, 34.33, (z[0] + z[1]) / 2], [.3, .26, z[1] - z[0]]); for (let z = 1.5; z < 26; z += 7.3) k.block('steel', [.8, 34.36, z], [77, .32, .3]); }
  });
  return k.finish();
}
