// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Tour de la Bourse: four tapering corner columns, bowed dark curtain walls and three recessed plant floors.
import { masonry, rect, outward, frame, beam } from './tour-de-la-bourse-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Curtain-wall blocks [foot, top]; the gaps between them are the plant recesses. */
export const BLOCKS = [[0, 22], [26, 76], [80.5, 128], [132.5, 185]];
export const HALF = 23.75;
const STOREY = 3.85, EDGE = HALF - 3, PLANE = HALF - 1.7, BOW = .9, DEEP = 4;
const line = (t) => [t * EDGE, -(PLANE + BOW * (1 - t * t))], POINTS = [-1, -.5, 0, .5, 1].map(line);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { metal: 'dark', mullion: 'dark' } }), { near } = k;
  const skin = { glass: 'glass', pier: 'mullion', band: 'band' };
  k.within({ x: -9, z: -4, r: 32.3 * Math.PI / 180 }, () => {
    k.within({ x: 3.25, z: -5.65 }, () => {
      const turn = ([x, z], q) => [[x, z], [-z, x], [-x, -z], [z, -x]][q], plan = (list) => outward([0, 1, 2, 3].flatMap((q) => list.map((p) => turn(p, q))));
      const full = plan(POINTS), inner = plan([[-PLANE + DEEP, -PLANE + DEEP], [PLANE - DEEP, -PLANE + DEEP]].slice(0, 1)).map((p) => p);
      for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => {
        for (const [y0, y1] of BLOCKS) for (let i = 1; i < POINTS.length; i++) frame(k, skin, POINTS[i - 1], POINTS[i], y0, y1, { n: 6, m: Math.round((y1 - y0) / STOREY), pw: .24, bh: 1.25, by: .28, share: .5, ends: [.12, .12], far: 'strips', fm: 3 });
        // Recess: a dark wall far back and slanting members towards the columns.
        BLOCKS.slice(1).forEach(([top], b) => { const lo = BLOCKS[b][1]; k.quad('dark', [-PLANE + DEEP, lo, -PLANE + DEEP], [PLANE - DEEP, lo, -PLANE + DEEP], [PLANE - DEEP, top, -PLANE + DEEP], [-PLANE + DEEP, top, -PLANE + DEEP], [0, 0, -1]); if (near) for (const e of [-1, 1]) { beam(k, 'metal', [e * (EDGE - .5), lo + .4, -PLANE + 1], [e * (EDGE - 9), top - .3, -PLANE + .6], .6, .8); beam(k, 'metal', [e * (EDGE - 9.5), lo, -PLANE + 1.2], [e * (EDGE - 9.5), top, -PLANE + 1.2], .5, .5); } });
      });
      for (const [i, [y0, y1]] of BLOCKS.entries()) { if (i) k.flat('dark', full, y0, false, [[...inner].reverse()]); k.flat(i === 3 ? 'roof' : 'dark', full, y1, true, i === 3 ? [] : [[...inner].reverse()]); }
      // Corner columns: the outer corner leans in by a metre, the section shrinks from 5 to 3.4 m.
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const lo = rect(5, 5, sx * (HALF - 2.5), sz * (HALF - 2.5)), hi = rect(3.4, 3.4, sx * (HALF - 2.7), sz * (HALF - 2.7)); k.loft('column', lo, 0, hi, 187.2); k.flat('column', hi, 187.2); }
      const cut = (x, z, c) => outward([[-x + c, -z], [x - c, -z], [x, -z + c], [x, z - c], [x - c, z], [-x + c, z], [-x, z - c], [-x, -z + c]]); k.prism('mullion', cut(13, 14.5, 5), 185, 190, { cap: 'roof' }); k.band('column', cut(13, 14.5, 5), 189.9, SPEC.height, .3, { under: true });
      if (near) { k.block('metal', [2, 191 - 1.2, 3], [5, 1.2, 4]); k.block('metal', [-17, 186, 2], [3, 2, 9]); }
    });

    // ---- Hall block: a shaded ground floor behind pale posts, four storeys of close ribs, a slatted plant storey set back.
    const cx = 3.25, [x0, x1, z0, z1] = [cx - 33.8, cx + 33.8, 21, 70.5], box = (a, b, c, d) => rect(b - a, d - c, (a + b) / 2, (c + d) / 2), y0 = 6.5, y1 = 22;
    k.walls('dark', box(x0 + 4, x1 - 4, z0 + 2, z1 - 4), 0, y0); k.flat('panel', box(x0, x1, z0, z1), y0, false); k.flat('roof', box(x0, x1, z0, z1), y1);
    for (let z = z0 + 3; z < z1; z += near ? 7.4 : 14.8) for (const x of [x0 + 1, x1 - 1]) k.block('column', [x, y0 / 2, z], [.9, y0, .9], { skip: 'bt' }); for (let x = x0 + 8.6; x < x1 - 4; x += near ? 7.4 : 14.8) k.block('column', [x, y0 / 2, z1 - 1], [.9, y0, .9], { skip: 'bt' });
    const ribs = (a, c) => frame(k, skin, a, c, y0, y1, { n: Math.round(Math.hypot(c[0] - a[0], c[1] - a[1]) / 1.55), m: 4, pw: .22, bh: 1.3, by: .55, share: .3, far: 'strips', fm: 1, cap: 1.6 });
    ribs([x0, z1], [x0, z0]); ribs([x1, z0], [x1, z1]); ribs([x0, z0], [x1, z0]);
    k.wall('panel', [x1, z1], [x0, z1], y0, y1); if (near) for (let i = 1; i < 9; i++) k.block('band', [x0 + i * (x1 - x0) / 9, (y0 + y1) / 2, z1 + .06], [.14, y1 - y0, .12], { skip: 'bn' });
    const slats = (a, c) => frame(k, { glass: 'dark', pier: 'metal' }, a, c, y1, 27.8, { n: Math.round(Math.hypot(c[0] - a[0], c[1] - a[1]) / 2), m: 1, pw: .7, bh: .5, by: .3, share: 1, far: 'columns', fn: 3 }), [a0, a1, b0, b1] = [cx - 29.5, cx + 29.5, 24.5, 68];
    slats([a1, b1], [a0, b1]); slats([a0, b1], [a0, b0]); slats([a0, b0], [a1, b0]); slats([a1, b0], [a1, b1]); k.flat('roof', box(a0, a1, b0, b1), 27.8);
    if (near) for (const [x, z, w, d, h] of [[2, 48, 11, 26, 4], [27, 46, 4, 20, 1.4], [-22, 40, 5, 6, 1]]) k.block('metal', [x, 27.8 + h / 2, z], [w, h, d]);
    // Glass link between the hall and the tower.
    frame(k, skin, [x0 + 15, z0], [x0 + 15, 16.4], 0, 20, { n: 3, m: 5, pw: .2, bh: .8, by: .3, share: .5, ends: [0, 0], far: 'strips', fm: 2 }); frame(k, skin, [x1 - 15, 16.4], [x1 - 15, z0], 0, 20, { n: 3, m: 5, pw: .2, bh: .8, by: .3, share: .5, ends: [0, 0], far: 'strips', fm: 2 }); k.flat('roof', box(x0 + 15, x1 - 15, 16.4, z0), 20);
  });
  return k.finish();
}
