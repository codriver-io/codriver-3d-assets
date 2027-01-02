// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, outward } from './aeroport-marseille-provence-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X runs along the terminal road (south-east positive), -Z faces the road, +Z the apron.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { frame: 'steel' }, far: { frame: 'concrete', fin: 'white', light2: 'sky', cab: 'slate', pier: 'concrete', deck: 'roof', louvre: 'white', steel: 'roof' } }), { near } = k;
  /** Glazed face with vertical ribs and floor lines; `n` ribs over the length. */
  const curtain = (a, c, y0, y1, o = {}) => {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]), rib = o.rib || 'fin', step = (o.step || 4) * (near ? 1 : 2.5), n = Math.max(1, Math.round(L / step)), w = o.w || .35, by = o.by || .45;
    k.quad(o.glass || 'glass', [a[0], y0, a[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [a[0], y1, a[1]], [c[1] - a[1], 0, a[0] - c[0]]);
    k.within({ x: a[0], z: a[1], r }, () => { for (let i = 0; i <= n; i++) k.block(rib, [i * L / n, (y0 + y1) / 2, -by / 2], [near ? w : w * 2, y1 - y0, by], { skip: 'sbt' }); for (const y of o.bands || []) k.block(o.band || rib, [L / 2, y, -by * .35], [L, o.h || .6, by * .7], { skip: 'sew' }); });
  };
  /** Box with chosen faces: `f` answers each side n/e/s/w with a wall builder or nothing for a plain wall. */
  const box = (mat, x0, x1, z0, z1, y0, y1, f = {}, cap = 'roof') => { const c = { n: [[x0, z0], [x1, z0]], e: [[x1, z0], [x1, z1]], s: [[x1, z1], [x0, z1]], w: [[x0, z1], [x0, z0]] }; for (const s of 'nesw') if (f[s] !== null) (f[s] || ((a, b) => k.wall(mat, a, b, y0, y1)))(...c[s]); if (cap) k.flat(cap, rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), y1); };
  const slab = (mat, x0, x1, z0, z1, y, h) => k.block(mat, [(x0 + x1) / 2, y + h / 2, (z0 + z1) / 2], [x1 - x0, h, z1 - z0], { skip: '' });

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // 1961 hall: concrete frame, tall glazing to the road, coffered roof with rooflights.
    const tall = (y0, y1) => (a, c) => curtain(a, c, y0, y1, { rib: 'pier', step: 6.2, w: 1.15, by: 1.9, bands: [4.6], band: 'white', h: .7 });
    box('concrete', -106, 50.2, -46, 4, 0, 11.6, { n: tall(0, 11.6), w: tall(0, 11.6), s: null });
    box('concrete', -106, 50.2, 4, 42, 0, 10.5, { n: null }); k.wall('concrete', [50.2, 4], [-106, 4], 10.5, 11.6);
    slab('white', -107.6, 50.2, -47.6, -45.9, 11, 1.2); slab('white', -107.6, -105.9, -45.9, 4, 11, 1.2);
    { const nx = near ? 22 : 11, L = 148, dx = L / nx; for (let i = 0; i < nx; i++) for (const [z, w] of near ? [[-38.5, 9], [-26, 9], [-13.5, 9]] : [[-38.5, 9], [-26, 9], [-13.5, 9]]) k.block('sky', [-102 + (i + .5) * dx, near ? 11.69 : 11.8, z], [dx * .6, near ? .18 : .4, w * .72]); }
    for (const [x, z, w, d, h] of [[-60, 24, 9, 8, 2.2], [-22, 20, 14, 6, 1.6], [14, 26, 10, 10, 2.4], [-88, 26, 8, 12, 1.8], [38, 18, 7, 9, 2]]) k.block('steel', [x, 10.5 + h / 2, z], [w, h, d]);

    // New central hall: glass on all sides under one thin roof with a grid of skylights.
    const X0 = 50.8, X1 = 166, Z0 = -46, Z1 = 33, H = 20.8, clear = (a, c) => curtain(a, c, 0, H, { glass: 'glass2', rib: 'white', step: near ? 8.2 : 6.6, w: .45, by: .8, bands: near ? [5.2, 10.4, 15.6] : [10.4], h: .3 });
    box('glass2', X0, X1, Z0, Z1, 0, H, { n: clear, e: clear, s: clear, w: clear }, null);
    // No white under the dark roof: from high up the two would fight for the same pixels.
    k.block('white', [(X0 + X1 + 1) / 2, H + .6, (Z0 + Z1 - 7.5) / 2], [X1 - X0 + 7, 1.2, Z1 - Z0 + 10.5], { skip: 't' });
    for (const [w, d, x, z] of [[X1 - X0 + 7, .75, (X0 + X1 + 1) / 2, Z0 - 8.625], [X1 - X0 + 7, .75, (X0 + X1 + 1) / 2, Z1 + 1.125], [.7, Z1 - Z0 + 9, X0 - 2.65, (Z0 + Z1 - 7.5) / 2], [.7, Z1 - Z0 + 9, X1 + 3.65, (Z0 + Z1 - 7.5) / 2]]) k.flat('white', rect(w, d, x, z), H + 1.2);
    // Dark ribbed roof with bright rooflights gathered over the middle.
    k.block('slate', [(X0 + X1 + 1) / 2, H + 1.35, (Z0 + Z1 - 7.5) / 2], [X1 - X0 + 5.6, .5, Z1 - Z0 + 9], { skip: 'b' });
    { const nx = near ? 8 : 5, nz = near ? 9 : 5, x0 = X0 + 20, z0 = Z0 + 4, dx = (X1 - X0 - 40) / nx, dz = (Z1 - Z0 - 14) / nz; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) k.block('light2', [x0 + (i + .5) * dx, H + 1.75, z0 + (j + .5) * dz], [dx * .56, .3, dz * .5], { skip: 'b' }); if (near) for (let i = 0; i <= 14; i++) k.block('dark', [X0 - 1 + i * (X1 - X0 + 3) / 14, H + 1.72, (Z0 + Z1 - 7.5) / 2], [.4, .24, Z1 - Z0 + 8.6], { skip: 'b' }); }
    for (let i = 0; i <= (near ? 14 : 7); i++) k.block('white', [X0 + i * (X1 - X0) / (near ? 14 : 7), H / 2, Z0 - 7.4], [.55, H, .55], { skip: 'bt' });

    // 1992 hall at the south-east end and its pier.
    const ribs = (y0, y1, band) => (a, c) => curtain(a, c, y0, y1, { rib: 'steel', step: 5, by: .5, bands: [band], h: .9, band: 'white' });
    const hall = outward([[166, -3], [233, -4.5], [265.6, -.5], [290, 13], [270, 49.7], [265, 57.8], [166, 58]]);
    hall.forEach((a, i) => { const c = hall[(i + 1) % hall.length], w = Math.hypot(c[0] - a[0], c[1] - a[1]); if (w > 1 && !(a[0] === 166 && c[0] === 166)) ribs(0, 12.6, 5.6)(a, c); }); k.flat('roof', hall, 12.6);
    for (let i = 0; i < 4; i++) { const z = 4 + i * 9.4; k.quad('sky', [176, 12.7, z], [256 - i * 2, 12.7, z], [256 - i * 2, 15.2, z + 3.4], [176, 15.2, z + 3.4], [0, 1, -1]); k.quad('white', [176, 12.7, z + 6.6], [256 - i * 2, 12.7, z + 6.6], [256 - i * 2, 15.2, z + 3.4], [176, 15.2, z + 3.4], [0, 1, 1]); for (const [x, s] of [[176, -1], [256 - i * 2, 1]]) k.poly('white', [[x, 12.7, z], [x, 12.7, z + 6.6], [x, 15.2, z + 3.4]], [s, 0, 0]); }
    { const c = [298, 2], r = 9.6, ring = circle(r, near ? 24 : 12, 301, 10); k.walls('glass', ring, 0, 9.6); k.prism('white', circle(r + 1, near ? 24 : 12, 301, 10), 9.6, 10.6, { bottom: true, cap: 'roof' }); }
    // Pier: a long two-level bridge that turns away from the terminal.
    k.within({ x: 262, z: 47, r: .5 }, () => { box('white', 0, 78, 0, 25, 0, 12.8, { n: ribs(0, 12.8, 5.6), s: ribs(0, 12.8, 5.6), e: ribs(0, 12.8, 5.6), w: null }); for (const x of [30, 64]) for (const s of [-1, 1]) gate(x, s > 0 ? 25 : 0, s); if (near) for (let i = 0; i < 7; i++) k.block('steel', [8 + i * 10.4, 13.5, 12.5], [5, 1.4, 7]); });

    // Departure gallery along the apron with its round gate towers.
    box('white', -62, 262, 38, 58, 0, 14.4, { n: (a, c) => { k.wall('white', a, c, 0, 14.4); }, s: (a, c) => curtain(a, c, 0, 14.4, { rib: 'steel', step: 6, by: .5, bands: [5.4, 13.9], h: 1, band: 'white' }), w: ribs(0, 14.4, 5.4) });
    if (near) for (let i = 0; i < 16; i++) k.block('steel', [-50 + i * 19, 15.2, 47 + (i % 3) * 2], [8, 1.6, 6]); else for (let i = 0; i < 6; i++) k.block('steel', [-38 + i * 50, 15.2, 48], [16, 1.6, 7]);
    function gate(x, z, s) { const l = 11; k.block('white', [x, 8, z + s * l / 2], [4, 4.4, l], { skip: s > 0 ? 'ns' : 'ns' }); k.lathe('white', x, z + s * (l + 5), [[5, 0], [5, 7.2]], near ? 16 : 8, { crisp: true }); k.lathe('glass', x, z + s * (l + 5), [[4.8, 7.2], [4.8, 9.6]], near ? 16 : 8, { crisp: true }); k.lathe('dark', x, z + s * (l + 5), [[4.8, 9.6], [7.2, 10.8], [7.2, 11.2], [0, 11.9]], near ? 16 : 8, { crisp: true }); }
    for (const x of [-44, -2, 46, 88, 136, 184]) gate(x, 58, 1);

    // Western wing: lower halls, two-storey office range, louvred block, glass office building.
    const strip = (h, n = 2, g = 'glass') => (a, c) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), m = Math.max(1, Math.round(L / (near ? 3.6 : 11))); k.wall('white', a, c, 0, h, Array.from({ length: n }, (_, j) => Array.from({ length: m }, (_, i) => ({ u: (i + .5) * L / m, w: L / m * .84, y0: 1 + j * (h - .6) / n, y1: 1 + j * (h - .6) / n + (h / n) * .56, depth: .25, side: 'white', glass: g }))).flat()); };
    box('white', -200, -106, -2, 9.5, 0, 10.2, { n: strip(10.2), s: strip(10.2), e: null, w: null }); box('concrete', -160, -106, 9.5, 46, 0, 7.4, { n: null, s: strip(7.4, 1), w: strip(7.4, 1) }); k.wall('concrete', [-106, 9.5], [-106, 42], 7.4, 10.5);
    box('white', -210.5, -200, -37, -4, 0, 20, { e: louvres, w: louvres, n: strip(20, 5) }); box('white', -249, -211, 1, 9.4, 0, 20.4, { n: louvres, s: louvres }); box('concrete', -267, -249, -9, 17, 0, 21.6, { n: strip(21.6, 5), s: strip(21.6, 5), w: strip(21.6, 5) });
    function louvres(a, c) { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]); k.quad('dark', [a[0], 0, a[1]], [c[0], 0, c[1]], [c[0], 20, c[1]], [a[0], 20, a[1]], [c[1] - a[1], 0, a[0] - c[0]]); k.within({ x: a[0], z: a[1], r }, () => { for (let j = 0; j <= 4; j++) k.block('white', [L / 2, .5 + j * 4.75, -.3], [L, 1, .6], { skip: 's' }); const m = near ? Math.round(L / .9) : Math.round(L / 3.6); for (let j = 0; j < 4; j++) for (let i = 0; i < m; i++) if (!near || (i * 7 + j * 11) % 13 > 3) k.block('louvre', [(i + .5) * L / m, 2.9 + j * 4.75, -.22], [L / m * .55, 3.7, .3], { skip: 'sbt' }); }); }
    const O = [-186, -118.6, -43.4, -23]; box('white', O[0], O[1], O[2], O[3], 0, 3.6, { n: (a, c) => k.wall('dark', a, c, 0, 3.6), e: (a, c) => k.wall('dark', a, c, 0, 3.6) }, null); slab('white', O[0] - .8, O[1] + .8, O[2] - 1.6, O[3], 3.6, 1.6); { const g = (a, c) => curtain(a, c, 5.2, 15, { glass: 'glass2', rib: 'white', step: 6.1, w: .6, by: .9, bands: near ? [8.5, 11.8] : [10], h: .2, band: 'steel' }); box('white', O[0], O[1], O[2], O[3], 5.2, 15, { n: g, e: g, w: g, s: g }, null); } slab('white', O[0] - .8, O[1] + .8, O[2] - 1.6, O[3] + .6, 15, 1.7); k.flat('roof', rect(64, 17, -152.3, -33.4), 16.82);

    // First control tower on its square shaft.
    k.within({ x: -203.8, z: .6 }, () => { k.prism('concrete', rect(9, 10), 0, 22); k.prism('white', rect(13.4, 13.4), 22, 23, { bottom: true }); k.walls('glass', rect(12.6, 12.6), 23, 25.2); k.prism('white', rect(13.4, 13.4), 25.2, 26, { bottom: true }); k.prism('white', circle(4.8, near ? 14 : 8), 26, 28.2); k.lathe('dark', 0, 0, [[4, 28.2], [5.3, 31.4]], near ? 14 : 8, { crisp: true }); k.prism('white', circle(5.7, near ? 14 : 8), 31.4, 32.4, { bottom: true, cap: 'roof' }); });
    // Tall control tower: round shaft, two ringed galleries and a dark flared cab.
    k.within({ x: -243.6, z: 23.6 }, () => { const s = near ? 20 : 10; k.lathe('concrete', 0, 0, [[3.7, 0], [3.4, 33.5], [6.1, 37.2], [6.1, 38.4]], s, { crisp: true }); k.flat('concrete', circle(6.1, s), 38.4); if (near) for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 + .3 }, () => k.block('concrete', [3.7, 17, 0], [.7, 33, 1.2], { skip: 'btw' })); k.lathe('cab', 0, 0, [[4.9, 38.4], [4.9, 41.6]], s, { crisp: true }); k.prism('cab', circle(6.3, s), 41.6, 42.3, { bottom: true }); k.lathe('dark', 0, 0, [[5, 42.3], [6.1, 46.2]], s, { crisp: true }); k.prism('cab', circle(6.5, s), 46.2, 47.4, { bottom: true }); if (near) { for (const y of [39.4, 43.3, 48.2]) { k.lathe('cab', 0, 0, [[6.35, y], [6.35, y + .22]], s, { crisp: true }); k.lathe('cab', 0, 0, [[6.2, y + .22], [6.2, y]], s, { crisp: true }); } for (let i = 0; i < 10; i++) { const t = i * Math.PI / 5; k.block('cab', [6.28 * Math.cos(t), 47.9, 6.28 * Math.sin(t)], [.16, 1, .16], { skip: 'b' }); } } });
  });
  return k.finish();
}
