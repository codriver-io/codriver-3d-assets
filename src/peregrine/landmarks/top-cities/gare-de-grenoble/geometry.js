// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Grenoble: a long glass box behind thin upright fins, a board-marked concrete end wall with a big clock, and the platform roofs.
import { masonry } from './gare-de-grenoble-parts.js';
import { PALETTES, SPEC } from './config.js';

// Local frame: +X runs down the front towards the south, -Z looks at the square, +Z at the tracks.
const TURN = 72.4 * Math.PI / 180, U0 = -110, U1 = 43.3, CLOCK = 33.8, F = -3.2, B = 14.5, H = 10.3, DECK = 4;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'concrete', bronze: 'dark', platform: 'roof', steel: 'dark', fin: 'white' } }), { near } = k;
  k.within({ r: TURN }, () => {
    const pane = (mat, u0, u1, y0, y1, w, s) => k.quad(mat, [u0, y0, w], [u1, y0, w], [u1, y1, w], [u0, y1, w], [0, 0, s]);
    // Glass box: the shop floor stands back under the canopy, the upper glass hangs in front.
    const L = CLOCK - U0, n = near ? 60 : 20, p = L / n;
    pane('glass', U0, CLOCK, DECK, H - .5, F, -1); pane('glass', U0, CLOCK, -.6, DECK, F + .9, -1);
    pane('glass', U0, U1 - 4, 4.1, H - .5, B, 1); pane('glass', U0, U1 - 4, .8, 4.1, B, 1); pane('concrete', U0, U1 - 4, -.6, .8, B, 1);
    k.quad('white', [U0, DECK, F], [CLOCK, DECK, F], [CLOCK, DECK, F + .9], [U0, DECK, F + .9], [0, -1, 0]);
    for (const [w, s, end] of [[F, -1, CLOCK], [B, 1, U1 - 4]]) {
      const m = Math.round((end - U0) / p), q = (end - U0) / m;
      for (let i = 0; i <= m; i++) k.block('fin', [U0 + i * q, (DECK + H - .4) / 2 + .2, w + s * (near ? .16 : .28)], [near ? .22 : .36, H - DECK - .4, near ? .32 : .56], { skip: s < 0 ? 'stb' : 'ntb' });
      for (const y of near ? [5.6, 7.4, 9] : []) k.block('dark', [(U0 + end) / 2, y, w + s * .18], [end - U0, .14, .1], { skip: (s < 0 ? 's' : 'n') + 'we' });
      if (near) for (let i = 0; i <= m; i += 2) { const y = w < 0 ? F + .9 : B; k.block('dark', [U0 + i * q, 2, y + s * .12], [.2, 4, .24], { skip: (s < 0 ? 's' : 'n') + 'tb' }); }
    }
    // Eaves line and flat roof with its solar panels, plant boxes and hand rail.
    k.band('dark', [[U0, F], [U1, F], [U1, B], [U0, B]], H - .5, H + .3, near ? .12 : .2); k.flat('roof', [[U0, F], [U1, F], [U1, B], [U0, B]], H);
    const rows = near ? [[-106, -78, 0], [-75, -50, 0], [-46, -10, 0], [-6, 16, 0]] : [[-106, -50, 0], [-46, 16, 0]];
    for (const [a, b] of rows) for (const w of [.6, 4.2, 7.8]) { k.block('solar', [(a + b) / 2, H + .4, w + 1.2], [b - a, .8, near ? 2.5 : 2.6]); }
    for (const [u, w, a, h, d] of [[-55, 12.4, 6, 3.2, 3], [-101, 12.3, 4, 1.6, 3], [21, 8.5, 7, 1.6, 5], [30, 5, 3.4, 1.2, 3], [-68, 12.6, 5, 1.2, 2.4]]) k.block('concrete', [u, H + h / 2, w], [a, h, d]);
    // Ends: concrete walls with the marks of the boards, folded white sheet over the south door.
    const ends = [[[CLOCK, F], [U1, F]], [[U1, F], [U1, 0]], [[U1, 11], [U1, B]], [[U1, B], [U1 - 4, B]], [[U0, B], [U0, F]], [[CLOCK, F + .9], [CLOCK, F]]];
    for (const [a, b] of ends) { k.wall('concrete', a, b, -.6, H - .5); if (near) k.courses('joint', a, b, .2, H - .8, [], { pitch: 1.2, h: .12, by: .22 }); }
    k.wall('dark', [U1, 0], [U1, 11], -.6, 3.4); k.wall('white', [U1, 0], [U1, 11], 3.4, H - .5);
    for (let i = 0, m = near ? 14 : 6; i < m; i++) { const w = (i + .5) * 11 / m, d = 11 / m * .3; k.poly('white', [[U1, 3.4, w - d], [U1 + .45, 3.4, w], [U1 + .45, H - .5, w], [U1, H - .5, w - d]], [1, 0, -1]); k.poly('white', [[U1 + .45, 3.4, w], [U1, 3.4, w + d], [U1, H - .5, w + d], [U1 + .45, H - .5, w]], [1, 0, 1]); }
    // The clock: twelve bronze bars round a thin ring, and the two hands.
    k.within({ x: U1 - 4.6, y: 7.1, z: F }, () => {
      const bar = (t, r0, r1, w, d) => { const c = Math.sin(t), s = Math.cos(t), q = (r, e) => [c * r + s * e, s * r - c * e]; const A = [q(r0, -w), q(r0, w), q(r1, w), q(r1, -w)]; k.poly('bronze', A.map(([x, y]) => [x, y, -d]), [0, 0, -1]); if (near) A.forEach((a, i) => { const b = A[(i + 1) % 4], m = [(a[0] + b[0]) / 2 - c * (r0 + r1) / 2, (a[1] + b[1]) / 2 - s * (r0 + r1) / 2, 0]; k.quad('bronze', [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], -d], [a[0], a[1], -d], m); }); };
      for (let i = 0; i < 12; i++) bar(i * Math.PI / 6, 1.05, i % 3 ? 1.6 : 2, near ? .08 : .14, .28);
      const m = near ? 24 : 12; for (let i = 0; i < m; i++) { const t = (i / m) * Math.PI * 2, e = ((i + 1) / m) * Math.PI * 2, q = (r, a) => [Math.sin(a) * r, Math.cos(a) * r, -.22]; k.quad('bronze', q(1.05, t), q(1.15, t), q(1.15, e), q(1.05, e), [0, 0, -1]); }
      bar(-1.05, 0, .75, .07, .4); bar(1.7, 0, .95, .05, .4);
    });
    // White canopy along the square; it runs on past the station to the north.
    k.block('white', [(-208 + CLOCK) / 2, 3.8, -5.4], [CLOCK + 208, .6, 4.4], { skip: 's' });
    for (let u = -204; near && u < U0; u += 9.6) k.block('steel', [u, 1.45, -5.4], [.25, 4.1, .25], { skip: 'tb' });
    if (near) for (let u = U0 + 4; u < CLOCK; u += 9.6) k.block('steel', [u, 1.45, -6.6], [.25, 4.1, .25], { skip: 'tb' });
    if (near) for (const u of [29.2, 30.6, 32]) k.lathe('white', u, -8.6, [[.16, -.6], [.1, 14.6], [0, 14.6]], 6);
    // Platform roofs: thin decks on a middle row of posts.
    for (const [u0, u1, w0, w1, y] of [[-64, 148, 16.2, 23.4, 3.5], [-123, 145, 30, 38, 3.5], [-123, 55, 45, 53, 3.5]]) {
      k.block('white', [(u0 + u1) / 2, y, (w0 + w1) / 2], [u1 - u0, .42, w1 - w0], { cap: 'platform', skip: '' });
      const m = Math.round((u1 - u0) / (near ? 10 : 24)); for (let i = 0; i <= m; i++) k.block(near ? 'steel' : 'dark', [u0 + 2 + (i / m) * (u1 - u0 - 4), 1.35, (w0 + w1) / 2], [.35, 3.88, .35], { skip: 'tb' });
      k.block('platform', [(u0 + u1) / 2, -.12, (w0 + w1) / 2], [u1 - u0, .9, w1 - w0], {});
    }
  });
  return k.finish();
}
