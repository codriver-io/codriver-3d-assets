import { masonry, rect, circle, offset } from './cathedrale-saint-andre-bordeaux-parts.js';
import { SPEC, PALETTES } from './config.js';

const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
// Set-out frame: X runs east along the church, Z south; the nave axis is z = 12.8.
const NAVE = { x0: -76.6, x1: -15.2, n: 1.6, s: 24, eave: 24.4, ridge: 28.7 };
const APSE = [[22.2, 3], [26.5, 4.3], [29.1, 7.7], [29.1, 12.6], [26.6, 16.3], [22.4, 17.8]];
// Outer wall line of the chapels, one polygon each, with the point on the ambulatory they fan from.
const CHAPELS = [
  { p: [[21.9, -11.9], [25.8, -12.2], [30.4, -10.8], [32.4, -7.2]], top: [27, -6], mat: 'tile2' },
  { p: [[34.9, -5.4], [38.6, -5], [41.2, -1.5], [41.2, 3.2]], top: [36.8, -.6], mat: 'tile2' },
  { p: [[42, 5.7], [46.6, 5.1], [50.3, 8.4], [50.8, 13], [47.9, 16.8], [43, 17]], top: [44.5, 11], mat: 'tile2' },
  { p: [[41.2, 19.4], [42, 23.4], [39.8, 27.2], [35, 28.1]], top: [37, 23], mat: 'tile' },
  { p: [[32.6, 29.8], [31, 33], [26.5, 35.2], [22.4, 34.9]], top: [27, 29], mat: 'tile' },
];
const INNER = [[22, -4], [32.2, -3], [36.5, 5], [37, 17.2], [32.4, 25], [22.6, 26.4]];
const PIERS = [[[26.5, 4.3], [34.4, -7.4]], [[29.1, 7.7], [43, 4]], [[29.1, 12.6], [43, 18.6]], [[26.6, 16.3], [34.6, 30]]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { tile2: 'tile', lead: 'slate', door: 'glass' } }), { near } = k;
  const on = (a, b, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => fn(Math.hypot(b[0] - a[0], b[1] - a[1])));
  /** Pointed window. */
  const win = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: Math.min(w * .95, (y1 - y0) * .6), pointed: true, depth: .6, mull: w > 1.6 ? 1 : 0, bar: .13, ...o });
  /** Outline of a pointed arch, foot to foot, centred on x = 0. */
  const point = (w, y0, y1, rise = w * .95, n = near ? 10 : 6) => { const s = y1 - rise, q = [[w / 2, y0]]; for (let i = 0; i <= n; i++) { const t = i / n, e = t <= .5 ? 1 : -1, c = t <= .5 ? t * 2 : (1 - t) * 2; q.push([e * (w / 2) * (1 - c * c * .15 - c * .85), s + rise * Math.sin(c * Math.PI / 2 * .92) / Math.sin(Math.PI * .46)]); } q.push([-w / 2, y0]); return q; };
  /** Moulding that follows a pointed arch, standing `by` proud of the plane z (outside is -Z). */
  const hood = (x, z, w, y0, y1, t, by, mat = 'trim') => { const a = point(w, y0, y1), b = point(w + 2 * t, y0, y1 + t * 1.2, w * .95 + t); for (let i = 0; i < a.length - 1; i++) { const [p, q, r, s] = [a[i], a[i + 1], b[i + 1], b[i]], f = z - by, h = [r[1] - s[1], s[0] - r[0]]; k.quad(mat, [x + p[0], p[1], f], [x + q[0], q[1], f], [x + r[0], r[1], f], [x + s[0], s[1], f], [0, 0, -1]); k.quad(mat, [x + s[0], s[1], f], [x + r[0], r[1], f], [x + r[0], r[1], z], [x + s[0], s[1], z], [h[0], h[1], 0]); if (near) k.quad(mat, [x + p[0], p[1], f], [x + q[0], q[1], f], [x + q[0], q[1], z], [x + p[0], p[1], z], [-h[0], -h[1], 0]); } };
  /** Shaft with a gablet and a crocketed spirelet. */
  const pinnacle = (x, z, w, y0, y1, y2, r = 0) => k.within({ x, z, r }, () => { k.block('stone', [0, (y0 + y1) / 2, 0], [w, y1 - y0, w], { skip: near ? 'b' : 'bt' }); if (near) k.block('trim', [0, y1, 0], [w * 1.3, w * .22, w * 1.3], { skip: '' }); const s = near ? w * .5 : w * .55; k.spire('trim', box(-s, s, -s, s), y1 + (near ? w * .1 : 0), y2); if (near) for (const t of [.25, .5, .72]) { const q = s * (1 - t) * 2.7; k.block('trim', [0, y1 + (y2 - y1) * t, 0], [q, .16, q], { r: Math.PI / 4, skip: '' }); } });
  /** Pierced parapet from a to b, `t` thick behind the line. */
  const rail = (a, b, y, h = 1.2, t = .3) => on(a, b, (L) => { if (!near) return k.block('trim', [L / 2, y + h / 2, t / 2], [L, h, t]); k.block('trim', [L / 2, y + h - .13, t / 2], [L, .26, t], { skip: 'ew' }); const n = Math.max(2, Math.round(L / .95)); for (let i = 0; i <= n; i++) k.block('trim', [.12 + i * (L - .24) / n, y + (h - .26) / 2, t / 2], [.22, h - .26, t * .8], { skip: 'tb' }); });
  /** Slab between two profiles, `w` wide, along x. */
  const strip = (xs, top, bot, w, mat = 'stone') => { for (let i = 0; i < xs.length - 1; i++) { const a = xs[i], b = xs[i + 1], T = [top(a), top(b)], B = [bot(a), bot(b)]; for (const s of [-1, 1]) k.quad(mat, [a, B[0], s * w / 2], [b, B[1], s * w / 2], [b, T[1], s * w / 2], [a, T[0], s * w / 2], [0, 0, s]); k.quad(mat, [a, T[0], -w / 2], [b, T[1], -w / 2], [b, T[1], w / 2], [a, T[0], w / 2], [0, 1, 0]); k.quad(mat, [a, B[0], -w / 2], [b, B[1], -w / 2], [b, B[1], w / 2], [a, B[0], w / 2], [0, -1, 0]); } };
  /** Flying buttress rising from a (low) to b (high): coping, pierced band, arch. */
  const flyer = (a, b, ya, yb, w = .75) => on(a, b, (L) => { const xs = Array.from({ length: near ? 6 : 4 }, (_, i, n = near ? 5 : 3) => i / n * L), line = (x) => ya + (yb - ya) * x / L, arc = (x) => line(x) - 2.1 - 2.4 * (1 - Math.sin(Math.PI / 2 * Math.min(1, x / L + .02))); if (!near) return strip(xs, line, arc, w); strip([0, L], line, (x) => line(x) - .4, w, 'trim'); strip(xs, (x) => line(x) - 1.6, arc, w); const n = Math.round(L / 1.1); for (let i = 0; i < n; i++) { const x = (i + .5) * L / n; k.within({ x }, () => strip([-.14, .14], (q) => line(x + q) - .4, (q) => line(x + q) - 1.6, w * .7)); } });
  /** Stepped buttress on a face at z = 0, outside -Z: [depth, top] from the ground up. */
  const buttress = (x, w, steps, y0 = 0) => { let y = y0; steps.forEach(([d, t], i) => { const next = steps[i + 1]?.[0] ?? 0; k.block('stone', [x, (y + t) / 2, -d / 2], [w, t - y, d], { skip: 'bst' }); k.quad('trim', [x - w / 2, t, -d], [x + w / 2, t, -d], [x + w / 2, t + (d - next) * 1.1, -next], [x - w / 2, t + (d - next) * 1.1, -next], [0, 1, -1]); for (const s of [-1, 1]) k.poly('stone', [[x + s * w / 2, t, -d], [x + s * w / 2, t, -next], [x + s * w / 2, t + (d - next) * 1.1, -next]], [s, 0, 0]); y = t; }); };
  /** Rose: dark disc, ring and petals on the plane z = 0. */
  const rose = (x, y, r) => { const at = (R, i, n, z) => [x + R * Math.cos(i / n * Math.PI * 2), y + R * Math.sin(i / n * Math.PI * 2), z], n = near ? 24 : 12, d = near ? -.3 : -.6, f = near ? -.62 : -1.2; k.poly('glass', Array.from({ length: n }, (_, i) => at(r, i, n, d)), [0, 0, -1]); for (let i = 0; i < n; i++) { const h = at(1, i + .5, n, 0).map((v, j) => v - [x, y, 0][j]); k.quad('trim', at(r, i, n, f), at(r, i + 1, n, f), at(r + .6, i + 1, n, f), at(r + .6, i, n, f), [0, 0, -1]); k.quad('trim', at(r + .6, i, n, f), at(r + .6, i + 1, n, f), at(r + .6, i + 1, n, 0), at(r + .6, i, n, 0), h); k.quad('trim', at(r, i, n, f), at(r, i + 1, n, f), at(r, i + 1, n, d), at(r, i, n, d), h.map((v) => -v)); }
    const m = near ? 12 : 6, t = near ? .09 : .2; for (let i = 0; i < m; i++) { const a = i / m * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), q = (R, e) => [x + R * c - e * s, y + R * s + e * c, f + .05]; k.quad('trim', q(0, -t), q(r, -t), q(r, t), q(0, t), [0, 0, -1]); } if (near) for (let i = 0; i < 12; i++) { const c = at(r * .66, i + .5, 12, 0); for (let j = 0; j < 6; j++) { const p = (R, e) => [c[0] + R * Math.cos(e / 6 * Math.PI * 2), c[1] + R * Math.sin(e / 6 * Math.PI * 2), f + .02]; k.quad('trim', p(r * .13, j), p(r * .13, j + 1), p(r * .175, j + 1), p(r * .175, j), [0, 0, -1]); } } };
  /** Deep portal: splayed orders narrowing to the door. The wall leaves the bay open. */
  const portal = (x, w, h, n) => { const dz = .75, dw = near ? 1 : 1.5, rise = w * .95; for (let j = 0; j < n; j++) { const a = point(w - j * dw, 0, h - j * dw * .6, rise - j * dw * .6), b = point(w - (j + 1) * dw, 0, h - (j + 1) * dw * .6, rise - (j + 1) * dw * .6), z0 = j * dz, z1 = z0 + dz; for (let i = 0; i < a.length - 1; i++) { const v = [[a[i], z0], [a[i + 1], z0], [a[i + 1], z1], [a[i], z1]].map(([p, z]) => [x + p[0], p[1], z]); k.quad(j % 2 ? 'trim' : 'stone', ...v, [a[i][1] - a[i + 1][1], a[i + 1][0] - a[i][0], 0]); k.quad('trim', [x + a[i][0], a[i][1], z1], [x + a[i + 1][0], a[i + 1][1], z1], [x + b[i + 1][0], b[i + 1][1], z1], [x + b[i][0], b[i][1], z1], [0, 0, -1]); } }
    const z = n * dz, W = w - n * dw, H = h - n * dw * .6, q = point(W, 0, H, rise - n * dw * .6); k.poly('trim', q.map(([a, y]) => [x + a, Math.max(y, 5), z]).filter((p, i, l) => !i || Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) > .01), [0, 0, -1]); k.poly('door', [[x - W / 2, 0, z], [x + W / 2, 0, z], [x + W / 2, 5, z], [x - W / 2, 5, z]], [0, 0, -1]); if (near) k.block('trim', [x, 2.45, z - .3], [.35, 4.9, .6], { skip: 'bs' }); k.flat('stone', box(x - w / 2, x + w / 2, 0, z), .12); };

  const CB = near ? .45 : .66;
  k.within({ r: -7 * Math.PI / 180 }, () => {
    // Nave: no aisles, two tiers of windows between buttresses, one long slate roof.
    const { x0, x1, n: ZN, s: ZS, eave, ridge } = NAVE, mid = (ZN + ZS) / 2, len = x1 - x0, bay = [-76.6, -68.6, -59.7, -51.2, -43.2, -34.3];
    const nave = (flip) => bay.slice(1).flatMap((b, i) => { const c = (b + bay[i]) / 2, u = flip ? x1 - c : c - x0; return [win(u - 1.5, 1.7, 15.6, 22), win(u + 1.5, 1.7, 15.6, 22), ...(flip ? [] : [win(u, 3, 5.6, 12.4)])]; });
    k.wall('stone', [x0, ZN], [x1, ZN], 0, eave, nave(false)); k.wall('stone', [x1, ZS], [x0, ZS], 0, eave, [...nave(true), win(5.6, 3, 14.5, 22.4), win(13.6, 3, 14.5, 22.4)]);
    for (const [a, b] of [[[x0, ZN], [x1, ZN]], [[x1, ZS], [x0, ZS]]]) on(a, b, () => k.block('trim', [len / 2, eave - .3, -CB / 2], [len, .6, CB], { skip: 'sew' }));
    k.within({ x: (x0 + x1) / 2 + .5, z: mid }, () => k.roof('slate', len - 1, ZS - ZN + 1, eave, ridge - eave));
    // West front: a plain gable with three lancets and a small door.
    on([x0, ZS], [x0, ZN], (L) => { const c = L / 2; k.wall('stone', [0, 0], [L, 0], 0, 25.6, [win(c, 1.5, 15, 22.4), win(c - 2.7, 1.5, 15, 21.2), win(c + 2.7, 1.5, 15, 21.2), { u: c + 1.2, w: 2.6, y0: 0, y1: 5.6, depth: .6, glass: 'door' }], { top: [[L, 25.6], [c, 30], [0, 25.6]] });
      k.poly('stone', [[0, eave, 1.1], [L, eave, 1.1], [L, 25.6, 1.1], [c, 30, 1.1], [0, 25.6, 1.1]], [0, 0, 1]); for (const s of [0, L]) { k.quad('trim', [s, 25.6, 0], [c, 30, 0], [c, 30, 1.1], [s, 25.6, 1.1], [0, 1, 0]); k.quad('stone', [s, 0, 0], [s, 25.6, 0], [s, 25.6, 1.1], [s, 0, 1.1], [s ? 1 : -1, 0, 0]); }
      buttress(1.4, 2.6, [[1, 14], [.6, 21]]); buttress(L - 1.4, 2.6, [[1, 14], [.6, 21]]); if (near) for (const x of [6, L - 6]) k.block('trim', [x, 8, -.17], [.7, 16, .34], { skip: 'bs' }); k.block('trim', [c, 30.7, .5], [.18, 1.5, .18]); k.block('trim', [c, 30.9, .5], [.9, .18, .18], { skip: '' }); });
    // Buttresses of the nave; the two free-standing piers on the north carry flyers.
    on([x0, ZN], [x1, ZN], () => { for (const x of [-75.2, -68.6, -51.2]) { buttress(x - x0, 2.3, [[1.8, 14], [1, 21.5]]); if (near) pinnacle(x - x0, .1, 1, eave, eave + 1.6, eave + 4.6); } });
    for (const [x, z0, z1, y] of [[-43.4, -11.4, -4.8, 19.4], [-59.7, -9.4, -3.6, 18.2]]) { k.prism('stone', box(x - 1.45, x + 1.45, z0, z1), 0, y); k.band('trim', box(x - 1.45, x + 1.45, z0, z1), y - .6, y + .1, near ? .3 : .6, { lid: false }); if (near) k.band('trim', box(x - 1.45, x + 1.45, z0, z1), 9.4, 9.9, .28); pinnacle(x, (z0 + z1) / 2 - 1, 2, y, y + 3.4, y + 10); flyer([x, z1], [x, ZN], y - .8, 23.4, 1); pinnacle(x, .4, 1.5, 0, 25.4, 30); }
    for (const x of [-68.2, -59.7, -51.4, -43.2, -34.2]) { k.within({ x, z: ZS, r: Math.PI }, () => buttress(0, 2.1, [[5.4, 14.6], [2.4, 19.6]])); pinnacle(x, ZS + 4.4, 1.2, 15, 18.4, 22.4); }
    // North chapel, and low sacristies along the south side.
    { const R = [[-34.3, 1.6], [-34.3, -11.5], [-22.2, -11.5]]; k.wall('stone', R[0], R[1], 0, 14.8); k.wall('stone', R[1], R[2], 0, 14.8, [win(5.4, 4.2, 5, 12.8, { mull: 3 })]); k.flat('lead', box(-34.3, -22.2, -11.5, 1.6), 14.8); rail(R[0], R[1], 14.8); rail(R[1], R[2], 14.8); on(R[1], R[2], () => { hood(5.4, 0, 4.4, 9, 13, .35, near ? .3 : .6); buttress(1.1, 2, [[2.3, 12], [1.2, 15]]); }); pinnacle(-33.2, -11.2, 1.7, 14.6, 19.6, 27); }
    k.prism('stone', box(-76, -69.2, 30, 41.4), 0, 7.4, { cap: 'lead' }); k.prism('stone', box(-69.2, -21.7, ZS, 29.4), 0, 8.6, { cap: 'lead' });
    const low = (a, b, z, y, peaks) => { const w = (b - a) / peaks; k.wall('stone', [b, 29.4], [b, z], 0, y); k.wall('stone', [a, z], [a, 29.4], 0, y); for (let i = 0; i < peaks; i++) { const c = a + (i + .5) * w; k.wall('stone', [c + w / 2, z], [c - w / 2, z], 0, y, [win(w * .3, 1.5, 1.6, 4.6), win(w * .7, 1.5, 1.6, 4.6)], { top: [[w, y], [w / 2, y + 3.9], [0, y]] }); for (const s of [-1, 1]) k.quad('slate', [c + s * w / 2, y, z], [c, y + 3.9, z], [c, y + 3.9, 29.4], [c + s * w / 2, y, 29.4], [s, 1, 0]); k.poly('stone', [[c - w / 2, y, 29.4], [c + w / 2, y, 29.4], [c, y + 3.9, 29.4]], [0, 0, -1]); if (near) k.block('trim', [c, y + 4.4, z - .2], [.3, 1.2, .3]); } };
    low(-69.2, -40, 41.2, 6.2, 3); low(-40, -21.7, 37.7, 5.6, 2);

    // Transept: high walls, slate roof, a decorated front at each end.
    const TW = -15.2, TE = -4.2, TN = -11.4, TS = 34.9, tm = -9.8;
    k.wall('stone', [TE, 0], [TE, 27], 16, 33.2); k.wall('stone', [TW, 27], [TW, 0], 23, 34.2); k.wall('stone', [TW + 1.2, 0], [TW + 1.2, 27], 33, 34.2); k.flat('trim', box(TW, TW + 1.2, 0, 27), 34.2);
    for (const [x, y, s] of [[TE, 33.2, 1], [TW + 1.2, 33.2, -1]]) k.quad('slate', [x, y, TN + .9], [x, y, TS - .9], [tm, 35.2, TS - .9], [tm, 35.2, TN + .9], [s, 4, 0]);
    // Tower: x across the front, z = 0 its face, D deep. `N` carries the spire.
    const tower = (cx, z, r, D, N, low) => k.within({ x: cx, z, r }, () => {
      const W = 4.05, top = N ? 41.4 : 36.5, R = box(-W, W, 0, D), y1 = N ? 14.4 : 16.2, y2 = N ? 28.8 : 29, bel = N ? [30.6, 39.2] : [30, 35.4];
      k.walls('stone', R, 0, top, (i, L) => { const c = L / 2, side = i % 2, list = []; if (i === 2) return []; if (!side && low) list.push(win(c, 2.7, N ? 5 : 8.6, N ? 13 : 15)); if (side) list.push(win(c, 3.4, 17.4, 24.4)); const m = N ? (side ? 4 : 2) : 3, w = N ? 1.05 : .95, st = N ? 1.65 : 1.5; for (let j = 0; j < m; j++) list.push(win(c + (j - (m - 1) / 2) * st, w, ...bel, { depth: .9, glass: 'shade' })); return list; });
      k.within({ z: D, r: Math.PI }, () => { for (const x of N ? [-.85, .85] : [-1.5, 0, 1.5]) k.poly('shade', point(1.05, bel[0] + 5, bel[1], 1, 6).map(([a, y]) => [x + a, y, -(near ? .28 : .6)]), [0, 0, -1]); });
      // Blind traceried bay of the middle stage.
      k.poly('shade', point(2.7, 20.4, 27, 2.6).map(([a, y]) => [a, y, near ? -.26 : -.6]), [0, 0, -1]); hood(0, 0, 2.7, 20.4, 27, .35, near ? .5 : .95); if (near) for (const x of [-.45, .45]) k.block('trim', [x, 22.6, -.4], [.16, 4.4, .3], { skip: 'b' });
      if (low && near) hood(0, 0, 2.8, N ? 10 : 12, N ? 13.1 : 15.1, .3, .3);
      for (const [y, by] of [[y1, .3], [y2, .35], [top - .1, .55]]) if (near || y > 20) k.band('trim', R, y - .5, y, near ? by : .6, { lid: false });
      for (const s of [-1, 1]) { buttress(s * 3.1, 1.95, [[2.3, near ? 14 : 15], [1.5, 28.6], [.75, N ? 37 : 33]]); if (near) { pinnacle(s * 3.1, -1.75, .95, 14.4, 17, 21); pinnacle(s * 3.1, -1.05, .8, 28.8, 31, 34.6); k.within({ x: s * W, z: 0, r: s * Math.PI / 2 }, () => buttress(s * 1.1, 1.9, [[1.2, 14], [.7, 28.6], [.35, N ? 37 : 33]])); } }
      if (!N) { const P = [[-W, 1.2], [-W + 1.2, 0], [W - 1.2, 0], [W, 1.2], [W, D - 1.2], [W - 1.2, D], [-W + 1.2, D], [-W, D - 1.2]]; k.flat('lead', offset(R, .5), top); P.forEach((p, i) => rail(p, P[(i + 1) % 8], top, 1.3, .35)); return; }
      const Q = offset(R, .3), cz = D / 2, S = 3.45; k.flat('lead', offset(R, .55), top); Q.forEach((p, i) => rail(p, Q[(i + 1) % 4], top, 1.4, .35));
      k.within({ z: cz }, () => { const oct = circle(S, 8, 0, 0, Math.PI / 8); k.prism('stone', oct, top, 44.4, { top: false }); k.spire('trim', oct, 44.4, 80.4); k.block('trim', [0, 80.4, 0], [.3, 1.2, .3]);
        for (const a of [-1, 1]) for (const b of [-1, 1]) pinnacle(a * 3.3, b * (cz - .9), near ? 1.15 : 1.3, top, 46, 51.6);
        const rad = (y) => S * (80.4 - y) / 36; for (let e = 0; e < 8; e++) { k.within({ r: Math.PI / 8 + e * Math.PI / 4 }, () => { const m = near ? 13 : 6; for (let j = 0; j < m; j++) { const y = 46 + j * 33 / m, q = rad(y), g = near ? .34 : .6; k.poly('trim', [[q - .1, y + g * 1.6, 0], [q + g, y + g, 0], [q, y, g * .45]], [0, .2, 1]); k.poly('trim', [[q - .1, y + g * 1.6, 0], [q + g, y + g, 0], [q, y, -g * .45]], [0, .2, -1]); k.poly('trim', [[q, y, -g * .45], [q, y, g * .45], [q + g, y + g, 0]], [.3, -1, 0]); } });
          // Openwork of the spire: dark slits on every second face.
          k.within({ r: e * Math.PI / 4 }, () => { for (const [y, h] of near ? [[45.6, 3.4], [51.4, 2.6], [56.6, 2.2], [61.6, 1.8], [66.4, 1.4]] : e % 2 ? [] : [[45.6, 4.4], [54, 3.6], [62, 2.8]]) { const f = (v) => rad(v) * Math.cos(Math.PI / 8) + (near ? .27 : .6), w = rad(y) * (near ? .13 : .2); k.poly('shade', [[f(y), y, -w], [f(y), y, w], [f(y + h * .75), y + h * .75, w * .8], [f(y + h), y + h, 0], [f(y + h * .75), y + h * .75, -w * .8]], [1, .1, 0]); } }); } });
    });
    tower(-18.25, -11.9, 0, 11, true, false); tower(-1.8, -11.9, 0, 10.4, true, true); tower(-17.7, 35.4, Math.PI, 9.9, false, true); tower(-1.3, 35.4, Math.PI, 9.9, false, true);
    k.prism('stone', box(-22, TW, -.95, ZN), 0, 23.6, { cap: 'lead' }); k.prism('stone', box(-21.7, TW, ZS, 25.55), 0, 23.6, { cap: 'lead' }); pinnacle(-20.6, 24.6, 1.9, 23.6, 33.5, 42);
    const front = (cx, z, r, w, N) => k.within({ x: cx, z, r }, () => {
      const a = [-w / 2, 0], b = [w / 2, 0], pw = N ? 7.5 : 6.4, ph = N ? 11.2 : 10.2, top = N ? 35 : 34.8, yg = N ? 11.9 : 14.6, yl = N ? [15.4, 19] : [15, 19], c = w / 2;
      k.wall('stone', a, b, 0, top, [{ u: c, w: pw, y0: 0, y1: ph, arch: pw * .95, pointed: true, steps: near ? 10 : 6, glass: null }, ...(N ? [-1, 0, 1].map((i) => win(c + i * 2.4, 1.35, ...yl, { depth: .5 })) : [-1.5, -.5, .5, 1.5].map((i) => win(c + i * 1.75, 1.05, ...yl, { depth: .5 })))]);
      portal(0, pw, ph, N ? (near ? 5 : 3) : near ? 4 : 2); hood(0, 0, pw + (N ? .1 : .3), 5, ph + (N ? .1 : .2), N ? .35 : .5, near ? .35 : .6); rose(0, N ? 25.4 : 24.8, N ? 3.5 : 3.35);
      // Open gable or gallery over the portal, upper balustrade and crest.
      if (N) { k.block('trim', [0, yg - .2, -.3], [w, .4, .6], { skip: 'ews' }); rail([a[0], -.55], [b[0], -.55], yg, 2.5, near ? .3 : .55); } else { const g = near ? -.45 : -.7; for (const s of [-1, 1]) { k.quad('trim', [s * 4, 8.4, g], [s * 3.3, 8.4, g], [0, 13.9, g], [0, 15.2, g], [0, 0, -1]); k.quad('trim', [s * 4, 8.4, g], [0, 15.2, g], [0, 15.2, 0], [s * 4, 8.4, 0], [s, .6, 0]); if (near) k.quad('trim', [s * 3.3, 8.4, g], [0, 13.9, g], [0, 13.9, 0], [s * 3.3, 8.4, 0], [-s, -.6, 0]); } }
      k.block('trim', [0, 20.2, -.2], [w, .4, .4], { skip: 'ews' }); k.block('trim', [0, 30.9, -.3], [w, .4, .6], { skip: 'ews' }); rail([a[0], -.55], [b[0], -.55], 31.1, 1.2, near ? .25 : .55);
      k.quad('stone', [a[0], 30, .9], [b[0], 30, .9], [b[0], top, .9], [a[0], top, .9], [0, 0, 1]); k.quad('trim', [a[0], top, 0], [b[0], top, 0], [b[0], top, .9], [a[0], top, .9], [0, 1, 0]); if (N) rail(a, b, top, 1.2, .3); });
    front(-10.03, TN, 0, 8.36, true); front(-9.5, TS, Math.PI, 8.3, false);

    // Choir: tall traceried windows, slate roof hipped over the apse.
    const choir = [[TE, 3.2], ...APSE, [TE, 18.1]], ce = 30.1;
    choir.slice(0, -1).forEach((p, i) => { const q = choir[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]), at = L > 10 ? [5.4, 11.75, 18.2, 23.6].map((u) => (i ? L - u : u)) : [L / 2]; const list = at.filter((u) => u < L - 1.2 && u > 1.2).map((u) => win(u, L > 10 && (i ? L - u : u) > 20 ? 1.8 : L > 10 ? 3.6 : 2.7, 18.4, 28.2)); k.wall('stone', p, q, 16, ce, list); on(p, q, () => { if (near) for (const o of list) hood(o.u, 0, o.w + .1, 25, 28.25, .3, .3); k.block('trim', [L / 2, ce - .3, -CB / 2], [L + .3, .6, CB], { skip: 's' }); }); });
    const eaves = [[tm, 3.2], ...APSE, [tm, 18.1]].map(([x, z]) => [x + (x > 20 ? (x - 20) * .06 : 0), z < 10.7 ? z - .6 : z + .6]), rx = 22.6, rz = 10.65, ry = 35.3;
    eaves.slice(0, -1).forEach((p, i) => { const q = eaves[i + 1], long = i === 0 || i === eaves.length - 2, m = [(p[0] + q[0]) / 2 - rx, 4, (p[1] + q[1]) / 2 - rz]; if (long) k.poly('slate', [[p[0], ce, p[1]], [q[0], ce, q[1]], ...(i ? [[tm, ry, rz], [rx, ry, rz]] : [[rx, ry, rz], [tm, ry, rz]])], [0, 4, m[2]]); else k.poly('slate', [[p[0], ce, p[1]], [q[0], ce, q[1]], [rx, ry, rz]], m); });
    if (near) for (const [x, s] of [[3, -1], [14, -1], [2, 1], [13, 1]]) k.within({ x, z: rz + s * 4.6, r: s > 0 ? Math.PI : 0 }, () => { k.block('slate', [0, 32.9, 0], [1.3, 1.2, 1.6], { skip: 'bs' }); });

    // Ambulatory and chapels: windows on every face, parapet, low tiled roofs.
    const e = 14.6, hi = 16.7, ring = [[2.2, -11.9], ...CHAPELS.flatMap((c) => c.p), [2.6, 34.9]];
    const cut = near ? .3 : .6, NS = [4.6, 10.75, 17.4], SS = [5, 11.2, 18];
    ring.slice(0, -1).forEach((p, i) => { const q = ring[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]), last = i === ring.length - 2, us = L > 10 ? (last ? SS.map((x) => p[0] - x) : NS.map((x) => x - p[0])) : L > 3.4 ? [L / 2] : [], w = L > 10 ? 3 : Math.min(2.7, L * .56); k.wall('stone', p, q, 0, e, us.map((u) => win(u, w, 4.6, 12.6, { mull: L > 10 ? 2 : 1 }))); on(p, q, () => { for (const u of us) if (near) hood(u, 0, w + .1, 9, 12.65, .3, .3); k.block('trim', [L / 2, e - .25, -CB / 2], [L + .2, .5, CB], { skip: 's' }); if (near) k.block('trim', [L / 2, 3.6, -.15], [L - 1.7, .4, .3], { skip: 's' }); }); rail(p, q, e, 1.1, .3); });
    const slope = (mat, a, b, c, d) => k.poly(mat, [[a[0], e, a[1]], [b[0], e, b[1]], [c[0], hi, c[1]], ...(d ? [[d[0], hi, d[1]]] : [])], [0, 1, 0]);
    slope('tile2', [2.2, -11.9], [21.9, -11.9], [22, -4], [2.2, -4]); slope('tile', [22.4, 34.9], [2.6, 34.9], [2.6, 26.4], [22.6, 26.4]);
    k.flat('tile', [[TE, -4], ...INNER, [TE, 26.4]], hi);
    CHAPELS.forEach((c, i) => { const P = [...c.p.map((p) => [...p, e]), [...INNER[i + 1], hi], [...INNER[i], hi]], t = [c.top[0], 17.9, c.top[1]]; P.forEach((p, j) => { const q = P[(j + 1) % P.length]; k.poly(c.mat, [[p[0], p[2], p[1]], [q[0], q[2], q[1]], t], [0, 1, 0]); }); const next = CHAPELS[i + 1]; if (next) k.poly('tile', [[...c.p.at(-1), e], [...next.p[0], e], [...INNER[i + 1], hi]].map(([x, z, y]) => [x, y, z]), [0, 1, 0]);
      c.p.slice(1, -1).forEach((p) => { const r = Math.atan2(p[1] - c.top[1], p[0] - c.top[0]) + Math.PI / 2; k.within({ x: p[0], z: p[1], r }, () => { k.block('stone', [0, 7.2, -.3], [.95, 14.4, 1.3], { skip: 'bs' }); pinnacle(0, -.35, .8, 14.4, 16.6, 19.6); }); }); });
    // Flying buttresses in two flights, each pier crowned by pinnacles.
    const fly = (wall, out) => { const L = Math.hypot(out[0] - wall[0], out[1] - wall[1]), m = mix(wall, out, 6.6 / L), r = Math.atan2(out[1] - wall[1], out[0] - wall[0]) + Math.PI / 2, near1 = mix(wall, out, 5.9 / L), near2 = mix(wall, out, 7.3 / L), o1 = mix(wall, out, 1 - 1.6 / L); k.within({ x: out[0], z: out[1], r }, () => { k.block('stone', [0, 9.8, .1], [2, 19.6, 3.4]); if (near) { k.block('trim', [0, 14.4, .1], [2.6, .4, 4], { skip: '' }); k.block('trim', [0, 19.7, .1], [2.6, .4, 4], { skip: '' }); pinnacle(0, -.95, 1.05, 19.9, 22.6, 26.6); } pinnacle(0, near ? .85 : .1, near ? 1.4 : 1.8, 19.6, 24, 29.4); }); pinnacle(m[0], m[1], 1.4, 16.6, 25.4, 30.6, r); flyer(near1, wall, 23.6, 27.4); flyer(o1, near2, 18.6, 21.8); };
    for (const x of [7.55, 13.95, 20.6]) fly([x, 3.2], [x, -12.4]); for (const x of [8.2, 14.4, 21.1]) fly([x, 17.9], [x, 35.4]); PIERS.forEach(([a, b]) => fly(a, b));
  });
  return k.finish();
}
