// Palais du Parlement du Dauphiné: a cream wing with six cross windows, the corbelled Gothic chapel under its slate spirelet,
// the blue-grey Renaissance wing with its pedimented gate, and the 1890s wings on the quay round two courts.
import { masonry, circle, outward } from './palais-parlement-dauphine-parts.js';
import { PALETTES, SPEC } from './config.js';

const EAVE = 12, SOLE = -.8;
// Outer walls, walked with the street on the left hand: quay, north-east corner, east, south-east pavilion, square, west.
const RING = [[-44.2, -39.1], [30.6, -63.7], [36, -63.1], [40.7, -7.2], [35.2, -6.7], [35.1, -5.1], [27.1, -6.2], [7.4, -9.3], [2, -7.95], [-26.2, -6.4], [-34.1, -3.9]];
const len = (a, c) => Math.hypot(c[0] - a[0], c[1] - a[1]);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', greyTrim: 'grey', court: 'stone', brick: 'stone' } }), { near } = k;

  /** A ring with every side moved inwards by its own distance (or by one distance at each end). */
  const inset = (ring, d) => {
    const lines = ring.map((p, i) => { const q = ring[(i + 1) % ring.length], L = len(p, q), n = [-(q[1] - p[1]) / L, (q[0] - p[0]) / L], [e, f] = Array.isArray(d[i]) ? d[i] : [d[i], d[i]]; return [[p[0] + n[0] * e, p[1] + n[1] * e], [q[0] + n[0] * f, q[1] + n[1] * f]]; });
    return ring.map((_, i) => { const [a, b] = lines[(i + ring.length - 1) % ring.length], [c, e] = lines[i], r = [b[0] - a[0], b[1] - a[1]], s = [e[0] - c[0], e[1] - c[1]], t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]); return [a[0] + r[0] * t, a[1] + r[1] * t]; });
  };
  /** Broken roof: `steps` = [height, inward distance of each side]; steep slopes in slate, the crown in zinc. */
  const mansard = (ring, y0, steps, mats = ['slate', 'zinc']) => {
    let lo = ring, yl = y0;
    steps.forEach(([y, d], j) => { const hi = inset(ring, d); lo.forEach((p, i) => { const n = (i + 1) % lo.length, q = lo[n], L = len(ring[i], ring[(i + 1) % ring.length]), h = [(ring[(i + 1) % ring.length][1] - ring[i][1]) / L, .6, -(ring[(i + 1) % ring.length][0] - ring[i][0]) / L]; k.quad(mats[Math.min(j, mats.length - 1)], [p[0], yl, p[1]], [q[0], yl, q[1]], [hi[n][0], y, hi[n][1]], [hi[i][0], y, hi[i][1]], h); }); lo = hi; yl = y; });
    k.flat(mats.at(-1), lo, yl);
  };
  /** Run `fn` with +X along the wall seen from outside (left to right), -Z pointing out of it... turned so that the wall is z = 0 and the street is at +Z. */
  const facing = (a, c, fn) => k.within({ x: c[0], z: c[1], r: Math.atan2(a[1] - c[1], a[0] - c[0]) }, () => fn(len(a, c)));
  /** Moulding along some sides of the ring, each in its own stone. */
  const mould = (mats, y0, y1, by) => { const o = inset(RING, RING.map(() => -by)); RING.forEach((p, i) => { const m = mats(i); if (!m) return; const j = (i + 1) % RING.length, q = RING[j], u = o[i], v = o[j]; k.wall(m, u, v, y0, y1); k.quad(m, [p[0], y1, p[1]], [q[0], y1, q[1]], [v[0], y1, v[1]], [u[0], y1, u[1]], [0, 1, 0]); if (near) k.quad(m, [p[0], y0, p[1]], [q[0], y0, q[1]], [v[0], y0, v[1]], [u[0], y0, u[1]], [0, -1, 0]); }); };

  /** Stone dormer standing on the cornice: cross window, entablature, small rounded pediment. Centre x on a wall seen from outside. */
  const dormer = (m, t, x, w = 2.3, back = 2.6) => k.within({ x, z: -.15 }, () => {
    const X = w / 2, y0 = EAVE - .1, y1 = 15, list = [{ u: X, w: w * .6, y0: 12.6, y1: 14.7, depth: .3 }];
    k.wall(m, [X, 0], [-X, 0], y0, y1, list);
    for (const s of [-1, 1]) k.quad(m, [s * X, y0, 0], [s * X, y1, 0], [s * X, y1, -back], [s * X, y0, -back], [s, 0, 0]);
    if (near) { k.block(t, [0, 13.65, -.12], [.16, 2.1, .14], { skip: 'nbt' }); k.block(t, [0, 13.75, -.14], [w * .6, .14, .12], { skip: 'nwe' }); }
    k.block(t, [0, 15.15, -back / 2 + .1], [w + .5, .3, back + .4], { skip: 'n' });
    // scrolled shoulders and round top
    k.block(t, [0, 15.75, -.2], [w * .72, .9, .5], { skip: 'bt' });
    const r = w * .43, n = near ? 6 : 3, at = (i, z) => { const a = i / n * Math.PI; return [Math.cos(a) * r, 16.2 + Math.sin(a) * .72, z]; };
    k.poly(t, Array.from({ length: n + 1 }, (_, i) => at(i, .15)), [0, 0, 1]); k.poly(t, Array.from({ length: n + 1 }, (_, i) => at(i, -.55)), [0, 0, -1]);
    for (let i = 0; i < n; i++) k.quad(t, at(i, .15), at(i + 1, .15), at(i + 1, -.55), at(i, -.55), [Math.cos((i + .5) / n * Math.PI), Math.sin((i + .5) / n * Math.PI), 0]);
    k.quad(t, [-r, 16.2, .15], [r, 16.2, .15], [r, 16.2, -.55], [-r, 16.2, -.55], [0, -1, 0]);
    k.quad('slate', [-X, 15.3, .1], [0, 16.15, -.45], [0, 16.15, -back], [-X, 15.3, -back], [-1, 1, 0]); k.quad('slate', [X, 15.3, .1], [0, 16.15, -.45], [0, 16.15, -back], [X, 15.3, -back], [1, 1, 0]);
  });
  /** Chimney slab standing across the roof: brick sides, stone corners and a round-backed cap. */
  const chimney = (x, z, w, d, y0, y1, r = 0) => k.within({ x, z, r }, () => { k.block('brick', [0, (y0 + y1 - .9) / 2, 0], [w, y1 - .9 - y0, d], { skip: 'bt' }); if (near) for (const s of [-1, 1]) k.block('trim', [0, (y0 + y1 - .9) / 2, s * (d / 2 - .05)], [w + .44, y1 - .9 - y0, .5], { skip: 'bt' }); k.block('trim', [0, y1 - .65, 0], [w + .5, .5, d + .5], { skip: '' }); k.block('trim', [0, y1 - .2, 0], [w + .1, .4, d + .1]); });
  const finial = (x, z, y0, y1) => k.lathe('slate', x, z, near ? [[.22, y0], [.3, y0 + .35], [.1, y0 + .7], [.05, y1 - .3], [0, y1]] : [[.2, y0], [0, y1]], near ? 6 : 3);

  // ---- Later elevations (quay, east, west and the corner pavilions): string course, plain ground floor, pedimented tall windows.
  const plain = (a, c, n, u0 = 0, u1 = len(a, c)) => {
    const p = (u1 - u0) / n, us = Array.from({ length: n }, (_, i) => u0 + (i + .5) * p), list = us.flatMap((u) => [{ u, w: 1.25, y0: 1.2, y1: 3.4, depth: .3 }, { u, w: 1.35, y0: 5.9, y1: 9.3, depth: .32, mull: near ? 1 : 0, bar: .05 }]);
    k.wall('stone', a, c, SOLE, EAVE, list, { left: true });
    if (near) facing(a, c, (L) => {
      for (const u of us) { k.block('trim', [u, 9.72, .14], [2, .2, .28], { skip: 'n' }); k.poly('trim', [[u - 1, 9.82, .26], [u + 1, 9.82, .26], [u, 10.5, .26]], [0, 0, 1]); for (const s of [-1, 1]) k.quad('trim', [u + s, 9.82, 0], [u + s, 9.82, .26], [u, 10.5, .26], [u, 10.5, 0], [s, 1, 0]); k.block('trim', [u, 5.75, .1], [1.75, .2, .2], { skip: 'n' }); k.block('trim', [u, 3.62, .1], [1.8, .24, .2], { skip: 'n' }); }
      for (const u of [.55, L - .55]) { k.block('trim', [u, 7.9, .12], [.8, 5.5, .24], { skip: 'nbt' }); k.block('trim', [u, 10.95, .16], [1, .7, .32], { skip: 'n' }); }
    });
  };
  const E = (i) => [RING[i], RING[(i + 1) % RING.length]];
  plain(...E(0), near ? 23 : 12); plain(...E(1), 1); plain(...E(2), near ? 16 : 9); plain(...E(3), 1); k.wall('stone', ...E(4), SOLE, EAVE); plain(...E(5), 2); plain(...E(9), 2); plain(...E(10), near ? 10 : 6);
  const greyEdge = (i) => i === 6 || i === 7;
  mould((i) => (greyEdge(i) ? 'greyTrim' : 'trim'), 11.35, EAVE + .1, near ? .5 : .6);
  mould((i) => (greyEdge(i) ? 'greyTrim' : 'trim'), 4.95, 5.3, near ? .28 : .5); if (near) { mould((i) => (greyEdge(i) ? 'greyTrim' : 'trim'), SOLE, .7, .24); }
  // Dormers of the quay (the middle one is double and arched), of the east and of the west side.
  facing(...E(0), (L) => { for (const u of [-39.5, -18, 3, 27]) dormer('stone', 'trim', L - (u + 46), 2.4); const u = L - 38.6; k.within({ x: u }, () => { dormer('stone', 'trim', -1.25, 2.4); dormer('stone', 'trim', 1.25, 2.4); k.block('trim', [0, 16.6, -.9], [5.4, .5, 1.6], { skip: 'n' }); const n = near ? 8 : 4, at = (i, z) => { const t = i / n * Math.PI; return [Math.cos(t) * 2.7, 16.85 + Math.sin(t) * 1.5, z]; }; for (const z of [-.15, -1.7]) k.poly('trim', Array.from({ length: n + 1 }, (_, i) => at(i, z)), [0, 0, z < -1 ? -1 : 1]); for (let i = 0; i < n; i++) k.quad('trim', at(i, -.15), at(i + 1, -.15), at(i + 1, -1.7), at(i, -1.7), [Math.cos((i + .5) / n * Math.PI), Math.sin((i + .5) / n * Math.PI), 0]); }); });
  facing(...E(2), (L) => { for (const u of [6, 19.5, 36, 49.5]) dormer('stone', 'trim', L - u, 2.3, 2.2); });
  facing(...E(10), () => { for (const u of [8.5, 21, 32.5]) dormer('stone', 'trim', u, 2.3); });
  facing(...E(5), (L) => dormer('stone', 'trim', L / 2, 2.6)); facing(...E(9), (L) => dormer('stone', 'trim', L / 2, 2.6));

  // ---- The two old wings on the square. Bays are given by their middle, from the viewer's left.
  const cross = (u) => ({ u, w: 1.95, y0: 5.75, y1: 9.75, depth: .38, mull: 1, bar: .1, cross: true });
  const lights = (m, t, a, c, list) => {
    if (!near) list = list.flatMap((o) => (o.cross ? [-.52, .52].flatMap((e) => [[o.y0, 7.6], [7.9, o.y1]].map(([y0, y1]) => ({ ...o, u: o.u + e, w: .78, y0, y1 }))) : [o]));
    k.wall(m, a, c, SOLE, EAVE, list, { left: true, side: t });
    if (near) facing(a, c, () => { for (const o of list) if (o.cross || o.bars) for (const y of [7.1, 8.45]) k.block(t, [o.u, y, -.13], [o.w, .2, .2], { skip: 'nwe' }); });
  };
  /** Pier between two bays: column on a bracket, deep capital half way, colonnette up to the frieze. */
  const pier = (t, u, w = 1) => { if (near) { k.block(t, [u, 5.55, .22], [.75 * w, .5, .44], { skip: 'n' }); k.block(t, [u, 6.8, .15], [.46 * w, 2, .3], { skip: 'nbt' }); k.block(t, [u, 8.05, .26], [.86 * w, .62, .52], { skip: 'n' }); k.block(t, [u, 9.6, .13], [.34 * w, 2.5, .26], { skip: 'nbt' }); k.block(t, [u, 11.05, .2], [.6 * w, .55, .4], { skip: 'n' }); } else k.block(t, [u, 8.3, .3], [.6, 6, .6], { skip: 'nbt' }); };
  /** Blind arch with its medallion in the band under the first floor. */
  const blind = (m, t, u, r) => { if (!near) return; k.archivolt(t, [u + r + 1, 0], [u - r - 1, 0], r + 1, 3.95, r - .18, .18, .13, { rise: .8, steps: 8 }); k.lathe(t, 0, 0, [], 3); const n = 10; for (let i = 0; i < n; i++) { const q = (R, j) => [u + Math.cos(j / n * Math.PI * 2) * R, 4.3 + Math.sin(j / n * Math.PI * 2) * R, .13]; k.quad(t, q(.16, i), q(.3, i), q(.3, i + 1), q(.16, i + 1), [0, 0, 1]); } k.block(t, [u - r, 2.4, .07], [.24, 3.2, .14], { skip: 'nbt' }); };

  { // Cream wing: small window, six cross windows, arms, ogee gate, then the chapel.
    const [a, c] = E(8), P = 2.83, B0 = 3, six = Array.from({ length: 6 }, (_, i) => B0 + (i + .5) * P), low = Array.from({ length: 7 }, (_, i) => .3 + (i + .5) * P), gate = 22.3;
    lights('stone', 'trim', a, c, [...six.map(cross), { u: 1.6, w: .95, y0: 5.8, y1: 7.6, depth: .3 }, ...low.map((u) => ({ u, w: 1.35, y0: 1.15, y1: 3.35, depth: .35 })), { u: gate, w: 2.3, y0: SOLE, y1: 3.5, arch: .9, depth: .6, glass: 'wood', keepDepth: true }, { u: gate - 1, w: .8, y0: 5.8, y1: 8.1, depth: .3 }, { u: gate + 1, w: .8, y0: 5.8, y1: 8.1, depth: .3 }]);
    facing(a, c, () => {
      for (let i = 0; i <= 6; i++) pier('trim', B0 + i * P);
      for (const u of six) if (near) k.block('trim', [u, 10.6, .12], [1.7, .8, .24], { skip: 'n' });
      for (const u of low) blind('stone', 'trim', u, P / 2);
      for (const u of [4.2, 9.9, 15.2, 20.4]) dormer('stone', 'trim', u);
      if (near) { // ogee hood of the gate, and the shields above
        const o = [[-1.55, 2.5], [-1.5, 3.3], [-1.1, 3.95], [-.5, 4.45], [-.12, 5.2], [0, 6.1], [.12, 5.2], [.5, 4.45], [1.1, 3.95], [1.5, 3.3], [1.55, 2.5]];
        for (let i = 0; i < o.length - 1; i++) { const [p, q] = [o[i], o[i + 1]], g = (v, s, z) => [gate + v[0] * s, v[1] + (s - 1) * 1.6, z]; k.quad('trim', g(p, 1, .22), g(q, 1, .22), g(q, 1.16, .22), g(p, 1.16, .22), [0, 0, 1]); k.quad('trim', g(p, 1.16, 0), g(q, 1.16, 0), g(q, 1.16, .22), g(p, 1.16, .22), [p[0] + q[0], 1, 0]); }
        for (const s of [-1, 1]) k.block('trim', [gate + s * 1.75, 2.6, .16], [.28, 6, .32], { skip: 'nb' });
        k.within({ r: Math.PI, x: gate }, () => { k.boss('trim', 0, 10, 0, .7, .85, .16); for (const [x, y] of [[-1, 9.6], [1, 9.6], [-.6, 8.75], [.6, 8.75]]) k.boss('trim', x, y, 0, .34, .4, .1, x); k.boss('trim', 0, 7.4, 0, .24, .5, .2); });
      }
    });
  }
  { // Blue-grey wing: one bay on the turn, then window, gate under its pediment, window and three cross windows.
    const [a, c] = E(7), L = len(a, c); lights('grey', 'greyTrim', a, c, [cross(3.35), { u: 1.6, w: 1.1, y0: 1.15, y1: 3.35, depth: .35 }, { u: 4.1, w: 1.1, y0: 1.15, y1: 3.35, depth: .35 }].filter((o) => o.u < L));
    facing(a, c, () => { pier('greyTrim', 1.95); if (near) k.block('greyTrim', [3.35, 10.6, .12], [1.7, .8, .24], { skip: 'n' }); blind('grey', 'greyTrim', 1.75, 1.3); blind('grey', 'greyTrim', 4.35, 1.1); dormer('grey', 'greyTrim', 3.3); });
    const [e, f] = E(6), one = (u) => ({ ...cross(u), w: 1.05, mull: 0, bars: true, cross: false }), gate = 3.75, wide = [9.4, 12.6, 15.8];
    lights('grey', 'greyTrim', e, f, [one(1.1), one(6.5), ...wide.map(cross), { u: 18.6, w: .95, y0: 5.8, y1: 7.6, depth: .3 }, { u: gate, w: 2.8, y0: SOLE, y1: 3.75, arch: .8, depth: .7, glass: 'wood', keepDepth: true }, ...[1.1, 6.5, 9.4, 12.6, 15.8, 18.6].map((u) => ({ u, w: 1.2, y0: 1.15, y1: 3.35, depth: .35 }))]);
    facing(e, f, () => {
      for (const u of [.2, 2.05, 5.5, 7.6, 11, 14.2, 17.4]) pier('greyTrim', u);
      for (const u of [1.1, 6.5]) if (near) k.block('greyTrim', [u, 10.6, .12], [.9, .8, .24], { skip: 'n' });
      for (const u of [gate, ...wide]) if (near) k.block('greyTrim', [u, 10.75, .12], [1.8, .8, .24], { skip: 'n' });
      for (const u of [1.1, 6.5, 9.4, 12.6, 15.8, 18.6]) blind('grey', 'greyTrim', u, 1.25);
      // Pediment over the statue niche, two small niches, moulded arch over the gate.
      const y = near ? 8.6 : 8.5, by = near ? .34 : .8; k.block('greyTrim', [gate, y - .12, by / 2], [3.3, .24, by], { skip: 'n' }); k.poly('trim', [[gate - 1.65, y, by - .1], [gate + 1.65, y, by - .1], [gate, y + 1.25, by - .1]], [0, 0, 1]); for (const s of [-1, 1]) k.quad('greyTrim', [gate + s * 1.65, y, 0], [gate + s * 1.65, y, by], [gate, y + 1.25, by], [gate, y + 1.25, 0], [s, 1, 0]);
      if (near) { k.lathe('trim', gate, .32, [[.24, 5.5], [.3, 5.9], [.2, 6.9], [.26, 7.3], [.1, 7.55], [.14, 7.8], [0, 8]], 6); k.block('greyTrim', [gate, 5.4, .3], [.8, .25, .6], { skip: 'n' }); for (const s of [-1, 1]) { k.archivolt('greyTrim', [gate + s * 1.05 + 1, 0], [gate + s * 1.05 - 1, 0], 1, 6.9, .26, .14, .2, { steps: 6 }); for (const q of [-.33, .33]) k.block('greyTrim', [gate + s * 1.05 + q, 6.25, .1], [.14, 1.3, .2], { skip: 'nb' }); } k.archivolt('greyTrim', [gate + 2.6, 0], [gate - 2.6, 0], 2.6, 2.95, 1.45, .32, .24, { rise: 1.1, steps: 10 }); }
      for (const u of [3.7, 9.4, 15.8]) dormer('grey', 'greyTrim', u);
    });
  }
  // ---- The chapel: five sides corbelled out over the square between the two wings, two pointed windows, slate spirelet.
  k.within({ x: -.45, z: -8.35 }, () => {
    const side = [[2.45, 0], [2.2, 1.2], [0, 2.15], [-2.2, 1.2], [-2.45, 0]], s = (f, dz = 0) => side.map(([x, z]) => [x * f, z * f + dz]); // seen from the square: right to left
    const strip = (m, lo, y0, hi, y1) => { for (let i = 0; i < 4; i++) { const p = lo[i], q = lo[i + 1]; k.quad(m, [p[0], y0, p[1]], [q[0], y0, q[1]], [hi[i + 1][0], y1, hi[i + 1][1]], [hi[i][0], y1, hi[i][1]], [q[1] - p[1], -.2, p[0] - q[0]]); } };
    strip('trim', s(.55, .1), 2.9, s(1), 4.9);
    for (let i = 0; i < 4; i++) { const p = side[i], q = side[i + 1], L = len(p, q), mid = i === 1 || i === 2; k.wall('stone', p, q, 4.9, 13.7, mid ? [{ u: L / 2, w: 1.05, y0: 5.6, y1: 8.3, arch: .85, pointed: true, depth: .3, side: 'trim' }, { u: L / 2, w: .9, y0: 10.7, y1: 12.9, depth: .28, side: 'trim' }] : []);
      if (near && mid) facing(p, q, () => { k.archivolt('trim', [L, 0], [0, 0], L / 2, 7.55, .58, .14, .14, { rise: .95, steps: 8 }); k.poly('trim', [[L / 2 - .2, 8.55, .12], [L / 2 + .2, 8.55, .12], [L / 2, 10.1, .12]], [0, 0, 1]); k.boss('trim', L / 2, 9.2, 0, .2, .2, -.24); }); }
    if (near) { for (const [x, z] of side.slice(1, 4)) { k.block('trim', [x, 7.2, z], [.34, 4.6, .34], { skip: '' }); k.spire('trim', [[x - .24, z - .24], [x + .24, z - .24], [x + .24, z + .24], [x - .24, z + .24]], 9.5, 11.1); } }
    const band = (y0, y1, f) => { strip('trim', s(f), y0, s(f), y1); for (const [y, u] of [[y1, 1], [y0, -1]]) k.poly('trim', s(f).map(([x, z]) => [x, y, z]), [0, u, 0]); };
    if (near) band(4.75, 5.1, 1.07); band(13.5, 13.9, 1.12);
    for (const e of [-1, 1]) k.quad('stone', [e * 2.45, 11, 0], [e * 2.45, 13.7, 0], [e * 2.45, 13.7, -3.4], [e * 2.45, 11, -3.4], [e, 0, 0]);
    const r = [...s(1.13), [-2.77, -5.2], [2.77, -5.2]]; k.spire('slate', outward(r), 13.9, 21.9, [0, -1.7]); finial(0, -1.7, 21.6, 24.6);
  });

  // ---- Roofs. Crowns of the later wings are zinc behind steep slate; the two old wings share one high slate ridge that bends at the chapel.
  mansard([[36, -63.1], [40.7, -7.2], [31, -6.35], [26.2, -60.9]], EAVE + .1, [[17, [2.4, 3.2, 3.2, 3]], [18.3, [4.3, 6.5, 5.3, 6]]]);
  mansard([[-44.2, -39.1], [30.6, -63.7], [33.4, -50.8], [-40.9, -28.7]], EAVE + .1, [[17, [3.3, 3, [3, 3.9], 3.3]], [18.2, [6.2, 6, [4.2, 6.8], 6.5]]]);
  mansard([[-34.1, -3.9], [-44.2, -39.1], [-32.1, -42.6], [-21.9, -7.1]], EAVE + .1, [[17, [3.3, 3.3, 2.6, 3.3]], [18.3, [7.4, 6.2, 5.1, 7.5]]]);
  mansard([[35.1, -5.1], [26, -6.4], [25, -17], [36.4, -16.2]], EAVE + .1, [[16.7, [3.2, 3, 3.2, 3]], [17.5, [5, 4, 5, 4]]]);
  const eave = [[-26.2, -6.4], [2, -7.95], [7.4, -9.3], [13, -8.45], [27.1, -6.2]], ridge = [[-23.6, -12], [-1, -12.8], [7.6, -14.9], [12.5, -14], [23.8, -12.2]], back = [[-26.6, -16.4], [-1.4, -17], [8, -19], [13.2, -18], [27, -16.6]], RY = 20.9, BY = 13.8, p3 = ([x, z], y) => [x, y, z];
  for (let i = 0; i < 4; i++) { const j = i + 1; k.poly('slate', [p3(eave[i], EAVE + .1), p3(eave[j], EAVE + .1), p3(ridge[j], RY), p3(ridge[i], RY)], [0, 1, 1]); k.poly('slate', [p3(back[i], BY), p3(back[j], BY), p3(ridge[j], RY), p3(ridge[i], RY)], [0, 1, -1]); if (near) { const a = ridge[i], c = ridge[j], L = len(a, c); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => k.block('zinc', [L / 2, RY + .02, 0], [L, .26, .4])); } }
  k.poly('slate', [p3(eave[0], EAVE), p3(back[0], BY), p3(ridge[0], RY)], [-1, .5, 0]); k.poly('slate', [p3(eave[4], EAVE), p3(back[4], BY), p3(ridge[4], RY)], [1, .5, 0]);
  // attic wall of the old wings towards the courts
  for (let i = 0; i < 4; i++) { const L = len(back[i], back[i + 1]), n = Math.floor(L / (near ? 3 : 5)); k.wall('court', back[i], back[i + 1], 8.8, BY, Array.from({ length: n }, (_, j) => ({ u: (j + .5) * L / n, w: 1.1, y0: 11, y1: 12.7, depth: .25 }))); }
  // Corner spirelets with their finials, and the chimneys.
  for (const [x, z] of [[-31.2, -9.3], [31.4, -9.8]]) { k.spire('slate', [[x - 2.6, z - 2.6], [x + 2.6, z - 2.6], [x + 2.6, z + 2.6], [x - 2.6, z + 2.6]], 14.6, 20.6); finial(x, z, 20.3, 23); }
  for (const [x, z, d] of [[-19, -12, 4.2], [-4, -12.5, 3.4], [10, -13.9, 2.6], [14.2, -13, 2.8]]) chimney(x, z, .95, d, 16, 22.4);
  chimney(27.2, -9.5, 3, 1, 15, 19.9, .1); chimney(-34, -12, 1, 2, 15, 20.1); chimney(-27.8, -10.5, 1, 3, 15, 20); chimney(35, -11.6, 2, 1, 15, 19.6); chimney(-36.7, -25, 1.2, 2.4, 15.5, 20.2, -1.3); chimney(-36, -34.5, 2.2, 1, 15.5, 19.9); chimney(27.5, -58.3, 1, 2, 16, 20);

  // ---- Courts: low zinc roofs round two open yards, the middle wing between them, the round lantern.
  const yards = [{ foot: [[-28.6, -31.6], [-2.6, -40.2], [-2.6, -17], [-24.8, -16.5]], yard: [[-22, -30], [-5.2, -35.1], [-5, -20.4], [-21.4, -20.4]], n: [4, 5, 4, 2] }, { foot: [[10.8, -43.8], [28.4, -49.6], [31, -16.8], [10.8, -18.4]], yard: [[10.9, -38.4], [21, -38.4], [21.3, -24.8], [10.9, -24.8]], n: [3, 4, 3, 3] }];
  yards.forEach(({ foot, yard, n }, m) => foot.forEach((p, i) => { const j = (i + 1) % 4; if (!(m && i === 3)) k.poly('zinc', [p3(p, 11), p3(foot[j], 11), p3(yard[j], 9.2), p3(yard[i], 9.2)], [0, 1, 0]); if (m && i === 3) return; const a = yard[j], c = yard[i], L = len(a, c); k.wall('court', a, c, SOLE, 9.2, Array.from({ length: n[i] }, (_, q) => [1, 5.4].map((y) => ({ u: (q + .5) * L / n[i], w: 1.4, y0: y, y1: y + 2.6, depth: .3 }))).flat()); }));
  const X0 = -2.6, X1 = 10.8, yardWins = (L, n) => Array.from({ length: n }, (_, i) => [1, 5.4, 10.2].map((y) => ({ u: (i + .5) * L / n, w: 1.3, y0: y, y1: y + 2.3, depth: .3 }))).flat();
  k.wall('court', [X1, -38.4], [X1, -24.8], SOLE, 13.6, yardWins(13.6, 4)); k.wall('court', [X1, -46], [X1, -38.4], 9, 13.6); k.wall('court', [X1, -24.8], [X1, -16], 9, 13.6);
  k.wall('court', [X0, -16], [X0, -41], 9, 13.6, Array.from({ length: near ? 7 : 4 }, (_, i) => ({ u: (i + .5) * 25 / (near ? 7 : 4), w: 1.2, y0: 11.4, y1: 13, depth: .25 })));
  const box = (z0, z1) => [[X0, z0], [X1, z0], [X1, z1], [X0, z1]];
  mansard(box(-53, -39), 13.6, [[17.4, [.6, 2.6, .6, 2.6]]]); mansard(box(-23.6, -14.2), 13.6, [[17.5, [.6, 2.6, .6, 2.6]]]); mansard(box(-40.8, -21.8), 13.6, [[19.3, [2.2, 3, 1.6, 3]], [19.9, [6, 6.6, 6, 6.6]]]);
  for (const z of [-34, -27]) for (const [x, s] of [[X0, -1], [X1, 1]]) if (near) { k.block('court', [x - s * .9, 15.3, z], [1.8, 2.4, 1.7], { cap: 'zinc', skip: 'b' + (s > 0 ? 'w' : 'e') }); }
  k.lathe('court', 20.4, -20.4, [[2, 9.4], [2, 14.8]], near ? 14 : 8); k.lathe('trim', 20.4, -20.4, [[2, 14.8], [2.35, 15], [2.35, 15.3], [1.9, 15.35]], near ? 14 : 8, { crisp: true }); k.dome('zinc', 20.4, -20.4, 1.9, 15.35, 1.9, near ? 14 : 8, near ? 4 : 2); k.lathe('zinc', 20.4, -20.4, [[.3, 17.1], [.3, 17.7], [0, 18.6]], near ? 6 : 4);
  if (near) for (let i = 0; i < 8; i++) { const t = (i + .5) * Math.PI / 4; k.within({ x: 20.4 + Math.cos(t) * 1.92, z: -20.4 + Math.sin(t) * 1.92, r: t - Math.PI / 2 }, () => { k.quad('glass', [-.35, 12, .16], [.35, 12, .16], [.35, 14, .16], [-.35, 14, .16], [0, 0, 1]); }); }
  return k.finish();
}
