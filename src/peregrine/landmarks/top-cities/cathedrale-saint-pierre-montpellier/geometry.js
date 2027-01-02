import { masonry, rect, circle, bays } from './cathedrale-saint-pierre-montpellier-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +Z runs down the nave to the porch, X across it; the two porch pillars stand at z = 51.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', side: 'stone', lead: 'slate', void: 'glass', relief: 'roofstone' } }), { near } = k;
  const lancet = (w, y0, y1, o = {}) => ({ w, y0, y1, arch: w * .75, pointed: true, depth: .5, side: 'side', glass: 'void', ...o });
  const face = (a, b, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => fn(Math.hypot(b[0] - a[0], b[1] - a[1])));
  const RC = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
  /** A crocketed pinnacle on its square foot. */
  const pinnacle = (x, z, y, h, w = 1.15) => { k.block('stone', [x, y + h * .19, z], [w, h * .38, w], { skip: 'b' }); k.spire('trim', rect(w * .95, w * .95, x, z), y + h * .38, y + h); if (near) for (let i = 0; i < 4; i++) { const t = i / 4, r = w * .95 * (1 - t) * .5 + .16; k.block('trim', [x, y + h * (.42 + t * .55), z], [r * 2, .22, r * 2], { skip: '' }); } };
  const turret = (x, z, r, y0, y1, tip) => { k.prism('stone', circle(r, near ? 10 : 6, x, z), y0, y1, { top: false }); k.spire('trim', circle(r + .22, near ? 10 : 6, x, z), y1, tip); if (near) k.flat('trim', circle(r + .22, 10, x, z), y1, false); };
  const tower = (x0, x1, z0, z1, y0, y1, levels, pins, by) => {
    const ring = RC(x0, x1, z0, z1);
    k.walls('stone', ring, y0, y1, (i, L) => levels.flatMap(([a, b]) => (L > 11 ? [{ ...lancet(1.7, a, b), u: L / 2 - 1.45 }, { ...lancet(1.7, a, b), u: L / 2 + 1.45 }] : [{ ...lancet(L > 8 ? 2.1 : 1.6, a, b), u: L / 2 }])));
    k.flat('slate', ring, y1 - .9);
    if (near) k.walls('stone', [...ring].reverse(), y1 - .9, y1, null, { keep: true });
    for (const y of by) k.band('trim', ring, y, y + .45, .3, { under: true, solid: true });
    if (near) ring.forEach((a, i) => { const b = ring[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]); face(a, b, () => { for (const [p, q] of levels) for (const d of L > 11 ? [-1.45, 1.45] : [0]) { const w = (L > 11 ? 1.7 : L > 8 ? 2.1 : 1.6) / 2 + .28, s = q - w * 1.3; for (const e of [-1, 1]) k.quad('trim', [L / 2 + d + e * w, s, -.14], [L / 2 + d + e * (w + .3), s, -.14], [L / 2 + d, q + .75, -.14], [L / 2 + d, q + .35, -.14], [0, 0, -1]); } }); });
    pins.forEach(([u, v]) => pinnacle(x0 + (x1 - x0) * u, z0 + (z1 - z0) * v, y1 - .9, 6.3));
  };

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Front towers with two belfry storeys, stair turrets on their inner rear corners.
    const T = 46.3, lv = [[25.5, 32.2], [34.8, 41.8]], pins = [[.06, .95], [.5, .95], [.94, .95], [.94, .5], [.06, .5]], bands = [23.4, 33.2, 43.1];
    tower(-18.4, -8, 29.6, 41, 0, T, lv, pins, bands); tower(8, 18.4, 28.4, 40.2, 0, T, lv, pins, bands);
    turret(-15.2, 29, 1.9, 0, 46.8, 51.6); turret(15.4, 27.8, 1.9, 0, 46.8, 51.6);
    // Lower towers over the crossing arms.
    tower(-14.9, -9, -8.6, 1.4, 0, 40.4, [[31.8, 36.9]], [[.1, .9], [.9, .9], [.9, .1]].map(([u, v]) => [u, v]), [30, 38]); tower(8, 14.2, -9, 1.2, 0, 40.4, [[31.8, 36.9]], [[.1, .9], [.9, .9], [.9, .1]], [30, 38]);
    turret(-14, -7.6, 1.4, 24, 41, 44.8); turret(13.4, -8, 1.4, 24, 41, 44.8);

    // Porch: two round pillars with stone cones carrying a tall pointed vault in front of the door.
    const Z = 51, P = [-6.3, 7.6], C = .65;
    for (const x of P) { k.lathe('stone', x, Z, [[2.6, 0], [2.6, 1.1], [2.3, 1.5], [2.3, 24.6]], near ? 20 : 10, { crisp: true }); k.lathe('trim', x, Z, [[2.55, 24.6], [2.55, 25.1], [1.95, 25.2], [0, 33.8]], near ? 20 : 10, { crisp: true }); if (near) for (const y of [8.5, 16.8]) k.lathe('trim', x, Z, [[2.32, y], [2.45, y + .12], [2.45, y + .4], [2.32, y + .5]], 20); }
    const arch = (a, b, y0, crown, n) => { const w = (b - a) / 2, h = crown - y0, R = (w * w + h * h) / (2 * w), pts = []; for (let i = 0; i <= n; i++) { const y = h * i / n; pts.push([a + R - Math.sqrt(Math.max(0, R * R - y * y)), y0 + y]); } for (let i = n - 1; i >= 0; i--) { const y = h * i / n; pts.push([b - R + Math.sqrt(Math.max(0, R * R - y * y)), y0 + y]); } return pts; };
    const n = near ? 8 : 5, A = arch(P[0] + 1.5, P[1] - 1.5, 13.5, 22.2, n), f0 = 41, f1 = Z + 1.1, x0 = P[0] - .9, x1 = P[1] + .9;
    const slabTop = [[x1, 24.3], [C, 25.7], [x0, 24.3]];
    for (const [z, s] of [[f1, 1]]) { const m = A.length; for (let i = 0; i < m - 1; i++) { const p = A[i], q = A[i + 1], up = (x) => 24.3 + 1.4 * (1 - Math.min(1, Math.abs(x - C) / (x1 - C))); k.quad('stone', [p[0], p[1], z], [q[0], q[1], z], [q[0], up(q[0]), z], [p[0], up(p[0]), z], [0, 0, s]); } }
    for (let i = 0; i < A.length - 1; i++) { const p = A[i], q = A[i + 1]; k.quad('side', [p[0], p[1], f0], [q[0], q[1], f0], [q[0], q[1], f1], [p[0], p[1], f1], [i < n ? .8 : -.8, -1, 0]); }
    if (near) for (let i = 0; i < A.length - 1; i++) { const g = (p, d) => [C + (p[0] - C) * (1 + d / 9), p[1] + d * .55, f1 + .15]; k.quad('trim', g(A[i], .1), g(A[i + 1], .1), g(A[i + 1], .9), g(A[i], .9), [0, 0, 1]); }
    k.quad('roofstone', [x0, 24.3, f0], [C, 25.7, f0], [C, 25.7, f1 + .2], [x0, 24.3, f1 + .2], [-.2, 1, 0]); k.quad('roofstone', [x1, 24.3, f0], [C, 25.7, f0], [C, 25.7, f1 + .2], [x1, 24.3, f1 + .2], [.2, 1, 0]);
    // Porch flanks: open pointed side arches between pillar and front.
    for (const [x, s] of [[x0, -1], [x1, 1]]) { const S = arch(f0 + .3, Z - 1.6, 14.5, 21.8, n), up = 24.3; for (let i = 0; i < S.length - 1; i++) { const p = S[i], q = S[i + 1]; for (const [o, d] of [[0, s], [-s * 1.4, -s]]) k.quad(o ? 'side' : 'stone', [x + o, p[1], p[0]], [x + o, q[1], q[0]], [x + o, up, q[0]], [x + o, up, p[0]], [d, 0, 0]); k.quad('side', [x, p[1], p[0]], [x, q[1], q[0]], [x - s * 1.4, q[1], q[0]], [x - s * 1.4, p[1], p[0]], [0, -1, i < n ? .8 : -.8]); } k.block('stone', [x - s * .7, 12.1, f0 + .15], [1.4, 24.2, .3], { skip: 'nb' }); }
    // West front between the towers: the twin red doors under a carved gable.
    k.wall('stone', [8, 41], [-8, 41], 0, 26, [{ u: 7.35, w: 5.6, y0: 0, y1: 10.6, arch: 4.6, pointed: true, depth: .9, glass: 'relief', side: 'side', keepDepth: true }], { top: [[16, 26], [8, 28.2], [0, 26]] });
    k.block('door', [C, 2.9, 40.35], [4.6, 5.8, .5], { skip: 'nb' }); if (near) { k.block('trim', [C, 3, 40.75], [.5, 6, .4], { skip: 'nb' }); k.block('trim', [C, 6, 40.75], [5.2, .5, .4], { skip: 'nb' }); }

    // Nave: low stone-tiled roof, side chapels and buttresses.
    k.wall('stone', [-9, 30], [-9, 1], 13, 26.6, bays(3, 1, 28, lancet(1.8, 16.4, 23.6, { glass: 'glass' }))); k.wall('stone', [8, 1], [8, 29], 13, 26.6, bays(3, 1, 27, lancet(1.8, 16.4, 23.6, { glass: 'glass' })));
    k.quad('roofstone', [-9.5, 26.5, 1], [-.4, 28.6, 1], [-.4, 28.6, 41], [-9.5, 26.5, 41], [-.2, 1, 0]); k.quad('roofstone', [8.6, 26.5, 1], [-.4, 28.6, 1], [-.4, 28.6, 41], [8.6, 26.5, 41], [.2, 1, 0]);
    for (const [xa, xb, s] of [[-15.4, -9, -1], [8, 15, 1]]) {
      const o = s < 0 ? xa : xb, i = s < 0 ? xb : xa, a = [o, s < 0 ? 29.6 : 1.3], b = [o, s < 0 ? 1.4 : 28.4];
      k.wall('stone', a, b, 0, 13.8, bays(4, .6, 26.6, lancet(1.9, 3.6, 11, { glass: 'glass' }))); k.quad('roofstone', [o, 13.8, 1.3], [o, 13.8, 29.6], [i, 14.7, 29.6], [i, 14.7, 1.3], [s * .2, 1, 0]);
      for (const z of [7.6, 14.8, 22.6]) { const hi = 24.6, lo = 19, pts = [[o + s * .9, 0], [o + s * .9, lo], [i, hi], [i, 0]]; for (const d of [-1, 1]) k.poly('stone', pts.map(([x, y]) => [x, y, z + d * .65]), [0, 0, d]); k.quad('roofstone', [o + s * .9, lo, z - .65], [o + s * .9, lo, z + .65], [i, hi, z + .65], [i, hi, z - .65], [s, 1, 0]); k.quad('stone', [o + s * .9, 0, z - .65], [o + s * .9, 0, z + .65], [o + s * .9, lo, z + .65], [o + s * .9, lo, z - .65], [s, 0, 0]); }
    }

    // Transept in red tile, a rose window in each stepped gable.
    const t0 = -24, t1 = -8.8, tm = -16.4, E = 29, RID = 35.5, L = -16.2, R = 14.8;
    for (const [x, s] of [[L, -1], [R, 1]]) {
      const a = s < 0 ? [x, t1] : [x, t0], b = s < 0 ? [x, t0] : [x, t1];
      k.wall('stone', a, b, 0, E, [...(near ? [{ u: 7.6, w: 5.6, y0: 17.6, y1: 23.2, arch: true, depth: .5, glass: 'glass', side: 'side', keepDepth: false }] : []), { u: 7.6, w: 2.4, y0: 4.6, y1: 13.6, arch: 1.9, pointed: true, depth: .5, glass: 'glass', side: 'side' }], { top: [[15.2, E], [15.2, E + 1.2], [7.6, RID + .9], [0, E + 1.2], [0, E]] });
      k.quad('trim', [x, E + 1.2, t0], [x, RID + .9, tm], [x - s * .8, RID + .9, tm], [x - s * .8, E + 1.2, t0], [0, 1, -1]); k.quad('trim', [x, E + 1.2, t1], [x, RID + .9, tm], [x - s * .8, RID + .9, tm], [x - s * .8, E + 1.2, t1], [0, 1, 1]);
      k.poly('stone', [[x - s * .8, E, t0], [x - s * .8, E + 1.2, t0], [x - s * .8, RID + .9, tm], [x - s * .8, E + 1.2, t1], [x - s * .8, E, t1]], [-s, 0, 0]);
      if (!near) k.poly('glass', Array.from({ length: 10 }, (_, i) => [x + s * .5, 20.4 + 3 * Math.sin(i * Math.PI / 5), tm + 3 * Math.cos(i * Math.PI / 5)]), [s, 0, 0]);
      if (near) { for (let i = 0; i < 16; i++) { const g = i * Math.PI / 8, h = (i + 1) * Math.PI / 8, q = (r, t) => [x + s * .15, 20.4 + r * Math.sin(t), tm + r * Math.cos(t)]; k.quad('trim', q(2.95, g), q(2.95, h), q(3.4, h), q(3.4, g), [s, 0, 0]); } for (let i = 0; i < 8; i++) { const g = i * Math.PI / 4, c = Math.cos(g), d = Math.sin(g), q = (r, w) => [x + s * .02, 20.4 + r * d + w * c, tm + r * c - w * d]; k.quad('side', q(.5, -.13), q(2.8, -.13), q(2.8, .13), q(.5, .13), [s, 0, 0]); } }
      for (const z of [t0 + .7, t1 - .7]) { k.block('stone', [x + s * .7, 14.6, z], [1.4, 29.2, 1.8], { skip: 'b' }); pinnacle(x + s * .4, z, 29.2, 3.6); }
    }
    k.wall('stone', [L, t0], [R, t0], 0, E, [{ ...lancet(1.8, 17.5, 25, { glass: 'glass' }), u: 3.4 }, { ...lancet(1.8, 17.5, 25, { glass: 'glass' }), u: 27.4 }]); k.wall('stone', [R, t1], [L, t1], 0, E, []);
    for (const s of [-1, 1]) k.quad('tile', [L + .8, E, tm + s * 7.6], [R - .8, E, tm + s * 7.6], [R - .8, RID, tm], [L + .8, RID, tm], [0, 1, s]);

    // Choir and apse under patterned glazed tiles, balustrade and pinnacles.
    const cx = -.9, H = 8.4, ZA = -47, CE = 28.4, CR = 35.1, apse = [[cx + H, ZA], ...[1, 2, 3, 4].map((i) => [cx + H * Math.cos(i * Math.PI / 5), ZA - 9.6 * Math.sin(i * Math.PI / 5)]), [cx - H, ZA]];
    const clere = lancet(2.5, 17.2, 25.4, { glass: 'glass', mull: 1, bar: .16 });
    k.wall('stone', [cx - H, t0], [cx - H, ZA], 14, CE, bays(3, .5, 22.5, clere)); k.wall('stone', [cx + H, ZA], [cx + H, t0], 14, CE, bays(3, .5, 22.5, clere));
    for (let i = 0; i < 5; i++) { const a = apse[i + 1], b = apse[i], l = Math.hypot(a[0] - b[0], a[1] - b[1]); k.wall('stone', a, b, 0, CE, [{ ...clere, u: l / 2, w: 2.3 }, ...(near ? [{ ...lancet(1.5, 5, 12.5, { glass: 'glass' }), u: l / 2 }] : [])]); }
    const outline = [[cx - H, t0], ...[...apse].reverse(), [cx + H, t0]], inset = outline.map(([x, z]) => [cx + (x - cx) * .9, z < ZA ? ZA + (z - ZA) * .9 : z]);
    for (let i = 0; i < outline.length - 1; i++) { const a = outline[i], b = outline[i + 1], c = inset[i + 1], d = inset[i]; k.quad('trim', [a[0], CE, a[1]], [b[0], CE, b[1]], [c[0], CE, c[1]], [d[0], CE, d[1]], [0, 1, 0]); const O = (p) => [cx + (p[0] - cx) * 1.035, p[1] < ZA ? ZA + (p[1] - ZA) * 1.035 : p[1]], p = O(a), q = O(b); k.wall('trim', p, q, CE - .6, CE); k.quad('trim', [a[0], CE - .6, a[1]], [b[0], CE - .6, b[1]], [q[0], CE - .6, q[1]], [p[0], CE - .6, p[1]], [0, -1, 0]); k.quad('trim', [a[0], CE, a[1]], [b[0], CE, b[1]], [q[0], CE, q[1]], [p[0], CE, p[1]], [0, 1, 0]);
      face(a, b, (l) => { const m = near ? Math.max(3, Math.round(l / .85)) : 1; if (near) { for (let j = 0; j <= m; j++) k.block('trim', [j * l / m, CE + .55, .25], [.24, 1.1, .3], { skip: 'tb' }); k.block('trim', [l / 2, CE + 1.2, .25], [l, .25, .42], { skip: '' }); } else k.block('trim', [l / 2, CE + .65, .25], [l, 1.3, .35], { skip: 'b' }); }); }
    for (const p of [...apse, [cx - H, -39.4], [cx - H, -31.6], [cx + H, -39.4], [cx + H, -31.6]]) { const o = [cx + (p[0] - cx) * 1.09, p[1] < ZA ? ZA + (p[1] - ZA) * 1.09 : p[1]]; pinnacle(o[0], o[1], CE - 1, 6, 1.3); if (p[1] <= ZA) k.within({ x: o[0], z: o[1], r: Math.atan2(p[1] - ZA, p[0] - cx) }, () => { k.block('stone', [.35, 10.6, 0], [2.2, 21.2, 1.35], { skip: 'wbt' }); k.quad('roofstone', [1.45, 21.2, -.68], [1.45, 21.2, .68], [-.4, 24.6, .68], [-.4, 24.6, -.68], [1, 1, 0]); for (const s of [-1, 1]) k.poly('stone', [[-.75, 21.2, s * .68], [1.45, 21.2, s * .68], [-.4, 24.6, s * .68], [-.75, 24.6, s * .68]], [0, 0, s]); }); }
    // Roof planes: ridge from the crossing to the head of the apse, then five facets with a darker lozenge pattern.
    const top = [cx + .6, CR, ZA + .3], fr = [cx + .6, CR, tm], roofs = [[[inset[0][0], CE, tm], [inset[1][0], CE, ZA], top, fr, [-1, 1, 0], 'slate'], [[inset.at(-1)[0], CE, tm], [inset.at(-2)[0], CE, ZA], top, fr, [1, 1, 0], 'slate']];
    for (const [a, b, c, d, h, m] of roofs) k.quad(m, a, b, c, d, h);
    for (let i = 1; i < inset.length - 2; i++) { const a = inset[i], b = inset[i + 1]; const h = [(a[0] + b[0]) / 2 - cx, 6, (a[1] + b[1]) / 2 - ZA]; k.poly('glaze', [[a[0], CE, a[1]], [b[0], CE, b[1]], top], h);
      // Brown lozenges in rows that narrow towards the head of the apse; one row fewer and larger ones far away.
      const mix = (u, v) => [0, 1, 2].map((q) => { const p = q === 1 ? CE : a[q ? 1 : 0] * (1 - u) + b[q ? 1 : 0] * u; return p * (1 - v) + top[q] * v + (q === 1 ? near ? .14 : .3 : 0); });
      for (const [m, v, dv] of near ? [[4, .13, .11], [3, .33, .1], [2, .53, .1], [1, .73, .09]] : [[2, .22, .18], [1, .6, .16]]) for (let j = 0; j < m; j++) { const u = (j + .5) / m, du = .4 / m; k.poly('glaze2', [mix(u - du, v), mix(u, v - dv), mix(u + du, v), mix(u, v + dv)], h); } }

    // Choir chapels and their stepped buttresses.
    for (const s of [-1, 1]) {
      const i = cx + s * H, o = s < 0 ? -16.2 : 14.6, a = [o, s < 0 ? t0 : -46.6], b = [o, s < 0 ? -46.6 : t0]; k.wall('stone', a, b, 0, 14.6, bays(3, .5, 22.1, lancet(2.2, 3.6, 11.4, { glass: 'glass' }))); k.wall('stone', s < 0 ? [o, -46.6] : [i, -46.6], s < 0 ? [i, -46.6] : [o, -46.6], 0, 15.4);
      k.quad('roofstone', [o, 14.6, -46.6], [o, 14.6, t0], [i, 15.6, t0], [i, 15.6, -46.6], [s * .2, 1, 0]);
      for (const z of [-46, -39.4, -31.6]) { for (const [p, q, h0, h1] of [[o + s * .8, o - s * 1.6, 23.2, 23.2], [o - s * 1.6, i, 19.8, 24.2]]) { for (const d of [-1, 1]) k.poly('stone', [[p, 0, z + d * .7], [p, h0, z + d * .7], [q, h1, z + d * .7], [q, 0, z + d * .7]], [0, 0, d]); k.quad('roofstone', [p, h0, z - .7], [p, h0, z + .7], [q, h1, z + .7], [q, h1, z - .7], [s * .1, 1, 0]); k.quad('stone', [p, 0, z - .7], [p, 0, z + .7], [p, h0, z + .7], [p, h0, z - .7], [s, 0, 0]); if (h0 === h1) k.quad('stone', [q, 0, z - .7], [q, 0, z + .7], [q, h1, z + .7], [q, h1, z - .7], [-s, 0, 0]); } }
    }
    // Slate-roofed chapter pavilion on the west side.
    k.within({ x: -25.2, z: -37.7 }, () => { const w = 10.4, d = 15; k.walls('stone', rect(w, d), 0, 9.6, (i, l) => bays(3, .8, l - .8, lancet(1.5, 3, 7.6, { glass: 'glass' }))); k.roof('slate', w + .6, d + .6, 9.6, 3.6, { hip: 5, z: 0 }); k.wall('stone', [5.2, -2], [9, -2], 0, 8.4); k.wall('stone', [9, 5], [5.2, 5], 0, 8.4); k.flat('lead', RC(5.2, 9, -2, 5), 8.4); });
  });
  return k.finish();
}
