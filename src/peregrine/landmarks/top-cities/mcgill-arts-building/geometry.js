// McGill Arts Building: limestone centre block with porch and pediment, two wings, an octagonal lantern under a copper dome.
import { masonry, rect, bays, circle, offset, outward } from './mcgill-arts-building-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Set-out frame: X along the front, +Z towards the campus avenue; the axis of the porch is at x = AXIS. */
export const AXIS = 17.1;
const FRONT = -16.8, BACK = -36.6;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone' } }), { near } = k;
  const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
  const row = (list, y0, h, w, o = {}) => list.map((u) => ({ u, w, y0, y1: y0 + h, depth: .28, mull: 1, bar: .06, ...o }));
  const even = (n, L) => bays(n, .6, L - .6, {}).map((o) => o.u);
  /** Wall with the same windows in every storey: rows of [sill, height, width]. */
  const side = (a, c, y1, n, rows) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), list = rows.flatMap(([y, h, w]) => row(even(n, L), y, h, w)); k.wall('stone', a, c, 0, y1, list, { left: true }); if (near) k.surround('trim', a, c, list, .22, .12, { left: true }); };
  const WING = [[.6, .8, 1.2], [3.5, 2.5, 1.35], [8.3, 2.3, 1.3]], TALL = [[3.4, 2.6, 1.4], [8.4, 2.5, 1.4], [13, 1.7, 1.4]];
  const parapet = (ring, y, up = .9, by = .45) => { k.band('trim', ring, y - .55, y, by, { under: true }); const r = outward(ring), inner = offset(r, -.4); k.walls('stone', r, y, y + up); k.walls('stone', [...inner].reverse(), y, y + up, null, { keep: true }); k.flat('trim', r, y + up, true, [[...inner].reverse()]); k.flat('roof', inner, y); };

  k.within({ r: -54 * Math.PI / 180 }, () => {
    // ---- Centre block: plinth, three storeys, cornice, and a copper hip roof that rises to the lantern.
    const X0 = 4.3, X1 = 29.9, c0 = AXIS - 6.2, c1 = AXIS + 6.2;
    const front = (a, c, us, top) => { const list = TALL.flatMap(([y, h, w], j) => row(us, y, h, j === 1 ? w + .1 : w)).concat(row(us, .7, .8, 1.3, { mull: 0 })); k.wall('stone', a, c, 0, top, list, { left: true }); if (near) k.surround('trim', a, c, list.slice(0, us.length * 3), .25, .14, { left: true }); };
    front([c0, FRONT], [X0, FRONT], [3.4], 16.4); front([X1, FRONT], [c1, FRONT], [3.2], 16.4);
    const mid = FRONT + .5, W = c1 - c0; k.wall('stone', [c1, FRONT], [c1, mid], 0, 16.4); k.wall('stone', [c0, mid], [c0, FRONT], 0, 16.4);
    const upper = [2.5, W / 2, W - 2.5], list = [...row(upper, 8.4, 2.5, 1.5), ...row(upper, 13, 1.7, 1.45), ...row([2.5, W - 2.5], 3.2, 3.1, 1.5), { u: W / 2, w: 1.9, y0: 1.5, y1: 5.2, depth: .3, glass: 'door' }];
    k.wall('stone', [c1, mid], [c0, mid], 0, 16.4, list, { left: true, top: [[W, 16.4], [0, 16.4]] }); if (near) k.surround('trim', [c1, mid], [c0, mid], list.slice(0, 8), .28, .16, { left: true });
    side([X0, FRONT], [X0, BACK], 16.4, 4, TALL.slice(2)); side([X1, BACK], [X1, FRONT], 16.4, 4, TALL.slice(2));
    k.wall('stone', [X0, BACK], [6.5, BACK], 0, 16.4); k.wall('stone', [24.9, BACK], [X1, BACK], 0, 16.4);
    k.band('trim', box(X0, X1, BACK, FRONT), 15.6, 16.4, .55, { under: true });
    k.roof('copper', X1 - X0 + .8, FRONT - BACK + .8, 16.45, 3.2, { x: AXIS, z: (FRONT + BACK) / 2, hip: 9.5 });
    // Pediment on the raised middle, with its own little roof running back into the hip.
    const P = c1 - c0 + 1.1, z1 = mid + .55; k.block('trim', [AXIS, 16.05, mid - .3], [P, .75, 1.7], { skip: 'n' });
    k.poly('stone', [[AXIS - P / 2 + .7, 16.42, mid + .1], [AXIS + P / 2 - .7, 16.42, mid + .1], [AXIS, 18.35, mid + .1]], [0, 0, 1]);
    for (const e of [-1, 1]) { const out = [AXIS + e * P / 2, 16.42], top = [AXIS, 18.75]; k.quad('copper', [out[0], out[1], z1], [top[0], top[1], z1], [top[0], top[1], -23.4], [out[0], out[1], -18], [e * .3, 1, 0]); k.quad('trim', [out[0], out[1], z1], [top[0], top[1], z1], [top[0], top[1] - .42, z1], [out[0] - e * 1.6, out[1], z1], [0, 0, 1]); if (near) k.quad('trim', [out[0] - e * 1.6, out[1], z1], [top[0], top[1] - .42, z1], [top[0], top[1] - .42, mid + .1], [out[0] - e * 1.6, out[1], mid + .1], [0, -1, 0]); }

    // ---- Doric porch: four columns between corner piers, entablature and a low parapet.
    const pz = -14.6, p0 = AXIS - 5.8, p1 = AXIS + 5.8;
    k.prism('trim', box(p0 - .3, p1 + .3, mid, pz + .5), 0, 1.5); if (near) for (let i = 0; i < 4; i++) k.block('trim', [AXIS, .15 + i * .3 + .0, pz + .5 + (4 - i) * .19], [8.6, .3, (4 - i) * .38], { skip: 'nb' });
    for (const x of [-4.95, -1.75, 1.75, 4.95]) k.column('trim', AXIS + x, pz - .15, .52, 1.5, 6.6, { seg: 10, keep: true });
    for (const x of [p0 + .35, p1 - .35]) k.block('trim', [x, 4.05, mid + .35], [.7, 5.1, .7], { skip: 'tbn' });
    k.block('stone', [AXIS, 7.2, (mid + pz) / 2 + .2], [p1 - p0, 1.2, pz - mid + .5], { skip: 'n' }); k.block('trim', [AXIS, 7.95, (mid + pz) / 2 + .35], [p1 - p0 + .7, .32, pz - mid + .9], { skip: 'n' });
    k.block('stone', [AXIS, 8.3, pz + .3], [p1 - p0 - .1, .38, .3], { skip: 'b' });

    // ---- Lantern: a wide octagonal base, a window stage between pilasters, copper dome and flagpole.
    const lx = 16.95, lz = -26.85, oct = (r) => circle(r, 8, lx, lz, Math.PI / 8);
    k.prism('lantern', oct(3.3), 17.6, 21.6); k.band('lantern', oct(3.3), 21.3, 21.7, .3, { lid: true });
    k.walls('lantern', oct(2.85), 21.7, 25.9, (i, L) => [{ u: L / 2, w: 1.25, y0: 22.4, y1: 24.9, depth: .22, mull: 1, bar: .06 }]);
    if (near) for (const [x, z] of oct(2.95)) k.lathe('lantern', x, z, [[.2, 21.7], [.2, 25.5]], 5);
    k.band('copper', oct(2.85), 25.5, 26.1, .5, { under: true, lid: true });
    k.dome('copper', lx, lz, 2.95, 26.1, 3, near ? 16 : 8, near ? 5 : 3); if (near) k.lathe('lantern', lx, lz, [[.35, 28.9], [.28, 29.5], [0, 29.6]], 6);
    k.lathe('mast', lx, lz, [[.11, 28.9], [.05, SPEC.height]], near ? 6 : 3); k.poly('flag', [[lx + .06, 33.4, lz], [lx + 2.6, 33.2, lz + .5], [lx + 2.6, 34.8, lz + .5], [lx + .06, 35.1, lz]], [0, 0, 1]); k.poly('flag', [[lx + .06, 33.4, lz], [lx + 2.6, 33.2, lz + .5], [lx + 2.6, 34.8, lz + .5], [lx + .06, 35.1, lz]], [0, 0, -1]);

    // ---- Wings: two storeys over a basement, an arched oak door near each end.
    for (const [a, b, n] of [[-17.9, X0, 6], [X1, 51.5, 6]]) {
      const L = b - a, us = even(n, L), door = a < 0 ? 2 : n - 3, z = -18.2, list = [...row(us, 8.3, 2.3, 1.3), ...row(us.filter((_, i) => i !== door), 3.5, 2.5, 1.35), ...row(us.filter((_, i) => i !== door), .6, .8, 1.2, { mull: 0 }), { u: us[door], w: 1.8, y0: 1, y1: 5.2, arch: true, glass: 'door', depth: .35 }];
      k.wall('stone', [b, z], [a, z], 0, 12.3, list, { left: true }); if (near) { k.surround('trim', [b, z], [a, z], list.slice(0, n * 2 - 1), .22, .12, { left: true }); k.block('trim', [a + us[door], .5, z + .7], [2.6, 1, 1.4], { skip: 'nb' }); }
      const r = box(a, b, -37, z); k.band('trim', r, 11.7, 12.3, .4, { under: true }); k.block('stone', [(a + b) / 2, 12.6, z - .2], [L, .6, .4], { skip: 'b' }); k.flat('roof', r, 12.3);
      side([a, -37], [b, -37], 12.3, n, WING.slice(1));
    }
    // West pavilion and Dawson Hall end the front, a little forward of the wings.
    for (const [x0, x1, z0, z1, y, n] of [[-33.6, -17.9, -56.4, -13.6, 13.4, 11], [51.5, 67.9, -40.7, -14.5, 11.6, 7]]) {
      const rows = y > 13 ? [...WING.slice(1), [11.3, 1.3, 1.2]].slice(0, 2) : WING.slice(1), ring = box(x0, x1, z0, z1);
      side([x1, z1], [x0, z1], y, 5, WING); side([x0, z1], [x0, z0], y, n, rows); side([x1, z0], [x1, z1], y, n, rows); side([x0, z0], [x1, z0], y, 5, rows); parapet(ring, y, .8);
    }
    k.block('roof', [59.5, 12.6, -27], [4.5, 1.9, 7], { skip: 'b' }); k.block('roof', [-26, 14.4, -30], [4, 1.8, 6], { skip: 'b' });
    // Rear hall behind the centre block.
    side([6.5, -49.3], [24.9, -49.3], 15.4, 6, [[4, 3, 1.4], [9.4, 3, 1.4]]); side([6.5, BACK], [6.5, -49.3], 15.4, 3, [[9.4, 3, 1.4]]); side([24.9, -49.3], [24.9, BACK], 15.4, 3, [[9.4, 3, 1.4]]); k.flat('roof', box(6.5, 24.9, -49.3, BACK), 15.4);
  });
  return k.finish();
}
