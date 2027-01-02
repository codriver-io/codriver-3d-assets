// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, rect, outward } from './gare-de-lens-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'glass', white: 'render' } }), { near } = k, q = classic(k, { wall: 'render', trim: 'trim', roof: 'shell' });
  // X runs along the tracks from the clock tower to the far end, -Z is the square. Shaped like a steam engine: the tower is its funnel.
  k.within({ r: 37 * Math.PI / 180 }, () => {
    const Z0 = 18.2, Z1 = 27.3, zc = (Z0 + Z1) / 2;
    /** Concrete barrel vault along X with ribs, lunette ends and glazed panels in its flanks. */
    const vault = (x0, x1, z0, z1, y0, rise, ribs, o = {}) => { const n = near ? 14 : 7, c = (z0 + z1) / 2, r = (z1 - z0) / 2, P = Array.from({ length: n + 1 }, (_, i) => { const t = -1 + 2 * i / n; return [c + r * t, y0 + rise * Math.sqrt(Math.max(0, 1 - .97 * t * t)) - rise * Math.sqrt(.03)]; });
      const strip = (a, b, d, mat) => { for (let i = 0; i < n; i++) { const [z, y] = P[i], [w, v] = P[i + 1]; k.quad(mat, [a, y + d, z], [b, y + d, z], [b, v + d, w], [a, v + d, w], [0, w - z, y - v]); } };
      strip(x0, x1, 0, 'shell'); for (const [x, s] of [[x0, -1], [x1, 1]]) k.poly('render', [...P.map(([z, y]) => [x, y, z])], [s, 0, 0]);
      for (const x of ribs) { const end = x === ribs[0] || x === ribs.at(-1), w = near ? .5 : .8, d = end ? .75 : near ? .28 : .5; strip(x - w / 2, x + w / 2, d, 'trim'); for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const [z, y] = P[i], [e, v] = P[i + 1]; k.quad('trim', [x + s * w / 2, y, z], [x + s * w / 2, v, e], [x + s * w / 2, v + d, e], [x + s * w / 2, y + d, z], [s, 0, 0]); } }
      if (o.lights) for (let j = 0; j + 1 < ribs.length; j++) for (const i of [2, n - 4]) { const a = P[i], b = P[i + 2], d = near ? .12 : .5; k.quad('glass', [ribs[j] + .7, a[1] + d, a[0]], [ribs[j + 1] - .7, a[1] + d, a[0]], [ribs[j + 1] - .7, b[1] + d, b[0]], [ribs[j] + .7, b[1] + d, b[0]], [0, b[0] - a[0], a[1] - b[1]]); } };
    const frieze = near ? [[3.5, .12, .1], [4.1, .12, .1]] : [];
    /** Low range: red window grilles, zigzag frieze, shallow vault broken by ribs. */
    const range = (x0, x1, n, m, end) => { const L = x1 - x0, H = 4.6; q.front([x0, Z0], [x1, Z0], 0, H, { n, rows: [{ y0: 1, y1: 3, w: L / n - .9, depth: .25, mull: 2, side: 'red' }], belts: [[.6, .25, .12], ...frieze, [4.3, .3, .35, true]] }); q.front([x1, Z1], [x0, Z1], 0, H, { n, rows: [{ y0: 1, y1: 3, w: L / n - 1.1, depth: .25, mull: 2, side: 'red' }], belts: [[4.3, .3, .35, true]] });
      if (end) { const a = end > 0 ? [x1, Z0] : [x0, Z1], c = end > 0 ? [x1, Z1] : [x0, Z0]; q.front(a, c, 0, H, { add: [{ c: -2.6, w: 2.4, y0: .2, y1: 3 }, { c: 2.4, w: 2.8, y0: 1, y1: 3, mull: 3 }], belts: [[.6, .25, .12], ...frieze] }); }
      if (near) q.along([x0, Z0], [x1, Z0], () => { const c = Math.round(L / 1.2); for (let i = 0; i < c; i++) { const u = (i + .5) * L / c, z = -.1; k.quad('shell', [u - .5, 3.8, z], [u, 3.62, z], [u + .5, 3.8, z], [u, 3.98, z], [0, 0, -1]); } });
      k.flat('shell', rect(L, Z1 - Z0, (x0 + x1) / 2, zc), H - .05); vault(x0, x1, Z0 + .3, Z1 - .3, H - .05, 1.5, Array.from({ length: m + 1 }, (_, i) => x0 + .4 + i * (L - .8) / m)); };
    range(-31.5, -6.9, 7, 6, 0); range(22.8, 47.3, 7, 5, 1);
    // Great hall: walls with a window band, the ribbed vault, and round-headed lights in both ends.
    { const x0 = -6.9, x1 = 22.8, y = 7; for (const [a, c] of [[[x0, Z0], [x1, Z0]], [[x1, Z1 + .2], [x0, Z1 + .2]]]) q.front(a, c, 0, y, { n: 5, rows: [{ y0: 4.6, y1: 6.4, w: 4.4, depth: .3, mull: 4, side: 'red' }], belts: [[6.7, .35, .4, true]] }); k.wall('render', [x0, Z1 + .2], [x0, Z0], 0, y); k.wall('render', [x1, Z0], [x1, Z1 + .2], 0, y); vault(x0, x1, Z0 - .1, Z1 + .3, y - .05, 3.3, Array.from({ length: 6 }, (_, i) => x0 + .4 + i * (x1 - x0 - .8) / 5), { lights: true });
      for (const [x, s] of [[x0, -1], [x1, 1]]) k.within({ x, z: zc, r: s * Math.PI / 2 }, () => { const n = near ? 12 : 6, z = near ? -.12 : -.5; k.poly('glass', [[-3.1, 7.3, z], ...Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * (1 - i / n); return [3.1 * Math.cos(t), 7.4 + 1.7 * Math.sin(t), z]; }), [3.1, 7.3, z]], [0, 0, -1]); if (near) for (const u of [-1.2, 1.2]) k.block('trim', [u, 8.2, z - .06], [.4, 1.9, .16], { skip: 's' }); }); }
    // Entrance range before the hall: red doors between square piers, a long canopy, the frieze and a low attic.
    { const x0 = -6.8, x1 = 22.2, z = 10.4, L = x1 - x0; q.front([x0, z], [x1, z], 0, 4, { n: 7, rows: [{ y0: .1, y1: 2.7, w: 3, depth: .8, glass: 'red' }], belts: [[3.6, .4, .45, true]] }); k.wall('render', [x1, z], [x1, Z0], 0, 4); k.wall('render', [x0, Z0], [x0, z], 0, 4); k.flat('shell', rect(L, Z0 - z, (x0 + x1) / 2, (z + Z0) / 2), 3.95); for (const x of [x0 + 1.4, x1 - 1.4]) { k.block('render', [x, 2.9, z + 3.6], [2.8, 5.8, 7.2], { skip: 'b' }); k.block('trim', [x, 5.9, z + 3.6], [3.2, .35, 7.6], { skip: '' }); }
      if (near) q.along([x0, z], [x1, z], () => { for (let i = 0; i < 24; i++) { const u = (i + .5) * L / 24; k.quad('shell', [u - .55, 3.2, -.21], [u, 3, -.21], [u + .55, 3.2, -.21], [u, 3.4, -.21], [0, 0, -1]); } for (let i = 0; i < 7; i++) for (const d of [-.75, 0, .75]) k.block('glass', [(i + .5) * L / 7 + d, 1.4, .6], [.5, 2, .4], { skip: 's' }); }); }
    // Square block at the tower end, and the clock tower itself with its open concrete shaft.
    q.wing({ x: -34.8, z: 23.8, L: 6.6, D: 7.8, h: 6.6, n: 2, m: 2, rows: [{ y0: 1, y1: 3, w: 1.6, mull: 1 }], cornice: [.4, .45], roof: { kind: 'flat', mat: 'shell' } });
    k.within({ x: -35.6, z: 21.4 }, () => { const w = 1.35; k.block('render', [0, 3.4, 0], [3.4, 6.8, 3.4], { skip: 'b' }); for (const a of [-1, 1]) for (const b of [-1, 1]) k.block('render', [a * w, 13.4, b * w], [.6, 13.4, .6], { skip: 'bt' }); for (let y = 8.6; y < 18; y += near ? 1.9 : 3.8) k.block('render', [0, y, 0], [3, .35, 3], { skip: '' }); if (near) k.block('shell', [0, 12.6, 0], [1.1, 12, 1.1], { skip: 'bt' });
      k.block('render', [0, 19.9, 0], [3.3, 3.4, 3.3], { skip: '' }); for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => k.within({ z: -1.65 }, () => q.clock(0, 19.9, 1.2, .14, { rim: 'trim', face: 'dial' }))); k.block('trim', [0, 21.8, 0], [4.2, .4, 4.2], { skip: '' }); k.block('render', [0, 22.3, 0], [2.6, .6, 2.6], { skip: 'b' }); });
    // Platform canopy along the whole back.
    k.prism('shell', outward(rect(88.6, 3.9, 3, 29.4)), 3.7, 4, { bottom: true }); for (let i = 0; i <= (near ? 14 : 5); i++) k.block('render', [-39 + i * 84 / (near ? 14 : 5), 1.85, 30.2], [near ? .3 : .6, 3.7, near ? .3 : .6], { skip: 'bt' });
  });
  return k.finish();
}
