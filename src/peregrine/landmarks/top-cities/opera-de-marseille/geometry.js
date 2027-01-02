// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays, outward } from './opera-de-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: -Z is the portico on place Ernest-Reyer, +Z the back on rue Saint-Saëns. y = 0 is the square.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', rib: 'roof' } }), { near } = k;
  const X = 18.9, F = -25.6, M = -15.5, B = 26.8, LEDGE = 17.3, TOP = 21.3, WING = 22.6, ATTIC = 24.2, PX = 13.7;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Side and back walls: a tall ashlar box with four storeys of windows.
    const rows = (n, u0, u1) => [[1.2, 4.2, 1.5], [6.4, 9.2, 1.4], [10.8, 13.2, 1.4], [14.6, 16.4, 1.2]].flatMap(([y0, y1, w]) => bays(n, u0, u1, { w, y0, y1, depth: .35 }));
    const side = B - M;
    k.wall('stone', [X, M], [X, B], 0, TOP, rows(11, 1, side - 1)); k.wall('stone', [-X, B], [-X, M], 0, TOP, rows(11, 1, side - 1));
    // Back front: flat pilasters round three middle bays of joined windows, narrow stair windows either side.
    k.wall('stone', [X, B], [-X, B], 0, TOP, [...[[.6, 3.8, 7.4], [5.4, 9.6, 7.2], [11.6, 13, 7.2], [15, 16.3, 7.2]].map(([y0, y1, w]) => ({ u: X, w, y0, y1, depth: .4, mull: 2, bar: .22 })), ...[4.2, 8.6, 2 * X - 8.6, 2 * X - 4.2].flatMap((u) => [2, 6.4, 10.8, 15].map((y) => ({ u, w: 1.5, y0: y, y1: y + 2.2, depth: .35 })))]);
    k.face([X, B], [-X, B], (L) => { for (const u of [L / 2 - 6, L / 2 + 6]) k.slab('stone', u - 1, u + 1, 0, LEDGE, .6); k.slab('trim', L / 2 - 4.6, L / 2 + 4.6, 4.7, 5.1, 1.2, 's'); if (near) for (const y of [10.2, 13.8, 17]) k.slab('trim', L / 2 - 4.4, L / 2 + 4.4, y, y + .3, .3); });
    // Shallow stair bays on both long sides.
    for (const s of [-1, 1]) for (const [z0, z1] of [[-14.6, -8.2], [-1.2, 6.4]]) { const a = [s * X, s > 0 ? z0 : z1], c = [s * X, s > 0 ? z1 : z0]; k.face(a, c, (L) => { k.block('stone', [L / 2, 9.25, -.4], [L, 18.5, .8], { skip: 'sb' }); for (const y of [1, 6.6, 11, 14.6]) k.quad('glass', [L / 2 - 1.1, y, -.92], [L / 2 + 1.1, y, -.92], [L / 2 + 1.1, y + (y > 14 ? 1.8 : 3), -.92], [L / 2 - 1.1, y + (y > 14 ? 1.8 : 3), -.92], [0, 0, -1]); }); }
    k.band('trim', rect(2 * X, B - M, 0, (B + M) / 2), LEDGE, LEDGE + .7, .55); k.band('trim', rect(2 * X, B - M, 0, (B + M) / 2), TOP - .1, TOP + .5, .25);
    k.flat('roof', rect(2 * X, B - M, 0, (B + M) / 2), TOP); k.walls('stone', [...outward(rect(2 * X, B - M, 0, (B + M) / 2))].reverse(), TOP, TOP + .5, null, { keep: true });
    // Front block: two plain wings holding a recessed loggia between them.
    const G = -22.6;
    k.wall('stone', [-X, F], [-PX, F], 0, WING); k.wall('stone', [PX, F], [X, F], 0, WING);
    k.wall('stone', [X, F], [X, M], 0, WING, bays(2, .8, M - F - .8, { w: 1.5, y0: 6.6, y1: 9.6, depth: .35 })); k.wall('stone', [-X, M], [-X, F], 0, WING, bays(2, .8, M - F - .8, { w: 1.5, y0: 6.6, y1: 9.6, depth: .35 }));
    k.wall('stone', [-PX, F], [-PX, G], 0, 14.8); k.wall('stone', [PX, G], [PX, F], 0, 14.8);
    k.wall('stone', [-PX, G], [PX, G], 0, 14.8, [...bays(5, 1.4, 2 * PX - 1.4, { w: 3.9, y0: 1.2, y1: 5.8, depth: .5, mull: 1, bar: .06 }), ...bays(5, 1.4, 2 * PX - 1.4, { w: 3.7, y0: 7.4, y1: 12.4, depth: .5, glass: 'curtain', mull: 1, bar: .08 })]);
    k.face([-PX, G], [PX, G], (L) => { for (const o of bays(5, 1.4, L - 1.4, {})) k.balustrade('iron', o.u - 1.95, o.u + 1.95, 7.3, .95, { z: -.5, t: .14, w: .06, pitch: .3 }); });
    k.wall('stone', [X, M], [-X, M], TOP, WING); k.flat('roof', box2(-X, -PX, F, M), WING); k.flat('roof', box2(PX, X, F, M), WING);
    // Terrace and steps before the columns, with the two corner lodges of the railing.
    const steps = near ? 6 : 2; for (let i = 0; i < steps; i++) { const h = 1.2 * (i + 1) / steps, z = -32.2 + i * 1.6 / steps; k.block('trim', [0, h / 2, (z + G) / 2], [30 - i * .3, h, G - z], { skip: 'bs' }); }
    for (const s of [-1, 1]) { k.block('stone', [s * 16.6, 1.8, -28.4], [2.6, 3.6, 2.6]); k.block('trim', [s * 16.6, 3.75, -28.4], [3, .3, 3], { skip: '' }); }
    if (near) for (const x of [-12.4, -7.4, -2.5, 2.5, 7.4, 12.4]) k.block('trim', [x, 1.95, -30], [.9, 1.5, .9]);
    for (const [x0, x1] of near ? [[-12, -7.8], [-7, -2.9], [-2.1, 2.1], [2.9, 7], [7.8, 12]] : [[-12.6, 12.6]]) for (const s of [-1, 1]) { const z = -30 + s * .06, bar = (a, b, y0, y1) => k.quad('iron', [a, y0, z], [b, y0, z], [b, y1, z], [a, y1, z], [0, 0, s]); if (!near) { bar(x0, x1, 1.35, 1.75); bar(x0, x1, 2.3, 2.5); } else { bar(x0, x1, 1.35, 1.6); bar(x0, x1, 2.4, 2.5); const c = Math.round((x1 - x0) / .3); for (let i = 0; i < c; i++) { const a = x0 + (i + .5) * (x1 - x0) / c; bar(a - .045, a + .045, 1.6, 2.4); } } }
    // Six giant Ionic columns, their entablature and the attic of 1924 with its reliefs and iron grilles.
    const zc = -26.2, seg = near ? 12 : 6;
    for (let i = 0; i < 6; i++) { const x = -12.35 + i * 4.94; k.lathe('col', x, zc, [[1.12, 1.2], [1.12, 1.6], [.9, 1.85], [.86, 6], [.76, 13.7]], seg); k.block('col', [x, 14.3, zc], [2.1, 1, 1.9], { skip: 't' }); }
    const E0 = 14.8, ent = box2(-PX - .1, PX + .1, -27.2, G); k.walls('stone', ent, E0, LEDGE, null, { keep: true, skip: [2] }); k.flat('stone', ent, E0, false);
    const corn = box2(-PX - .9, PX + .9, -28, -25.7); k.walls('trim', corn, LEDGE - .75, LEDGE, null, { keep: true }); k.flat('trim', corn, LEDGE); k.flat('trim', corn, LEDGE - .75, false); if (near) k.face([-PX - .1, -27.2], [PX + .1, -27.2], (L) => k.slab('trim', 0, L, 15.6, 15.8, .14));
    for (const s of [-1, 1]) { const x = s * (X + PX + .9) / 2; k.block('trim', [x, LEDGE - .37, F - .4], [X - PX - .9 + 1, .75, .8], { skip: 's' }); k.block('trim', [s * (X + .3), LEDGE - .37, (F + M) / 2 - .2], [.6, .75, M - F + .4], { skip: s > 0 ? 'w' : 'e' }); }
    const at = box2(-PX, PX, -26, M), gr = [-4.94, 0, 4.94];
    k.wall('stone', at[0], at[1], LEDGE, ATTIC, gr.map((x) => ({ u: PX + x, w: 3.2, y0: 18.7, y1: 22.4, depth: .4, glass: 'iron' }))); k.wall('stone', at[1], at[2], LEDGE, ATTIC); k.wall('stone', at[2], at[3], TOP, ATTIC); k.wall('stone', at[3], at[0], LEDGE, ATTIC); k.flat('roof', at, ATTIC); k.band('trim', at, ATTIC - .75, ATTIC - .1, .35, { under: true });
    k.face(at[0], at[1], () => { const xs = [11.23, 16.17]; for (const c of [3.45, 2 * PX - 3.45]) for (const e of [-1, 1]) { k.boss('trim', c + e * 1.45, 20.1, 0, 1.45, 1.75, .34, e + c, near ? 9 : 6); k.boss('trim', c + e * 1.2, 21.9, 0, .5, .6, .4, c, near ? 7 : 5); if (near) k.boss('trim', c + e * 2.2, 21.2, 0, .55, 1.1, .3, c * 2, 6); } for (const [i, x] of xs.entries()) k.figure('trim', x, 18.6, .1, near ? 3.6 + (i % 3) * .25 : 3.8); for (const x of [0, 6.9, 20.5, 2 * PX]) if (near) k.slab('trim', Math.max(0, x - .35), Math.min(2 * PX, x + .35), LEDGE, ATTIC - .75, .14); });
    k.prism('stone', rect(14, 6, 1, -19), ATTIC, ATTIC + 1.2, { top: false }); k.within({ x: 1, z: -19, r: Math.PI / 2 }, () => k.barrel('roof', -3, 3, -7, 7, ATTIC + 1.2, 2.1, near ? 8 : 4, { flat: true, ends: 'stone' }));
    // Curved zinc roofs of the auditorium and, higher, of the stage.
    const vault = (z0, z1, y0, foot, h) => { k.walls('stone', box2(-12.8, 12.8, z0, z1), foot, y0); k.within({ z: (z0 + z1) / 2, r: Math.PI / 2 }, () => { const l = (z1 - z0) / 2; k.barrel('roof', -l, l, -12.8, 12.8, y0, h, near ? 12 : 6, { flat: true, ends: 'stone' }); if (near) for (let x = -l + 2.6; x < l - 1; x += 3.4) k.barrel('rib', x, x + .25, -12.6, 12.6, y0 + .1, h, 8, { flat: true }); }); };
    vault(M, 8.4, 22.9, TOP, 3.7); vault(8.4, 21.6, 25.2, TOP, 3.9);
    k.prism('stone', rect(2.2, 4, -14.9, 21.6), TOP, 26, { cap: 'roof' }); k.prism('stone', rect(3, 3, 14.6, 23.6), TOP, 23.2, { cap: 'roof' });
  });
  return k.finish();
}
const box2 = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
