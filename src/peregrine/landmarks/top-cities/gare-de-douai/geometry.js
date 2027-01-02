// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, rect, outward } from './gare-de-douai-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'glass', white: 'trim' } }), { near } = k, q = classic(k, { wall: 'brickwall', roof: 'zinc' });
  // The front faces west (-X here is the square, +X the platforms); the building runs north to south.
  k.within({ x: -29, z: -1, r: -89.5 * Math.PI / 180 }, () => {
    // Turned so that -Z is the square and +X runs north.
    /** Three office storeys as ribbons of paired windows between cream sills. */
    const block = (x0, x1, z0, z1, h, floors, n, m, o = {}) => { const L = x1 - x0; q.wing({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, L, D: z1 - z0, h, n, m, rows: floors.map((y) => ({ y0: y, y1: y + 1.7, w: L / n - 1, depth: .28, mull: 2 })), side: floors.map((y) => ({ y0: y, y1: y + 1.7, w: 1.5, depth: .28 })), belts: near ? floors.flatMap((y) => [[y - .28, .25, .12], [y + 1.72, .2, .12]]) : [], cornice: [.55, .8], roof: { kind: 'flat', mat: 'zinc' }, ...o }); };
    block(-55.4, 29.4, -2.4, 8.4, 13.9, [5.6, 8.6, 11.5], 27, 3);
    block(29.4, 55.6, -1.4, 8.4, 8.4, [1.2, 5.4], 9, 3);
    // Ticket hall: seven tall lights in one cream frame.
    { const x0 = -27.6, x1 = 1.4, L = x1 - x0; q.front([x0, -9.2], [x1, -9.2], 0, 11.1, { n: 7, rows: [{ y0: .2, y1: 3, w: 2.6, depth: .5, glass: 'void' }], add: [], belts: [[10.4, .7, .9, true]] }); q.front([x1, -9.2], [x1, -2.4], 0, 11.1, { belts: [[10.4, .7, .9, true]] }); q.front([x0, -2.4], [x0, -9.2], 0, 11.1, { belts: [[10.4, .7, .9, true]] }); k.flat('zinc', rect(L, 6.8, (x0 + x1) / 2, -5.8), 11);
      q.along([x0, -9.2], [x1, -9.2], () => { const c = L / 2, W = 16.4, w = W / 7, z = near ? -.1 : -.5; k.quad('glass', [c - W / 2, 4.9, z], [c + W / 2, 4.9, z], [c + W / 2, 9.5, z], [c - W / 2, 9.5, z], [0, 0, -1]); for (let i = 0; i <= 7; i++) k.block('trim', [c - W / 2 + i * w, 7.2, z - .15], [i % 7 ? .42 : .6, 5, near ? .5 : .9], { skip: 'sb' }); for (const y of [4.7, 9.7]) k.block('trim', [c, y, z - .15], [W + .6, .45, near ? .5 : .9], { skip: 's' }); if (near) for (let j = 1; j < 5; j++) k.block('red', [c, 4.9 + j * .92, z - .06], [W, .07, .1], { skip: 'sew' }); k.within({ z: z - .45 }, () => q.clock(c - 1.2, 7.6, 1.15, .12, { rim: 'red' })); }); }
    // Low front ranges with shopfronts, and the thin canopy that ties the front together.
    for (const [x0, x1, n] of [[-55.2, -27.6, 7], [1.4, 55.4, 14]]) { const L = x1 - x0; q.front([x0, -8.2], [x1, -8.2], 0, 4.5, { n, rows: [{ y0: .5, y1: 3, w: L / n - 1, depth: .35, mull: 2 }], belts: [[4, .5, .3, true]] }); k.flat('zinc', rect(L, 6, (x0 + x1) / 2, -5.2), 4.45); }
    for (const x of [-55.2, 55.4]) q.front(x > 0 ? [x, -8.2] : [x, -2.4], x > 0 ? [x, -1.4] : [x, -8.2], 0, 4.5, { belts: [[4, .5, .3, true]] });
    k.prism('trim', outward(rect(100, 3, -2, -10.6)), 3.45, 3.75, { bottom: true }); for (let i = 0; i <= (near ? 16 : 5); i++) k.block('iron', [-51 + i * 98 / (near ? 16 : 5), 1.75, -11.6], [near ? .2 : .5, 3.5, near ? .2 : .5], { skip: 'bt' });
    // Canopy over the first platform.
    k.prism('zinc', outward(rect(107.4, 4.6, .6, 12.2)), 3.7, 4, { bottom: true }); for (let i = 0; i <= (near ? 12 : 4); i++) k.block('iron', [-51 + i * 103 / (near ? 12 : 4), 1.85, 13.6], [near ? .24 : .6, 3.7, near ? .24 : .6], { skip: 'bt' });
  });
  return k.finish();
}
