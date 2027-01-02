// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// 1250, boulevard René-Lévesque: a stepped stone slab with a curved glass sail in front of it.
import { masonry, rect, bays, outward, circle, frame, beam, rib } from './1250-rene-levesque-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Curved glass front, west to east, in the set-out frame (X along the slab, -Z towards the boulevard). */
export const SAIL = [[-4.4, .2], [1.3, -1.3], [9.4, -2.7], [16.7, -3.3], [26.9, -2.9], [35.3, -1.3], [43.5, 1.2], [50.9, 4.5]];
const LOBBY = [[-26.4, 3.1], [-20.1, -.2], [-11.1, -4], [-2.8, -6.5], [5.1, -7.8], [13.8, -8.9], [21.4, -8.9], [26.8, -8.2]];
const STOREY = 4.2, BAY = 2.9;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { mast: 'mull', base: 'roof', lattice: 'mull' } }), { near } = k;
  const stone = { glass: 'win', pier: 'stone' }, sail = { glass: 'glass', pier: 'mull' };
  /** Stone wall with a window in every bay of every storey. */
  const face = (a, c, y0, y1, o = {}) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); frame(k, stone, a, c, y0, y1, { n: Math.max(1, Math.round(L / BAY)), m: Math.max(1, Math.round((y1 - y0) / STOREY)), pw: 1.15, bh: 1.5, by: .35, fn: 2, fm: 3, ...o }); };
  const N = (z, x0, x1, ...r) => face([x0, z], [x1, z], ...r), S = (z, x1, x0, ...r) => face([x1, z], [x0, z], ...r), W = (x, z1, z0, ...r) => face([x, z1], [x, z0], ...r), E = (x, z0, z1, ...r) => face([x, z0], [x, z1], ...r);
  const roof = (x0, x1, z0, z1, y, mat = 'roof') => k.flat(mat, rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), y);
  const O = .35, end = (a, c) => ({ ends: [a, c] });

  k.within({ r: 33.1 * Math.PI / 180 }, () => {
    // ---- The slab climbs in steps from the street on its south-west side: 57, 137, 183, 187 and 199 m.
    S(36.5, 52.5, -3.5, 0, 57); E(52.5, 22.1, 36.5, 0, 57); W(-3.5, 36.5, 33.5, 18.6, 57, end(O, 0)); N(22.1, 48, 52.5, 46, 57, end(0, O));
    roof(-3.5, 52.5, 33.5, 36.5, 57); roof(48, 52.5, 22.1, 33.5, 57); roof(34.5, 48, 30.4, 33.5, 57);
    S(33.5, 34.5, -3.5, 57, 136.8, end(O, 0)); S(33.5, -3.5, -30.4, 18.6, 136.8, end(0, O)); E(34.5, 30.4, 33.5, 57, 136.8, end(0, O));
    W(-30.4, 33.5, 8.6, 10.2, 136.8); N(8.6, -30.4, -12.1, 0, 136.8, end(O, 0));
    roof(-30.4, -12.1, 8.6, 33.5, 136.8); roof(-12.1, -3.4, 27.2, 33.5, 136.8); roof(-3.4, 34.5, 30.4, 33.5, 136.8);
    S(30.4, 48, 34.5, 57, 183, end(O, 0)); S(30.4, 34.5, -3.4, 136.8, 183, end(0, O)); W(-3.4, 30.4, 27.2, 136.8, 183, end(O, 0)); E(48, 7.8, 30.4, 46, 183, end(0, O));
    roof(-3.4, 48, 27.2, 30.4, 183); roof(43, 48, 7.8, 27.2, 183);
    S(27.2, 43, -3.4, 183, 187); S(27.2, -3.4, -12.1, 136.8, 187, end(0, O)); W(-12.1, 27.2, 8.6, 136.8, 187, end(O, 0)); W(-12.1, 8.6, 3.3, 14, 187, end(0, O)); N(3.3, -12.1, -4.4, 14, 187, end(O, 0)); E(43, 7.8, 27.2, 183, 187);
    k.flat('roof', rect(55.1, 23.9, 15.45, 15.25), 187, true, [[...rect(46.4, 15, 15.5, 15.1)].reverse()]);
    // Plant storeys, then the mast on the shoulder behind the sail.
    N(7.6, -7.7, 38.7, 187, 199, { m: 3 }); S(22.6, 38.7, -7.7, 187, 199, { m: 3 }); W(-7.7, 22.6, 7.6, 187, 199, { m: 3 }); E(38.7, 7.6, 22.6, 187, 199, { m: 3 }); roof(-7.7, 38.7, 7.6, 22.6, 199);
    if (near) for (const [x, w, d] of [[-1, 9, 9], [12, 12, 10], [28, 14, 8]]) k.block('metal', [x, 199.7, 15], [w, 1.4, d]);
    k.lathe('mast', -.5, 1.6, [[.55, 185], [.42, 200], [.3, 212], [.08, SPEC.height]], near ? 8 : 4);

    // ---- The sail: bands of clear glass on a shallow curve; its east half hangs over the lower block on six columns.
    const curve = (list, y0, y1, o = {}) => { for (let i = 1; i < list.length; i++) { const L = Math.hypot(list[i][0] - list[i - 1][0], list[i][1] - list[i - 1][1]); frame(k, sail, list[i - 1], list[i], y0, y1, { n: Math.max(1, Math.round(L / 3)), m: Math.round((y1 - y0) / STOREY), pw: .2, bh: 1, by: .3, share: 1, fn: 2, fm: 2, ends: [.1, .1], ...o }); } };
    const plain = (a, c, y0, y1) => frame(k, sail, a, c, y0, y1, { n: 1, m: Math.round((y1 - y0) / STOREY), pw: .2, bh: 1, by: .3, share: 1, far: 'strips', fm: 2, ends: [.1, 0] });
    curve(SAIL.slice(0, 5), 14, 173); plain([-4.4, 3.3], SAIL[0], 14, 173);
    k.flat('roof', outward([...SAIL.slice(0, 5), [26.9, 0], [-4.4, .6]]), 173); // shoulder, set back once
    curve([[-4.4, .6], [26.9, .3]], 173, 185); plain([-4.4, 3.3], [-4.4, .6], 173, 185); k.flat('roof', outward([[-4.4, .6], [26.9, .3], [26.9, 3.3], [-4.4, 3.3]]), 185); k.quad('stone', [-4.4, 185, 3.3], [26.9, 185, 3.3], [26.9, 187, 3.3], [-4.4, 187, 3.3], [0, 0, -1]);
    curve(SAIL.slice(4), 64, 197); plain([26.9, 3.3], [26.9, -2.9], 173, 197); plain([50.9, 4.5], [50.9, 7.8], 64, 197); plain([50.9, 7.8], [48, 7.8], 64, 197);
    const wing = outward([...SAIL.slice(4), [50.9, 7.8], [26.9, 7.8]]); k.flat('mull', wing, 64, false); k.flat('roof', wing, 197); k.quad('mull', [26.9, 187, 7.8], [38.7, 187, 7.8], [38.7, 197, 7.8], [26.9, 197, 7.8], [0, 0, 1]); k.quad('mull', [38.7, 187, 7.8], [48, 187, 7.8], [48, 197, 7.8], [38.7, 197, 7.8], [0, 0, 1]);
    N(3.6, 26.9, 47.7, 46, 64, end(0, 0)); E(47.7, 3.6, 7.8, 46, 64, end(0, 0));
    for (let i = 0; i < 6; i++) { const x = 29.5 + i * 3.9, z = -1.6 + Math.max(0, x - 33) * .33; k.lathe('mull', x, z + 1, [[.62, 46], [.62, 64]], near ? 10 : 5); }
    // Crown: a slatted visor that runs on past the corner as a blade.
    const visor = [[26.9, -5.1], [34.6, -3.8], [43.5, -1.4], [51.4, 1.7], [58.4, 5], [60.8, 6.9]], inner = [[26.9, -3.3], [35.3, -1.7], [43.5, .8], [50.9, 4.1], [56.3, 7]];
    rib(k, 'metal', visor.map(([x, z]) => [x, 198, z]), .5, 1.6); rib(k, 'metal', inner.map(([x, z]) => [x, 198.2, z]), .4, 1);
    const along = (list, t) => { const f = t * (list.length - 1), i = Math.min(list.length - 2, Math.floor(f)), u = f - i; return [list[i][0] + (list[i + 1][0] - list[i][0]) * u, list[i][1] + (list[i + 1][1] - list[i][1]) * u]; };
    for (let i = 0, n = near ? 22 : 9; i <= n; i++) { const p = along(inner, i / n), q = along(visor, i / n); beam(k, 'metal', [p[0], 198.2, p[1]], [q[0], 198, q[1]], near ? .25 : .5, near ? .7 : .9); }
    for (const t of [.05, .35, .65, .88]) { const p = along(inner, t); k.block('metal', [p[0], 197.4, p[1] + .5], [.4, 1.4, .6]); }

    // ---- Lower block on the boulevard, 46 m, with an entrance porch of one storey.
    N(-23.8, 26.8, 51.1, 0, 46); E(51.1, -23.8, 22.1, 0, 46, end(O, 0)); W(26.8, 3.6, -23.8, 0, 46, end(0, O)); roof(26.8, 51.1, -23.8, 3.6, 46); roof(47.7, 51.1, 3.6, 22.1, 46);
    k.prism('stone', rect(12.2, 4.4, 38.9, -26), 0, 5, { cap: 'roof' }); k.quad('win', [33.6, .5, -28.45], [44.2, .5, -28.45], [44.2, 4.1, -28.45], [33.6, 4.1, -28.45], [0, 0, -1]);
    // Glazed corner under the blade.
    const corner = [[51.1, -2], [56.6, .4], [62.1, 3.5], [58.4, 5.3], [57.4, 9.4], [55.9, 22.1]]; for (let i = 1; i < corner.length; i++) frame(k, sail, corner[i - 1], corner[i], 0, 11, { n: Math.max(1, Math.round(Math.hypot(corner[i][0] - corner[i - 1][0], corner[i][1] - corner[i - 1][1]) / 2.5)), m: 3, pw: .22, bh: .5, by: .3, share: 1, far: 'strips', fm: 1, ends: [.1, .1] }); k.flat('roof', outward([...corner, [51.1, 22.1]]), 11);
    // Curved lobby, 14 m high, behind the forecourt, with its canopy on one round column.
    for (let i = 1; i < LOBBY.length; i++) frame(k, sail, LOBBY[i - 1], LOBBY[i], 0, 14, { n: 3, m: 3, pw: .3, bh: .6, by: .35, share: .8, far: 'strips', fm: 1, ends: [.12, .12], cap: 1.2 });
    k.wall('stone', [-20.5, 8.6], [-20.5, 3.2], 0, 14); k.wall('stone', [-20.5, 3.2], [-26.4, 3.1], 0, 14); k.flat('roof', outward([...LOBBY, [26.8, 3.3], [-4.4, 3.3], [-12.1, 3.3], [-12.1, 8.6], [-20.5, 8.6], [-20.5, 3.2]]), 14);
    k.block('metal', [20.5, 5.4, -12.2], [11, .6, 6.8], { skip: '' }); k.lathe('stone', 24, -14.4, [[.75, 0], [.6, 5.1]], near ? 12 : 6);

    // ---- Podium behind, link and winter garden: a glass box inside a tall steel trellis.
    S(39.5, 34.4, -65.5, 0, 18.6, { m: 4 }); W(-65.5, 39.5, 19.5, 0, 18.6, { m: 4 }); N(19.5, -65.5, -60.4, 0, 18.6, { m: 4, ...end(O, 0) }); E(34.4, 36.5, 39.5, 0, 18.6, { m: 4, ...end(0, O) }); N(19.3, -38.9, -30.4, 10.2, 18.6, { m: 2, ...end(0, 0) });
    roof(-65.5, -38.9, 33, 39.5, 18.6); roof(-65.5, -60.4, 19.5, 33, 18.6); roof(-38.9, -30.4, 19.3, 39.5, 18.6); roof(-30.4, -3.5, 33.5, 39.5, 18.6); roof(-3.5, 34.4, 36.5, 39.5, 18.6);
    frame(k, sail, [-38.9, 8.6], [-30.4, 8.6], 0, 10.2, { n: 3, m: 2, pw: .3, bh: .8, ends: [0, 0], far: 'strips', fm: 1 }); roof(-38.9, -30.4, 8.6, 19.3, 10.2);
    const [x0, x1, z0, z1, H] = [-60.4, -38.9, 2.9, 33, 23.8], cage = { m: 5, pw: .32, bh: .34, by: .75, share: .8, cap: .8, far: 'cells', fn: 1, fm: 1 }, g = { glass: 'glass', pier: 'lattice' };
    frame(k, g, [x0, z0], [x1, z0], 0, H, { ...cage, n: near ? 6 : 4 }); frame(k, g, [x0, z1], [x0, z0], 0, H, { ...cage, n: near ? 8 : 5 }); frame(k, g, [x1, z0], [x1, z1], 0, H, { ...cage, n: near ? 8 : 5 }); frame(k, g, [x1, z1], [x0, z1], 18.6, H, { ...cage, m: 1, n: near ? 6 : 4 });
    for (let i = 0; i <= 4; i++) k.block('lattice', [x0 + i * (x1 - x0) / 4, H + 1, z0 - .5], [.45, 2.2, .45], { skip: '' }); for (let i = 1; i <= 6; i++) for (const x of [x0 - .5, x1 + .5]) k.block('lattice', [x, H + 1, z0 + i * (z1 - z0) / 6], [.45, 2.2, .45], { skip: '' });
    if (near) { k.flat('lattice', rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), H); for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { const w = (x1 - x0 - 1) / 4, d = (z1 - z0 - 1) / 6; k.spire('glass', rect(w - .5, d - .5, x0 + .5 + (i + .5) * w, z0 + .5 + (j + .5) * d), H + .12, H + 1.5); } } else roof(x0, x1, z0, z1, H, 'glass');
    k.block('metal', [-63.8, 5.6, 13.6], [6.8, .5, 9.2], { skip: '' }); for (const z of [9.6, 17.6]) k.block('metal', [-66.6, 2.7, z], [.4, 5.4, .4], { skip: 'bt' });
    // Low granite plinth of the forecourt.
    k.prism('base', rect(38, 7, 2, -12.6), 0, .8, { cap: 'base' });
  });
  return k.finish();
}
