import { masonry, bays, rect, circle, offset } from './hotel-de-ville-lyon-parts.js';
import { SPEC, PALETTES } from './config.js';

const FOLD = { far: { relief: 'stone', paving: 'stone2', door: 'slate', iron: 'slate' } };
// Local frame: origin on the west front's centre line, +X (u) along the axis to the east, +Z south.
// Both halves mirror each other within 0.8 m, so everything is written for the south half (t > 0) and drawn twice.
const COURT = 2.2, EAVE = 18.2, CORNICE = 24.4;
const ROOFS = {
  front: [[0, 25.1], [.45, 27.6], [1.2, 29.4], [3, 31.1], [5, 31.9]],
  mansard: [[0, 21], [1.7, 25], [3.4, 27.2], [5.4, 28.3]],
  mid: [[0, 25.6], [.35, 27.6], [1.1, 29.3], [2.3, 30.4]],
  east: [[0, 20.9], [1.5, 24], [3.4, 27], [5.4, 30]],
};

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, FOLD), { near } = k;
  const both = (fn) => { for (const g of [1, -1]) fn({
    g,
    wall: (mat, a, c, y0, y1, list = [], opt) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (g > 0) k.wall(mat, a, c, y0, y1, list, opt); else k.wall(mat, [c[0], -c[1]], [a[0], -a[1]], y0, y1, list.map((o) => ({ ...o, u: L - o.u })), opt); },
    line: (pts) => (g > 0 ? pts : [...pts].reverse().map(([u, t]) => [u, -t])),
    p: (u, t) => [u, g * t], z: (t) => g * t,
  }); };
  /** Moulding along an open line of walls (outside on the left hand), mitred at its corners. */
  function course(mat, pts, y0, y1, by, lid) {
    const n = pts.slice(1).map((q, i) => { const p = pts[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / L, -(q[0] - p[0]) / L]; });
    const out = pts.map((p, i) => { const a = n[Math.max(0, i - 1)], c = n[Math.min(n.length - 1, i)], s = by / (1 + a[0] * c[0] + a[1] * c[1]); return [p[0] + (a[0] + c[0]) * s, p[1] + (a[1] + c[1]) * s]; });
    const v = (p, y) => [p[0], y, p[1]];
    n.forEach((m, i) => { const a = pts[i], c = pts[i + 1], d = out[i], e = out[i + 1]; k.quad(mat, v(d, y0), v(e, y0), v(e, y1), v(d, y1), [m[0], 0, m[1]]); k.quad(lid || mat, v(a, y1), v(c, y1), v(e, y1), v(d, y1), [0, 1, 0]); if (near) k.quad(mat, v(a, y0), v(c, y0), v(e, y0), v(d, y0), [0, -1, 0]); });
    const f = n[0], l = n.at(-1); k.quad(mat, v(pts[0], y0), v(out[0], y0), v(out[0], y1), v(pts[0], y1), [f[1], 0, -f[0]]); k.quad(mat, v(pts.at(-1), y0), v(out.at(-1), y0), v(out.at(-1), y1), v(pts.at(-1), y1), [-l[1], 0, l[0]]);
  }
  /** Stone balustrade centred on a line. */
  function rail(a, c, y, h = 1.05) {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]);
    k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => {
      if (!near) return k.block('stone', [L / 2, y + h / 2, 0], [L, h, .4]);
      k.block('stone', [L / 2, y + .12, 0], [L, .24, .4]); k.block('stone', [L / 2, y + h - .1, 0], [L, .2, .42], { skip: '' });
      const n = Math.round(L / .52); for (let i = 0; i < n; i++) { const post = i % 7 === 0; k.block('stone', [(i + .5) * L / n, y + h / 2, 0], [post ? .5 : .2, h - .44, post ? .36 : .2], { skip: 'bt' }); }
    });
  }
  const shell = (mat, u0, u1, z0, z1, prof) => { const base = rect(u1 - u0, z1 - z0, (u0 + u1) / 2, (z0 + z1) / 2), at = prof.map(([d, y]) => [offset(base, -d), y]); for (let i = 0; i < at.length - 1; i++) k.loft(mat, at[i][0], at[i][1], at[i + 1][0], at[i + 1][1]); k.flat(mat, ...at.at(-1)); };
  const tier = (list, far) => (near ? list : far || list);
  /** Stone hood over a first-floor window: a shallow gable on a shelf, `u` measured along a wall. */
  const hoods = (a, c, list, y) => { if (!near) return; const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { for (const o of list) { k.block('stone2', [o.u, y + .15, -.2], [o.w + 1.3, .3, .4], { skip: 's' }); const X = o.w / 2 + .65; k.poly('stone2', [[o.u - X, y + .3, -.34], [o.u + X, y + .3, -.34], [o.u, y + 1.05, -.34]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('stone2', [o.u + s * X, y + .3, -.34], [o.u, y + 1.05, -.34], [o.u, y + 1.05, 0], [o.u + s * X, y + .3, 0], [s * .4, 1, 0]); } }); };
  const figure = (u, z, y, h, mat = 'relief') => { k.lathe(mat, u, z, [[.24 * h, y], [.2 * h, y + .3 * h], [.17 * h, y + .62 * h], [.06 * h, y + .82 * h]], near ? 6 : 4, { crisp: true }); if (near) k.dome(mat, u, z, .1 * h, y + .82 * h, .18 * h, 6, 2); };
  const disc = (mat, u, y, z, ru, ry, dir = -1, n = near ? 14 : 8) => k.poly(mat, Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2; return [u, y + Math.sin(t) * ry, z + Math.cos(t) * ru]; }), [dir, 0, 0]);

  k.within({ x: -93.6, z: -7.7, r: -.14418 }, () => k.within({ z: .7 }, () => {
    const V = { depth: .4, side: 'stone2' };
    // ---- West block: the front on place des Terreaux.
    const G = { ...V, w: 1.95, y0: 2.9, y1: 7.4, arch: true, mull: 1 }, F = { ...V, w: 1.9, y0: 11.2, y1: 15.7, mull: 1 }, A = { ...V, w: 1.75, y0: 19.8, y1: 22, arch: .45, mull: 1 }, B = { ...V, w: 1.4, y0: .7, y1: 1.6 };
    const stack = (n, u0, u1, low = true) => [...(near && low ? bays(n, u0, u1, B) : []), ...bays(n, u0, u1, G), ...bays(n, u0, u1, F), ...bays(n, u0, u1, A)];
    const P = { s: 23.7, n: 12.9 };
    both(({ wall, line, p, z, g }) => {
      const pav = [[.3, P.s], [.3, P.n]], mid = [[1.2, P.n], [1.2, 4]], end = [[17.3, P.s], [.3, P.s]];
      const mirror = ([a, c]) => (g > 0 ? [a, c] : [p(...c), p(...a)]);
      wall('stone', ...pav, 0, CORNICE, stack(2, 1.2, 9.6)); hoods(...mirror(pav), bays(2, 1.2, 9.6, F), 16.3);
      wall('stone', ...mid, 0, CORNICE, stack(2, .3, 8.7)); hoods(...mirror(mid), bays(2, .3, 8.7, F), 16.3);
      wall('stone', [.3, P.n], [1.2, P.n], 0, CORNICE); wall('stone', [1.2, 4], [.5, 4], 0, CORNICE);
      wall('stone', ...end, 0, CORNICE, stack(3, 1.2, 15.8)); hoods(...mirror(end), bays(3, 1.2, 15.8, F), 16.3);
      wall('stone', [17.3, P.n], [17.3, P.s], 18, CORNICE); wall('stone', [17.3, 23], [17.3, P.s], 0, 18);
      const front = line([[17.3, P.s], [.3, P.s], [.3, P.n], [1.2, P.n], [1.2, 4]]);
      if (near) { course('stone2', front, 2.05, 2.35, .22); course('stone2', front, 9.8, 10.5, .4); course('stone2', front, 18, 18.8, .42); } else { course('stone2', front, 9.6, 10.5, .6); course('stone2', front, 17.9, 18.8, .6); }
      course('stone', front, near ? 23.7 : 23.5, CORNICE, near ? .8 : .7);
      // Rusticated corners of the pavilion.
      if (near) for (const [y0, y1] of [[2.4, 9.75], [10.55, 17.95], [18.85, 23.65]]) for (const t of [P.n + .55, P.s - .55]) for (let y = y0; y < y1 - .5; y += .82) k.block('stone2', [.3 - .11, y + .3, z(t)], [.22, .6, 1.1], { skip: 'e' });
      // Pediment with the figures and gilded oculi before the domed roof.
      const v = (u, y, t) => [u, y, z(t)], m = (P.s + P.n) / 2, by = -.35, apex = 27.3;
      k.poly('stone', [v(by, CORNICE, P.n - .6), v(by, CORNICE, P.s + .6), v(by, apex, m)], [-1, 0, 0]);
      for (const [t, s] of [[P.n - .6, -1], [P.s + .6, 1]]) k.quad('stone2', v(by, CORNICE, t), v(by, apex, m), v(1.7, apex, m), v(1.7, CORNICE, t), [0, 1, s * .4]);
      if (near) { for (const [t, s] of [[P.n - .6, -1], [P.s + .6, 1]]) { k.quad('stone2', v(by - .35, CORNICE, t), v(by - .35, apex, m), v(by - .35, apex + .45, m), v(by - .35, CORNICE + .45, t), [-1, 0, 0]); k.quad('stone2', v(by - .35, CORNICE + .45, t), v(by - .35, apex + .45, m), v(by, apex + .45, m), v(by, CORNICE + .45, t), [0, 1, s * .4]); k.quad('stone2', v(by - .35, CORNICE, t), v(by - .35, apex, m), v(by, apex, m), v(by, CORNICE, t), [0, -1, -s * .4]); }
        disc('glass', by - .22, 25.6, z(m), .5, .6); for (const s of [-1, 1]) k.within({ x: by, z: z(m + s * 1.9), r: -Math.PI / 2 }, () => k.boss('relief', 0, 25.05, 0, 1.2, .5, .4, s)); }
      for (const t of near ? [P.n + .9, m - 1.6, m + 1.6, P.s - .9] : [m - 2.6, m + 2.6]) figure(.55, z(t), near && Math.abs(t - m) < 2 ? 26.1 : 25.1, near ? 2.7 : 3.2);
      shell('slate', .5, 17.2, Math.min(z(P.s - .1), z(P.n + .1)), Math.max(z(P.s - .1), z(P.n + .1)), ROOFS.front.map(([d, y]) => [d * .9, y]));
      for (const t of [m - 2.7, m + 2.7]) { disc('gold', near ? .85 : .75, 28.2, z(t), .75, 1); if (near) disc('slate', .6, 28.2, z(t), .42, .62); }
      k.lathe('gold', 8.6, z(m), near ? [[.75, 31.8], [.25, 32.3], [.45, 33.1], [.15, 33.8], [.3, 34.3], [0, 34.9]] : [[.7, 31.8], [0, 34.9]], near ? 8 : 4, { crisp: true });
      if (near) for (const s of [-1, 1]) k.block('gold', [8.6, 31.98, z(m + s * .95)], [7.4, .2, .22]);
      // Tall chimneys inside each pavilion, statue on the balustrade.
      k.block('stone', [10.2, 29.4, z(P.n - .3)], [2.6, 9, 1]); k.block('stone', [16.2, 29.4, z(17.6)], [1, 9.4, 2.6]);
      if (near) { k.block('stone2', [10.2, 34, z(P.n - .3)], [3, .3, 1.4], { skip: '' }); k.block('stone2', [16.2, 34.2, z(17.6)], [1.4, .3, 3], { skip: '' }); }
      rail(p(1, P.n - .1), p(1, 4.3), CORNICE); k.block('stone', [1, CORNICE + .7, z(8)], [1, 1.4, 1], { skip: 'b' }); figure(1, z(8), CORNICE + 1.4, 3.1);
      if (near) for (const t of [5.6, 11.3]) { k.within({ x: 1.2, z: z(t), r: -Math.PI / 2 }, () => k.boss('relief', 0, 23, 0, .5, .35, .25)); }
      // ---- Wings behind it: mansard pavilion, long wing, belvedere, east pavilion.
      const N1 = { ...V, w: 1.6, y0: 3.4, y1: 7.2, mull: 1 }, N2 = { ...V, w: 1.6, y0: 10.2, y1: 14.4, mull: 1 }, N0 = { ...V, w: 1.2, y0: .7, y1: 1.6 };
      const rows = (n, L, ground = true, from = .6) => [...(near && ground ? bays(n, from, L - .6, N0) : []), ...bays(n, from, L - .6, N1), ...bays(n, from, L - .6, N2)];
      const run = (a, c, n, y0, y1, ground, extra = []) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), q = near ? n : Math.max(1, Math.round(n * .7)); wall('stone', a, c, y0, y1, [...rows(q, L, ground), ...extra]); if (ground !== null) hoods(...mirror([a, c]), bays(q, .6, L - .6, N2), 14.8); };
      const M = [8.1, 23], W = [11.7, 22.7], E = [10.3, 22.7];
      run([33.8, M[1]], [17.3, M[1]], 4, 0, 20.4, true, bays(near ? 4 : 3, .6, 15.9, { ...V, w: 1.5, y0: 17, y1: 19 }));
      run([22.7, M[0]], [33.8, M[0]], 3, COURT, 20.4, false, bays(near ? 3 : 2, .6, 10.5, { ...V, w: 1.4, y0: 17, y1: 19 }));
      wall('stone', [33.8, M[0]], [33.8, W[0]], COURT, 20.4); wall('stone', [33.8, W[0]], [33.8, M[1]], 17.4, 20.4); wall('stone', [33.8, W[1]], [33.8, M[1]], 0, 17.4);
      course('stone2', line([[33.8, M[1]], [17.3, M[1]]]), 20.3, 21, near ? .5 : .6); course('stone2', line([[22.7, M[0]], [33.8, M[0]], [33.8, M[1]]]), 20.3, 21, near ? .5 : .6);
      shell('slate', 17.4, 33.8, Math.min(z(M[0]), z(M[1])), Math.max(z(M[0]), z(M[1])), ROOFS.mansard);
      // Long wing, street side and court side.
      run([103, W[1]], [33.8, W[1]], 17, 0, 17.4, true);
      run([33.8, W[0]], [73.6, W[0]], 10, COURT, 17.4, false); run([83.3, W[0]], [103, W[0]], 5, 0, 17.4, true);
      for (const l of [[[103, W[1]], [33.8, W[1]]], [[33.8, W[0]], [73.6, W[0]]], [[83.3, W[0]], [103, W[0]]]]) { course('stone2', line(l), 17.4, EAVE, near ? .5 : .6); if (near) course('stone2', line(l), 8.3, 8.8, .25); }
      const R = (t0, y0, t1, y1, hint) => k.quad('slate', [31.6, y0, z(t0)], [105.8, y0, z(t0)], [105.8, y1, z(t1)], [31.6, y1, z(t1)], [0, 1, g * hint]);
      const c = (W[0] + W[1]) / 2; for (const s of [1, -1]) { const e = s > 0 ? W[1] : W[0]; R(e, EAVE, e - s * 1.7, 22.1, s * 2); R(e - s * 1.7, 22.1, c, 25.2, s * .8); }
      if (near) for (let i = 0; i < 6; i++) if (i !== 3) k.block('stone2', [39 + i * 10.4, 25, z(c + .2)], [1.6, 2.6, .9]);
      // Belvedere: a tall square pavilion under a slate dome with an open lantern.
      const T = [7.3, 15.4], X = [73.6, 83.3], up = (n, y0, y1) => bays(n, .8, 8.9, { ...V, w: 1.7, y0, y1, mull: 1 });
      wall('stone', [X[0], T[0]], [X[1], T[0]], 0, 25, [...up(2, 3.4, 7.2), ...up(2, 11.4, 14.6), ...up(2, 19.2, 23)]);
      for (const [a, b, u] of [[[X[0], W[0]], [X[0], T[0]], 0], [[X[1], T[0]], [X[1], W[0]], 1]]) wall('stone', a, b, 0, 25, [{ ...V, u: 2.2, w: 1.7, y0: 11.4, y1: 14.6, mull: 1 }, { ...V, u: 2.2, w: 1.7, y0: 19.2, y1: 23, mull: 1 }]);
      wall('stone', [X[0], T[1]], [X[0], W[0]], EAVE, 25); wall('stone', [X[1], W[0]], [X[1], T[1]], EAVE, 25); wall('stone', [X[1], T[1]], [X[0], T[1]], 22, 25);
      const sq = rect(X[1] - X[0], T[1] - T[0], (X[0] + X[1]) / 2, z((T[0] + T[1]) / 2)); k.band('stone2', sq, 24.8, 25.6, .5);
      if (near) { course('stone2', line([[X[0], W[0]], [X[0], T[0]], [X[1], T[0]], [X[1], W[0]]]), 16.9, 17.6, .3); }
      shell('slate', X[0], X[1], Math.min(z(T[0]), z(T[1])), Math.max(z(T[0]), z(T[1])), ROOFS.mid);
      const lu = 78.45, lz = z(11.35); k.block('slate', [lu, 30.8, lz], [4, .9, 4]);
      for (const a of [-1, 1]) for (const b of [-1, 1]) k.block('slate', [lu + a * 1.45, 32.9, lz + b * 1.45], [.5, 3.3, .5], { skip: 'bt' });
      if (near) for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) k.block('slate', [lu + a * 1.45, 32.9, lz + b * 1.45], [.26, 3.3, .26], { skip: 'bt' });
      k.block('slate', [lu, 34.7, lz], [3.9, .4, 3.9], { skip: '' }); shell('slate', lu - 1.8, lu + 1.8, lz - 1.8, lz + 1.8, [[0, 34.9], [.3, 36.4], [1.1, 37.3]]); k.lathe('lead', lu, lz, [[.35, 37.3], [.12, 38.2], [.25, 38.8], [0, 39.9]], near ? 6 : 4, { crisp: true });
      // East pavilion on place de la Comédie.
      const Q = [103, 116.3], e = [115.2, 107.6], third = (n, L) => bays(n, .8, L - .8, { ...V, w: 1.5, y0: 17, y1: 19.2 });
      run([Q[1], E[1]], [Q[0], E[1]], 3, 0, 20.3, true, third(3, 13.3)); run([Q[1], E[0]], [Q[1], E[1]], 3, 0, 20.3, true, third(3, 12.4)); run([Q[0], E[0]], [Q[1], E[0]], 3, 0, 20.3, null, third(3, 13.3));
      wall('stone', [Q[0], W[0]], [Q[0], E[0]], 0, 20.3); wall('stone', [Q[0], E[1]], [Q[0], W[0]], 17.4, 20.3);
      const eq = rect(Q[1] - Q[0], E[1] - E[0], (Q[0] + Q[1]) / 2, z((E[0] + E[1]) / 2)); k.band('stone2', eq, 20.2, 20.9, .5); if (near) course('stone2', line([[Q[0], E[0]], [Q[1], E[0]], [Q[1], E[1]], [Q[0], E[1]]]), 8.3, 8.8, .25);
      shell('slate', Q[0], Q[1], Math.min(z(E[0]), z(E[1])), Math.max(z(E[0]), z(E[1])), ROOFS.east); for (const u of [108.6, 110.7]) k.lathe('lead', u, z(16.5), [[.3, 30], [.1, 31], [0, 32.4]], near ? 6 : 4, { crisp: true });
    });

    // ---- Centre bay: door, balcony, equestrian relief in its arched frame, breaking the cornice.
    const arcs = near ? 12 : 6, crown = Array.from({ length: arcs + 1 }, (_, i) => { const t = i / arcs * Math.PI; return [4 + Math.cos(t) * 3.6, 24.4 + Math.sin(t) * 3.1]; });
    const niche = { u: 4, w: 4.8, y0: 19.4, y1: 26.4, arch: true, depth: .55, glass: 'stone2', keepDepth: true, side: 'relief' };
    k.wall('stone', [.5, 4], [.5, -4], 0, CORNICE, [{ u: 4, w: 2.9, y0: COURT, y1: 8.2, depth: .9, glass: 'door', side: 'stone2' }, { ...F, u: 4, w: 2.2 }, niche], { top: [[8, CORNICE], ...crown, [0, CORNICE]] });
    crown.slice(1).forEach((q, i) => { const o = crown[i], m = (i + .5) / (crown.length - 1) * Math.PI, at = ([u, y], x) => [x, y, 4 - u]; k.quad('stone2', at(o, .5), at(q, .5), at(q, 3.4), at(o, 3.4), [0, Math.sin(m), -Math.cos(m)]); if (near) { k.quad('stone2', at(o, .15), at(q, .15), at([4 + (q[0] - 4) * .84, 24.4 + (q[1] - 24.4) * .84], .15), at([4 + (o[0] - 4) * .84, 24.4 + (o[1] - 24.4) * .84], .15), [-1, 0, 0]); k.quad('stone2', at(o, .15), at(q, .15), at(q, .5), at(o, .5), [0, Math.sin(m), -Math.cos(m)]); } });
    k.poly('stone', crown.map(([u, y]) => [3.4, y, 4 - u]), [1, 0, 0]);
    for (const s of [-1, 1]) { if (near) { k.block('relief', [.2, 21.3, s * 3.3], [.6, 3.6, .9], { skip: 'e' }); figure(.1, s * 3.3, 20.8, 2.6); } }
    // Horse and rider as a low relief (facing south, as on the front).
    const limb = (pts, d, mat = 'relief') => { const X = 1.05, f = X - d - (near ? 0 : .15), c = [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length]; k.poly(mat, pts.map(([a, y]) => [f, y, a]), [-1, 0, 0]); if (near) pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; k.quad(mat, [f, p[1], p[0]], [f, q[1], q[0]], [X, q[1], q[0]], [X, p[1], p[0]], [0, (p[1] + q[1]) / 2 - c[1], (p[0] + q[0]) / 2 - c[0]]); }); };
    limb([[-1.35, 21.6], [-1.1, 21.15], [.7, 21.3], [1.1, 21.9], [.9, 22.65], [-1, 22.6]], .5); limb([[.5, 22.3], [1.1, 21.9], [1.75, 23.5], [1.2, 23.75]], .52); limb([[1.2, 23.75], [1.75, 23.5], [2.05, 23], [2.15, 23.35], [1.7, 24]], .54);
    limb([[-.45, 22.5], [.25, 22.5], [.3, 23.9], [-.4, 23.9]], .62); limb([[-.25, 23.95], [.15, 23.95], [.2, 24.5], [-.05, 24.7], [-.3, 24.45]], .64); limb([[.25, 23.3], [1.05, 23.0], [1.1, 23.25], [.3, 23.75]], .66);
    for (const l of [[[-1.3, 21.5], [-.9, 21.3], [-1.05, 19.9], [-1.35, 19.9]], [[-1, 21.2], [-.6, 21.2], [-.45, 20.1], [-.7, 20]], [[.6, 21.4], [.95, 21.7], [.75, 20], [.5, 20]], [[.8, 21.7], [1.05, 21.9], [1.9, 21.4], [1.8, 21.1]], [[-1.35, 21.6], [-1, 22.6], [-1.8, 21.9], [-1.85, 21]]]) limb(l, .44);
    // Balcony on columns, gilded railing; steps down to the square.
    if (near) { k.block('stone2', [-.45, 10, 0], [1.9, .5, 8], { skip: '' }); for (const t of [2.2, 3.3]) for (const s of [-1, 1]) k.column('stone', -.75, s * t, .42, COURT, 9.75); k.block('stone2', [-.25, COURT / 2, 0], [2.3, COURT, 8]);
      for (const [a, c] of [[[-1.25, 3.9], [-1.25, -3.9]], [[.75, 12.8], [.75, 4]], [[.75, -4], [.75, -12.8]]]) { const L = Math.abs(c[1] - a[1]), m = (a[1] + c[1]) / 2; k.block('gold', [a[0], 11.35, m], [.1, .1, L], { skip: '' }); for (let i = 0; i <= L / .42; i++) k.block('gold', [a[0], 10.9, m - L / 2 + i * .42], [.05, .85, .14], { skip: 'bt' }); } }
    const steps = near ? 7 : 3; for (let i = 0; i < steps; i++) { const h = COURT * (steps - i) / (steps + 1), out = (i + 1) * 3.2 / steps, w = 9 + 3 * (i + 1) / steps; k.block('paving', [-1.4 - out + 1.6 / steps, h / 2, 0], [3.2 / steps, h, w], { skip: 'be' }); }
    if (!near) course('stone2', [[.5, 4], [.5, -4]], 9.6, 10.5, .6); if (!near) k.block('stone2', [-.45, COURT / 2, 0], [1.9, COURT, 9]);

    // Roof between the pavilions and the court front behind it.
    k.flat('lead', [[1.2, -12.9], [15, -12.9], [15, 12.9], [1.2, 12.9]], CORNICE - .02); k.quad('slate', [15, 24.9, -12.9], [15, 24.9, 12.9], [23.2, 22.3, 12.9], [23.2, 22.3, -12.9], [.3, 1, 0]); k.quad('stone', [15, CORNICE - .02, -12.9], [15, CORNICE - .02, 12.9], [15, 24.9, 12.9], [15, 24.9, -12.9], [-1, 0, 0]);
    k.wall('stone', [22.7, -8.1], [22.7, 8.1], COURT, 22, [...bays(5, .3, 15.9, { ...V, w: 1.9, y0: 3.2, y1: 7.6, arch: true, mull: 1 }), ...bays(5, .3, 15.9, { ...V, w: 1.8, y0: 10.4, y1: 15, arch: true, mull: 1 }), ...bays(5, .3, 15.9, { ...V, w: 1.5, y0: 18, y1: 20.4 })]); course('stone2', [[22.7, -8.1], [22.7, 8.1]], 21.4, 22.2, near ? .5 : .6); if (near) course('stone2', [[22.7, -8.1], [22.7, 8.1]], 8.6, 9.2, .3);

    // ---- Clock tower.
    const tu = 19.1, tz = 0, body = rect(7.6, 7.6, tu, tz), eye = { u: 3.8, w: 1.9, y0: 27.2, y1: 31, arch: true, depth: .4, side: 'stone2', mull: 1 };
    k.walls('stone', body, 22, 37.2, () => [eye]); k.band('stone2', body, 37, 37.9, .55, { lid: true });
    if (near) k.band('stone2', body, 32, 32.5, .3);
    if (near) for (const a of [-1, 1]) for (const b of [-1, 1]) k.block('stone2', [tu + a * 3.55, 34.75, tz + b * 3.55], [1.1, 4.5, 1.1], { skip: 'bt' });
    // Four faces: a gilded dial, the arms below it, the moon ball above.
    for (let q = 0; q < 4; q++) k.within({ x: tu, z: tz, r: q * Math.PI / 2 }, () => { const f = -3.8; disc('gold', f - (near ? .22 : .6), 34.9, 0, 1.55, 1.55); if (near) { disc('stone2', f - .43, 34.9, 0, 1.05, 1.05); k.block('iron', [f - .5, 35.3, 0], [.06, .9, .12], { skip: 'e' }); k.block('iron', [f - .5, 34.9, .35], [.06, .12, .7], { skip: 'e' }); if (q % 2 === 0) { k.within({ x: f, r: -Math.PI / 2 }, () => { k.boss('relief', 0, 32.6, 0, 1, 1.1, .7, .3, 9); for (const s of [-1, 1]) k.boss('relief', s * 1.8, 32, 0, 1, .7, .7, s); }); } } });
    const oct = (r) => circle(r / Math.cos(Math.PI / 8), 8, tu, tz, Math.PI / 8); k.prism('stone', oct(3.75), 37.9, 42.2, { top: false }); k.band('stone2', oct(3.75), 41.9, 42.6, near ? .5 : .62, { lid: true });
    for (let q = 0; q < 4; q++) k.within({ x: tu, z: tz, r: q * Math.PI / 2 }, () => { disc('slate', -3.75 - (near ? .22 : .6), 40.1, 0, 1, 1.05); if (near) k.dome('gold', -4.0, 0, .42, 40, .42, 6, 2); });
    if (near) for (let i = 0; i < 4; i++) { const t = Math.PI / 4 + i * Math.PI / 2; figure(tu + Math.cos(t) * 4.2, tz + Math.sin(t) * 4.2, 37.9, 2.8); }
    k.dome('lead', tu, tz, 4, 42.6, 5.9, near ? 16 : 8, near ? 5 : 3); if (near) for (let i = 0; i < 8; i++) { const t = i / 8 * Math.PI * 2 + Math.PI / 8; for (let j = 0; j < 5; j++) { const a = j / 5 * 1.45, b = (j + 1) / 5 * 1.45, q = (e, s) => { const R = 4.14 * Math.cos(e), w = .16 * s; return [tu + Math.cos(t) * R - Math.sin(t) * w, 42.6 + 6.04 * Math.sin(e), tz + Math.sin(t) * R + Math.cos(t) * w]; }; k.quad('gold', q(a, -1), q(a, 1), q(b, 1), q(b, -1), [Math.cos(t), Math.tan((a + b) / 2) * .7, Math.sin(t)]); } }
    k.lathe('gold', tu, tz, near ? [[.55, 48.4], [.3, 48.9], [.62, 49.4], [.5, 49.9], [0, 50.2]] : [[.6, 48.4], [.6, 49.6], [0, 50.2]], near ? 8 : 4); k.block('iron', [tu, 51.4, tz], [near ? .12 : .3, 3, near ? .12 : .3], { skip: 'b' });

    // ---- Raised court, the arcade that closes it, and the low loggia with its gate on place de la Comédie.
    k.flat('paving', [[22.7, -8.1], [33.8, -8.1], [33.8, -11.7], [73.6, -11.7], [73.6, -7.3], [83.2, -7.3], [83.2, 7.3], [73.6, 7.3], [73.6, 11.7], [33.8, 11.7], [33.8, 8.1], [22.7, 8.1]], COURT);
    k.wall('stone2', [83.2, -7.3], [83.2, 7.3], 0, COURT); if (near) { k.band('stone', circle(3, 16, 66, 0), COURT, COURT + .7, .4, { solid: true }); k.flat('lead', circle(3, 16, 66, 0), COURT + .6); }
    const curve = [[77.5, 7.3], [80.6, 3], [80.6, -3], [77.5, -7.3]], back = [[83.2, -7.3], [83.2, -3], [83.2, 3], [83.2, 7.3]], top = 9.9, arch = (w) => ({ w, y0: COURT, y1: COURT + 5.6, arch: true, glass: null, depth: .9, side: 'stone2' });
    const skin = (pts, y0, w, th) => pts.slice(1).forEach((q, i) => { const a = pts[i], L = Math.hypot(q[0] - a[0], q[1] - a[1]), o = { ...w(i), u: L / 2 }; k.wall('stone', a, q, y0, top, [o]); const n = [(q[1] - a[1]) / L * th, -(q[0] - a[0]) / L * th]; k.wall('stone2', [q[0] - n[0], q[1] - n[1]], [a[0] - n[0], a[1] - n[1]], y0, top - .8, [{ ...o, depth: 0 }]); });
    skin(curve, COURT, (i) => arch(i === 1 ? 3.6 : 3.1), .9); skin(back, COURT, (i) => arch(i === 1 ? 3.6 : 3.1), .9);
    const terrace = [...curve, ...back]; k.flat('paving', terrace, top); k.flat('stone2', terrace, top - .8, false); if (near) { course('stone2', curve, top - .5, top, .35); course('stone2', back, top - .5, top, .35); }
    curve.slice(1).forEach((q, i) => rail(curve[i], q, top)); rail([83, -7.2], [83, 7.2], top);
    for (const s of [-1, 1]) for (let i = 0; i < (near ? 6 : 3); i++) { const n = near ? 6 : 3, h = COURT * (n - i) / (n + 1); k.block('paving', [83.2 + (i + .5) * 3.6 / n, h / 2, s * 5.1], [3.6 / n, h, 4 + (near ? i * .15 : 0)], { skip: 'bw' }); }
    const LO = [107.6, 115.2], gate = (d) => bays(3, .7, 19.9, { w: 4.3, y0: 0, y1: 7.3, arch: true, glass: null, depth: d, side: 'stone2', steps: near ? 10 : 5 });
    k.wall('stone', [LO[1], -10.3], [LO[1], 10.3], 0, top, gate(1.2)); k.wall('stone2', [LO[1] - 1.2, 10.3], [LO[1] - 1.2, -10.3], 0, top - .8, gate(0)); k.wall('stone', [LO[0], 10.3], [LO[0], -10.3], 0, top, gate(1.2)); k.wall('stone2', [LO[0] + 1.2, -10.3], [LO[0] + 1.2, 10.3], 0, top - .8, gate(0));
    const deck = rect(LO[1] - LO[0], 20.6, (LO[0] + LO[1]) / 2, 0); k.flat('paving', deck, top); k.flat('stone2', deck, top - .8, false); course('stone2', [[LO[1], -10.3], [LO[1], 10.3]], top - .5, top, near ? .4 : .6); rail([LO[1] - .1, -10.2], [LO[1] - .1, 10.2], top); rail([LO[0] + .2, 10.2], [LO[0] + .2, -10.2], top);
    if (near) { for (const o of gate(0)) { const m = o.u - 10.3; for (let i = 0; i <= 12; i++) k.block('iron', [LO[1] - .6, 1.7, m - 1.86 + i * .31], [.08, 3.4, .1], { skip: 'bt' }); for (const y of [.5, 2.9]) k.block('iron', [LO[1] - .6, y, m], [.06, .12, 4.25], { skip: '' }); } for (const s of [-3.35, 3.35]) k.within({ x: LO[1], z: s, r: Math.PI / 2 }, () => k.boss('relief', 0, 6.9, 0, .95, .95, .3, .4, 9)); }
  }));
  return k.finish();
}
