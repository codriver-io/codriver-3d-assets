// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, outward } from './gare-de-bruxelles-midi-parts.js';
import { SPEC, PALETTES } from './config.js';

const deg = Math.PI / 180;
/** The Avenue Fonsny front: X runs north-east along the street, +Z out into it (south-east). */
export const FRAME = { x: 0, z: 0, r: -51.4 * deg };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { brickShade: 'brick', trim: 'metal', frame: 'stone' } }), { near } = k;
  const span = (u0, u1, pitch) => { const n = Math.max(1, Math.round((u1 - u0) / pitch)); return Array.from({ length: n }, (_, i) => [u0 + i * (u1 - u0) / n, u0 + (i + 1) * (u1 - u0) / n]); };
  /** Storeys of paired windows between brick piers: the post-war grid of the whole front. */
  const grid = (u0, u1, y0, y1, floors, pitch = 3.6, pier = .45, sill = 1.25) => {
    const h = (y1 - y0) / floors;
    return span(u0, u1, near ? pitch : pitch * 2.5).flatMap(([a, b]) => Array.from({ length: floors }, (_, f) => ({ u: (a + b) / 2, w: b - a - (near ? pier : pier * 1.6), y0: y0 + f * h + sill, y1: y0 + f * h + Math.min(h - .35, sill + h - 1.55), depth: .35, side: 'trim', mull: near ? 1 : 0, bar: .07 })));
  };
  /** A flat-roofed block; `faces` gives the openings of front (+Z), east end (+X), back and west end. */
  const block = (u0, u1, v0, v1, y0, h, faces = {}, mat = 'brick') => {
    const L = u1 - u0, D = v1 - v0;
    k.wall(mat, [u1, v1], [u0, v1], y0, h, (faces.front || []).map((o) => ({ ...o, u: L - o.u })));
    k.wall(mat, [u1, v0], [u1, v1], y0, h, (faces.east || []).map((o) => ({ ...o, u: D - o.u })));
    k.wall(mat, [u0, v0], [u1, v0], y0, h, faces.back || []);
    k.wall(mat, [u0, v1], [u0, v0], y0, h, faces.west || []);
    k.quad('roof', [u0, h, v0], [u1, h, v0], [u1, h, v1], [u0, h, v1], [0, 1, 0]);
  };
  /** Stone ground storey standing just proud of a block's front, with its doors and windows. */
  const base = (u0, u1, v, h, pitch = 6) => {
    const L = u1 - u0;
    k.wall('stone', [u1, v], [u0, v], 0, h, span(.5, L - .5, near ? pitch : pitch * 2).map(([a, b]) => ({ u: (a + b) / 2, w: b - a - 2, y0: .1, y1: h - 1.4, depth: .38, side: 'dark', mull: near ? 2 : 0, bar: .08 })));
    k.quad('trim', [u0, h, v - .5], [u1, h, v - .5], [u1, h, v], [u0, h, v], [0, 1, 0]);
    for (const [u, s] of [[u0, -1], [u1, 1]]) k.quad('stone', [u, 0, v - .5], [u, 0, v], [u, h, v], [u, h, v - .5], [s, 0, 0]);
  };
  const cap = (u0, u1, v0, v1, h, over = 1) => k.block('trim', [(u0 + u1) / 2, h + .25, (v0 + v1) / 2], [u1 - u0 + over * 2, .5, v1 - v0 + over * 2], { skip: '', cap: 'roof' });

  k.within(FRAME, () => {
    // ---- Corner block beside the covered street: six storeys, 24.5 m.
    block(69, 96, -17, 0, 0, 24.5, { front: grid(1, 26, 6.6, 23.6, 5), east: grid(1, 16, 12.5, 23.6, 3), back: grid(1, 26, 8, 23.6, 4, 4) });
    base(69, 96, .5, 6.4, 5.4);
    cap(69, 96, -17, 0, 24.5, .35);
    k.block('roof', [78, 26.2, -10], [10, 2.4, 8]); k.block('trim', [86, 25.9, -6], [4, 1.8, 4]);

    // ---- The long middle block, its glazed stair tower and stone base.
    block(0, 69, -17, 0, 0, 28.5, { front: [...grid(1, 7, 7.4, 27.2, 6, 3, .45), ...grid(20, 68, 7.4, 27.2, 6)], back: grid(1, 68, 8, 27.2, 5, 4.4) });
    base(0, 69, .5, 7.2, 6.4);
    cap(0, 69, -17, 0, 28.5, .3);
    // Stair bay: a tall brick frame standing out, filled with glass brick.
    k.wall('brickShade', [19.5, 1.6], [8.5, 1.6], 7.4, 32, [{ u: 5.5, w: 6.4, y0: 8.4, y1: 29.4, depth: 1.4, glass: 'brick', side: 'brick', keepDepth: true }]);
    for (const [u, s] of [[8.5, -1], [19.5, 1]]) k.quad('brickShade', [u, 7.4, 0], [u, 7.4, 1.6], [u, 32, 1.6], [u, 32, 0], [s, 0, 0]);
    k.quad('brickShade', [8.5, 28.5, 0], [19.5, 28.5, 0], [19.5, 32, 0], [8.5, 32, 0], [0, 0, -1]);
    k.quad('trim', [8.5, 7.4, 0], [19.5, 7.4, 0], [19.5, 7.4, 1.6], [8.5, 7.4, 1.6], [0, -1, 0]);
    k.block('trim', [14, 32.25, .6], [12, .5, 3], { skip: '', cap: 'roof' });
    // The stair itself: a bowed bay of glass brick with a rounded head, standing free in that frame.
    { const c = -.6, r = 2.5, from = Math.asin((.2 - c) / r), sweep = Math.PI - 2 * from, arc = (mat, prof) => k.lathe(mat, 14, c, prof, near ? 14 : 6, { from, sweep });
      arc('glassBrick', [[r, 8.4], [r, 27.2]]); arc('glassBrick', [[r, 27.2], [2.2, 28.2], [1.4, 28.8], [.4, 29]]);
      if (near) { for (let y = 9.4; y < 27.4; y += 1.5) arc('trim', [[r + .12, y], [r + .12, y + .16]]); for (let j = 1; j < 6; j++) { const t = from + sweep * j / 6; k.block('trim', [14 + Math.cos(t) * (r + .06), 17.8, c + Math.sin(t) * (r + .06)], [.14, 18.8, .14], { skip: 'bt', r: t }); } } }

    // ---- Canopy pavilion at the north-east end: recessed entrance, broad canopy, glass-brick window, flagpoles.
    block(96, 125, -24, -1.5, 5.2, 12, { east: [{ u: 11, w: 15, y0: 6.3, y1: 9.6, depth: .5, glass: 'glassBrick', side: 'trim', mull: near ? 9 : 3, bar: .09 }], front: grid(2, 27, 5.4, 11.2, 1, 3.4, .8, 1.4), back: grid(2, 27, 5.4, 11.2, 1, 4) }, 'brick');
    k.wall('dark', [119, -3], [97, -3], 0, 5.2, span(1, 21, near ? 3.5 : 7).map(([a, b]) => ({ u: (a + b) / 2, w: b - a - .5, y0: .1, y1: 4, depth: .3, side: 'metal' })));
    k.wall('dark', [119, -22], [119, -3], 0, 5.2, span(1, 18, near ? 4.5 : 9).map(([a, b]) => ({ u: (a + b) / 2, w: b - a - .6, y0: .1, y1: 4, depth: .3, side: 'metal' })));
    k.wall('brick', [97, -22], [119, -22], 0, 5.2, []);
    k.block('dark', [114, 4.95, -12], [38, .55, 27], { skip: '', cap: 'roof' });
    k.block('trim', [133.2, 5.05, -12], [.4, .8, 27], { skip: 'w' });
    for (const v of [-2, -12, -22]) k.block('metal', [130, 2.35, v], [.45, 4.7, .45], { skip: 'bt' });
    cap(96, 125, -24, -1.5, 12, .3);
    // Set-back top with its own small roof lid.
    block(94, 104, -24, -14, 12.5, 17.5, { east: [{ u: 5, w: 8, y0: 14.4, y1: 16.4, depth: .4, side: 'trim', mull: near ? 5 : 1, bar: .08 }] });
    cap(94, 104, -24, -14, 17.5, .8);
    for (let v = -21; v <= -3; v += near ? 3 : 6) { k.lathe('metal', 125.7, v, [[.11, 5.2], [.08, 19]], 4); k.block('metal', [125.35, 11, v], [.7, .1, .1], { skip: '' }); }

    // ---- The tall post-office slab: curtain wall to the street between brick ends, under a flat overhanging cap.
    block(-18, 0, -31, .02, 0, 36, { front: grid(2, 16, 8, 34, 8, 4.6, 1.6), east: [...grid(1, 13, 30, 34.6, 1, 3, .8, 1)], back: grid(2, 16, 8, 34, 7, 4) });
    block(-116, -100, -31, -.5, 0, 36, { front: grid(2, 14, 8, 34, 8, 4, 1.4), west: grid(2, 28, 8, 34, 7, 5, 2), back: grid(2, 14, 8, 34, 7, 4) });
    // The blank grey stone panel that reads over the corner block.
    k.block('stone', [.35, 29.8, -23], [.7, 11, 9], { skip: 'w' });
    const W = [-100, -18];
    k.wall('brickShade', [W[1], -1.6], [W[0], -1.6], 0, 7.6, span(1, 81, near ? 5 : 10).map(([a, b]) => ({ u: (a + b) / 2, w: b - a - 1, y0: .1, y1: 5.6, depth: .8, side: 'dark' })));
    k.block('dark', [(W[0] + W[1]) / 2, 7.3, -.4], [82, .6, 2.6], { skip: '' });
    k.wall('glass', [W[1], -1.2], [W[0], -1.2], 7.6, 33.6, []);
    for (let u = W[0] + 1; u < W[1]; u += near ? 2.05 : 8.2) k.block('frame', [u, 20.6, -.8], [near ? .34 : .9, 26, .8], { skip: 'nbt' });
    for (let y = 11.3; y < 33; y += 3.7) k.block('brick', [(W[0] + W[1]) / 2, y, -1.0], [82, 1.5, .3], { skip: 'nwe' }); // brick bands between the mullions
    k.wall('brick', [W[1], -.5], [W[0], -.5], 33.6, 36, []);
    k.quad('brick', [W[0], 33.6, -1.2], [W[1], 33.6, -1.2], [W[1], 33.6, -.5], [W[0], 33.6, -.5], [0, -1, 0]);
    k.wall('brick', [W[0], -31], [W[1], -31], 0, 36, grid(1, 81, 8, 34, 7, 4.2, 1));
    k.quad('roof', [W[0], 36, -31], [W[1], 36, -31], [W[1], 36, -.5], [W[0], 36, -.5], [0, 1, 0]);
    // The dark lid overhangs deeply all round, with a railing along its edge.
    k.block('dark', [-58, 36.35, -15.5], [120.6, .7, 35.6], { skip: '', cap: 'roof' });
    if (near) { for (const y of [37.15, 37.6]) { for (const v of [-32.9, 1.9]) k.block('metal', [-58, y, v], [119.6, .1, .1], { skip: '' }); for (const u of [-117.8, 1.8]) k.block('metal', [u, y, -15.5], [.1, .1, 34.8], { skip: '' }); }
      for (let u = -117.8; u < 2; u += 5.98) for (const v of [-32.9, 1.9]) k.block('metal', [u, 37.15, v], [.1, .9, .1]); }
    for (const [u, v, w, d] of [[-10, -12, 9, 9], [-52, -20, 18, 10], [-96, -16, 8, 12]]) k.block('roof', [u, 37, -15.5 + (v + 15.5)], [w, .8, d]);

    // ---- The lower southern wing.
    block(-176, -116, -15, -1, 0, 23, { front: grid(1, 59, 6.4, 21.8, 4), back: grid(1, 59, 6.4, 21.8, 4, 4.4) });
    base(-176, -116, -.5, 6.2, 6);
    block(-210, -176, -20, -.5, 0, 26, { front: grid(1, 33, 6.4, 24.6, 5), west: grid(1, 18, 6.4, 24.6, 4, 4), back: grid(1, 33, 6.4, 24.6, 4, 4.4) });
    base(-210, -176, 0, 6.2, 5.6);
    cap(-210, -176, -20, -.5, 26, .3);
    block(-245, -210, -14, -1.5, 0, 16, { front: grid(1, 34, 5, 15, 3), west: grid(1, 11, 5, 15, 3), back: grid(1, 34, 5, 15, 2, 4.4) });
  });
  return k.finish();
}
