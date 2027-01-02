// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Voltigeurs de Québec Armoury: long drill hall with stone dormers, a gate between two cone-roofed turrets, wings at both ends.
import { masonry, rect, circle } from './manege-militaire-quebec-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Set-out frame: X along the front, -Z towards the square; the gate is at x = AXIS. */
export const AXIS = -3.7, HALF = 40.3, FRONT = -14, BACK = 17.6, EAVES = 11.2, RIDGE = 21;
export const BAYS = [0, ...[0, 1, 2, 3, 4, 5].flatMap((i) => [10.75 + i * 5.27, -10.75 - i * 5.27])];
const F = -.5, MID = (FRONT + BACK) / 2, SLOPE = (RIDGE - EAVES) / (MID - FRONT);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { iron: 'copper', door: 'glass' } }), { near } = k;
  const win = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, depth: .35, mull: 1, bar: .06, ...o });
  const dress = (a, c, list) => { if (near) k.surround('trim', a, c, list, .25, .12, { jambs: true }); };
  const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
  const hip = (x0, x1, z0, z1, y, h, o = {}) => k.roof('roof', x1 - x0 + .8, z1 - z0 + .8, y - .1, h, { x: (x0 + x1) / 2, z: (z0 + z1) / 2, ...o });
  const across = (x0, x1, z0, z1, y, h, o) => k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: Math.PI / 2 }, () => k.roof('roof', z1 - z0 + .8, x1 - x0 + .8, y - .1, h, o));

  k.within({ r: -40.4 * Math.PI / 180 }, () => {
    // ---- Drill hall, written round the axis of the gate; both long sides are the same but for the turrets.
    k.within({ x: AXIS, z: MID }, () => {
      const D = (BACK - FRONT) / 2;
      for (const s of [0, 1]) k.within({ r: s * Math.PI }, () => {
        const a = [-HALF, -D], c = [HALF, -D], u = (x) => x + HALF, slots = BAYS.filter((x) => x).map((x) => win(u(x), .5, 4.9, 6.8, { mull: 0 })), gate = win(u(0), 3.6, .7, 5.8, { arch: true, glass: 'door', depth: .8, keepDepth: true, mull: 0 });
        // The dormer windows cut the wall head: the wall stops at their sill line and goes on between them.
        const list = BAYS.map((x) => win(u(x), 1.9, 8.4, 11.1)); k.wall('stone', a, c, F, EAVES, [...(near && !s ? slots : []), ...(s ? [] : [gate]), ...list.map((o) => ({ ...o, mull: 0 }))]);
        // The garden annex covers the foot of the back wall, so its plinth, slots and lower buttresses are left out.
        if (near && !s) { dress(a, c, slots); k.archivolt('trim', a, c, u(0), 5.8 - 1.8, 1.8, .7, .25, { steps: 12 }); k.block('trim', [0, .5, -D - .1], [2 * HALF, 1, .2], { skip: 's' }); }
        for (const x of BAYS) {
          // Stone dormer: jambs, lintel, curved pediment and a little roof running back into the slope.
          const z = -D - .22, back = (y) => -D + (y - EAVES) / SLOPE;
          for (const e of [-1, 1]) k.block('trim', [x + e * 1.28, 11.2, z + .1], [.74, 6.4, .64], { skip: 's' }); k.quad('glass', [x - .95, EAVES, -D + .1], [x + .95, EAVES, -D + .1], [x + .95, 12.9, -D + .1], [x - .95, 12.9, -D + .1], [0, 0, -1]); if (near) { k.block('trim', [x, 10.65, -D + .02], [.12, 4.5, .1], { skip: 's' }); for (const y of [9.9, 11.4]) k.block('trim', [x, y, -D + .02], [1.9, .1, .1], { skip: 's' }); k.block('trim', [x, 8.2, -D - .285], [3.5, .4, .57], { skip: 's' }); }
          k.block('trim', [x, 13.6, z + .1], [3.3, 1.4, .64], { skip: 's' }); k.block('trim', [x, 14.45, z], [3.8, .3, .9], { skip: '' });
          const top = [[-1.7, 14.6], [1.7, 14.6], [1.15, 15], [.75, 15.8], [.6, 16.5], [0, 16.9], [-.6, 16.5], [-.75, 15.8], [-1.15, 15]], pts = near ? top : [top[0], top[1], top[3], top[5], top[7]]; for (const [zz, h] of [[z - .1, -1], [z + .5, 1]]) k.poly('trim', pts.map(([p, y]) => [x + p, y, zz]), [0, 0, h], pts.slice(2).map((_, i) => [0, i + 1, i + 2])); if (near) { pts.forEach(([p, y], i) => { const [q, w] = pts[(i + 1) % pts.length]; if (i) k.quad('trim', [x + p, y, z - .1], [x + q, w, z - .1], [x + q, w, z + .5], [x + p, y, z + .5], [w - y, -(q - p), 0]); }); k.lathe('trim', x, z + .2, [[.16, 16.8], [.3, 17.05], [0, 17.5]], 6); }
          for (const e of [-1, 1]) { k.poly('trim', [[x + e * 1.62, EAVES, -D], [x + e * 1.62, 14, -D], [x + e * 1.62, 14, back(14)]], [e, 0, 0]); k.quad('roof', [x + e * 1.75, 14, -D], [x, 15.4, -D], [x, 15.4, back(15.4)], [x + e * 1.75, 14, back(14)], [e, 1, 0]); }
        }
        // Buttresses between the bays, with two offsets.
        const between = [...[1, 2, 3, 4, 5].map((i) => 10.75 + (i - .5) * 5.27), 10.75 + 5.5 * 5.27].flatMap((x) => [x, -x]); for (const x of between) { if (!s) k.block('trim', [x, 2.6, -D - .75], [1, 6.2, 1.5], { skip: 'sb' }); k.quad('trim', [x - .5, 5.7, -D - 1.5], [x + .5, 5.7, -D - 1.5], [x + .5, 6.4, -D - .9], [x - .5, 6.4, -D - .9], [0, 1, -1]); k.block('trim', [x, 7.9, -D - .45], [.9, 4.4, .9], { skip: 'sb' }); if (near) for (const e of [-1, 1]) { k.poly('trim', [[x + e * .5, 5.7, -D - 1.5], [x + e * .5, 5.7, -D - .9], [x + e * .5, 6.4, -D - .9]], [e, 0, 0]); } }
        // Roof slope with small copper lucarnes, cresting shared by both sides.
        // The eave and its gutter stop at each dormer, whose window stands in the wall plane.
        const te = .55 / (D + .4), ye = EAVES - .2 + (RIDGE - EAVES + .2) * te, ze = -D + .15, xe = HALF + .4 + (34.6 - HALF - .4) * te; k.quad('roof', [-xe, ye, ze], [xe, ye, ze], [34.6, RIDGE, 0], [-34.6, RIDGE, 0], [0, 1, -1]);
        const stops = [-HALF - .4, ...[...BAYS].sort((p, q) => p - q).flatMap((x) => [x - 1.65, x + 1.65]), HALF + .4]; for (let i = 0; i < stops.length; i += 2) { const [l, r] = [stops[i], stops[i + 1]]; k.quad('roof', [l, EAVES - .2, -D - .4], [r, EAVES - .2, -D - .4], [Math.min(r, xe), ye, ze], [Math.max(l, -xe), ye, ze], [0, 1, -1]); if (near) k.block('copper', [(l + r) / 2, EAVES - .3, -D - .3], [r - l, .3, .3], { skip: 's' }); }
        for (const x of [2.4, 10.7, 16, 21.1, 26.4, 31.6].flatMap((q) => [q, -q])) { const zf = -D + (16.4 - EAVES) / SLOPE, zb = (y) => -D + (y - EAVES) / SLOPE; k.quad('copper', [x - .5, 16.4, zf], [x + .5, 16.4, zf], [x + .5, 18.2, zf], [x - .5, 18.2, zf], [0, 0, -1]); k.poly('copper', [[x - .62, 18.2, zf - .1], [x + .62, 18.2, zf - .1], [x, 19.7, zf - .1]], [0, 0, -1]); for (const e of [-1, 1]) { k.poly('copper', [[x + e * .5, 16.4, zf], [x + e * .5, 18.2, zf], [x + e * .5, 18.2, zb(18.2)]], [e, 0, 0]); k.quad('copper', [x + e * .62, 18.2, zf - .1], [x, 19.7, zf - .1], [x, 19.7, zb(19.7)], [x + e * .62, 18.2, zb(18.2)], [e, 1, 0]); } if (near) k.block('glass', [x, 17.3, zf - .06], [.5, .9, .12], { skip: 's' }); }
        // End wall and hipped end with its chimney.
        k.wall('stone', [HALF, -D], [HALF, D], F, EAVES); k.poly('roof', [[HALF + .4, EAVES - .2, -D - .4], [HALF + .4, EAVES - .2, D + .4], [34.6, RIDGE, 0]], [1, .4, 0]);
        k.block('stone', [HALF - .7, 16, 0], [1.6, 10, 2.8]); k.block('copper', [HALF - .7, 22, 0], [1.5, 2, 2.6]); k.block('copper', [HALF - .7, 23.2, 0], [2.1, .5, 3.2], { skip: '' });
      });
      // Iron cresting on the ridge.
      k.block('iron', [0, 21.2, 0], [69.4, .4, .3]); if (near) { for (const y of [21.75, 22.35]) k.block('iron', [0, y, 0], [69.2, .07, .07], { skip: '' }); for (let x = -34.2; x < 34.4; x += .76) k.block('iron', [x, 22.05, 0], [.06, 1.4, .06], { skip: 'b' }); } else k.block('iron', [0, 22, 0], [69.2, .16, .16], { skip: '' });
      for (let i = 0; i < 10; i++) { const x = -34.5 + i * 7.67; k.lathe('iron', x, 0, [[.14, 21.2], [.1, 23.2], [.28, 23.4], [.05, 23.7], [.03, 25]], near ? 6 : 3); if (near) k.block('iron', [x + .25, 24.6, 0], [.6, .25, .04], { skip: '' }); }
      // Gate turrets.
      for (const x of [-5.7, 5.7]) { const n = near ? 20 : 10, z = -D - 1.4, r = 2.25, ring = circle(r, n, x, z); k.walls('stone', ring, F, 12, (i, L) => (near && (i === 14 || i === 11 || i === 17) ? [win(L / 2, .3, 4.9, 6.6, { mull: 0 }), win(L / 2, .3, 8.6, 10, { mull: 0 })] : []));
        if (near) k.lathe('trim', x, z, [[r + .2, F], [r + .2, 1.4], [r, 1.6]], n, { crisp: true }); k.lathe('trim', x, z, [[r, 11.2], [2.55, 11.9], [2.55, 12.6], [2.45, 12.7], [2.45, 14.6], [2.65, 14.8], [2.65, 15.1]], n, { crisp: true }); if (near) for (let i = 0; i < 20; i++) { const t = i / 20 * Math.PI * 2; k.block('trim', [x + Math.cos(t) * 2.45, 11.5, z + Math.sin(t) * 2.45], [.4, .8, .5], { r: t, skip: 't' }); }
        for (const t of [-Math.PI / 2, -Math.PI / 2 - 1.2, -Math.PI / 2 + 1.2]) k.within({ x: x + Math.cos(t) * 2.45, z: z + Math.sin(t) * 2.45, r: t + Math.PI / 2 }, () => k.block('glass', [0, 13.7, -.02], [1.1, .8, .24], { skip: 's' }));
        k.lathe('copper', x, z, [[2.75, 15.1], [2.1, 16.6], [.12, 25.6]], n, { crisp: true }); k.lathe('iron', x, z, [[.12, 25.4], [.32, 25.9], [.1, 26.3], [.08, 27.3], [.22, 27.5], [.04, 27.8], [.03, SPEC.height]], near ? 8 : 4); }
    });

    // ---- Low annex along the garden and the flat links at both ends.
    const flatBox = (x0, x1, z0, z1, y, skip, bays) => { const r = box(x0, x1, z0, z1); r.forEach((p, i) => { if (skip.includes(i)) return; const q = r[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('stone', p, q, -1, y, bays?.[i] ? Array.from({ length: bays[i] }, (_, j) => win((j + .5) * L / bays[i], L / bays[i] * .5, 1.2, 4.6, { mull: 2 })) : []); }); k.flat('flat', r, y); if (near) k.band('trim', r, y - .35, y + .05, .15, { under: true }); };
    flatBox(-44, 36.6, BACK, 29.6, 6.1, [0], { 2: 15, 1: 2, 3: 2 }); flatBox(-58, -44, -8, 16.8, 6.1, [0, 1], { 2: 3, 3: 4 }); flatBox(36.6, 48, -6.8, 24.2, 7, [0, 3], { 1: 5, 2: 2 });
    // ---- West lodge and the east link with a carriage arch and a round stair tower.
    const lodge = (x0, x1, z0, z1, n, extra = [], y = 11) => { const L = x1 - x0, list = [...Array.from({ length: n }, (_, i) => (i + .5) * L / n).flatMap((u) => [win(u, 1.3, 7.4, 9.7), win(u, 1.3, 2.8, 5.4)]).filter((o) => !extra.some((e) => Math.abs(e.u - o.u) < e.w / 2 + 1 && o.y0 < e.y1)), ...extra]; k.wall('stone', [x0, z0], [x1, z0], F, y, list); dress([x0, z0], [x1, z0], list.filter((o) => !o.arch)); k.wall('stone', [x1, z0], [x1, z1], F, y); k.wall('stone', [x1, z1], [x0, z1], F, y); k.wall('stone', [x0, z1], [x0, z0], F, y); };
    lodge(-58, -44.6, -17.8, -8, 4); hip(-58, -44.6, -17.8, -8, 11, 6.7, { hip: 4.5 });
    lodge(37.4, 57, -16.8, -6.8, 6, [win(16.6, 3.4, F, 4.8, { arch: true, glass: 'door', depth: 1.5, keepDepth: true, mull: 0 })], 11.6); hip(37.4, 57, -16.8, -6.8, 11.6, 6.4, { hipW: 4.5, hipE: .5 });
    { const n = near ? 14 : 8; k.walls('stone', circle(2.7, n, 50.3, -15.4), F, 15.4, (i, L) => (i === Math.round(n * .75) ? [win(L / 2, .8, 6.5, 8.5, { mull: 0 }), win(L / 2, .8, 11.5, 13.5, { mull: 0 })] : [])); k.lathe('trim', 50.3, -15.4, [[2.7, 14.7], [3, 14.9], [3, 15.5]], n, { crisp: true }); k.lathe('copper', 50.3, -15.4, [[3.2, 15.5], [0, 21.2]], n); }

    // ---- East pavilion: rounded front corners, a tall gabled bay in the middle, long hipped rear wing, corner turret behind.
    const [p0, p1, q0, q1, q2] = [57, 75.6, -17.2, -2.6, 23.4], c = (p0 + p1) / 2, W = p1 - p0, top = 15.6, floors = [[1.6, 4.4], [6.2, 9.2]];
    const rows = (us, w, list) => us.flatMap((u) => list.map(([y0, y1]) => win(u, w, y0, y1))), front = [...rows([3.6, W - 3.6], 1.5, floors), ...rows([W / 2 - 2.1, W / 2, W / 2 + 2.1], 1.3, [...floors, [11.4, 14.2]])];
    k.wall('stone', [p0, q0], [p1, q0], F, top, front); dress([p0, q0], [p1, q0], front); if (near) k.block('trim', [c, 10.3, q0 - .15], [W - 4, .6, .3], { skip: 's' });
    for (const [x, s] of [[p0, -1], [p1, 1]]) { const n = near ? 14 : 8; k.lathe('trim', x + s * -.6, q0 + .6, [[.2, 5.6], [1.9, 7.4], [1.9, 7.9]], n); k.lathe('stone', x + s * -.6, q0 + .6, [[1.8, 7.9], [1.8, 16.6]], n); k.lathe('roof', x + s * -.6, q0 + .6, [[2.1, 16.6], [0, 20.6]], n); }
    const sideE = rows([4, 8, 12], 1.3, floors); k.wall('stone', [p1, q0], [p1, q1], F, top, sideE); dress([p1, q0], [p1, q1], sideE); k.wall('stone', [p1, q1], [p0, q1], F, top); k.wall('stone', [p0, q1], [p0, q0], F, top); hip(p0, p1, q0, q1, top, 6.2, { hip: 6.4 });
    const g = 3.6, tall = [win(g - 2, 1.4, 17.4, 20.2), win(g, 1.4, 17.4, 20.2), win(g + 2, 1.4, 17.4, 20.2)]; k.wall('stone', [c - g, q0 - .1], [c + g, q0 - .1], top, 21.6, tall, { top: [[2 * g, 21.6], [g, 25.2], [0, 21.6]] }); for (const e of [-1, 1]) { k.wall('stone', ...(e > 0 ? [[c + g, q0 - .1], [c + g, -9]] : [[c - g, -9], [c - g, q0 - .1]]), top, 21.6); k.quad('roof', [c + e * (g + .35), 21.3, q0 - .5], [c, 25.5, q0 - .5], [c, 25.5, -8.6], [c + e * (g + .35), 21.3, -8.6], [e, 1, 0]); k.quad('trim', [c + e * (g + .35), 21.3, q0 - .5], [c, 25.5, q0 - .5], [c, 24.9, q0 - .5], [c + e * (g + .35), 20.7, q0 - .5], [0, 0, -1]); } k.poly('stone', [[c - g, 21.6, -9], [c + g, 21.6, -9], [c, 25.2, -9]], [0, 0, 1]); k.wall('stone', [c + g, -9], [c - g, -9], top, 21.6);
    const wing = (a, d, n) => { const L = Math.hypot(d[0] - a[0], d[1] - a[1]), list = rows(Array.from({ length: n }, (_, i) => (i + .5) * L / n), 1.3, [[1.6, 4.2], [6, 8.8]]); k.wall('stone', a, d, F, 10.8, list); dress(a, d, list); }; wing([p1 - 1.2, q1], [p1 - 1.2, q2], 6); wing([p1 - 1.2, q2], [p0, q2], 4); wing([p0, q2], [p0, q1], 6); across(p0, p1 - 1.2, q1, q2, 10.8, 6.4, { hipE: 6, hipW: .01 });
    { const n = near ? 14 : 8, x = p1 - 1.4, z = q2; k.walls('stone', circle(2.6, n, x, z), F, 12.6, (i, L) => (i % 4 === 1 ? [win(L / 2, .7, 8.6, 10.4, { mull: 0 })] : [])); k.lathe('trim', x, z, [[2.6, 11.6], [2.95, 12], [2.95, 12.7]], n, { crisp: true }); k.lathe('copper', x, z, [[3.2, 12.7], [2.4, 14], [0, 19.4]], n); k.lathe('trim', c - .6, 14, [[.9, 16], [.9, 18.6]], 8); k.dome('copper', c - .6, 14, 1.15, 18.6, 1.3, 8, 3); k.block('stone', [p0 + 1.4, 15, 6], [1.3, 9, 1.6]); }
  });
  return k.finish();
}
