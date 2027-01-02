// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Chambéry airport: a wing-shaped sloping roof on the road side, a barrel-fronted departure wing on the apron, and the control tower.
import { masonry } from './aeroport-chambery-savoie-parts.js';
import { PALETTES, SPEC } from './config.js';

// Unturned frame: +X looks at the car park, -X at the apron, -Z north.
const ROOF = [[-14.9, 59.3], [-16.9, 7.2], [-17.6, -6.1], [9.1, -35.3], [13.1, 21.8], [14.5, 46.2], [16.1, 89.6]];
const top = ([x, z]) => 9.75 - .178 * (x + 17) + .008 * z;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'metal', concrete: 'white', light: 'metal' } }), { near } = k;
  const up = (p, d = 0) => [p[0], top(p) + d, p[1]], T = near ? .55 : .7;
  // The great sloping roof: high along the apron, low over the road; closed underneath.
  const n = ROOF.length, tris = [[0, 1, 5], [0, 5, 6], [1, 2, 4], [1, 4, 5], [2, 3, 4]];
  k.poly('roof', ROOF.map((p) => up(p)), [0, 1, 0], tris); k.poly('light', ROOF.map((p) => up(p, -T)), [0, -1, 0], tris);
  ROOF.forEach((p, i) => { const q = ROOF[(i + 1) % n], m = [-(q[1] - p[1]), 0, q[0] - p[0]], cx = (p[0] + q[0]) / 2 - 0, cz = (p[1] + q[1]) / 2 - 26, s = m[0] * cx + m[2] * cz < 0 ? -1 : 1; k.quad('rib', up(p, -T), up(q, -T), up(q), up(p), m.map((v) => v * s)); });
  if (near) for (let i = 0; i < 9; i++) { const z = -4 + i * 8, x = 10 + z * .035; k.within({ x, y: top([x, z]) + .1, z }, () => k.block('glass', [0, .08, 0], [1.2, .5, 5.2], {})); }
  // Walls under it: glass between white posts, wide bands of clerestory windows on the apron side.
  const W = [[-14.2, 58], [-16.2, 7], [-16.8, -5.2], [6.8, -31], [10.9, 21.8], [12.2, 46.2], [13.6, 86]];
  const side = (a, b, bands, mat, post) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], nn = [(b[1] - a[1]) / L, 0, -(b[0] - a[0]) / L], s = nn[0] * ((a[0] + b[0]) / 2) + nn[2] * ((a[1] + b[1]) / 2 - 26) < 0 ? -1 : 1, N = nn.map((v) => v * s), hi = (p) => top(p) - T;
    k.quad(mat, [a[0], -.6, a[1]], [b[0], -.6, b[1]], [b[0], hi(b), b[1]], [a[0], hi(a), a[1]], N);
    const m = Math.max(2, Math.round(L / (near ? 4 : 9)));
    for (let i = 0; i < m; i++) { const p = at((i + .5) / m), cap = hi(p) - .35, r = Math.atan2(b[1] - a[1], b[0] - a[0]), w = L / m - post, d = near ? .28 : .54; k.within({ x: p[0], z: p[1], r }, () => { const o = N[0] * -Math.sin(r) + N[2] * Math.cos(r) > 0 ? 1 : -1; for (const [y0, y1] of bands) { const y2 = Math.min(y1, cap); if (y2 - y0 > .4) k.block('glass', [0, (y0 + y2) / 2, o * d / 2], [w, y2 - y0, d], { skip: o > 0 ? 'n' : 's' }); } }); }
  };
  side(W[1], W[0], [[7.4, 8.1], [8.4, 9.4]], 'white', .5); side(W[1], W[2], [[4.4, 5.2], [5.6, 6.6], [7, 8], [8.4, 9.4]], 'white', .5);
  side(W[2], W[3], [[4.3, 5], [5.3, 6], [6.3, 7], [7.3, 8], [8.3, 9]], 'white', .6); side(W[3], W[4], [[.3, 3.8]], 'white', .5); side(W[4], W[5], [[.3, 3.8]], 'white', .5); side(W[5], W[6], [[.3, 3.8]], 'white', .5); side(W[6], W[0], [[.8, 2.6], [4.4, 5.2], [5.6, 6.4]], 'white', .8);
  // Low metal canopy that follows the slanting north side.
  const C = [[-23.8, 9], [-23.8, -1], [-18.6, -8], [-.6, -28.6], [1.8, -26.6], [-16.9, -5.4], [-16.4, 7]]; k.prism('metal', C, 3.1, 3.8, { bottom: true });
  for (const [x, z] of [[-23, 8], [-23, 0], [-17.8, -7.2], [-9.4, -17], [-1.2, -26.6]]) k.block('trim', [x, 1.25, z], [.35, 3.7, .35], { skip: 'tb' });
  // Two barrel canopies across the drop-off lanes.
  for (const z of [21.5, 45]) {
    const seg = near ? 8 : 4, x0 = 12, x1 = 30, pt = (i) => { const a = Math.PI * i / seg; return [z + Math.cos(a) * 2.7, 3.6 + Math.sin(a) * 1.9]; };
    for (let i = 0; i < seg; i++) { const [a, b] = [pt(i), pt(i + 1)], h = [0, (a[1] + b[1]) / 2 - 3.2, (a[0] + b[0]) / 2 - z]; k.quad('metal', [x0, a[1], a[0]], [x0, b[1], b[0]], [x1, b[1], b[0]], [x1, a[1], a[0]], h); k.quad('metal', [x0, a[1], a[0]], [x0, b[1], b[0]], [x1, b[1], b[0]], [x1, a[1], a[0]], h.map((v) => -v)); }
    for (const s of [-1, 1]) { k.block('rib', [(x0 + x1) / 2, 3.5, z + s * 2.7], [x1 - x0, .35, .35], { skip: '' }); for (const x of [17, 23, 29]) k.block('trim', [x, 1.4, z + s * 2.7], [.3, 4, .3], { skip: 'tb' }); }
  }
  // Departure wing: flat roof, its apron front rolled over in one quarter round between proud steel ribs.
  const Z0 = 15, Z1 = 74.6, X0 = -38.6, X1 = -16, R = near ? 7 : 4, arc = (i, d = 0) => { const a = i / R * Math.PI / 2; return [X0 + 6.4 - Math.cos(a) * (6.4 + d), 2.6 + Math.sin(a) * (4.9 + d)]; };
  const skin = (z0, z1, pick, d) => { for (let i = 0; i < R; i++) { const a = arc(i, d), b = arc(i + 1, d), h = [-Math.cos((i + .5) / R * Math.PI / 2), Math.sin((i + .5) / R * Math.PI / 2), 0]; k.quad(pick(i), [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], h); } };
  const bays = near ? 10 : 5, bz = (Z1 - Z0) / bays;
  for (let i = 0; i < bays; i++) { const z0 = Z0 + i * bz; skin(z0, z0 + bz, (j) => (near ? j >= 1 && j <= 3 : j === 1) ? 'glass' : 'metal', 0); k.quad('glass', [X0, .2, z0], [X0, .2, z0 + bz], [X0, 2.6, z0 + bz], [X0, 2.6, z0], [-1, 0, 0]); k.quad('white', [X0, -.6, z0], [X0, -.6, z0 + bz], [X0, .2, z0 + bz], [X0, .2, z0], [-1, 0, 0]); if (near) k.block('white', [X0 - .12, 1.4, z0 + bz / 2], [.24, 2.4, 1.3], { skip: 'e' }); }
  for (let i = 0; i <= bays; i++) {
    const z = Z0 + i * bz, w = near ? .26 : .4, d = near ? .45 : .6; skin(z - w, z + w, () => 'rib', d);
    for (let j = 0; j < R; j++) for (const s of [-1, 1]) { const a = arc(j), b = arc(j + 1), c = arc(j + 1, d), e = arc(j, d); k.quad('rib', [a[0], a[1], z + s * w], [b[0], b[1], z + s * w], [c[0], c[1], z + s * w], [e[0], e[1], z + s * w], [0, 0, s]); }
    k.block('rib', [X0 - d / 2, 1, z], [d, 3.2, 2 * w], { skip: 'etb' }); if (near) k.block('rib', [(X0 + 6.4 + X1) / 2 - 5, 7.6, z], [8, .4, .4], {});
  }
  k.quad('metal', [X0 + 6.4, 7.5, Z0], [X0 + 6.4, 7.5, Z1], [X1 - 5, 7, Z1], [X1 - 5, 7, Z0], [0, 1, 0]); k.quad('roof', [X1 - 5, 7, Z0], [X1 - 5, 7, Z1], [X1, 7, Z1], [X1, 7, Z0], [0, 1, 0]);
  for (const [z, s] of [[Z0, -1], [Z1, 1]]) { const p = [[X0, -.6, z], ...Array.from({ length: R + 1 }, (_, i) => [...arc(i), z]), [X1 - 5, 7, z], [X1, 7, z], [X1, -.6, z]]; k.poly('white', p, [0, 0, s]); }
  if (near) for (const [x, z, a, h, d] of [[-23, 24, 3, 1, 5], [-24, 41, 2.4, .9, 8], [-22.5, 62, 3, 1.1, 4]]) k.block('trim', [x, 7 + h / 2, z], [a, h, d]);
  // Round head of the wing with its glazed upper floor, and the small round lobby at the south end.
  const seg = near ? 24 : 12;
  k.lathe('white', -33.4, 13, [[6, -.6], [6, 4.2]], seg); k.lathe('glass', -33.4, 13, [[5.6, 4.2], [5.6, 7.2]], seg); k.lathe('rib', -33.4, 13, [[5.6, 7.2], [6.9, 7.2], [6.9, 7.7], [5.8, 7.95], [0, 7.95]], seg, { crisp: true }); k.lathe('rib', -33.4, 13, [[6, 4.2], [5.6, 4.2]], seg, { crisp: true });
  for (let i = 0; i < (near ? 12 : 0); i++) { const a = i / 12 * Math.PI * 2; k.block('rib', [-33.4 + Math.cos(a) * 5.75, 5.7, 13 + Math.sin(a) * 5.75], [.24, 3, .24], { skip: 'tb', r: a }); k.block('glass', [-33.4 + Math.cos(a) * 6.02, 1.9, 13 + Math.sin(a) * 6.02], [.24, 1.7, 1.7], { skip: 'wtb', r: a }); }
  k.prism('white', [[-31, 9.4], [-15.8, 7.4], [-15.8, 15], [-31, 15]], -.6, 7, { cap: 'roof' }); k.block('glass', [-22, 4.6, 8 - (near ? .2 : .3)], [9, 1.2, near ? .5 : 1], { r: -.13, skip: 's' });
  k.lathe('white', -22.2, 80.1, [[4.7, -.6], [4.7, 3.2]], near ? 20 : 10); k.lathe('roof', -22.2, 80.1, [[4.7, 3.2], [0, 3.35]], near ? 20 : 10, { crisp: true }); k.block('white', [-20.8, 1.2, 75.2], [3.6, 3.6, 2.4]);
  // Air traffic control building: white two-storey block, low rooms behind it.
  const rows = (x0, x1, z, s, ys, p) => { const m = Math.max(1, Math.round((x1 - x0) / p)), q = (x1 - x0) / m, d = near ? .28 : .54; for (const y of ys) if (near) for (let i = 0; i < m; i++) k.block('glass', [x0 + (i + .5) * q, y, z + s * d / 2], [q * .55, 1.4, d], { skip: s > 0 ? 'n' : 's' }); else k.block('glass', [(x0 + x1) / 2, y, z + s * d / 2], [x1 - x0 - 1, 1.3, d], { skip: s > 0 ? 'n' : 's' }); };
  k.within({ r: Math.PI / 2 }, () => { rows(96, 102, 28.8, 1, [1.7, 5], 2.4); rows(103, 111.4, 31.2, 1, [1.7, 5], 2.1); rows(112.4, 117, 28.8, 1, [1.7, 5], 2.3); rows(97, 117, 20, -1, [1.7, 5], 2.4); rows(119, 137, 9.5, -1, [1.7], 2.6); rows(128, 137.5, 30, 1, [1.7], 2.6); });
  k.prism('white', [[-28.8, 95.3], [-20, 94.9], [-19.7, 117.3], [-28.8, 117.7]], -.6, 7, { cap: 'roof' }); k.prism('white', [[-31.2, 102.8], [-28.8, 102.7], [-28.8, 111.6], [-31.2, 111.7]], -.6, 7, { cap: 'roof' }); k.band('rib', [[-28.8, 95.3], [-20, 94.9], [-19.7, 117.3], [-28.8, 117.7]], 6.7, 7.3, near ? .3 : .55);
  k.prism('white', [[-21.8, 117.3], [-9.9, 116.9], [-9, 137.2], [-29.6, 138.1], [-30, 127.4], [-21.8, 127]], -.6, 4, { cap: 'roof' });
  // Control tower: square shaft with rows of windows, gallery, dark glass cab leaning outwards, flat lid and masts.
  k.within({ x: -25.6, z: 122.3 }, () => {
    k.prism('white', [[-4, -4.4], [3.6, -4.4], [3.6, 4.6], [-4, 4.6]], -.6, 12, { cap: 'roof' });
    const d = near ? .26 : .54, win = (r, off, half) => k.within({ r }, () => { for (const y of near ? [2.4, 5, 7.6, 10.2] : [2.4, 5.1, 7.8, 10.5]) for (const u of near ? [-2.7, -1.35, 0, 1.35, 2.7] : [0]) k.block('glass', [u + half, y, off + d / 2], [near ? .75 : 6, 1.5, d], { skip: 'n' }); });
    win(Math.PI / 2, 4, 0); win(0, 4.6, 0);
    const sq = (h, z = -.9) => [[-h - .2, z - h], [h - .2, z - h], [h - .2, z + h], [-h - .2, z + h]];
    k.prism('rib', sq(5.1), 12, 12.4, { bottom: true }); k.prism('white', sq(3.7), 12.4, 13.4, { top: false }); k.loft('cab', sq(3.7), 13.4, sq(4.45), 16.6); k.prism('white', sq(4.9), 16.6, 17.5, { bottom: true });
    const lo = sq(3.7), hi = sq(4.45), m = near ? 3 : 1; lo.forEach((a, i) => { const b = lo[(i + 1) % 4], c = hi[i], e = hi[(i + 1) % 4], out = [Math.sign(a[0] + b[0] + .4) * (Math.abs(a[0] - b[0]) < .1), Math.sign(a[1] + b[1] + 1.8) * (Math.abs(a[1] - b[1]) < .1)]; for (let j = 0; j < m; j++) { const t = j / m, w = near ? .1 : .16, u = [b[0] - a[0], b[1] - a[1]].map((v) => v / 7.4), p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], q = [c[0] + (e[0] - c[0]) * t, c[1] + (e[1] - c[1]) * t], f = near ? .22 : .5; k.quad('white', [p[0] + out[0] * f - u[0] * w, 13.4, p[1] + out[1] * f - u[1] * w], [p[0] + out[0] * f + u[0] * w, 13.4, p[1] + out[1] * f + u[1] * w], [q[0] + out[0] * f + u[0] * w, 16.6, q[1] + out[1] * f + u[1] * w], [q[0] + out[0] * f - u[0] * w, 16.6, q[1] + out[1] * f - u[1] * w], [out[0], 0, out[1]]); } });
    if (near) for (const [y, h] of [[13.4, 5], [18.5, 4.6]]) for (const s of [-1, 1]) { k.block('trim', [-.2, y, -.9 + s * h], [2 * h, .1, .1], { skip: '' }); k.block('trim', [-.2 + s * h, y, -.9], [.1, .1, 2 * h], { skip: '' }); for (let i = -2; i <= 2; i++) { k.block('trim', [-.2 + i * h / 2, y - .5, -.9 + s * h], [.1, 1, .1], { skip: 'tb' }); k.block('trim', [-.2 + s * h, y - .5, -.9 + i * h / 2], [.1, 1, .1], { skip: 'tb' }); } }
    for (const [x, z, y] of [[-3.6, -4.6, 22], [3, -3, 20.2], [2.6, 2.4, 19.4]]) k.block('trim', [x, (17.5 + y) / 2, z], [near ? .16 : .3, y - 17.5, near ? .16 : .3], {});
  });
  return k.finish();
}
