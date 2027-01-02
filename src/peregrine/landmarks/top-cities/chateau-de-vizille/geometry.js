// Château de Vizille: two wings meeting at a domed square tower, the tall pavilion and the round tower at their ends,
// the crossed outside staircases down to the park, and the long arcaded gallery that carries the court of honour.
import { masonry, rect, circle, outward, bays, offset } from './chateau-de-vizille-parts.js';
import { PALETTES, SPEC } from './config.js';

const deg = Math.PI / 180;
// Local frames, each on its own mapped bearing: west wing, north wing, great pavilion, gallery, stairs.
const WEST = { x: 0, z: -78, r: 22 * deg }, NORTH = { x: 0, z: -78, r: 24.5 * deg }, PAV = { x: 24, z: -78, r: 26.5 * deg }, GALLERY = { x: 42, z: -108, r: -59.6 * deg }, STAIR = { x: 8, z: -66, r: -28.5 * deg };
const world = (f, [x, z]) => [f.x + x * Math.cos(f.r) - z * Math.sin(f.r), f.z + x * Math.sin(f.r) + z * Math.cos(f.r)];
const EAVE = 26.6, TERRACE = 16.1, LANDING = 8.3, SIDE = 6.6, MIDDLE = 4.2;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { brick: 'stone', paving: 'stone' } }), { near } = k;
  /** +X runs along the wall from the viewer's left, +Z towards the viewer; the wall is z = 0. */
  const facing = (a, c, fn) => k.within({ x: c[0], z: c[1], r: Math.atan2(a[1] - c[1], a[0] - c[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const win = (u, y0, y1, w = 1.5) => ({ u, w, y0, y1, depth: .32, mull: near ? 1 : 0, bar: .06 });
  const FLOORS = [[10.4, 13.9], [17, 20.1], [22.1, 24.7]];
  const stack = (us, floors = FLOORS, w) => us.flatMap((u) => floors.map(([a, b]) => win(u, a, b, w)));
  /** Wall with rusticated window surrounds. */
  const face = (a, c, y0, y1, list, mat = 'stone') => { k.wall(mat, a, c, y0, y1, list, { left: true, side: 'trim' }); if (near) k.surround('trim', a, c, list.filter((o) => o.w > 1 && !o.arch), .34, .2, { left: true, jambs: true }); };
  /** Long and short quoins up the corners of a ring. */
  const quoins = (ring, y0, y1, only) => { if (near) outward(ring).forEach(([x, z], i) => { if (only && !only.includes(i)) return; const n = Math.floor((y1 - y0) / 1.1); for (let j = 0; j < n; j++) { const l = j % 2 ? 1.5 : 1, w = 2.5 - l, cx = ring.reduce((s, p) => s + p[0], 0) / ring.length, cz = ring.reduce((s, p) => s + p[1], 0) / ring.length; k.block('trim', [x - Math.sign(x - cx) * (l / 2 - .15), y0 + .55 + j * 1.1, z - Math.sign(z - cz) * (w / 2 - .15)], [l, .82, w], { skip: 'bt' }); } }); };
  const strings = (ring, ys) => { if (near) for (const y of ys) k.band('trim', ring, y, y + .3, .24); };
  const cornice = (ring, y) => k.band('trim', ring, y - .5, y + .05, near ? .5 : .55, { under: true });

  /** Stone dormer on the cornice, centre u on a wall: one or two windows under a pediment (pointed, or round when `round`). */
  const dormer = (u, y, n = 1, round = false, back = 2.6) => k.within({ x: u, z: -.1 }, () => {
    const w = n > 1 ? 4.9 : 2.5, X = w / 2, y1 = y + 2.75, top = y1 + .3, rise = n > 1 ? 1.45 : .95, m = round ? (near ? 6 : 4) : 2;
    k.wall('stone', [X, 0], [-X, 0], y, y1, (n > 1 ? [X - 1.1, X + 1.1] : [X]).map((q) => win(q, y + .35, y + 2.35, 1.25)), { side: 'trim' });
    for (const s of [-1, 1]) k.quad('stone', [s * X, y, 0], [s * X, y1, 0], [s * X, y1, -back], [s * X, y, -back], [s, 0, 0]);
    if (near) { for (const s of [-1, 1]) k.block('trim', [s * (X - .25), y + 1.37, .08], [.5, 2.7, .3], { skip: 'nbt' }); k.block('trim', [0, y1 + .14, -.05], [w + .7, .32, .7], { skip: 'n' }); }
    const e = X + .35, at = (i, z) => (round ? [-Math.cos(i / m * Math.PI) * e, top + Math.sin(i / m * Math.PI) * rise, z] : [[-e, top, z], [0, top + rise, z], [e, top, z]][i]);
    k.poly('trim', Array.from({ length: m + 1 }, (_, i) => at(i, .3)), [0, 0, 1]);
    for (let i = 0; i < m; i++) { const [p, q] = [at(i, .3), at(i + 1, .3)], h = [p[1] - q[1], q[0] - p[0], 0]; k.quad('slate', p, q, at(i + 1, -back - 1.4), at(i, -back - 1.4), h); }
    k.quad('trim', [-e, top, .3], [e, top, .3], [e, top, -back], [-e, top, -back], [0, -1, 0]);
  });
  const chimney = (x, z, y0, y1, w = 1.1, d = 2) => { k.block('brick', [x, (y0 + y1) / 2 - .3, z], [w, y1 - y0 - .6, d], { skip: 'bt' }); k.block('trim', [x, y1 - .3, z], [w + .5, .6, d + .5], { skip: '' }); };
  const finial = (x, z, y0, y1) => k.lathe('slate', x, z, near ? [[.2, y0], [.28, y0 + .4], [.08, y0 + .8], [0, y1]] : [[.2, y0], [0, y1]], near ? 6 : 3);

  /** Stone balustrade along a path of [x, y, z] points (its floor line). */
  const rail = (path) => { for (let i = 0; i < path.length - 1; i++) {
    const [a, c] = [path[i], path[i + 1]], L = Math.hypot(c[0] - a[0], c[2] - a[2]), rise = c[1] - a[1];
    k.within({ x: a[0], y: a[1], z: a[2], r: Math.atan2(c[2] - a[2], c[0] - a[0]) }, () => {
      const beam = (y0, y1, w) => { for (const s of [-1, 1]) k.quad('trim', [0, y0, s * w], [L, y0 + rise, s * w], [L, y1 + rise, s * w], [0, y1, s * w], [0, 0, s]); k.quad('trim', [0, y1, -w], [L, y1 + rise, -w], [L, y1 + rise, w], [0, y1, w], [0, 1, 0]); if (near && y0 > .3) k.quad('trim', [0, y0, -w], [L, y0 + rise, -w], [L, y0 + rise, w], [0, y0, w], [0, -1, 0]); };
      if (!near) { beam(0, 1, .16); return; }
      beam(.86, 1.06, .17); beam(-.06, .16, .17); const n = Math.max(1, Math.round(L / .52)); for (let j = 0; j < n; j++) { const x = (j + .5) * L / n; k.block('trim', [x, .5 + rise * x / L, 0], [.17, .76, .17], { skip: 'bt' }); }
      for (const x of [0, L]) k.block('trim', [x, .56 + rise * x / L, 0], [.44, 1.24, .44]);
    }); } };

  // ---- North wing, between the court of honour and the park: ridge at 34.9 m.
  k.within(NORTH, () => {
    const W = 35.6, D = 10.7, C = [-.2, -14], ring = rect(W, D, ...C), [nw, ne, se, sw] = ring;
    face(nw, ne, 0, EAVE, stack([3.4, 8.1, 14.9, 17.2, 24.9, 29.6].map((u) => u + .3)).concat([21.2, 11.6].map((u) => ({ u, w: 1, y0: 17.8, y1: 18.8, arch: .5, depth: .3 }))));
    face(sw, nw, 0, EAVE, stack([2.4, 5.4, 8.3], undefined, 1)); face(se, sw, TERRACE, EAVE, stack([21.5, 25.9, 30.6], FLOORS.slice(1)));
    cornice(ring, EAVE); strings([nw, ne, se, sw], [15.4, 21]);
    k.roof('slate', W + .9, D + .9, EAVE + .05, 8.3, { x: C[0], z: C[1], hipW: 6, gable: 'slate' });
    facing(nw, ne, (L) => { [[3.7, 1, 0], [8.4, 1, 0], [16.35, 2, 1], [25.2, 1, 0], [29.9, 1, 1]].forEach(([u, n, r]) => dormer(u, EAVE, n, !!r)); }); facing(se, sw, () => { for (const u of [25.9, 30.6]) dormer(u, EAVE); });
    for (const [x, y] of [[-10, 37.6], [-1.6, 37.4], [15.6, 37.2]]) chimney(x, -14, 31, y, 1.2, 2.4);
  });
  // ---- West wing and the south-west pavilion.
  k.within(WEST, () => {
    const west = rect(12.4, 27, -8.1, .5), [wnw, wne, wse, wsw] = west, we = 25.9;
    face(wne, wse, TERRACE, we, stack([1.9, 5.2, 11.4], [[17, 20], [21.6, 24]])); face(wsw, wnw, TERRACE, we, stack([4.4, 8.6, 12.8, 17, 21.2], [[17, 19.6], [21.6, 24]], 1.3));
    k.within({ x: -8.1, z: .5, r: 90 * deg }, () => k.roof('slate', 27, 13.2, we, 7.9)); k.band('trim', west, we - .5, we + .05, near ? .4 : .5);
    facing(wne, wse, () => { for (const u of [5.2, 11.4]) dormer(u, we); }); facing(wsw, wnw, () => { for (const u of [4.4, 12.8, 21.2]) dormer(u, we); });
    chimney(-8, 5.5, 30, 36.4, 2.2, 1.2); chimney(-7.6, 15.4, 30, 37.1, 2.2, 1.2);
    const sw = rect(19.6, 10.8, -11.6, 18), [a, b, c, d] = sw;
    face(a, b, 0, EAVE, stack([14.4, 17.6], FLOORS.slice(1), 1.2)); face(c, d, 0, EAVE, stack([3.2, 8.4, 13.6], [[11.8, 14.6], [17, 20], [22, 24.4]])); face(d, a, 0, EAVE, stack([3, 7.8], [[10.4, 13.6], [17, 20], [22, 24.4]]));
    cornice(sw, EAVE); strings(sw, [15.4, 21]); quoins(sw, 10.6, 26, [0, 3]); k.wall('stone', b, c, 0, EAVE);
    k.roof('slate', 20.5, 11.7, EAVE + .05, 8.4, { x: -11.6, z: 18, hipW: 5.4, hipE: 5 });
    facing(c, d, () => { for (const u of [3.8, 8.4, 13.6]) dormer(u, EAVE); }); facing(d, a, () => dormer(5.4, EAVE, 2)); facing(a, b, () => dormer(3, EAVE));
    chimney(-16, 16.6, 31, 36.9, 1.2, 2.2);
    // Flat-roofed range on the street and the narrow wall that ties the small tower to the wing.
    const low = rect(6.6, 17.4, -17.4, 4), [l0, , l2, l3] = low; k.wall('stone', l0, [l0[0] + 6.6, l0[1]], 0, TERRACE); face(l3, l0, 0, TERRACE, stack([2.6, 6.7, 10.8, 14.9], [[5.6, 7.6], [11, 13.6]], 1.3)); k.wall('stone', l2, l3, 0, TERRACE); k.flat('paving', low, TERRACE); k.band('trim', low, TERRACE - .5, TERRACE + .1, .25);
    if (near) k.block('trim', [-17.4, TERRACE + .5, 4], [4, .8, 11]);
    const tie = rect(7, 4.4, -17.6, -6.5); k.walls('brick', tie, 0, 24.4, (i, L) => (i === 0 ? [{ u: L / 2 + .6, w: 2.8, y0: 8.9, y1: 13, arch: true, depth: .8, side: 'trim' }, win(L / 2 + 1, 18, 19.4, .8)] : i === 2 ? [win(L / 2, 18, 19.4, .8)] : [])); k.roof('slate', 7.6, 5.2, 24.4, 2.6, { x: -17.6, z: -6.5 });
    // Round towers.
    const drum = (x, z, r, y0, eave, tip, n, wins, courses) => {
      const ring = outward(circle(r, n, x, z, Math.PI / n)); k.walls('stone', ring, y0, eave, (i, L) => wins(i).map(([lo, hi]) => ({ u: L / 2, w: Math.min(L - .3, 1.15), y0: lo, y1: hi, depth: .3, side: 'trim' })));
      if (near) for (const y of courses) k.band('trim', ring, y, y + .28, .22);
      k.band('trim', ring, eave - .3, eave + .3, .5, { under: true }); k.lathe('slate', x, z, [[r + .7, eave + .25], [r * .72, eave + 2.9], [0, tip]], n); finial(x, z, tip - .4, tip + 2.2);
    };
    const nS = near ? 20 : 12, side = (i, list) => list.includes(i);
    drum(1.5, 20.5, 4.3, 9.4, 31.4, 42.6, nS, (i) => { const t = (i + 1) / nS * 360, tall = [[11.4, 13.4], [16.4, 18.6], [20.6, 22.8], [24.6, 26.8]]; /* sides are numbered from +X towards +Z or back; test by angle */ return side(i, near ? [1, 4, 9, 18] : [0, 2, 5, 11]) ? (i % 2 ? tall : tall.map(([a2, b2]) => [a2 - 1.6, b2 - 1.9]).slice(1)).concat([[28.6, 29.8]]) : []; }, [13.9, 18.9, 23, 27.2]);
    k.lathe('stone', 1.5, 20.5, [[5.5, 0], [4.7, 5.4], [4.35, 9.4]], nS, { from: Math.PI / nS }); k.band('trim', circle(4.3, nS, 1.5, 20.5, Math.PI / nS), 9.3, 9.7, .22);
    drum(-23.2, -6.3, 3.05, 0, 24.3, 31.2, near ? 16 : 10, (i) => (i % 5 === 1 ? [[13, 14.4], [18.4, 19.8], [22, 23.2]] : []), [12, 16.6, 21.2]);
    // Bastion at the foot of the pavilion: battered walls, a walk at 10.5 m, a low parapet.
    const top = [[-21.2, 22.6], [-21.4, 23.4], [-21, 25.8], [-17.4, 28.2], [-13.6, 28.4], [-4.6, 26], [-2.4, 24.2], [-2.4, 23.4]], foot = [[-21.2, 22.6], [-22.6, 23.4], [-22.1, 26.5], [-17.8, 29.4], [-13.3, 29.6], [-4.2, 27.2], [-1.6, 25.2], [-1.6, 23.4]];
    for (let i = 0; i < top.length - 1; i++) { const [p, q, e, f] = [foot[i], foot[i + 1], top[i + 1], top[i]], h = [-(q[1] - p[1]), .1, q[0] - p[0]]; k.quad('stone', [p[0], 0, p[1]], [q[0], 0, q[1]], [e[0], 11.3, e[1]], [f[0], 11.3, f[1]], h); }
    k.flat('paving', top, 10.5); for (let i = 0; i < top.length - 1; i++) { const p = top[i], q = top[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => k.block('trim', [L / 2, 10.98, -.2], [L, .7, .4], { skip: 'sb' })); }

    // ---- Square tower at the angle: cloister dome on flared eaves, open lantern.
    const cx = -5.3, cz = -6.2, sq = (h) => rect(2 * h, 2 * h, cx, cz), tower = sq(3.95);
    k.walls('stone', tower, 24, 34.5, (i, L) => [-1.5, 1.5].flatMap((e) => [[28.6, 30.2], [32, 33.2]].map(([p, q]) => ({ u: L / 2 + e, w: .85, y0: p, y1: q, depth: .3, side: 'trim' }))));
    k.walls('stone', tower, TERRACE, 24, (i, L) => (i === 1 || i === 2 ? [-1.5, 1.5].flatMap((e) => [[17.2, 18.8], [21, 22.6]].map(([p, q]) => ({ u: L / 2 + e, w: .85, y0: p, y1: q, depth: .3, side: 'trim' }))) : []));
    strings(tower, [20, 24, 27.8, 31.2]); k.band('trim', tower, 34, 34.5, .55, { under: true });
    const shell = near ? [[4.95, 34.45], [4.4, 35.2], [4.15, 36.2], [3.75, 37.6], [3.1, 39], [2.2, 40.3], [1.25, 41.2]] : [[4.95, 34.45], [4.2, 36.2], [3.1, 39], [1.25, 41.2]];
    for (let i = 0; i < shell.length - 1; i++) { const lo = sq(shell[i][0]), hi = sq(shell[i + 1][0]); lo.forEach((p, j) => { const q = lo[(j + 1) % 4], e = hi[(j + 1) % 4], f = hi[j]; k.quad('slate', [p[0], shell[i][1], p[1]], [q[0], shell[i][1], q[1]], [e[0], shell[i + 1][1], e[1]], [f[0], shell[i + 1][1], f[1]], [q[1] - p[1], 1.5, p[0] - q[0]]); }); }
    k.prism('trim', circle(1.4, 8, cx, cz), 41, 41.7); const posts = near ? 8 : 4; for (let i = 0; i < posts; i++) { const t = (i + .5) / posts * Math.PI * 2; k.block('trim', [cx + Math.cos(t) * 1.05, 42.65, cz + Math.sin(t) * 1.05], [near ? .28 : .45, 1.9, near ? .28 : .45], { skip: 'bt', r: t }); }
    k.prism('trim', circle(1.4, 8, cx, cz), 43.6, 43.95, { bottom: true }); k.lathe('slate', cx, cz, [[1.5, 43.95], [1.15, 44.5], [.4, 45.1], [.12, 45.3], [0, 46.6]], 8);
  });

  // ---- Great pavilion at the end of the north wing: five storeys over the park.
  k.within(PAV, () => {
    const ring = rect(11.4, 19.6, -1.35, -2.2), [nw, ne, se, sw] = ring, tall = [[11, 14.4], [17, 20.2], [22, 24.6]], thirds = [3.6, 9.8, 16];
    face(nw, ne, 0, EAVE, stack([4.3, 7.1], tall)); face(sw, nw, 0, EAVE, []);
    face(ne, se, 0, EAVE, [...stack(thirds, tall), ...thirds.map((u) => win(u, 6.6, 8, 1.1)), { u: 9.8, w: 2.7, y0: 0, y1: 4.5, arch: true, depth: .9, side: 'trim', keepDepth: true }]);
    face(se, sw, 0, EAVE, [...stack([4.1, 7.3], tall), { u: 3, w: 1, y0: 7, y1: 8.8, arch: true, depth: .3, side: 'trim' }]);
    cornice(ring, EAVE); strings(ring, [15.3, 20.9]); k.band('trim', ring, 9.3, 9.7, near ? .24 : .5); if (near) k.band('trim', ring, 5.2, 5.5, .2);
    quoins(ring, 9.8, 26, [1, 2, 3]);
    k.within({ x: -1.35, z: -2.2, r: 90 * deg }, () => k.roof('slate', 20.5, 12.3, EAVE + .05, 8, { hipW: 6.6, hipE: 6 })); // +X points south
    facing(ne, se, () => thirds.forEach((u) => dormer(u, EAVE))); facing(se, sw, () => dormer(5.7, EAVE, 2)); facing(nw, ne, () => dormer(5.7, EAVE, 2));
    for (const z of [-5.2, 1]) chimney(1.7, z, 28, 34, 1, 1.4); chimney(-1.4, -6.3, 32, 36.9, 1.8, 1.1); finial(-1.35, 1.6, 34.3, 36.6); finial(-1.35, -5.4, 34.3, 36.6);
  });
  // ---- Gallery under the court of honour: arches towards the park, parapet along the terrace.
  k.within(GALLERY, () => {
    const ring = [[-25.5, -8], [27.4, -8], [27.4, 3.2], [-25.5, 3.2]], [a, b, c, d] = ring, L = 52.9, arch = [5.4, 15.4, 25.4, 33.6, 42.6].map((u) => ({ u, w: 2.9, y0: 0, y1: 4.7, arch: true, depth: .9, side: 'trim', keepDepth: true }));
    k.wall('stone', c, d, 0, 9.1, arch, { left: true }); k.wall('stone', b, c, 0, 9.1); k.wall('stone', a, b, 0, 9.1); k.flat('paving', ring, 9.1);
    facing(c, d, () => { k.block('trim', [L / 2, 8.75, .3], [L, .5, .6], { skip: 'nwe' }); k.block('trim', [L / 2, 9.62, -.2], [L, 1.05, .4], { skip: 'b' }); if (near) { k.block('trim', [L / 2, 6, .11], [L, .3, .22], { skip: 'nwe' }); for (const o of arch) for (const s of [-1, 1]) k.block('trim', [o.u + s * 1.9, 3, .14], [.6, 6, .28], { skip: 'nbt' }); for (let u = 2.2; u < L; u += 5.4) k.block('trim', [u, 10.35, -.2], [.5, .5, .5]); } });
    k.block('trim', [27.2, 9.62, -2.4], [.4, 1.05, 10.6], { skip: 'b' });
  });

  // ---- Terrace at first-floor level along both wings, on its own front of tall windows.
  const T = [world(WEST, [.95, 16.8]), world(WEST, [.95, -.6]), world(NORTH, [4.6, -3.7]), world(NORTH, [17.6, -3.7])], back = [world(NORTH, [17.6, -9.2]), world(NORTH, [-1, -9.2]), world(WEST, [-3, -5]), world(WEST, [-3, 16.8])];
  const front = [[0, 1, 3], [1, 2, 1], [2, 3, 3]]; // edges seen from the park, right to left as the kit walks them
  for (const [i, j, n] of front) { const a = T[j], c = T[i], L = Math.hypot(a[0] - c[0], a[1] - c[1]), list = n > 1 ? bays(n, 1, L - 1, { w: 1.7, y0: 10.6, y1: 14.4, depth: .32, mull: near ? 1 : 0, bar: .07, side: 'trim' }) : [{ u: L / 2, w: 2, y0: LANDING, y1: 12.4, depth: .5, glass: 'wood', keepDepth: true, side: 'trim' }];
    face(a, c, LANDING - .4, TERRACE, list); facing(a, c, () => { k.block('trim', [L / 2, TERRACE - .24, .26], [L + .2, .4, .52], { skip: 'n' }); if (n < 2 && near) for (const s of [-1.5, 1.5]) k.block('trim', [L / 2 + s, 11.9, .18], [.7, 7.4, .36], { skip: 'nb' }); }); }
  k.flat('paving', [...T, ...back], TERRACE); rail(T.map(([x, z]) => [x, TERRACE, z]).map((p, i) => (i === 3 ? [p[0] - .2, p[1], p[2]] : p)));

  // ---- Outside stairs: three pairs of flights crossing in front of the wings.
  k.within(STAIR, () => {
    const L0 = -1.8, L1 = 3, steps = near ? 14 : 1;
    /** One flight from (x0, y0) to (x1, y1), its open side at z1 closed down to `foot`. */
    const flight = (x0, y0, x1, y1, z0, z1, foot) => {
      const s = Math.sign(x1 - x0), run = (x1 - x0) / steps, rise = (y1 - y0) / steps;
      if (near) for (let i = 0; i < steps; i++) { const xa = x0 + i * run, y = y0 + (i + 1) * rise; k.quad('paving', [xa, y, z0], [xa + run, y, z0], [xa + run, y, z1], [xa, y, z1], [0, 1, 0]); k.quad('trim', [xa, y - rise, z0], [xa, y, z0], [xa, y, z1], [xa, y - rise, z1], [-s, 0, 0]); k.quad('stone', [xa, foot, z1], [xa + run, foot, z1], [xa + run, y, z1], [xa, y, z1], [0, 0, 1]); }
      else { k.quad('paving', [x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1], [0, 1, 0]); k.quad('stone', [x0, foot, z1], [x1, foot, z1], [x1, y1, z1], [x0, y0, z1], [0, 0, 1]); }
    };
    const deck = (x0, x1, y, z0, z1) => k.quad('paving', [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], [0, 1, 0]);
    const niche = (y0, y1, z, lo) => { k.wall('stone', [L1, z], [L0, z], y0, y1, [{ u: 2.4, w: 2.8, y0: lo, y1: y1 - .55, arch: near ? .9 : .8, depth: .5, glass: 'trim', keepDepth: true, side: 'trim' }]); if (near) for (const x of [L0 + .35, L1 - .35]) k.block('trim', [x, (y0 + y1) / 2, z + .1], [.7, y1 - y0, .24], { skip: 'nbt' }); };
    const A0 = -12.8, A1 = 12.8, B0 = -8.6, B1 = 9.4, C0 = -3.2, C1 = 4.4;
    flight(A0, .3, L0, MIDDLE, 1.1, 4.2, 0); flight(A1, .3, L1, MIDDLE, 1.1, 4.2, 0); deck(L0, L1, MIDDLE, -1.9, 4.2); niche(0, MIDDLE, 4.2, .9);
    flight(L0, MIDDLE, B0, SIDE, -1.9, 1.1, 0); flight(L1, MIDDLE, B1, SIDE, -1.9, 1.1, 0);
    deck(-14.5, B0, SIDE, -6, 1.1); deck(B1, 13, SIDE, -6, 1.1); k.quad('stone', [-14.5, 0, 1.1], [B0, 0, 1.1], [B0, SIDE, 1.1], [-14.5, SIDE, 1.1], [0, 0, 1]); k.quad('stone', [B1, 0, 1.1], [13, 0, 1.1], [13, SIDE, 1.1], [B1, SIDE, 1.1], [0, 0, 1]);
    flight(B0, SIDE, C0, LANDING, -4.8, -1.9, MIDDLE); flight(B1, SIDE, C1, LANDING, -4.8, -1.9, MIDDLE);
    k.quad('stone', [C0, MIDDLE, -1.9], [L0, MIDDLE, -1.9], [L0, LANDING, -1.9], [C0, LANDING, -1.9], [0, 0, 1]); k.quad('stone', [L1, MIDDLE, -1.9], [C1, MIDDLE, -1.9], [C1, LANDING, -1.9], [L1, LANDING, -1.9], [0, 0, 1]); niche(MIDDLE, LANDING, -1.9, 4.9);
    deck(C0, C1, LANDING, -4.8, -1.9); k.flat('paving', [[-14, -4.8], [12.5, -4.8], [9.5, -9.5], [1, -16], [-12.5, -7]], LANDING);
    k.quad('stone', [-13.5, 6, -4.8], [C0, 6, -4.8], [C0, LANDING, -4.8], [-13.5, LANDING, -4.8], [0, 0, 1]); k.quad('stone', [C1, 6, -4.8], [12.4, 6, -4.8], [12.4, LANDING, -4.8], [C1, LANDING, -4.8], [0, 0, 1]);
    rail([[A0, .3, 4.17], [L0, MIDDLE, 4.17], [L1, MIDDLE, 4.17], [A1, .3, 4.17]]);
    rail([[L0, MIDDLE, 1.07], [B0, SIDE, 1.07], [-13.4, SIDE, 1.07]]); rail([[L1, MIDDLE, 1.07], [B1, SIDE, 1.07], [12.5, SIDE, 1.07]]);
    rail([[B0, SIDE, -1.93], [C0, LANDING, -1.93], [C1, LANDING, -1.93], [B1, SIDE, -1.93]]);
    rail([[-11.8, LANDING, -4.83], [C0, LANDING, -4.83]]); rail([[C1, LANDING, -4.83], [11.8, LANDING, -4.83]]);
    if (near) for (const [x, z] of [[-14.2, 4.6], [14.2, 4.7]]) { k.block('trim', [x, 1, z], [2.6, 2, 1.6]); k.block('trim', [x, 2.3, z], [1.9, .6, .8]); }
  });
  return k.finish();
}
