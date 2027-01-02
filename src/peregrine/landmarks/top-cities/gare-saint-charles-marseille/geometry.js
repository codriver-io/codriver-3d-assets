// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, bays, outward } from './gare-saint-charles-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X along the train hall towards the tracks (north-east), the entrance front faces -X, +Z is the south-east side.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { iron2: 'iron', joint: 'stone', trim: 'stone', shutter: 'glass', door: 'glass', concrete: 'stone', roofglass: 'hallglass', column: 'stone', gravel: 'zinc', iron2: 'iron' }, near: { column: 'trim', gravel: 'zinc', iron2: 'soffit' } }), { near } = k;
  const Z = -9.7, HW = 27.6, EAVE = 15.6, RIDGE = 27.3, X0 = -76.6, X1 = 82.6; // hall axis, half width, heights, ends
  const slope = (d) => RIDGE - (RIDGE - EAVE) * d / HW;
  const win = (w, y0, y1, o = {}) => ({ w, y0, y1, depth: .4, side: 'trim', glass: 'shutter', ...o });
  /** Two-storey dressed wall: rusticated ground floor, string course, upper windows and cornice. */
  const front = (a, c, h, low, up, o = {}) => {
    k.wall('stone', a, c, 0, h, [...low, ...up]);
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]);
    if (near) k.courses('joint', a, c, .5, (o.str || 5.6) - .4, low, { pitch: 1.24, h: .62, by: .1, rim: .25 });
    k.within({ x: a[0], z: a[1], r }, () => { k.block('trim', [L / 2, o.str || 5.6, -.16], [L, .45, .5], { skip: 's' }); k.block('trim', [L / 2, h - .3, -.25], [L + .5, .7, .9], { skip: 's' }); if (near) k.block('trim', [L / 2, h - 1.15, -.1], [L, .3, .35], { skip: 's' }); });
    if (near) k.surround('trim', a, c, up, .32, .18, { jambs: true });
  };
  /** Tiled hip over a rectangle, closed under its eaves by the cornice. */
  const hip = (x0, x1, z0, z1, y, h, e = .5) => k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: x1 - x0 < z1 - z0 ? Math.PI / 2 : 0 }, () => { const a = Math.max(x1 - x0, z1 - z0) + 2 * e, b = Math.min(x1 - x0, z1 - z0) + 2 * e; k.roof('tile', a, b, y, h, { hip: b / 2 }); });

  k.within({ x: SPEC.hall[0], z: SPEC.hall[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Entrance range: eleven arched doors under eleven windows, with a lower pavilion at each end.
    const F = -88.2, zN = -37.3, zS = 17.6, W = zS - zN;
    front([F, zS], [F, zN], 12.8, bays(11, 1.2, W - 1.2, { ...win(2.9, 0, 4.9), arch: true, glass: 'door', depth: .7 }), bays(11, 1.2, W - 1.2, win(1.7, 7.1, 10.3)));
    if (near) { for (const o of bays(11, 1.2, W - 1.2, {})) k.archivolt('trim', [F, zS], [F, zN], o.u, 3.45, 1.45, .4, .22, { steps: 8 }); for (let i = 1; i < 11; i++) k.within({ x: F, z: zS - 1.2 - i * (W - 2.4) / 11, r: -Math.PI / 2 }, () => { k.block('trim', [0, 8.7, -.12], [1.1, 2.7, .24], { skip: 's' }); k.boss('joint', 0, 8.8, -.24, .5, .95, .22, i); }); }
    for (const z of [zN, zS]) k.wall('stone', z === zN ? [F, zN] : [-72.7, zS], z === zN ? [-72.7, zN] : [F, zS], 10.4, 12.8);
    k.wall('stone', [-78.6, zN], [-78.6, zS], 12.8, 13.4); k.quad('tile', [F - .4, 12.85, zS], [F - .4, 12.85, zN], [-82.6, 14.6, zN], [-82.6, 14.6, zS], [-1, 3, 0]); k.quad('tile', [X0, 12.9, zS], [X0, 12.9, zN], [-82.6, 14.6, zN], [-82.6, 14.6, zS], [1, 3, 0]);
    for (const z of [zN, zS]) k.poly('stone', [[F, 12.8, z], [-82.6, 14.55, z], [X0, 12.8, z]], [0, 0, z === zN ? -1 : 1]);
    const lowW = win(1.6, .6, 3.9), upW = win(1.5, 6.7, 9.2);
    front([F, 33], [F, zS], 10.5, bays(3, .8, 14.6, lowW), bays(3, .8, 14.6, upW)); front([-72.7, 33], [F, 33], 10.5, bays(3, .8, 14.7, lowW), bays(3, .8, 14.7, upW)); front([-72.7, zS], [-72.7, 33], 10.5, bays(2, 3.2, 13, { ...lowW, y0: 7.9, y1: 9.3, w: .01 }), []);
    front([F, zN], [F, -52.8], 10.5, bays(3, .8, 14.7, lowW), bays(3, .8, 14.7, upW)); k.wall('stone', [F, -52.8], [-60.8, -52.8], 0, 10.5); k.wall('stone', [-60.8, -52.8], [-60.8, zN], 0, 10.5);
    hip(F, -72.7, zS, 33, 10.5, 2.4); k.flat('tile', rect(27.4, 15.5, -74.5, -45.05), 10.5); hip(F, -72.7, -52.8, zN, 10.5, 2.6);

    // Train hall: long tiled roof with three glazed strips, two iron gable screens.
    const roofSide = (s) => {
      const at = (d, x, up = 0) => [x, slope(d) + up, Z + s * d], bands = [[0, 1.4, 'zinc'], [1.4, 6.4, 'roofglass'], [6.4, 17.2, 'tile'], [17.2, 21.8, 'roofglass'], [21.8, HW + .7, 'tile']];
      for (const [a, b, mat] of bands) { const g = mat === 'roofglass', p = g ? X0 + 14 : X0, q = g ? X1 - 9 : X1; k.quad(mat, at(a, p), at(a, q), at(b, q), at(b, p), [0, 1, s * .3]); if (g) for (const [m, n] of [[X0, p], [q, X1]]) k.quad('tile', at(a, m), at(a, n), at(b, n), at(b, m), [0, 1, s * .3]); }
      if (near) for (const [a, b] of [[1.4, 6.4], [17.2, 21.8]]) { const n = 34, L = X1 - 9 - X0 - 14; for (let i = 0; i <= n; i++) { const x = X0 + 14 + i * L / n; k.quad('iron2', at(a, x - .16, .12), at(a, x + .16, .12), at(b, x + .16, .12), at(b, x - .16, .12), [0, 1, s * .3]); } for (const d of [a, b]) k.quad('iron2', at(d - .2, X0 + 14, .14), at(d - .2, X1 - 9, .14), at(d + .2, X1 - 9, .14), at(d + .2, X0 + 14, .14), [0, 1, s * .3]); }
      k.quad('soffit', at(0, X0, -.5), at(0, X1, -.5), at(HW + .7, X1, -.5), at(HW + .7, X0, -.5), [0, -1, -s * .3]);
      k.quad('iron', at(HW + .7, X0, -.5), at(HW + .7, X1, -.5), at(HW + .7, X1), at(HW + .7, X0), [0, 0, s]);
      // Side wall: arched windows inside and out, open iron clerestory left as glass above.
      const w = Z + s * HW, n = 24, L = X1 - X0, o = { ...win(2, 9.6, 13.2), arch: true, glass: 'glass' };
      for (const f of [-1, 1]) { const a = [f * s > 0 ? X1 : X0, w + (f > 0 ? .5 : -.5) * s], b = [f * s > 0 ? X0 : X1, a[1]]; k.wall('stone', a, b, 0, slope(HW) - .45, f < 0 || s < 0 ? bays(n, 2, L - 2, o) : bays(n, 2, L - 2, o)); }
      k.quad('stone', [X1, 0, w - .5], [X1, 0, w + .5], [X1, slope(HW) - .45, w + .5], [X1, slope(HW) - .45, w - .5], [1, 0, 0]);
    };
    roofSide(-1); roofSide(1);
    for (const e of [0, 1]) {
      const x = e ? X1 : X0, f = e ? 1 : -1, base = e ? 14.6 : 12.9, pts = [[-HW, base], [HW, base], [HW, EAVE - .5], [0, RIDGE - .5], [-HW, EAVE - .5]];
      for (const g of [f, -f]) k.poly('hallglass', pts.map(([d, y]) => [x - f * (g === f ? .5 : .7), y, Z + d]), [g, 0, 0]);
      for (const s of [-1, 1]) { const q = (d, u, xx) => [xx, slope(d) + u, Z + s * d], T = HW + .7; k.quad('iron', q(0, .35, x), q(T, .35, x), q(T, -1.3, x), q(0, -1.3, x), [f, 0, 0]); k.quad('iron', q(0, .35, x), q(T, .35, x), q(T, .35, x - f * 1), q(0, .35, x - f * 1), [0, 1, 0]); k.quad('iron', q(0, -1.3, x), q(T, -1.3, x), q(T, -1.3, x - f * .5), q(0, -1.3, x - f * .5), [0, -1, 0]); k.quad('iron', q(0, .35, x - f), q(T, .35, x - f), q(T, 0, x - f), q(0, 0, x - f), [-f, 0, 0]); }
      if (e) { k.block('iron', [x - .1, 14.3, Z], [.9, 1.3, 2 * HW], { skip: 'w' }); for (const s of [-1, 1]) k.poly('iron', [[x + .3, 13.65, Z + s * HW], [x + .3, 13.65, Z + s * (HW - 4)], [x + .3, 9.8, Z + s * HW]], [1, 0, 0]); }
      const n = near ? 14 : 6; for (let i = 1; i < n; i++) { const d = -HW + i * 2 * HW / n, big = i % 4 === 3; k.block('iron', [x - f * .3, (base + slope(Math.abs(d)) - 1.2) / 2, Z + d], [.4, slope(Math.abs(d)) - 1.2 - base, big || !near ? .7 : .3], { skip: 'bt' + (e ? 'w' : 'e') }); }
      if (near) for (const y of [18.2, 21.8]) { const w = HW * (RIDGE - 1.2 - y) / (RIDGE - EAVE); k.block('iron', [x - f * .3, y, Z], [.36, .3, 2 * w], { skip: e ? 'wns' : 'ens' }); }
      // Corner pylons with crowned heads.
      for (const s of [-1, 1]) k.within({ x: x + (e ? .1 : .5), z: Z + s * (HW + .4) }, () => { const lo = e ? 0 : 12.6; k.block('pylon', [0, (lo + 19.4) / 2, 0], [2.4, 19.4 - lo, 2.4], { skip: 'bt' }); if (near) k.band('pylon', rect(2.4, 2.4), 18, 18.6, .3, { under: true }); k.loft('pylon', outward(rect(2.4, 2.4)), 19.4, outward(rect(4, 4)), 21.6); k.prism('pylon', rect(4.3, 4.3), 21.6, 22.3, { bottom: true }); k.block('pylon', [0, 23, 0], [2.6, 1.4, 2.6], { skip: 'b' }); k.lathe('pylon', 0, 0, [[1.1, 23.7], [.55, 24.4], [.85, 25], [0, 26.6]], near ? 8 : 4, { facet: true }); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.spire('pylon', rect(1.15, 1.15, a * 1.5, b * 1.5), 22.3, 24.6); });
      if (near) { k.block('pylon', [x, RIDGE + .9, Z], [.8, 1.9, 1.7], { skip: 'b' }); }
    }

    // South-east range along the forecourt road: low wing with a taller middle and end pavilion.
    const S0 = 18.3, wing = (x0, x1, z1, y, h, low, up) => { const n = Math.max(1, Math.round((x1 - x0) / 5)); front([x1, z1], [x0, z1], y, bays(n, .6, x1 - x0 - .6, low), up ? bays(n, .6, x1 - x0 - .6, up) : [], { str: up ? 5.6 : 5 }); for (const [a, b] of [[[x1, S0], [x1, z1]], [[x0, z1], [x0, S0]]]) k.wall('stone', a, b, 0, y, []); return h; };
    const arcade = { ...win(2.4, 0, 4.2), arch: true, glass: 'door' };
    wing(-72.7, -20.8, 28.6, 6.5, 0, arcade); wing(16.2, 68.2, 27.3, 6.5, 0, arcade); wing(-20.8, 16.2, 32.8, 10.7, 0, arcade, win(1.5, 6.9, 9.4)); wing(68.2, 82.6, 30.8, 11.5, 0, arcade, win(1.5, 7, 9.6));
    for (const [x0, x1, z1] of [[-72.7, -20.8, 28.6], [16.2, 68.2, 27.3]]) { k.quad('tile', [x0, 6.55, z1 + .5], [x1, 6.55, z1 + .5], [x1, 8.1, 23.4], [x0, 8.1, 23.4], [0, 1, .3]); k.quad('tile', [x0, 6.9, S0], [x1, 6.9, S0], [x1, 8.1, 23.4], [x0, 8.1, 23.4], [0, 1, -.3]); }
    hip(-20.8, 16.2, S0, 32.8, 10.7, 2.7); hip(68.2, 82.6, S0, 30.8, 11.5, 1.1);
    { const rows = (skip) => (i, L) => (skip.includes(i) ? [] : [...bays(Math.max(2, Math.round((L - 1.6) / 3.7)), .8, L - .8, win(1.4, 1.1, 4)), ...bays(Math.max(2, Math.round((L - 1.6) / 3.7)), .8, L - .8, win(1.4, 6.9, 9.7))]), A = outward(rect(11.4, 22.4, 90.5, 32.4)), B = outward(rect(21, 7.6, 93.7, 17.3)), hid = (r, z) => [r.findIndex((p, i) => Math.abs(p[1] - z) < .01 && Math.abs(r[(i + 1) % 4][1] - z) < .01)]; k.walls('stone', A, 0, 12.4, rows(hid(A, 21.2))); k.flat('tile', A, 12.4); k.walls('stone', B, 0, 12, rows(hid(B, 21.1))); k.flat('tile', B, 12); }

    // Halle Honnorat: long glazed hall behind a colonnade, raised rooflight strip along the middle.
    const N0 = -196.6, N1 = -52.9, LH = N1 - N0, cols = 24;
    k.wall('hallglass', [-86.4, N1], [-86.4, N0], 0, 13.2); k.wall('hallglass', [-86.4, N0], [-46.6, N0], 0, 13.2); k.wall('stone', [-43.6, N0], [-43.6, -112], 0, 13.2, bays(near ? 14 : 7, 1, LH - 60, win(3, 1, 10, { glass: 'hallglass' })));
    k.wall('stone', [-46.6, N0], [-43.6, N0], 0, 13.2);
    for (let i = 0; i <= cols; i++) k.block('column', [-88.1, 6.6, N1 - .8 - i * (LH - 1.6) / cols], [1.5, 13.2, 1.3], { skip: 'bt' });
    for (let i = 1; i <= 6; i++) k.block('column', [-88.1 + i * 7, 6.6, N0 + .1], [1.3, 13.2, 1.5], { skip: 'bt' });
    if (near) for (const y of [4.6, 9]) { k.block('iron2', [-86.5, y, (N0 + N1) / 2], [.3, .35, LH], { skip: 'ens' }); }
    const lid = rect(47.4, LH + 1.2, -66.6, (N0 + N1) / 2 - .6); k.walls('zinc', lid, 13.2, 14.4); k.flat('soffit', lid, 13.2, false); k.flat('tile', lid, 14.4);
    k.prism('zinc', rect(13.6, LH - 6, -68.8, (N0 + N1) / 2), 14.4, 16.6, { cap: 'tile', skip: [] });
    { const n = near ? 26 : 13, L = LH - 12; for (let i = 0; i < n; i++) { const z = N0 + 6 + (i + .5) * L / n; k.flat('roofglass', rect(7.2, L / n * .5, -69.6, z), 16.74); } }

    // The rounded car-park and office block in the angle.
    const floors = (ring, h, n0) => { const r = outward(ring), levels = near ? [1, 4.6, 8.2, 11.8, 15.4] : [1.4, 8, 14]; k.walls('concrete', r, 0, h, (i, L) => (L < 2.4 ? [] : levels.flatMap((y) => bays(Math.max(1, Math.round(L / n0)), .3, L - .3, win(n0 * .5, y, y + (near ? 1.7 : 2.4), { side: 'concrete', glass: 'glass' }))))); k.flat('gravel', r, h - .02); };
    floors([[-31, -98], [3.9, -98], [4.3, -49.4], [-31, -49.4]], 18.9, near ? 4 : 8); floors(circle(12.4, near ? 24 : 12, -50.6, -74.2), 21.8, near ? 3.2 : 6.5); floors(circle(10.6, near ? 20 : 12, -36.4, -99.6), 19.3, near ? 3.2 : 5.5); k.prism('concrete', rect(12, 14, -34.5, -78), 0, 18.2, { cap: 'gravel' });
    k.prism('concrete', [[-60.8, -60], [-55, -53.4], [-45.2, -50.6], [-45.2, -37.8], [-60.8, -37.8]], 0, 10.4);
  });
  return k.finish();
}
