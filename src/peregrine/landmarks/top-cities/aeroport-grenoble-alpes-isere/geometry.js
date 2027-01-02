// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Grenoble airport: a glass hall under one falling roof, its leaning white columns and glass canopy, the low wings and the small blue control tower.
import { masonry, rect } from './aeroport-grenoble-alpes-isere-parts.js';
import { PALETTES, SPEC } from './config.js';

// Main hall, metres in the map frame: the front looks south (+Z) at the car park.
const X0 = -63, X1 = 20.4, N = -5.7, S = 28.6, BAYS = 8, PANES = 6;
const roofY = (z) => 10.25 - (z + 3) * .078; // measured fall of the roof

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { steel: 'grey', green: 'glass', cab: 'glass', dark: 'glass', light: 'canopy' } }), { near } = k, p = (X1 - X0) / BAYS;
  const slab = (mat, x0, x1, z0, z1, y, wall = 'wall', parapet = .35) => { k.prism(wall, rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), -1.6, y, { cap: mat }); if (near && parapet) {
    const m = wall === 'tower' ? 'dark' : 'white', h = y + parapet; k.band(m, rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), y - .3, h, .22);
    for (const [x, s] of [[x0, 1], [x1, -1]]) k.quad(m, [x, y, z0], [x, y, z1], [x, h, z1], [x, h, z0], [s, 0, 0]); for (const [z, s] of [[z0, 1], [z1, -1]]) k.quad(m, [x0, y, z], [x1, y, z], [x1, h, z], [x0, h, z], [0, 0, s]); // inner side of the parapet
  } };
  const windows = (n, x0, x1, z, y0, y1, side, w = 1.6) => { for (let i = 0; i < n; i++) k.block('dark', [x0 + ((i + .5) * (x1 - x0)) / n, (y0 + y1) / 2, z + side * (near ? .12 : .26)], [w, y1 - y0, near ? .28 : .56], { skip: side < 0 ? 's' : 'n' }); };

  // The hall: glass front leaning out, closed back and ends, one roof plane with a row of roof lights.
  const top = roofY(S + .9) - .5, foot = S - .7, lean = (y) => foot + (S + .3 - foot) * (y / top);
  const strip = (mat, x0, x1, y0, y1, d) => k.quad(mat, [x0, y0, lean(y0) + d], [x1, y0, lean(y0) + d], [x1, y1, lean(y1) + d], [x0, y1, lean(y1) + d], [0, -.1, 1]);
  strip('green', X0, X1, -.6, 1.9, 0); strip('glass', X0, X1, 1.9, top, 0);
  k.quad('roof', [X0 - .5, roofY(N) + .1, N - .6], [X1 + .5, roofY(N) + .1, N - .6], [X1 + .5, roofY(S + 1), S + 1], [X0 - .5, roofY(S + 1), S + 1], [0, 1, .05]);
  k.quad('white', [X0 - .5, roofY(S + 1) - .6, S + 1], [X1 + .5, roofY(S + 1) - .6, S + 1], [X1 + .5, roofY(S + 1), S + 1], [X0 - .5, roofY(S + 1), S + 1], [0, 0, 1]);
  k.quad('white', [X0, roofY(S + 1) - .6, S + 1], [X1, roofY(S + 1) - .6, S + 1], [X1, top, S + .3], [X0, top, S + .3], [0, -1, 0]);
  for (const [x, s] of [[X0, -1], [X1, 1]]) { k.poly('wall', [[x, -.6, N], [x, -.6, foot], [x, top, S + .3], [x, roofY(S + .3), S + .3], [x, roofY(N), N]], [s, 0, 0]); k.quad('white', [x + s * .5, roofY(N) - .7, N - .6], [x + s * .5, roofY(S + 1) - .6, S + 1], [x + s * .5, roofY(S + 1), S + 1], [x + s * .5, roofY(N) + .1, N - .6], [s, 0, 0]); }
  k.wall('wall', [X0, N], [X1, N], -.6, roofY(N)); k.quad('white', [X0 - .5, roofY(N) - .7, N - .6], [X1 + .5, roofY(N) - .7, N - .6], [X1 + .5, roofY(N) + .1, N - .6], [X0 - .5, roofY(N) + .1, N - .6], [0, 0, -1]);
  k.quad('glass', [X0 + 1, 5, N - (near ? .3 : .55)], [X1 - 1, 5, N - (near ? .3 : .55)], [X1 - 1, 8.8, N - (near ? .3 : .55)], [X0 + 1, 8.8, N - (near ? .3 : .55)], [0, 0, -1]);
  for (let i = 0; i < (near ? 14 : 7); i++) { const m = near ? 14 : 7, x = X0 + ((i + .5) * (X1 - X0)) / m; k.block('white', [x, roofY(1.5) + .1, 1.5], [near ? 1.4 : 2.4, 1, 2.6], {}); }
  // Mullions and rails of the front.
  if (near) {
    for (let i = 0; i <= BAYS * PANES; i++) if (i % PANES) { const x = X0 + (i * p) / PANES; k.quad('steel', [x - .06, -.6, lean(-.6) + .22], [x + .06, -.6, lean(-.6) + .22], [x + .06, top, lean(top) + .22], [x - .06, top, lean(top) + .22], [0, 0, 1]); }
    for (const y of [1.9, 3.1, 4.3, 5.5]) strip(y === 4.3 ? 'white' : 'steel', X0, X1, y - .07, y + .07, y === 4.3 ? .5 : .26);
  }
  // Leaning columns with a short round beam on top, and the glass canopy on its long tube.
  const Z1 = 35.4, cy = (z) => 7.75 + (z - S - 1) * .1;
  for (let i = 0; i <= BAYS; i++) {
    const x = X0 + i * p, w = near ? .28 : .4, a = foot + .5, b = S + 2.1, d = .45;
    for (const [q, h] of [[[[x - w, a], [x + w, a], [x + w, b], [x - w, b]], 1], ...(near ? [[[[x - w, a - 2 * d], [x + w, a - 2 * d], [x + w, b - 2 * d], [x - w, b - 2 * d]], -1]] : [])]) { k.quad('white', [q[0][0], -.6, q[0][1] + d], [q[1][0], -.6, q[1][1] + d], [q[2][0], 6.7, q[2][1] + d], [q[3][0], 6.7, q[3][1] + d], [0, 0, h]); }
    for (const s of [-1, 1]) k.quad('white', [x + s * w, -.6, a - d], [x + s * w, -.6, a + d], [x + s * w, 6.7, b + d], [x + s * w, 6.7, b - d], [s, 0, 0]);
    k.block('white', [x, 6.95, S + 3], [near ? .6 : .8, .6, 4.6], { skip: near ? '' : 'b' });
  }
  k.block('white', [(X0 + X1) / 2, 7.4, S + 4.4], [X1 - X0 + 2, .42, .42], { skip: 'we' });
  for (const up of [1, -1]) k.quad(up > 0 ? 'canopy' : 'light', [X0 - 1, cy(S + 1.2) + (up > 0 ? .1 : 0), S + 1.2], [X1 + 1, cy(S + 1.2) + (up > 0 ? .1 : 0), S + 1.2], [X1 + 1, cy(Z1) + (up > 0 ? .1 : 0), Z1], [X0 - 1, cy(Z1) + (up > 0 ? .1 : 0), Z1], [0, up, 0]);
  { const m = near ? 84 : 24, w = near ? .07 : .16; for (let i = 0; i <= m; i++) { const x = X0 - 1 + (i / m) * (X1 - X0 + 2); for (const up of near ? [1, -1] : [1]) { const dy = up > 0 ? .36 : -.26; k.quad(near ? 'steel' : 'white', [x - w, cy(S + 1.2) + dy, S + 1.2], [x + w, cy(S + 1.2) + dy, S + 1.2], [x + w, cy(Z1) + dy, Z1 + .25], [x - w, cy(Z1) + dy, Z1 + .25], [0, up, 0]); } if (near) k.block('steel', [x, cy(Z1) + .05, Z1 + .2], [.14, .6, .1], {}); } }
  // Entrance porches.
  for (const x of [X0 + 2.5 * p, X0 + 5.5 * p]) { k.block('steel', [x, 1.45, S + .9], [6.4, 4.1, 1.8], { skip: 'nb' }); k.block('glass', [x, 1.1, S + 1.86], [5.4, 3.4, .5], { skip: 'nb' }); }

  // Low wings: departure gates on the apron, arrivals to the east, the service block to the west.
  slab('grey', -70.6, -47.1, -40.1, -21.9, 6.2); slab('grey', -47.1, 5.5, -40, -16.7, 4.5); slab('grey', -63.4, -52.5, -21.9, N - .7, 3.6, 'wall', 0);
  if (near) for (let i = 0; i < 17; i++) k.block('dark', [-45.5 + i * 2.1, 4.75, -28.3], [1, .5, 22], { skip: 'b' });
  slab('grey', -2, 5.5, -16.7, N - .7, 2.8, 'wall', 0);
  slab('roof', 25.8, 58.4, -8.6, 21.8, 3.8); slab('roof', 32, 49.4, -20.7, -8.6, 4, 'wall', 0); slab('red', 27.6, 50, -39.6, -20.7, 5.2);
  k.within({ x: 34, z: -30.1, r: -Math.PI / 2 }, () => k.roof('red', 18.6, 10, 5.25, 1.8, { gable: 'wall' }));
  slab('grey', -94.9, -70.9, -13, 14, 6.4); slab('grey', -100.8, -95, -22, 22, 3.3, 'wall', 0); slab('grey', -94.9, -63.6, 14, 27.6, 3.7, 'wall', 0);
  k.block('white', [20.4 + 2.7, 1.2, 8], [5.4, 3.6, 5], { skip: 'bwe' });
  windows(near ? 12 : 5, -46, 4, -40, 1.1, 3.1, -1, near ? 2.6 : 6); windows(near ? 5 : 2, -69, -49, -40.1, 1.1, 3.4, -1, 2.6); windows(near ? 6 : 3, 27, 49.8, 21.8, .4, 2.8, 1, near ? 3 : 6);

  // Control tower: a square shaft in blue render with tall dark windows, a walk round and a cab leaning outwards.
  const tx = -135.8, tz = -37.6;
  slab('grey', -136.8, -126.9, -33.4, -12.3, 6.1, 'tower'); slab('grey', -131.2, -121.1, -40, -32.8, 6.05, 'tower');
  k.prism('tower', rect(9, 7.4, tx, tz), -1.4, 9.9); k.band(near ? 'dark' : 'grey', rect(9, 7.4, tx, tz), 9.6, 10.1, .7, { lid: true });
  k.loft('white', rect(5.6, 5.6, tx, tz), 10.1, rect(5.8, 5.8, tx, tz), 10.9); k.loft('cab', rect(5.8, 5.8, tx, tz), 10.9, rect(7.6, 7.2, tx, tz), 13.4); k.prism('white', rect(8, 7.6, tx, tz), 13.4, 14.1, { cap: 'grey', bottom: true });
  for (const [x, w] of near ? [[-2.8, .8], [1.4, 1], [3, .8]] : [[-2.8, 1.2], [2, 2]]) for (const [z, s] of [[tz + 3.7, 1], [tz - 3.7, -1]]) k.block('dark', [tx + x, 5.4, z + s * (near ? .12 : .26)], [w, 6.4, near ? .28 : .56], { skip: s < 0 ? 's' : 'n' });
  k.block('dark', [tx - (near ? 4.62 : 4.76), 6.4, tz], [near ? .28 : .56, 5, 1.2], { skip: 'e' });
  if (near) { for (const [a, b] of [[14.1, 15.2]]) for (const [x, z, w, d] of [[0, -3.7, 7.8, .08], [0, 3.7, 7.8, .08], [-3.9, 0, .08, 7.4], [3.9, 0, .08, 7.4]]) k.block('white', [tx + x, b, tz + z], [w, .1, d], { skip: '' }); for (const x of [-3.9, 0, 3.9]) for (const z of [-3.7, 3.7]) k.block('white', [tx + x, 14.65, tz + z], [.1, 1.1, .1], { skip: 'tb' }); for (let i = 0; i < 4; i++) { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i]; k.poly('white', [[tx + c[0] * 2.95, 10.9, tz + c[1] * 2.6], [tx + c[0] * 2.95, 10.9, tz + c[1] * 3], [tx + c[0] * 3.95, 13.4, tz + c[1] * 3.8], [tx + c[0] * 3.95, 13.4, tz + c[1] * 3.4]], [c[0], 0, 0]); } windows(6, -136, -127.6, -12.3, .8, 2.6, 1, .8); for (let i = 0; i < 5; i++) k.block('dark', [-126.8, 3.9, -30 + i * 3.8], [.28, 1.6, 1.4], { skip: 'w' }); }
  k.lathe('white', tx, tz, [[.12, 14.1], [.05, 17.5], [0, 17.5]], near ? 5 : 3);
  return k.finish();
}
