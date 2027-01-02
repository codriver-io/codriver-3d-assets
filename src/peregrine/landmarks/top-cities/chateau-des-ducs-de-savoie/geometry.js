// Château des ducs de Savoie: the prefecture wings round the court of honour, the half-round tower, the Sainte-Chapelle with
// its baroque front, Gothic apse and bell tower, the fortified gatehouse, and the Archives and Treasury towers.
import { masonry, rect, outward, offset, bays } from './chateau-des-ducs-de-savoie-parts.js';
import { PALETTES, SPEC } from './config.js';

const deg = Math.PI / 180, len = (a, c) => Math.hypot(c[0] - a[0], c[1] - a[1]);
// Local frames, each on its own mapped bearing: palace wings, chapel (+X towards the apse), gatehouse, Archives tower.
const PALACE = { x: 0, z: 0, r: 11.8 * deg }, CHAPEL = { x: 26, z: -59, r: -52 * deg }, GATE = { x: 70, z: -36, r: 44.7 * deg }, ARCHIVES = { x: 70, z: 9.5, r: -42.4 * deg };
const world = (f, [x, z]) => [f.x + x * Math.cos(f.r) - z * Math.sin(f.r), f.z + x * Math.sin(f.r) + z * Math.cos(f.r)];
const EAVE = 16.9, GARDEN = 2.7;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'white', render: 'stone', zinc: 'white', shutter: 'white' } }), { near } = k;
  /** +X runs along the wall from the viewer's left, +Z towards the viewer; the wall is z = 0. */
  const facing = (a, c, fn) => k.within({ x: c[0], z: c[1], r: Math.atan2(a[1] - c[1], a[0] - c[0]) }, () => fn(len(a, c)));
  const win = (u, y0, y1, w = 1.3, more = {}) => ({ u, w, y0, y1, depth: .3, mull: near ? 1 : 0, bar: .05, side: 'trim', ...more });
  const stack = (us, floors, w) => us.flatMap((u) => floors.map(([a, b]) => win(u, a, b, w)));
  const spread = (n, L, m = 0) => Array.from({ length: n }, (_, i) => m + (i + .5) * (L - 2 * m) / n);
  const line = (mat, a, c, y0, y1, by) => facing(a, c, (L) => k.block(mat, [L / 2, (y0 + y1) / 2, by / 2], [L, y1 - y0, by], { skip: near ? 'n' : 'nwe' }));

  /** Hipped roof over any convex ring: ridge from P to Q at y1. `skip` drops sides that stand against something. */
  const hip = (ring, y0, P, Q, y1, by = .8, skip = []) => { const r = offset(outward(ring), by), near2 = (p) => (len(p, P) <= len(p, Q) ? P : Q); r.forEach((p, i) => { if (skip.includes(i)) return; const q = r[(i + 1) % r.length], a = near2(p), b = near2(q), h = [q[1] - p[1], 3, p[0] - q[0]]; if (a === b) k.poly('slate', [[p[0], y0, p[1]], [q[0], y0, q[1]], [a[0], y1, a[1]]], h); else k.quad('slate', [p[0], y0, p[1]], [q[0], y0, q[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], h); }); };
  const eaves = (ring, y, by = .8) => k.band('slate', ring, y - .3, y + .02, by, { under: true });
  const chimney = (x, z, y0, y1, w = .8, d = 1.5, mat = 'orange') => { k.block(mat, [x, (y0 + y1) / 2, z], [w, y1 - y0, d], { skip: 'bt' }); k.block(mat, [x, y1 + .15, z], [w + .4, .3, d + .4], { skip: '' }); };
  const finial = (x, z, y0, y1, r = .2) => k.lathe('slate', x, z, near ? [[r, y0], [r * 1.4, y0 + .4], [r * .45, y0 + .8], [0, y1]] : [[r, y0], [0, y1]], near ? 6 : 3);
  /** Polygon in the wall plane, pushed out from z0 to z1; its back is left open. */
  const extrude = (mat, pts, z0, z1, { back = false } = {}) => { k.poly(mat, pts.map(([x, y]) => [x, y, z1]), [0, 0, 1]); if (back) k.poly(mat, pts.map(([x, y]) => [x, y, z0]), [0, 0, -1]); const area = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0), t = area > 0 ? 1 : -1; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; k.quad(mat, [p[0], p[1], z0], [q[0], q[1], z0], [q[0], q[1], z1], [p[0], p[1], z1], [(q[1] - p[1]) * t, (p[0] - q[0]) * t, 0]); }); };
  /** Triangular pediment: field at z, raking mouldings `by` proud and `th` thick. */
  const pediment = (mat, x, w, y, h, z, by, th, field = mat) => k.within({ x, z }, () => {
    const X = w / 2, s = th * Math.hypot(X, h) / X, ix = X * (1 - s / h);
    k.poly(field, [[-X, y, 0], [X, y, 0], [0, y + h, 0]], [0, 0, 1]);
    for (const e of [-1, 1]) { k.quad(mat, [e * X, y, by], [0, y + h, by], [0, y + h - s, by], [e * ix, y, by], [0, 0, 1]); k.quad(mat, [e * X, y, 0], [0, y + h, 0], [0, y + h, by], [e * X, y, by], [e * h, X, 0]); if (near) k.quad(mat, [e * ix, y, 0], [0, y + h - s, 0], [0, y + h - s, by], [e * ix, y, by], [-e * h, -X, 0]); }
    k.quad(mat, [-X, y, 0], [X, y, 0], [X, y, by], [-X, y, by], [0, -1, 0]);
  });
  /** Stone balustrade along a path of [x, y, z] points. */
  const rail = (path, mat = 'trim', pitch = .55, tall = 1.05) => { for (let i = 0; i < path.length - 1; i++) { const [a, c] = [path[i], path[i + 1]], L = Math.hypot(c[0] - a[0], c[2] - a[2]); k.within({ x: a[0], y: a[1], z: a[2], r: Math.atan2(c[2] - a[2], c[0] - a[0]) }, () => {
    if (!near) { k.block(mat, [L / 2, tall / 2, 0], [L, tall, .3], { skip: 'bwe' }); return; }
    k.block(mat, [L / 2, tall - .1, 0], [L, .2, .34], { skip: 'we' }); k.block(mat, [L / 2, .08, 0], [L, .16, .34], { skip: 'bwe' }); const n = Math.max(1, Math.round(L / pitch)); for (let j = 0; j < n; j++) k.block(mat, [(j + .5) * L / n, tall / 2, 0], [.16, tall - .32, .16], { skip: 'bt' }); k.block(mat, [0, tall / 2 + .06, 0], [.46, tall + .12, .46]); }); } };

  // ---- Palace wings (prefecture and departmental council): grey ground floor, ochre upper floors, white shutters.
  const FLOORS = [[1.2, 3.5], [5.7, 8.5], [10.4, 12.8], [14.2, 15.3]], BAND = 4.9;
  const classic = (a, c, us, { top = EAVE - .3, floors = FLOORS, shut = true } = {}) => {
    const list = stack(us, floors); k.wall('stone', a, c, 0, BAND, list.filter((o) => o.y1 < BAND), { left: true }); k.wall('ochre', a, c, BAND, top, list.filter((o) => o.y0 > BAND), { left: true });
    line('trim', a, c, BAND - .15, BAND + .2, near ? .24 : .55); if (near) { line('orange', a, c, 9.35, 9.65, .24); facing(a, c, () => { for (const o of list) { if (shut && o.y0 < 14) for (const s of [-1, 1]) k.block('shutter', [o.u + s * (o.w / 2 + .42), (o.y0 + o.y1) / 2, .11], [.66, o.y1 - o.y0 + .1, .22], { skip: 'nbt' }); else k.block('orange', [o.u, o.y0 - .14, .11], [o.w + .5, .22, .22], { skip: 'n' }); } }); }
    line('trim', a, c, top - .5, top + .1, near ? .55 : .6);
  };
  k.within(PALACE, () => {
    const W = -52.6, NW = -54.6, E = -36.1, N = -14.6, S = 3.2, N0 = -42.4, X0 = 40.2, X1 = 50.6, P0 = -10.6, P1 = 6, PN = -16.2;
    // court side
    classic([E, N0], [E, N], [...spread(6, 24.4), 25.4 + 1.4 - .6].map((u) => 27.8 - u).filter((u) => u > .8)); classic([E, N], [P0, N], spread(6, P0 - E)); classic([P1, N], [X0, N], spread(8, X0 - P1)); classic([X0, N], [X0, -34.6], spread(5, 20)); classic([NW, N0], [E, N0], spread(4, E - NW));
    // outer sides
    classic([W, 8], [W, -17], spread(6, 25)); classic([NW, -34], [NW, N0], spread(2, 8.4)); k.wall('ochre', [W, -17], [NW, -17], 0, EAVE - .3); k.wall('ochre', [NW, -17], [NW, -20], 0, EAVE - .3);
    classic([X1, -34.6], [X1, -15.2], spread(5, 19.4), { top: 14 }); classic([X1, -15.2], [X1, S], spread(4, 18.4));
    classic([-45.2, 8], [W, 8], [3.7]); classic([-45.2, S], [-45.2, 8], []); classic([45.6, 8.2], [39, 8.2], [3.3]); classic([45.6, S], [45.6, 8.2], []); classic([39, 8.2], [39, S], []); classic([X1, S], [45.6, S], [2.5]);
    // garden front above the gallery that runs along its foot
    const upper = FLOORS.slice(1).map(([a, b]) => [a + .3, b]);
    classic([39, S], [P1, S], spread(8, 39 - P1), { floors: upper }); classic([P0, S], [-45.2, S], spread(8, P0 + 45.2), { floors: upper });
    for (const [a, c] of [[39, 10], [-14.2, -45.2]]) { const L = a - c, n = 7; k.wall('stone', [a, 5.1], [c, 5.1], 0, 5, bays(n, 0, L, { w: 2.2, y0: .5, y1: 3.9, arch: .7, depth: .4, side: 'trim' })); k.flat('zinc', [[c, S], [a, S], [a, 5.1], [c, 5.1]], 5); line('trim', [a, 5.1], [c, 5.1], 4.55, 5, near ? .3 : .55); }
    // roofs
    const H = 23.1, e = .7, R0 = [-44.5, -5.7], R1 = [42.4, -5.7], RN = [-44.5, -33.6], up = (p, y) => [p[0], y, p[1]], slope = (h, ...p) => k.poly('slate', p.map(([x, z, y = EAVE]) => [x, y, z]), h);
    slope([0, 1, -1], [NW - e, N0 - e], [E + e, N0 - e], [...RN, H]); slope([1, 1, 0], [E + e, N0 - e], [E + e, N - e], [...R0, H], [...RN, H]);
    slope([-1, 1, 0], [NW - e, N0 - e], [NW - e, -26], [-44.5, -26, H], [...RN, H]); slope([-1, 1, 0], [W - e, -26], [W - e, S + e], [...R0, H], [-44.5, -26, H]);
    slope([0, 1, 1], [W - e, S + e], [X1 + e, S + e], [...R1, H], [...R0, H]); slope([1, 1, 0], [X1 + e, S + e], [X1 + e, N - e], [...R1, H]); slope([0, 1, -1], [E + e, N - e], [X1 + e, N - e], [...R1, H], [...R0, H]);
    k.quad('trim', [X1, 14, N - e], [X1, EAVE, N - e], [X0, EAVE, N - e], [X0, 14, N - e], [0, 0, -1]);
    slope([-1, 1, 0], [X0 - e, -34.9, 16.6], [X0 - e, N, 16.6], [44.3, -9.6, 20.6], [44.3, -34.9, 20.6]); slope([1, 1, 0], [X1 + e, -34.9, 14.1], [X1 + e, N, 14.1], [44.3, -9.6, 20.6], [44.3, -34.9, 20.6]);
    k.poly('render', [[X0, 0, -34.6], [X1, 0, -34.6], [X1, 14.3, -34.6], [44.3, 20.4, -34.6], [X0, 16.8, -34.6]], [0, 0, -1]);
    for (const [c, z] of [[-48.9, 8], [42.3, 8.2]]) { const h = 4.4, zi = -.3, y = 19.7; slope([-1, 1, 0], [c - h, z + e], [c - h, S], [c, zi, y], [c, z - 3, y]); slope([1, 1, 0], [c + h, z + e], [c + h, S], [c, zi, y], [c, z - 3, y]); slope([0, 1, 1], [c - h, z + e], [c + h, z + e], [c, z - 3, y]); }
    k.within({ x: 42.3, z: 8.2 }, () => { k.block('ochre', [0, 18.2, -.6], [3, 2.7, 1.2], { skip: 'nb' }); k.poly('glass', Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4) * .7, 18.3 + Math.sin(i * Math.PI / 4) * .7, .13]), [0, 0, 1]); pediment('trim', 0, 3.6, 19.55, 1.1, .02, .4, .25, 'ochre'); });
    for (const u of [-38, -29.5, -21, 14, 21.5, 29, 36.5]) chimney(u, -3.4, 21, 25); for (const w of [-36, -28, -20.5]) chimney(-42, w, 20.6, 24.8, 1.5, .8); chimney(47, -4, 19, 24.4, .8, 1.5);

    // ---- Central pavilion: pilasters, great arched window, pediment, broken roof with a zinc crown; carriage porch below.
    const cx = (P0 + P1) / 2, w = P1 - P0, py = 17.6, arch = { u: w / 2, w: 3.6, y0: 6.4, y1: 14, arch: true, depth: .7, side: 'trim', keepDepth: true, mull: near ? 2 : 0, bar: .06 };
    k.wall('stone', [P0, PN], [P1, PN], 0, BAND, [{ u: w / 2, w: 3, y0: 0, y1: 4, depth: .6, glass: 'wood', keepDepth: true }]); k.wall('ochre', [P0, PN], [P1, PN], BAND, py, [arch, win(1.9, 6.4, 8.8, 1.1), win(w - 1.9, 6.4, 8.8, 1.1)]);
    for (const [a, c] of [[[P1, PN], [P1, N]], [[P0, N], [P0, PN]]]) k.wall('ochre', a, c, 0, py);
    facing([P0, PN], [P1, PN], (L) => {
      for (const u of [.55, L - .55, L / 2 - 4.4, L / 2 + 4.4, L / 2 - 2.9, L / 2 + 2.9]) { k.block('orange', [u, 10.2, .28], [.95, 7.8, .56], { skip: 'nbt' }); k.block('trim', [u, 14.75, .36], [1.3, 1.3, .72], { skip: 'n' }); if (near) k.block('trim', [u, 5.8, .36], [1.25, 1, .72], { skip: 'n' }); }
      k.block('trim', [L / 2, 15.8, .3], [L + .2, .8, .6], { skip: 'n' }); k.block('orange', [L / 2, 16.5, .28], [L, .6, .56], { skip: 'nbt' }); k.block('trim', [L / 2, 17.2, .55], [L + .8, .8, 1.1], { skip: 'n' }); if (near) { k.archivolt('trim', [L, 0], [0, 0], L / 2, 12.2, 1.8, .5, .3); for (const u of [1.9, L - 1.9]) k.block('trim', [u, 11.6, .12], [.8, 3, .24], { skip: 'n' }); for (const u of [L / 2 - 5.2, L / 2 + 5.2]) k.block('trim', [u, 17.95, .5], [.6, .7, .6]); }
      pediment('trim', L / 2, 10.4, py, 2.9, .3, .8, .5); if (near) k.block('trim', [L / 2, 18.7, .4], [1, 1.4, .24], { skip: 'n' }); k.quad('slate', [L / 2 - 5.2, py, .3], [L / 2, py + 2.9, .3], [L / 2, py + 2.9, -4], [L / 2 - 5.2, py, -4], [-1, 1, 0]); k.quad('slate', [L / 2 + 5.2, py, .3], [L / 2, py + 2.9, .3], [L / 2, py + 2.9, -4], [L / 2 + 5.2, py, -4], [1, 1, 0]);
    });
    const lo = [[P0 - .4, PN - .3], [P1 + .4, PN - .3], [P1 + .4, 3.8], [P0 - .4, 3.8]], mid = [[-8.2, -13.2], [3.6, -13.2], [3.6, 1.6], [-8.2, 1.6]], hi = [[-6.4, -11], [1.8, -11], [1.8, .6], [-6.4, .6]];
    k.loft('slate', lo, py, mid, 22.2); k.loft('slate', mid, 22.2, hi, 24.2); k.band('zinc', hi, 24.1, 24.45, .25, { under: true }); k.flat('zinc', hi, 24.3); k.walls('ochre', [[P0, N], [P1, N], [P1, S], [P0, S]], EAVE - .3, py, null, { skip: [0] }); finial(cx, -11, 24.3, 27); finial(cx, .6, 24.3, 27);
    for (const [z, s] of [[-15.1, -1], [2.9, 1]]) for (const u of s < 0 ? [cx - 4.6, cx + 4.6] : [cx]) k.within({ x: u, z, r: s < 0 ? Math.PI : 0 }, () => { k.block('zinc', [0, 20.1, -.7], [1.6, 1.6, 1.6], { skip: 'nb' }); k.poly('glass', Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4) * .5, 20.1 + Math.sin(i * Math.PI / 4) * .5, .23]), [0, 0, 1]); });
    const pc = -2.1, pr = rect(10.4, 5.2, pc, -18.9); // porch
    k.walls('stone', pr, 0, 4.6, (i, L) => (i === 2 ? [] : i === 0 ? [{ u: L / 2, w: 3.6, y0: 0, y1: 3.5, depth: 1.2, glass: 'slate', keepDepth: true }, ...[1.6, L - 1.6].map((u) => ({ u, w: 1, y0: .9, y1: 3.4, depth: .9, glass: 'slate', keepDepth: true }))] : [{ u: L / 2, w: 3.4, y0: 0, y1: 3.5, depth: 1.2, glass: 'slate', keepDepth: true }]), { skip: [2] });
    k.band('trim', pr, 4.3, 4.9, .4, { under: true }); k.flat('zinc', pr, 4.85); const [pa, pb, pcc, pd] = offset(pr, .05); rail([[pd[0], 4.88, pd[1] - .4], [pa[0], 4.88, pa[1]], [pb[0], 4.88, pb[1]], [pcc[0], 4.88, pcc[1] - .4]]);
    // garden side: tall drawing-room block on a terrace
    const g0 = -9.4, g1 = 5.6, gz = 7.2, gy = 19.1; k.wall('ochre', [g1, gz], [g0, gz], 3.9, gy, [...spread(3, 15, 1).flatMap((u) => [win(u, 4.6, 8.6, 1.9, { arch: .5 }), win(u, 10.2, 13.2, 1.5), win(u, 14.8, 16.2)])]);
    k.wall('ochre', [g1, S], [g1, gz], 3.9, gy, [win(2, 5.8, 8.6), win(2, 10.4, 12.8)]); k.wall('ochre', [g0, gz], [g0, S], 3.9, gy, [win(2, 5.8, 8.6), win(2, 10.4, 12.8)]); k.flat('zinc', [[g0, 1], [g1, 1], [g1, gz], [g0, gz]], gy - .02);
    facing([g1, gz], [g0, gz], (L) => { for (const u of [.6, 5.2, L - 5.2, L - .6]) { k.block('orange', [u, 10.6, .28], [.9, 11.4, .56], { skip: 'nbt' }); k.block('trim', [u, 16.8, .36], [1.2, 1, .72], { skip: 'n' }); } k.block('trim', [L / 2, 17.7, .35], [L + .6, .7, .7], { skip: 'n' }); if (near) k.block('trim', [L / 2, 9.5, .1], [L, .3, .2], { skip: 'n' }); }); k.band('trim', [[g0, S], [g1, S], [g1, gz], [g0, gz]], gy - .4, gy + .3, .3);
    const t0 = -14.2, t1 = 10, tz = 10.4; k.wall('stone', [t1, tz], [t0, tz], 0, 3.9, bays(5, 1, 23.2, { w: 2, y0: .4, y1: 3.1, arch: .7, depth: .5, side: 'trim' })); k.wall('stone', [t1, S], [t1, tz], 0, 3.9); k.wall('stone', [t0, tz], [t0, S], 0, 3.9); k.flat('zinc', [[t0, S], [t1, S], [t1, tz], [t0, tz]], 3.9); rail([[t1 - .3, 3.9, 5.6], [t1 - .3, 3.9, tz - .25], [t0 + .3, 3.9, tz - .25], [t0 + .3, 3.9, 5.6]]);
  });

  // ---- Half-round tower: machicolated parapet, shallow copper roof, stepped screen with a bell towards the court.
  {
    const cx = -48, cz = -37, seg = near ? 18 : 10, arc = (r) => Array.from({ length: seg + 1 }, (_, i) => { const t = (46 + i * 243 / seg) * deg; return [cx + r * Math.cos(t), cz + r * Math.sin(t)]; }), body = arc(9), P = arc(9.55), n = body.length; // walked with the outside on the left
    const ring = outward(body), par = outward(P), chord = ring === body ? n - 1 : n - 1;
    k.walls('stone', ring, 0, 24.6, (i, L) => (i === chord ? [win(L / 2, 18.6, 21, 1.3)] : i % (near ? 4 : 3) === 1 ? [[3.4, 5.2], [9.4, 11.6], [15, 17.2], [20.2, 21.6]].map(([a, b]) => win(L / 2, a, b, 1.2)) : []));
    k.walls('stone', par, 24.6, 28, null); k.flat('stone', par, 24.6, false, [[...ring].reverse()]); k.flat('stone', par, 28, true, [[...offset(par, -.7)].reverse()]); k.walls('stone', [...offset(par, -.7)].reverse(), 27, 28, null, { keep: true });
    k.spire('copper', offset(par, -.7), 27, 29.5, [-49, -37.6]);
    if (near) par.forEach((p, i) => { const q = par[(i + 1) % n], L = len(p, q), m = Math.max(1, Math.round(L / 1.05)); facing(p, q, () => { for (let j = 0; j < m; j++) k.block('stone', [(j + .5) * L / m, 23.95, -.25], [.4, 1.3, .55], { skip: 'nt' }); }); if (i % 2 === 0) facing(p, q, () => k.block('stone', [L / 2, 28.4, -.35], [Math.min(1.7, L * .55), .8, .7])); });
    const a = par[n - 1], c = par[0]; facing(a, c, (L) => { extrude('stone', [[2.4, 28], [L - 2.4, 28], [L - 2.4, 29.2], [L - 4.4, 29.2], [L - 4.4, 30.2], [4.4, 30.2], [4.4, 29.2], [2.4, 29.2]], -.7, 0, { back: true }); for (const s of [-1, 1]) for (const z of [-.9, .2]) k.block('stone', [L / 2 + s * .85, 31, z], [.32, 1.6, .32], { skip: 'bt' }); k.block('stone', [L / 2, 30.12, -.35], [2.2, .2, 1.6], { skip: '' }); k.block('stone', [L / 2, 31.9, -.35], [2.2, .25, 1.6], { skip: '' }); k.spire('slate', [[L / 2 - 1.3, -1.45], [L / 2 + 1.3, -1.45], [L / 2 + 1.3, .75], [L / 2 - 1.3, .75]], 32.02, 34); finial(L / 2, -.35, 33.7, 36.2, .1); });
  }

  // ---- Sainte-Chapelle.
  const ROOF = 27.4;
  k.within(CHAPEL, () => {
    const h = 8, body = [[-.9, -h], [16.4, -h], [19.7, -7.3], [23.4, -3.4], [23.4, 3.2], [19.7, 7.1], [16.4, h], [-.9, h]], gothic = (u, w, y0, y1) => ({ u, w, y0, y1, arch: w * .95, pointed: true, depth: .7, side: 'white', keepDepth: true, mull: near ? (w > 2.2 ? 2 : 1) : 0, bar: .07, steps: near ? 8 : 4 });
    k.walls('white', body, 0, ROOF, (i, L) => (i === 0 ? [gothic(4, 2.4, 6, 23), gothic(11.6, 2.4, 19.6, 25)] : i >= 1 && i <= 5 ? [gothic(L / 2, Math.min(2.9, L * .56), 5.4, 23)] : i === 6 ? [gothic(L - 3.4, 2, 15.2, 23)] : []));
    k.band('white', body, ROOF - .7, ROOF, near ? .4 : .5, { under: true }); if (near) k.band('white', body, 4.2, 4.6, .3);
    const pr = offset(outward(body), .15); rail([0, 1, 2, 3, 4, 5].map((i) => [pr[i][0], ROOF, pr[i][1]]).concat([[pr[6][0], ROOF, pr[6][1]]]), 'white', .7, 1.2);
    // buttresses with pinnacles
    const butt = (x, z, t, reach, y1, y2, pin) => k.within({ x, z, r: t }, () => { // +X points out of the wall
      const w = near ? 1.1 : 1.2, r2 = reach * .62; k.block('white', [reach / 2, y1 / 2, 0], [reach, y1, w], { skip: 'wbt' }); for (const s of [-1, 1]) k.poly('white', [[r2, y1, s * w / 2], [reach, y1, s * w / 2], [r2, y1 + 1.5, s * w / 2]], [0, 0, s]); k.quad('white', [reach, y1, -w / 2], [reach, y1, w / 2], [r2, y1 + 1.5, w / 2], [r2, y1 + 1.5, -w / 2], [1, 1, 0]); k.block('white', [r2 / 2, (y1 + y2) / 2, 0], [r2, y2 - y1, w], { skip: 'wb' });
      if (near) { k.block('white', [reach / 2, 4.4, 0], [reach + .3, .4, w + .5], { skip: 'w' }); k.block('white', [reach / 2, 13.2, 0], [reach + .24, .35, w + .4], { skip: 'w' }); }
      k.block('white', [.95, (y2 + pin - 3.6) / 2, 0], [.75, pin - 3.6 - y2, .75], { skip: 'bt' }); k.within({ x: .95 }, () => { if (near) k.block('white', [0, pin - 3.6, 0], [1.05, .3, 1.05], { skip: '' }); k.spire('white', rect(.95, .95), pin - 3.45, pin); if (near) k.block('white', [0, pin - .7, 0], [.6, .3, .6], { skip: '' }); });
    });
    butt(6.8, -h, -90 * deg, 3, 19.6, 24, 31.4); butt(15.2, -h, -90 * deg, 3.4, 20, 24, 31.6); butt(19.7, -7.3, -62 * deg, 2.9, 20, 23.6, 32); butt(23.4, -3.4, -24 * deg, 2.5, 20, 23.6, 32.2); butt(23.4, 3.2, 22 * deg, 2.5, 20, 23.6, 32.2); butt(19.7, 7.1, 60 * deg, 2.9, 20, 23.6, 32);
    if (near) for (let i = 1; i <= 5; i++) { const o = outward(body), p = o[i], q = o[i + 1]; facing(p, q, (L) => { for (const s of [-1, 1]) k.quad('white', [L / 2 + s * 1.7, 21.6, .16], [L / 2, 25.4, .16], [L / 2, 24.7, .16], [L / 2 + s * 1.35, 21.6, .16], [0, 0, 1]); k.block('white', [L / 2, 25.6, .2], [.5, .9, .4], { skip: 'n' }); }); }
    // side chapel
    const side = [[7.6, -11], [14.4, -11], [14.4, -8], [7.6, -8]]; k.walls('white', side, 0, 17.6, (i, L) => (i === 0 ? [L / 3, L * 2 / 3].map((u) => gothic(u, 1.2, 4.8, 11)) : []), { skip: [2] }); k.quad('slate', [7.4, 17.6, -11.4], [14.6, 17.6, -11.4], [14.6, 19, -8], [7.4, 19, -8], [0, 1, -1]); k.quad('slate', [7.4, 17.6, -11.4], [14.6, 17.6, -11.4], [14.6, 17.6, -11], [7.4, 17.6, -11], [0, -1, 0]); for (const [x, s] of [[7.6, -1], [14.4, 1]]) k.poly('white', [[x, 17.6, -11], [x, 17.6, -8], [x, 18.9, -8]], [s, 0, 0]);
    // roofs of the nave and of the bell tower
    const R = 33.7, y = ROOF + .1, i7 = 7.5, A = [15.6, 0]; k.quad('slate', [.9, y, -i7], [16.3, y, -i7], [A[0], R, 0], [.9, R, 0], [0, 1, -1]); k.quad('slate', [.9, y, i7], [16.3, y, i7], [A[0], R, 0], [.9, R, 0], [0, 1, 1]);
    const ap = [[16.3, -i7], [19.4, -6.9], [22.9, -3.2], [22.9, 3], [19.4, 6.7], [16.3, i7]]; for (let i = 0; i < 5; i++) { const [p, q] = [ap[i], ap[i + 1]]; k.poly('slate', [[p[0], y, p[1]], [q[0], y, q[1]], [A[0], R, 0]], [(p[0] + q[0]) / 2 - 12, 4, (p[1] + q[1]) / 2]); } finial(A[0], 0, R - .2, 36.4);
    const T = [[5.7, 7.6], [16.2, 7.6], [16.2, 15.3], [5.7, 15.3]], pair = (L, y0, y1, w, d = 1.35) => [-d, d].map((e) => ({ u: L / 2 + e, w, y0, y1, arch: w / 2, depth: .6, side: 'white', keepDepth: true }));
    k.walls('white', T, 0, 28.5, (i, L) => (i === 0 ? [] : [...(i === 1 || i === 2 ? [...pair(L, 15, 19.6, 1.3)] : []), ...pair(L, 22.6, 26.6, 1.45), ...(i === 1 ? [gothic(L / 2, 2.2, 5.4, 11)] : [])]), { skip: [0] }); k.wall('white', T[0], T[1], 26, 28.5);
    if (near) for (const yy of [4.2, 13.4, 21.2]) k.band('white', T, yy, yy + .35, .28); else k.band('white', T, 21.1, 21.6, .5);
    for (const [x, z, t] of [[16.2, 15.3, 45], [5.7, 15.3, 135]]) k.within({ x, z, r: t * deg }, () => { k.block('white', [.3, 13.3, 0], [1.7, 26.6, 1.1], { skip: 'wbt' }); k.quad('white', [1.15, 26.6, -.55], [1.15, 26.6, .55], [-.55, 27.9, .55], [-.55, 27.9, -.55], [1, 1, 0]); });
    facing(T[2], T[3], (L) => { const c = [L / 2 + .4, 8.6], ringP = (r, z) => Array.from({ length: near ? 16 : 8 }, (_, i) => { const t = i / (near ? 16 : 8) * Math.PI * 2; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z]; }), o = ringP(2.1, near ? .45 : .72), n = ringP(1.65, near ? .45 : .72), g = ringP(1.65, near ? .24 : .56), f = ringP(2.1, 0); k.poly('glass', g, [0, 0, 1]); o.forEach((p, i) => { const j = (i + 1) % o.length, v = [p[0] + o[j][0] - 2 * c[0], p[1] + o[j][1] - 2 * c[1], 0]; k.quad('white', p, o[j], n[j], n[i], [0, 0, 1]); k.quad('white', p, o[j], f[j], f[i], v); k.quad('white', n[i], n[j], g[j], g[i], v.map((q) => -q)); }); });
    { const b = .9, e = 28.5, r = 32.3, m = 10.95, z1 = 15.3 + b, z0 = 6.2; for (const s of [-1, 1]) { const x = m + s * (5.25 + b); k.poly('slate', [[x, e, z0], [x, e, z1], [m, r, 10.8], [m, r, 1.8]], [s, 1.5, 0]); } k.poly('slate', [[m - 5.25 - b, e, z1], [m + 5.25 + b, e, z1], [m, r, 10.8]], [0, 1, 1]); k.band('slate', [[5.7, 8.6], [16.2, 8.6], [16.2, 15.3], [5.7, 15.3]], e - .3, e + .02, b, { under: true }); }

    // ---- Baroque front (X to the viewer's right, Z towards the viewer).
    k.within({ r: 90 * deg }, () => {
      const F = 3, B = .9, W = 11.2, U = 8.1, C1 = 20.4, C2 = 30, top = [[2 * W, C1], [W + U, C1], [W + U, C2], [W - U, C2], [W - U, C1], [0, C1]];
      k.wall('white', [W, F], [-W, F], 0, C2, [{ u: W, w: 2.8, y0: 2.9, y1: 7.8, depth: .8, glass: 'wood', keepDepth: true }, { u: W, w: 2.9, y0: 17.6, y1: 24, depth: .7, keepDepth: true, mull: near ? 2 : 0, bar: .05 }, ...[-8.9, 8.9].map((e) => ({ u: W + e, w: 1.4, y0: 6.9, y1: 10.2, arch: true, depth: .6, glass: 'white', keepDepth: true }))], { top });
      k.wall('white', [-W, B], [W, B], 0, C2, [], { top });
      for (const s of [-1, 1]) { k.quad('white', [s * W, 0, B], [s * W, 0, F], [s * W, C1, F], [s * W, C1, B], [s, 0, 0]); k.quad('white', [s * U, C1, B], [s * U, C1, F], [s * U, C2, F], [s * U, C2, B], [s, 0, 0]); k.quad('white', [s * U, C1, B], [s * W, C1, B], [s * W, C1, F], [s * U, C1, F], [0, 1, 0]); }
      const box = (x, y0, y1, w, by, skip = 'n', mat = 'white') => k.block(mat, [x, (y0 + y1) / 2, F + by / 2], [w, y1 - y0, by], { skip });
      // lower order: pedestals, paired columns, entablature breaking forward, halves of a curved pediment
      for (const s of [-1, 1]) {
        box(s * 4.5, 0, 6, 4, 1.9, 'nb'); box(s * 4.5, 6, 6.4, 4.4, 2.15, 'n', 'trim'); if (near) { box(s * 4.5, 2.7, 3.3, 4.4, 2.15); k.block('white', [s * 4.5, 4.7, F + 1.98], [2.7, 1.5, .16], { skip: 'n' }); }
        for (const x of [3.5, 5.5]) k.column('white', s * x, F + 1.25, .56, 6.4, 14.6, { seg: 10, keep: true, base: .5, cap: 1 });
        box(s * 4.5, 14.6, 16.5, 3.9, 1.9); box(s * 4.5, 16.5, 17.2, 4.7, 2.4, 'n', 'trim');
        const m = near ? 6 : 3, arcY = (t) => 17.2 + Math.sin((.12 + .88 * t) * Math.PI / 2) * 2.5 - .5, xs = (t) => s * (6.8 - 4.4 * t), pts = [[s * 2.4, 17.2], [s * 6.8, 17.2], ...Array.from({ length: m + 1 }, (_, i) => [xs(i / m), arcY(i / m) + .1])];
        extrude('white', pts, F, F + 1.7); if (near) for (let i = 0; i < m; i++) { const [p, q] = [i / m, (i + 1) / m]; const a = [xs(p), arcY(p) + .1], b = [xs(q), arcY(q) + .1]; k.quad('white', [a[0], a[1] + .35, F], [b[0], b[1] + .35, F], [b[0], b[1] + .35, F + 2.2], [a[0], a[1] + .35, F + 2.2], [s, 2, 0]); k.quad('white', [a[0], a[1], F + 2.2], [b[0], b[1], F + 2.2], [b[0], b[1] + .35, F + 2.2], [a[0], a[1] + .35, F + 2.2], [0, 0, 1]); k.quad('white', [a[0], a[1], F + 1.7], [b[0], b[1], F + 1.7], [b[0], b[1], F + 2.2], [a[0], a[1], F + 2.2], [-s, -2, 0]); }
        box(s * 9, 14.6, 16.5, 4.6, .4); box(s * 9, 16.5, 17.2, 5, .9, 'n', 'trim'); box(s * 8.2, 19.6, 20.45, 6.6, .7, 'n', 'trim'); box(s * 8.9, 0, 5.9, 4.8, .5, 'nb'); box(s * 8.9, 5.9, 6.3, 5, .7, 'n', 'trim');
        if (near) { for (const x of [7.3, 10.6]) { box(s * x, 6.3, 13.6, .95, .3, 'nbt'); box(s * x, 13.6, 14.6, 1.2, .42); } k.within({ x: s * 8.95, y: 12.4, z: F, r: Math.PI }, () => k.boss('white', 0, 0, 0, .8, 1.15, .14, .3, 10)); box(s * 8.9, 10.5, 10.9, 2, .35); }
        // upper storey
        for (const x of near ? [4.3, 7.3] : [7.3]) { box(s * x, C1, 28.6, 1, .28, 'nbt'); box(s * x, 28.6, 29.4, 1.25, .42); }
        extrude('white', [[s * U, C1], [s * 11.1, C1], [s * 11.1, 21.9], [s * 10.3, 22.4], [s * 9, 22.5], [s * 8.5, 23.4], [s * U, 25.4]], 1.5, 2.6, { back: true });
        k.block('white', [s * 10.1, 22.9, 2.05], [1.5, 1.2, 1.5]); k.spire('white', rect(1.05, 1.05, s * 10.1, 2.05), 23.5, 29); if (near) k.lathe('white', s * 10.1, 2.05, [[0, 28.6], [.24, 28.9], [0, 29.3]], 6);
        k.block('white', [s * 5.9, 32.9, 2.2], [2, 2.4, 1.5]); k.lathe('white', s * 5.9, 2.2, near ? [[.35, 34.1], [.4, 34.4], [.95, 35], [1, 35.4], [.55, 35.9], [.6, 36.3], [0, 36.9]] : [[.5, 34.1], [1, 35.2], [0, 36.9]], near ? 10 : 5);
      }
      box(0, 14.6, 16.5, 5.1, .4); box(0, 16.5, 17.2, 4.3, .9, 'n', 'trim'); box(0, 29.4, 30.05, 17, .8, 'n', 'trim');
      // doorway, tablet and window dressings
      for (const s of [-1, 1]) { box(s * 1.85, 2.7, 8.2, .7, .4, 'nb'); box(s * 1.8, 17.3, 24.2, .6, .35, 'nb'); if (near) box(s * 2.3, 23.2, 25.2, .55, .5); } box(0, 8.2, 8.8, 4.9, .7, 'n', 'trim'); pediment('white', 0, 5, 8.8, 1.4, F + .15, .6, .3); box(0, 10.8, 13.6, 3.4, near ? .3 : .5); k.block('stone', [0, 12.2, F + (near ? .37 : .85)], [2.7, 2, near ? .14 : .5], { skip: 'n' }); box(0, 24.2, 24.9, 4.6, .7, 'n', 'trim');
      { const m = near ? 8 : 4; extrude('white', Array.from({ length: m + 1 }, (_, i) => [2.1 * Math.cos(i / m * Math.PI), 24.9 + 1.4 * Math.sin(i / m * Math.PI)]), F, F + .7); }
      pediment('white', 0, 17.8, 30.05, 5, F, .8, .7); k.poly('white', [[-U, C2, B], [U, C2, B], [0, 34.6, B]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('white', [s * 8.9, 30.05, B], [0, 35.05, B], [0, 35.05, F], [s * 8.9, 30.05, F], [s, 2, 0]);
      if (near) k.within({ y: 32.1, z: F, r: Math.PI }, () => k.boss('white', 0, 0, 0, .85, 1.2, .14, .3, 10)); k.block('white', [0, 35.5, 2.6], [1.1, 1.6, 1.1]); k.block('slate', [0, 37.7, 2.6], [.16, 2.9, .16]); k.block('slate', [0, 38.1, 2.6], [1.5, .16, .16], { skip: '' });
      // parvis of the chapel and its steps down to the court
      const y0 = GARDEN, z0 = 8.4, z1 = 13.6, xl = -7, xr = 6, n = near ? 14 : 1; k.flat('stone', [[-13, F], [13.4, F], [13.4, z0], [-13, z0]], y0); k.wall('stone', [-13, F], [-13, z0], 0, y0, [], {}); k.quad('stone', [-13, 0, F], [-13, 0, z0], [-13, y0, z0], [-13, y0, F], [-1, 0, 0]); k.quad('stone', [13.4, 0, F], [13.4, 0, z0], [13.4, y0, z0], [13.4, y0, F], [1, 0, 0]);
      for (let i = 0; i < n; i++) { const za = z1 - i * (z1 - z0) / n, zb = z1 - (i + 1) * (z1 - z0) / n, ya = i * y0 / n, yb = (i + 1) * y0 / n; if (near) { k.quad('trim', [xl, ya, za], [xr, ya, za], [xr, yb, za], [xl, yb, za], [0, 0, 1]); k.quad('trim', [xl, yb, zb], [xr, yb, zb], [xr, yb, za], [xl, yb, za], [0, 1, 0]); } else k.quad('stone', [xl, 0, z1], [xr, 0, z1], [xr, y0, z0], [xl, y0, z0], [0, 1, 1]); }
      for (const [a, b, yy, zz] of [[-13, xl, 2.95, 11.6], [xr, 13.4, 3.1, 12.6]]) k.block('stone', [(a + b) / 2, yy / 2, (z0 + zz) / 2], [b - a, yy, zz - z0]);
    });
    // Low range with a carriage arch between the chapel and the old pavilion.
    const L = [[-1.2, 11.2], [5.7, 11.2], [5.7, 16], [-1.2, 16]]; k.wall('render', L[3], L[0], 0, 12.3, [{ u: 2.4, w: 3.2, y0: 2.6, y1: 6.6, arch: 1.4, depth: 1, glass: 'slate', keepDepth: true, side: 'trim' }, ...[1.2, 3.5].map((u) => win(u, 8.4, 10.6, 1, { mull: 0 }))]); k.quad('slate', [-1.9, 12.1, 11.2], [-1.9, 12.1, 16], [5.7, 15, 16], [5.7, 15, 11.2], [-1, 2, 0]); k.quad('slate', [-1.9, 12.1, 11.2], [-1.9, 12.1, 16], [-1.2, 12.1, 16], [-1.2, 12.1, 11.2], [0, -1, 0]);
  });

  // ---- Old pavilion on the court, passage to the prefecture and the ranges behind it.
  const G = (p) => world(GATE, p);
  {
    const old = [[30.7, -39], [36.6, -46.7], [38.4, -50.6], [41.4, -53.8], [47.4, -56], [54, -46.6], [53.6, -36.4], [43.7, -33.8], [39.7, -33.7]], rows = [[1.6, 3], [5.8, 8.2], [10.6, 12.8]];
    k.walls('render', old, 0, 15.9, (i, L) => (i === 0 ? [...stack([1.8, 4.9, 7.9], rows.slice(1), 1.1), ...[2.4, 7.2].map((u) => win(u, 14, 14.7, .7, { mull: 0 }))] : i === 8 ? stack([3, 7.4], rows, 1.1) : i === 4 ? stack([3, 6.5, 9.5], rows, 1.1) : [])); eaves(old, 16.1); hip(old, 16.1, [40.5, -41], [45, -46.4], 21.2, .8);
    if (near) facing(old[8], old[0], () => { for (const u of [3, 7.4]) for (const [a, b] of rows) for (const s of [-1, 1]) k.block('shutter', [10.45 - u + s * .95, (a + b) / 2, .11], [.55, b - a, .22], { skip: 'nbt' }); });
    chimney(36.5, -43.6, 16.8, 20.6, .9, .9, 'trim'); chimney(46.4, -39.6, 18, 22.6, 1.5, 1, 'trim'); chimney(43.8, -50, 18, 21.8, 1, 1, 'trim');
    const link = [[43.7, -33.8], [53.6, -36.4], [62.6, -31.2], [59.4, -22.4], [46.4, -27.3], [43.8, -27.2]]; k.walls('render', link, 0, 12.8, (i, L) => (i === 5 ? [{ u: L / 2, w: 4, y0: 0, y1: 4.9, arch: 1.7, depth: 1.4, glass: 'slate', keepDepth: true, side: 'trim' }, ...[1.7, L - 1.7].flatMap((u) => [win(u, 6.4, 8.4, 1.1), win(u, 9.9, 11.9, 1.1)])] : [])); eaves(link, 13); hip(link, 13, [47, -30.7], [57.6, -29.2], 15.6, .8);
    const aisle = [[-6, 9.5], [10.4, 9.5], [10.4, 16.4], [-4, 17.4]].map(G); k.walls('render', aisle, 0, 12.8, (i, L) => (i === 2 ? stack(spread(4, L), [[1.4, 3.2], [5.6, 7.8], [9.8, 11.4]], 1.1) : [])); hip(aisle, 12.9, G([-1, 13]), G([7, 13]), 15.8, .7); eaves(aisle, 12.9, .7);
  }

  // ---- Fortified gatehouse above the Place du Château: long range and machicolated corner block.
  {
    const range = [[-18.5, -7.15], [9.8, -7.15], [9.8, 1.4], [-18.5, 1.4]].map(G), rows = [[1, 3.3], [6.5, 7.7], [10.5, 11.6]], us = [2, 5.4, 8.6, 12.2, 16, 19.6, 23, 26.2];
    k.wall('render', range[0], range[1], 0, 12.3, [...us.map((u) => win(u, 1, 3.3, 1.1)), ...us.filter((u) => u !== 8.6 && u !== 12.2 || 0).map((u) => win(u, 6.5, 7.7, .85, { mull: 0 })), ...us.map((u) => win(u, 10.5, 11.6, .9, { mull: 0 })), ...[3.6, 21.4].map((u) => win(u, 6.5, 7.7, .85, { mull: 0 }))], { left: true });
    k.wall('render', range[2], range[3], 0, 12.3, stack(spread(5, 28), rows, 1), {}); k.wall('render', range[3], range[0], 0, 12.3, stack([2.6, 6], rows, 1));
    eaves(range, 12.5); hip(range, 12.5, G([-12, -3]), G([9, -3]), 16, .8, [1]);
    facing(range[0], range[1], () => { for (const u of [8.6, 12.2]) k.within({ x: u }, () => { k.block('trim', [0, 7.6, .25], [1.9, 3.2, .5], { skip: 'n' }); k.poly('glass', [[-.65, 6.5, .72], [.65, 6.5, .72], [.65, 8.7, .72], [-.65, 8.7, .72]], [0, 0, 1]); if (near) { k.block('trim', [0, 7.7, .77], [.12, 2.2, .12], { skip: 'nbt' }); k.block('trim', [0, 7.9, .77], [1.3, .12, .12], { skip: 'nwe' }); for (const s of [-1, 1]) k.block('trim', [s * .8, 7.6, .62], [.3, 2.4, .26], { skip: 'n' }); for (const s of [-.6, .6]) k.block('trim', [s, 5.5, .2], [.35, 1, .4], { skip: 'nt' }); } pediment('trim', 0, 2.2, 9.2, 1.5, .1, .6, .25); }); });
    for (const [u, w] of [[-9, -4.4], [1, -2.6], [7.4, -4]]) { const [x, z] = G([u, w]); chimney(x, z, 14.6, 17.8, .9, .9, 'trim'); }
    const fort = [[9.8, -7.15], [17.4, -7.15], [20.9, 12.9], [10.4, 13.4]].map(G), row2 = [[2.3, 3.7], [6.9, 8.4]], corbel = 12.7;
    k.wall('render', fort[0], fort[1], 0, corbel, [win(3.4, 2.4, 4.4, 1.2), win(5.2, 9.8, 10.6, .7, { mull: 0 })]); k.wall('render', fort[1], fort[2], 0, corbel, [...stack(spread(5, 20.3), row2, 1), ...spread(5, 20.3).map((u) => win(u, 10.3, 11.7, .9, { mull: 0 }))]); k.wall('render', fort[2], fort[3], 0, 16.2, stack([2.4, 6.4], [...row2, [10.3, 11.7]], 1)); k.wall('render', fort[3], fort[0], 0, 16.2, stack([4, 9], [...row2, [10.3, 11.7]], 1));
    const o = offset(outward(fort), .55); for (const [i, n] of [[0, near ? 6 : 3], [1, near ? 15 : 8]]) { const a = o[i], c = o[i + 1], L = len(a, c), p = L / n; k.wall('render', a, c, corbel, 16.2, spread(n, L).map((u) => ({ u, w: p * .62, y0: corbel, y1: corbel + 1.7, arch: true, depth: .55, glass: null, keepDepth: true })), {}); k.wall('render', fort[i], fort[i + 1], corbel, 16.2); if (near) facing(a, c, () => { for (let j = 0; j <= n; j++) k.block('render', [j * p, corbel - .4, -.3], [p * .38, .8, .5], { skip: 'nt' }); }); }
    k.quad('render', ...[o[0], o[1], fort[1], fort[0]].map(([x, z]) => [x, corbel, z]), [0, -1, 0]); k.quad('render', ...[o[1], o[2], fort[2], fort[1]].map(([x, z]) => [x, corbel, z]), [0, -1, 0]); k.wall('render', fort[0], o[0], corbel, 16.2); k.wall('render', o[2], fort[2], corbel, 16.2);
    eaves(fort, 16.4, 1.1); hip(fort, 16.4, G([14.2, -2.4]), G([15.4, 8]), 19.4, 1.1); { const [x, z] = G([14.2, -2.4]); finial(x, z, 19.3, 20.8); } { const [x, z] = G([12, 4]); chimney(x, z, 17, 20.2, .9, .9, 'trim'); }
    const low = [[-24.4, -6.6], [-18.5, -6.6], [-18.5, -1], [-24.4, -1]].map(G); k.walls('stone', low, 0, 2.4, (i, L) => (i === 0 ? [win(L / 2, .7, 1.9, 1)] : []), { skip: [1] }); hip(low, 2.5, G([-21.5, -3.8]), G([-21.4, -3.8]), 4.8, near ? .5 : .7); eaves(low, 2.5, near ? .5 : .7);
  }

  // ---- Archives tower: machicolated parapet, steep hipped roof, square watch turret with its round stair.
  k.within(ARCHIVES, () => {
    const body = [[-7.9, -3.5], [7.2, -3.5], [7.2, 7], [-7.9, 7]], par = offset(body, .7), slit = (L) => (L > 12 ? [L * .28, L * .72] : [L / 2]);
    k.walls('stone', body, 0, 22.4, (i, L) => (i === 0 ? [win(L - 3, 12.6, 14.6, 1.3)] : slit(L).flatMap((u) => [win(u, 6, 7.6, 1.1), win(u, 12.4, 14.6, 1.4), win(u, 18, 20, 1.3)]))); k.walls('stone', par, 22.4, 26.3, (i, L) => spread(L > 12 ? 7 : 5, L).filter((u, j, a) => j !== (a.length - 1) / 2).map((u) => win(u, 24.9, 25.8, .8, { mull: 0 }))); k.flat('stone', par, 22.4, false, [[...body].reverse()]);
    if (near) { par.forEach((p, i) => facing(p, par[(i + 1) % 4], (L) => { const n = Math.round(L / .95); for (let j = 0; j < n; j++) k.block('stone', [(j + .5) * L / n, 21.75, -.33], [.38, 1.3, .7], { skip: 'nt' }); })); k.band('trim', par, 22.65, 23, .22); k.band('trim', par, 24.2, 24.5, .22); } else k.band('trim', par, 22.95, 23.5, .55, { under: true });
    k.band('slate', par, 26.2, 26.5, near ? .6 : .85, { under: true }); hip(par, 26.5, [-1.6, 1.8], [.9, 1.8], 35.6, near ? .6 : .85); finial(.9, 1.8, 35.4, 38);
    for (const i of [1, 2, 3]) facing(par[i], par[(i + 1) % 4], (L) => k.within({ x: L / 2 }, () => { k.wall('trim', [1.05, .12], [-1.05, .12], 24.6, 27.9, [win(1.05, 25, 27.3, 1.2)]); for (const s of [-1, 1]) k.quad('trim', [s * 1.05, 24.6, .12], [s * 1.05, 27.9, .12], [s * 1.05, 27.9, -1.4], [s * 1.05, 24.6, -1.4], [s, 0, 0]); k.quad('trim', [-1.05, 24.6, 0], [1.05, 24.6, 0], [1.05, 24.6, .12], [-1.05, 24.6, .12], [0, -1, 0]); pediment('trim', 0, 2.5, 27.9, 1.7, .12, .25, .25); for (const s of [-1, 1]) k.quad('slate', [s * 1.25, 27.9, .12], [0, 29.6, .12], [0, 29.6, -2.6], [s * 1.25, 27.9, -2.6], [s, 1, 0]); }));
    // watch turret
    const tu = rect(4.2, 4.2, -1.1, -4.6); k.walls('white', tu, 0, 38.6, (i, L) => (i === 2 ? [win(L / 2, 36.6, 37.8, .8, { mull: 0 })] : [win(L / 2, 29, 30.4, .8, { mull: 0 }), win(L / 2, 36.6, 37.8, .8, { mull: 0 }), win(L / 2, 16, 17.6, .8, { mull: 0 })])); k.band('white', tu, 33.6, 34, .25, { under: true }); k.band('white', tu, 38.2, 38.6, .25, { under: true }); k.spire('slate', offset(tu, .6), 38.6, 43.4); k.flat('slate', offset(tu, .6), 38.55, false); finial(-1.1, -4.6, 43, 45, .12);
    const s = near ? 12 : 6; k.lathe('white', -3.3, -6.5, [[1.25, 30], [1.25, 41.2]], s); k.lathe('white', -3.3, -6.5, [[.5, 28.4], [1.25, 30]], s); k.lathe('slate', -3.3, -6.5, [[1.65, 41.2], [0, 44.6]], s); k.lathe('slate', -3.3, -6.5, [[1.25, 41.2], [1.65, 41.2]], s);
  });

  // ---- Treasury tower: rounded outside, flat towards the garden, tall many-sided slate roof.
  {
    const ring = [[7.8, -97.8], [8.4, -98.9], [10.1, -101.5], [13.8, -103.9], [15.6, -104.8], [19.5, -105.6], [24.7, -102.6], [26.4, -97.3], [22.8, -91.8], [20.9, -90.3]], par = offset(ring, .5);
    k.walls('stone', ring, 0, 10.8, (i, L) => ([2, 5, 7].includes(i) ? [win(L / 2, 4, 5.6, 1)] : i === 9 ? [win(4, 3.8, 5.8, 1.2), win(9, 3.8, 5.8, 1.2)] : [])); k.walls('stone', par, 10.8, 13.2, (i, L) => (L > 3 ? spread(L > 9 ? 4 : 2, L).map((u) => win(u, 11.7, 12.5, .7, { mull: 0 })) : [])); k.flat('stone', par, 10.8, false, [[...ring].reverse()]);
    if (near) par.forEach((p, i) => { const q = par[(i + 1) % par.length], L = len(p, q), n = Math.max(1, Math.round(L / 1)); facing(p, q, () => { for (let j = 0; j < n; j++) k.block('stone', [(j + .5) * L / n, 10.2, -.23], [.38, 1.2, .5], { skip: 'nt' }); }); });
    k.band('slate', par, 13.1, 13.4, .5, { under: true }); k.spire('slate', offset(par, .5), 13.4, 25, [17.2, -98.2]); finial(17.2, -98.2, 24.6, 27.4);
  }
  return k.finish();
}
