// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from './hotel-de-ville-montpellier-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X runs along the block from the entrance square (north-west) to the park (south-east), -Z faces the pool.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { mid: 'steel', soffit: 'roof', frame: 'steel', deck: 'roof', plant: 'steel', solar: 'glass' } }), { near } = k;
  const X0 = -47, X1 = 46, Z0 = -23.5, Z1 = 25.5, H = 31.4, FL = H / 8, V = 20, VN = 14.4;
  let seed = 5381; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const face = (a, b, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => fn(Math.hypot(b[0] - a[0], b[1] - a[1])));
  /** Panel wall with one broken window strip per floor and a mosaic of paler panels. */
  const panels = (a, b, y0, y1, o = {}) => face(a, b, (L) => {
    const base = o.base || 'dark', floors = Math.max(1, Math.round((y1 - y0) / FL)), h = (y1 - y0) / floors, list = [];
    for (let f = 0; f < floors; f++) { let u = .8 + rnd() * 2; while (u < L - 3) { const w = Math.min(L - .8 - u, (near ? 5 : 12) + rnd() * (near ? 9 : 14)); if (w < 1.6) break; list.push({ u: u + w / 2, w, y0: y0 + f * h + h * .38, y1: y0 + f * h + h * .8, depth: .3, side: base, glass: 'glass' }); u += w + .9 + rnd() * 2.6; } }
    k.wall(base, [0, 0], [L, 0], y0, y1, list);
    const outer = base === 'dark';
    if (!near) { if (outer && L > 12) for (let i = 0; i < floors * L / 26; i++) { const f = i % floors, w = 5 + rnd() * 6, u = .6 + rnd() * (L - w - 1.2), y = y0 + f * h + .1; k.quad('slate', [u, y, -.12], [u + w, y, -.12], [u + w, y + h * .27, -.12], [u, y + h * .27, -.12], [0, 0, -1]); } return; }
    for (const q of list) { const n = Math.floor(q.w / 1.5); for (let i = 1; i < n; i++) if (rnd() > .25) k.quad(outer ? 'dark' : rnd() > .5 ? 'steel' : 'dark', [q.u - q.w / 2 + i * q.w / n - .14, q.y0, 0], [q.u - q.w / 2 + i * q.w / n + .14, q.y0, 0], [q.u - q.w / 2 + i * q.w / n + .14, q.y1, 0], [q.u - q.w / 2 + i * q.w / n - .14, q.y1, 0], [0, 0, -1]); }
    const rows = Math.round((y1 - y0) / (h / 4)); for (let r = 0; r < rows; r++) { const y = y0 + r * h / 4, inWin = (r % 4 === 1 || r % 4 === 2) || (r % 4 === 3 && false); if (inWin) continue; for (let u = .2; u < L - 1;) { const w = Math.min(L - .2 - u, .9 + rnd() * 2.6); if (rnd() < (o.pale ?? .3)) k.quad(outer ? 'slate' : rnd() > .55 ? 'dark' : 'mid', [u, y + .06, -.12], [u + w - .1, y + .06, -.12], [u + w - .1, y + h / 4 - .1, -.12], [u, y + h / 4 - .1, -.12], [0, 0, -1]); u += w; } }
  });
  /** Dark glass skin with fine posts and floor lines. */
  const skin = (a, b, y0, y1, step = 1.9) => face(a, b, (L) => { k.wall('glass', [0, 0], [L, 0], y0, y1); const n = Math.max(1, Math.round(L / (near ? step : step * 3))); for (let i = 0; i <= n; i++) k.block('dark', [Math.min(L - .12, Math.max(.12, i * L / n)), (y0 + y1) / 2, -.12], [near ? .16 : .4, y1 - y0, .24], { skip: 'sbt' }); const m = Math.round((y1 - y0) / FL); for (let j = 0; j <= m; j++) k.block('dark', [L / 2, Math.min(y1 - .3, Math.max(y0 + .3, y0 + j * (y1 - y0) / m)), -.16], [L, near ? .55 : .8, .32], { skip: 's' }); });
  /** Mosaic soffit of brass and grey sheets. */
  const soffit = (x0, x1, z0, z1, y) => { k.flat('soffit', rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), y, false); if (near) for (let i = 0; i < (x1 - x0) * (z1 - z0) / 16; i++) { const w = 1 + rnd() * 2.4, d = .8 + rnd() * 1.2, x = x0 + .3 + rnd() * (x1 - x0 - w - .6), z = z0 + .3 + Math.floor(rnd() * (z1 - z0 - d - .6) / 2) * 2; k.flat('mid', rect(w, d, x + w / 2, z + d / 2), y - .12 - (i % 2) * .02, false); } };

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Outer skins. Park end: dark glass corner, tall passage and shaded offices.
    skin([X1, Z0], [X1, -8], 0, H); skin([X1, -8], [X1, 14], V, H); skin([X1, 14], [X1, Z1], 0, H);
    panels([X1, Z1], [X0, Z1], 0, H, { pale: .16 });                                            // street side
    panels([X0, Z0], [8, Z0], 0, H, { pale: .14 }); panels([8, Z0], [36, Z0], VN, H, { pale: .12 }); skin([36, Z0], [X1, Z0], 0, H); // pool side
    // Entrance end on the square: a deep loggia lined in violet over the glazed doors.
    panels([X0, Z1], [X0, 14], 0, H, { pale: .3 }); panels([X0, 14], [X0, -8], V + .6, H, { pale: .25 }); panels([X0, -8], [X0, Z0], 0, H, { pale: .2 }); skin([X0, 14], [X0, -8], 0, 5.2);
    k.wall('dark', [X0, 14], [X0, -8], 5.2, 7.4); k.wall('purple', [X0 + 9, 14], [X0 + 9, -8], 7.4, V + .6); k.wall('purple', [X0, 14], [X0 + 9, 14], 7.4, V + .6); k.wall('purple', [X0 + 9, -8], [X0, -8], 7.4, V + .6); k.flat('deck', rect(9, 22, X0 + 4.5, 3), 7.4); k.flat('dark', rect(9, 22, X0 + 4.5, 3), V + .6, false);
    face([X0, 14], [X0, -8], (L) => { const n = near ? 44 : 11; for (let i = 0; i < n; i++) k.block('frame', [(i + .5) * L / n, 7.2, -.55], [near ? .14 : .45, 4.4, .3], { skip: near ? '' : 's' }); for (const y of near ? [5.1, 9.3] : [9.3]) k.block('frame', [L / 2, y, -.4], [L, .2, .7], { skip: '' }); });
    // Passage from the park, the covered patio behind it and the opening over the pool.
    const pale = { base: 'steel', pale: .5 };
    panels([5, 14], [X1, 14], 0, V, pale); k.wall('steel', [5, 14], [19, 14], V, H); panels([5, -8], [5, 14], 0, H, pale); panels([8, -8], [5, -8], 0, H, pale); panels([19, -8], [8, -8], VN, H, pale); panels([36, -8], [19, -8], VN, V, pale); panels([X1, -8], [36, -8], 0, V, pale); k.wall('steel', [19, 14], [19, -8], V, H);
    panels([8, Z0], [8, -8], 0, VN, pale); panels([36, -8], [36, Z0], 0, VN, pale);
    soffit(19, X1, -8, 14, V); soffit(8, 36, Z0, -8, VN);
    k.flat('deck', rect(X1 - 5, 22, (5 + X1) / 2, 3), .12); k.flat('deck', rect(28, 15.5, 22, -15.75), .12);
    for (const x of [15, 22, 29]) k.block('frame', [x, VN / 2, Z0 + 1.4], [.7, VN, .7], { skip: 'bt' });
    k.block('steel', [16, 4.7, -18], [15.9, .5, 10], { skip: 'w' }); if (near) k.block('glass', [16, 5.5, Z0 + .6], [15.9, 1.1, .12], { skip: 'b' });
    // Western patio, its floor at the fourth level.
    k.flat('deck', rect(7, 22, -23.5, 3), 13.7); k.wall('steel', [-20, 14], [-20, -8], 13.7, H); k.wall('steel', [-27, -8], [-27, 14], 13.7, H); k.wall('steel', [-27, 14], [-20, 14], 13.7, H); k.wall('steel', [-20, -8], [-27, -8], 13.7, H);
    // Blue perforated screen on the pool side.
    k.block('screen', [2.6, 13.6, Z0 - .9], [10, 23, .5], { skip: '' }); if (near) { for (let i = 0; i < 9; i++) k.block('glass', [-1.6 + i * 1.05, 13.6, Z0 - 1.22], [.3, 22.4, .16], { skip: 'sbt' }); for (const y of [3.2, 10, 17, 24]) k.block('frame', [2.6, y, Z0 - .4], [10, .2, .8], { skip: '' }); } else for (let i = 0; i < 6; i++) { const x = -1.5 + i * 1.62; k.quad('glass', [x - .24, 2.4, Z0 - 1.3], [x + .24, 2.4, Z0 - 1.3], [x + .24, 24.8, Z0 - 1.3], [x - .24, 24.8, Z0 - 1.3], [0, 0, -1]); }

    // Sun shades: slatted brackets along the park end, continued down in front of the offices.
    const shade = (z0, z1, y, out) => { const L = z1 - z0, zm = (z0 + z1) / 2; if (!near) return k.block('louvre', [X1 + out / 2, y, zm], [out, .3, L], { skip: 'w' }); for (let i = 0; i < 6; i++) k.block('louvre', [X1 + .5 + i * (out - .5) / 5, y + .06, zm], [.24, .16, L], { skip: '' }); const n = Math.round(L / 3); for (let i = 0; i <= n; i++) k.block('louvre', [X1 + out / 2, y - .1, z0 + .15 + i * (L - .3) / n], [out, .22, .16], { skip: 'w' }); };
    shade(Z0, Z1, H + .1, 3.2); for (const f of [7, 6]) shade(Z0 + 1, Z1, f * FL - .2, 2.6); shade(Z0 + 1, Z1, 5 * FL + .5, 2.6); for (const f of [4, 3, 2, 1]) shade(14.4, Z1, f * FL - .2, 2);

    // Roof: two open courts, technical rooms, and the photovoltaic canopy on its frame.
    k.flat('roof', rect(X1 - X0, Z1 - Z0, (X0 + X1) / 2, (Z0 + Z1) / 2), H, true, [[[-27, -8], [-20, -8], [-20, 14], [-27, 14]], [[5, -8], [19, -8], [19, 14], [5, 14]]]);
    for (const [x0, x1, z0, z1, h] of [[-35, -18, -18.5, -14.6, 3.2], [20, 32, -18, -14.2, 3.2], [-35, -20, 18, 22, 3.2], [17, 31, 18, 22, 3.2]]) k.block('plant', [(x0 + x1) / 2, H + h / 2, (z0 + z1) / 2], [x1 - x0, h, z1 - z0]);
    if (near) for (let i = 0; i < 9; i++) k.block('plant', [-13 + i * 3, H + .6, 17.8 + (i % 2) * 3.2], [2, 1.2, 2.2]);
    for (const [a, b] of [[-43.4, -28], [-16, 39.4]]) {
      k.block('frame', [(a + b) / 2, H + 3.1, 2.6], [b - a, .45, 23], { skip: '' }); const n = Math.round((b - a) / 5); for (let i = 0; i < n; i++) k.quad('solar', [a + (i + .1) * (b - a) / n, H + 3.48, -8.6], [a + (i + .9) * (b - a) / n, H + 3.48, -8.6], [a + (i + .9) * (b - a) / n, H + 3.48, 13.8], [a + (i + .1) * (b - a) / n, H + 3.48, 13.8], [0, 1, 0]);
      for (const x of [a + 1, (a + b) / 2, b - 1]) for (const z of [-8.4, 13.6]) k.block('frame', [x, H + 1.45, z], [.35, 2.9, .35], { skip: 'bt' });
    }
  });
  return k.finish();
}
