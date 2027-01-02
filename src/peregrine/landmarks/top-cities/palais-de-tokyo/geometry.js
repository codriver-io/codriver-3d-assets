// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, outward, bays, offset } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the plot at the level of the river esplanade. -Z looks up to avenue du Président Wilson, +Z to the Seine.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { slab: 'trim' }, far: { trim: 'stone', slab: 'stone', shade: 'glass', bronze: 'glass', step: 'stone', lit: 'glass' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const AX = -5.6, H = 20.6, W = 15.6, C = 3.5; // axis of the court, museum height, river wing height, court floor
    const tall = (L, y0, y1, w = 2.1, pitch = 5.2) => bays(Math.max(1, Math.round((L - 4) / pitch)), 2, L - 2, { w, y0, y1, depth: .5, glass: 'glass', mull: near ? 1 : 0, bar: .09 });
    const cap = (r, y) => { k.band('trim', r, y - .5, y + .35, .35, { under: true }); };
    // Museum blocks on either side of the portico; blank stone above, one row of doors and windows below.
    const west = outward([[-78.5, -65.6], [-25.7, -53.3], [-19.7, -45.5], [-18.3, -40.5], [-24.1, -38.4], [-24.1, 3.7], [-58, 3.7], [-58, -44], [-78.6, -44]]);
    const east = outward([[7.4, -38.4], [18.4, -41.2], [20, -42.4], [73.2, -29.5], [78.6, -3.2], [70, 3.7], [13.1, 3.7], [13.1, -38]]);
    west.forEach((a, i) => { const c = west[(i + 1) % 9], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('stone', a, c, 0, H, i === 0 ? tall(L, 6.6, 11.6, 2, 6.4) : i === 8 ? tall(L, 1.4, 7) : []); });
    east.forEach((a, i) => { const c = east[(i + 1) % 8], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('stone', a, c, 0, H, i === 2 ? tall(L, 6.6, 11.6, 2, 6.4) : i === 3 ? tall(L, 1.4, 7) : []); });
    for (const r of [west, east]) { k.flat('roof', r, H); cap(r, H); }
    // Pavilions on the street side of the west wing, with the yards between them left open.
    for (const [z0, z1] of [[-31, -20], [-8, 4.6], [17, 28.5]]) { const r = outward([[-78.7, z0], [-58, z0], [-58, z1], [-78.7, z1]]); r.forEach((a, i) => { if (i === 1) return; const c = r[(i + 1) % 4], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('stone', a, c, 0, H, i === 3 ? tall(L, 1.4, 7, 2, 4.4) : []); }); k.flat('roof', r, H); cap(r, H); }
    k.wall('stone', [-78.6, 42], [-78.6, -44], 0, 5, []); k.wall('stone', [-78.2, -44], [-78.2, 42], 4, 5, []); k.quad('trim', [-78.6, 5, -44], [-78.2, 5, -44], [-78.2, 5, 42], [-78.6, 5, 42], [0, 1, 0]);
    // Long galleries beside the esplanade, turning to the river in quarter rounds.
    const river = (ring, spine, open) => { const r = outward(ring), n = r.length; r.forEach((a, i) => { const c = r[(i + 1) % n], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('stone', a, c, 0, W, open(a, c) && L > 9 ? tall(L, .9, 8.4, 2.3, 5.4) : L > 4 && open(a, c) ? [{ u: L / 2, w: 2.2, y0: .9, y1: 8.4, depth: .5, mull: near ? 1 : 0, bar: .09 }] : []); }); cap(r, W); const q = offset(r, -4.6); k.slope('zinc', offset(r, -.6), W, q, W + 1.7); k.flat('zinc', q, W + 1.7); k.flat('trim', r, W, true, [[...offset(r, -.6)].reverse()]); k.prism('stone', spine, 0, H - .4, { cap: 'roof' }); };
    const seen = (a, c) => a[0] !== c[0] || Math.abs(a[0]) < 40;
    river([[-46.6, 3.8], [-34, 3.8], [-33.9, 36.4], [-35, 41.7], [-37.5, 46.4], [-41.2, 50.2], [-49.4, 53.7], [-78.7, 54], [-78.7, 42.2], [-52, 42.2], [-46.6, 36]], [[-57.9, 3.8], [-46.8, 3.8], [-46.8, 35.8], [-52, 42], [-57.9, 42]], seen);
    river([[22.8, 3.8], [35.4, 3.8], [35.4, 35], [41, 41.6], [67.9, 41.6], [67.9, 53.4], [40.5, 53.5], [35.4, 52.6], [30.7, 50.2], [25.9, 45.2], [23, 36.9]], [[35.6, 3.8], [47.6, 3.8], [47.6, 41.4], [41.2, 41.4], [35.6, 34.8]], seen);
    // Lower buildings behind the east wing, the raised gallery and the little round pavilion.
    { const low = outward([[47.8, 3.8], [70, 3.8], [78.7, -3.2], [85.4, 32.5], [82.1, 33.1], [84.3, 43.5], [79, 49.9], [68.1, 50], [68.1, 41.4], [47.8, 41.4]]); low.forEach((a, i) => { const c = low[(i + 1) % low.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L > 6 && i > 1 && i < 8) k.wall('stone', a, c, 0, 5.6, bays(Math.round(L / 5), 0, L, { w: 1.6, y0: 1.2, y1: 4, depth: .3 })); else if (i > 1) k.wall('stone', a, c, 0, 5.6); }); k.flat('roof', low, 5.6); k.prism('stone', rect(16, 11, 55.6, 23.5), 5.6, H, { cap: 'roof' }); k.prism('stone', circle(4, near ? 16 : 8, 76.5, 44), 5.6, 9, { cap: 'zinc' }); k.prism('stone', rect(15, 22, 52.5, -13.5), H, H + 2.6, { cap: 'zinc' }); k.prism('stone', rect(9, 24, 31, -13), H, H + 1.2, { cap: 'zinc' }); k.prism('stone', rect(9, 26, -44, -14), H, H + 1.4, { cap: 'zinc' }); k.prism('stone', rect(8, 24, -31, -13), H, H + 1.4, { cap: 'zinc' }); }
    // Court floor, the great flight of steps to the esplanade and carved walls on both sides of it.
    k.flat('step', outward([[-24, -38], [13, -38], [13, 1], [-24, 1]]), C); k.within({ x: AX, z: 1, r: Math.PI }, () => k.steps('step', 0, 22, 0, C, 10, .62)); k.wall('stone', [-24.1, -38.2], [7.4, -38.2], 0, C, []);
    for (const s of [-1, 1]) { const x = AX + s * 14.8; k.block('stone', [x, 3.8, 4.4], [7.4, 7.6, 6.6], {}); k.within({ x, z: 7.7, r: Math.PI }, () => { k.block('trim', [0, 7.5, -.15], [7.4, .4, .3], { skip: 's' }); if (near) for (let i = 0; i < 9; i++) k.boss('relief', -2.7 + (i % 3) * 2.7 + (i > 2 ? .3 : 0), 1.5 + Math.floor(i / 3) * 2.1, 0, 1.2, .95, .16, i * .8, 7); }); }
    // Portico: slim shafts without bases or capitals under a plain deep slab, open to the sky in the middle.
    const Y = 19, x0 = AX - 18.4, x1 = AX + 18.5, ix0 = AX - 12.6, ix1 = AX + 12.6, zN = -38.2, zi = -26.4, zS = 2.6;
    const slab = outward([[x0, zN], [x1, zN], [x1, zS], [ix1, zS], [ix1, zi], [ix0, zi], [ix0, zS], [x0, zS]]); k.walls('slab', slab, Y, 22); k.flat('roof', slab, 22); k.flat('slab', slab, Y, false);
    const shaft = (x, z) => k.lathe('column', x, z, [[.72, C], [.66, Y]], near ? 10 : 5);
    for (let z = 1.6; z > -25; z -= 3.9) for (const s of [-1, 1]) shaft(AX + s * 13.7, z); for (let i = 0; i < 8; i++) { shaft(AX - 10.7 + i * 21.4 / 7, -27.4); shaft(AX - 10.7 + i * 21.4 / 7, -37.2); } for (const s of [-1, 1]) shaft(AX + s * 13.7, -37.2);
    if (near) for (const s of [-1, 1]) k.within({ x: AX + s * 18.2, z: -11, r: -s * Math.PI / 2 }, () => { for (let i = 0; i < 6; i++) k.quad('shade', [-11.6 + i * 4 - .9, C + .3, -.06], [-11.6 + i * 4 + .9, C + .3, -.06], [-11.6 + i * 4 + .9, 10.4, -.06], [-11.6 + i * 4 - .9, 10.4, -.06], [0, 0, -1]); });
    // Long pool with figures at its upper end; a tall bronze stands above the steps.
    const pool = rect(23, 31, AX, 30); k.band('step', pool, 0, .5, .7, { under: true }); k.flat('water', pool, .25); for (const s of [-1, 1]) k.block('step', [AX + s * 7.4, .7, 12.4], [4, 1.4, 1.6], {}); for (const s of [-1, 1]) { k.limb('statue', [AX + s * 5.8, 2, 12.4], [AX + s * 8.2, 1.8, 12.4], .5, .35); k.figure('statue', AX + s * 5.7, 1.4, 12.4, 1.9, 0, { arm: 0 }); }
    k.block('step', [AX, 4.9, -3], [2, 2.8, 2], {}); k.figure('bronze', AX, 6.3, -3, 4.6, Math.PI, { arm: .9, lift: .5 });
  });
  return k.finish();
}
