import { masonry, rect, circle, outward, bays } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: beside the crossing; the choir lies to +Z. The front stands about eight degrees off square, as in life.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', shade: 'glass', relief: 'stone', dial: 'relief', step: 'stone', lead: 'slate' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const AX = -1;
    const pinn = (x, z, w, y0, y1, y2) => k.pinnacle('trim', x, z, w, y0, y1, y2);
    // ---- the front: three gables one above the other
    k.within({ x: AX, z: -26.6, r: .136 }, () => {
      const W = 13.8, a = [-W / 2, 0], c = [W / 2, 0], u = (x) => x + W / 2;
      k.wall('stone', a, c, 0, 21.4, [{ u: u(0), w: 3.4, y0: 1.4, y1: 8.6, arch: true, depth: .9, glass: 'relief', keepDepth: true, steps: near ? 12 : 6 }, ...(near ? [...[-3.95, 3.95].map((x) => ({ u: u(x), w: 1.4, y0: 3, y1: 6.2, arch: true, depth: .5, glass: 'shade' })), { u: u(0), w: 4.7, y0: 15.8, y1: 20.5, arch: true, depth: .45, glass: 'glass', keepDepth: true, steps: 16 }] : [])]);
      if (!near) k.poly('glass', circle(2.3, 12, 0, 18.1).map(([x, y]) => [x, y, -.5]), [0, 0, -1]);
      k.quad('door', [-1.45, 1.4, near ? .7 : -.05], [1.45, 1.4, near ? .7 : -.05], [1.45, 6.2, near ? .7 : -.05], [-1.45, 6.2, near ? .7 : -.05], [0, 0, -1]);
      k.block('trim', [0, .7, -1.1], [13.4, 1.4, 2.2], { skip: 'bs' });
      for (let i = 0, n = near ? 6 : 2; i < n; i++) { const h = 1.4 / n, R = 5.4 + i * 2.4 / n * 1.0, y = 1.4 - (i + 1) * h, pts = [...Array(near ? 13 : 7)].map((_, j, A) => { const t = Math.PI * j / (A.length - 1); return [-R * Math.cos(t) * 1.15, -2.2 - (R - 3.4) * Math.sin(t)]; }); k.flat('step', pts, y + h); pts.slice(1).forEach((q, j) => { const p = pts[j]; k.quad('step', [p[0], y, p[1]], [q[0], y, q[1]], [q[0], y + h, q[1]], [p[0], y + h, p[1]], [(p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2 + 2.2 - .4]); }); }
      // Four banded columns, carved frieze and triangular pediment.
      for (const x of [-5.5, -2.6, 2.6, 5.5]) { k.column('stone', x, -.95, .58, 1.4, 9.8, { seg: 10, base: .6, cap: 1, bell: true, keep: true }); if (near) for (const y of [3, 4.5, 6, 7.5]) k.lathe('trim', x, -.95, [[.55, y], [.72, y + .05], [.72, y + .6], [.55, y + .65]], 10, { crisp: true }); }
      if (near) { for (const s of [-1, 1]) { k.figure('trim', s * 3.95, 3.1, .2, 2.5, 0, { arm: 0 }); k.block('relief', [s * 3.95, 7.8, -.06], [1.9, 1.7, .5], { skip: 's' }); } k.archivolt('trim', a, c, u(0), 6.9, 1.7, .5, .3, { steps: 12 }); }
      k.block('relief', [0, 10.6, -.85], [12.7, 1.5, 1.7], { skip: 's' }); k.pediment('trim', 0, 14.2, 11.3, 4.1, 2, 0, { field: 'relief', roof: 'lead' });
      if (near) { k.block('trim', [0, 12, -1.55], [8.6, .24, .5], { skip: 's' }); for (const [x, h] of [[0, 2.4], [-1.1, 1.8], [1.1, 1.8], [-2.3, 1.4], [2.3, 1.4], [-3.4, .9], [3.4, .9]]) k.figure('trim', x, 12.1, -1.65, h, -x * .1, { arm: x ? undefined : .7 }); }
      // The rose between two niches, under a broken curved pediment.
      if (near) { for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; k.limb('trim', [.55 * Math.cos(t), 18.15 + .55 * Math.sin(t), .3], [2.25 * Math.cos(t), 18.15 + 2.25 * Math.sin(t), .3], .1, .1, 4); } for (const [R, n] of [[.6, 10], [1.65, 16], [2.35, 20]]) for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2, v = (i + 1) / n * Math.PI * 2; k.limb('trim', [R * Math.cos(t), 18.15 + R * Math.sin(t), .28], [R * Math.cos(v), 18.15 + R * Math.sin(v), .28], .12, .12, 4); } }
      if (near) k.quad('stone', [-2.35, 15.8, .2], [2.35, 15.8, .2], [2.35, 16.1, .2], [-2.35, 16.1, .2], [0, 0, -1]);
      for (const s of [-1, 1]) { k.pilasters('trim', [s * 3.2, s * 6.2], .7, 15.6, 20.4, .35); if (near) { k.block('shade', [s * 4.7, 17.9, -.02], [1.6, 3, .1], { skip: 's' }); k.figure('trim', s * 4.7, 16.5, -.4, 2.4, 0, { arm: s * .6 }); } }
      k.course('trim', 0, W + .2, 15, 15.6, .55); k.course('trim', 0, W + .6, 20.4, 21.2, .85); k.segment('trim', 0, W + .8, 21.2, 2.5, 1, .4, { field: 'relief', rim: near ? 'trim' : undefined, roof: 'lead' });
      // The tall pointed gable with its small rose.
      k.wall('stone', [-6.2, .6], [6.2, .6], 21.2, 24, [], { top: [[12.4, 24], [6.2, 36.2], [0, 24]] });
      { const r = circle(1.3, near ? 14 : 8, 0, 27.4); k.poly('glass', r.map(([x, y]) => [x, y, near ? .38 : .08]), [0, 0, -1]); if (near) r.forEach((p, i) => { const q = r[(i + 1) % 14]; k.limb('trim', [p[0], p[1], .4], [q[0], q[1], .4], .17, .17, 4); }); }
      k.poly('stone', [[-6.2, 21.2, 1.15], [6.2, 21.2, 1.15], [6.2, 24, 1.15], [0, 36.2, 1.15], [-6.2, 24, 1.15]], [0, 0, 1]);
      for (const s of [-1, 1]) { k.quad('trim', [s * 6.5, 23.7, .25], [0, 36.8, .25], [0, 36.8, 1.2], [s * 6.5, 23.7, 1.2], [s, .5, 0]); k.poly('trim', [[s * 6.5, 23.7, .25], [s * 5.7, 23.7, .25], [0, 35.2, .25], [0, 36.8, .25]], [0, 0, -1]); if (near) for (let i = 1; i < 6; i++) { const t = i / 6; k.block('trim', [s * 6.5 * (1 - t) + s * .15, 23.9 + 13.1 * t, .7], [.45, .8, .5], { skip: 'b' }); } pinn(s * 6.5, .3, 1.1, 21.2, 25.6, 28); }
      k.block('trim', [0, 37.7, .7], [near ? .25 : .35, 2, near ? .25 : .35], { skip: 'b' }); k.block('trim', [0, 38, .7], [1.1, near ? .25 : .35, near ? .25 : .35], { skip: '' });
      // Lower fronts of the aisles with a door and a tall window each.
      for (const s of [-1, 1]) { const x0 = 6.9, x1 = s > 0 ? 17.6 : 16.2, l = x1 - x0, m = s * (x0 + x1) / 2, H = s > 0 ? 17.6 : 18.6; k.within({ x: m, z: .8 }, () => { k.wall('stone', [-l / 2, 0], [l / 2, 0], 0, H, [{ u: l / 2 - s * 1.6, w: 1.9, y0: 0, y1: 4.2, depth: .5, glass: 'door' }, { u: l / 2 - s * 1.6, w: 2.3, y0: 8.4, y1: 15, arch: true, depth: .45, glass: 'glass', mull: near ? 1 : 0 }, { u: l / 2 + s * 2.6, w: 1.6, y0: 6.6, y1: 11.4, arch: true, depth: .4, glass: 'glass' }]); k.quad('stone', [-l / 2, 0, .55], [l / 2, 0, .55], [l / 2, H, .55], [-l / 2, H, .55], [0, 0, 1]); for (const e of [-1, 1]) k.quad('stone', [e * l / 2, 0, 0], [e * l / 2, 0, .55], [e * l / 2, H, .55], [e * l / 2, H, 0], [e, 0, 0]); k.flat('trim', [[-l / 2, 0], [l / 2, 0], [l / 2, .55], [-l / 2, .55]], H); k.course('trim', 0, l, 5.2, 5.8, .3); k.course('trim', 0, l, H - .7, H, .4); k.balustrade('trim', -l / 2, l / 2, H, .1, { h: 1, t: .3, pitch: 5, gap: .8 }); if (near) k.pediment('trim', -s * 1.6, 3, 4.6, 1, .5, 0, {}); for (const x of [-l / 2 + .6, l / 2 - .6]) { k.block('stone', [x, H / 2 + .12, -.5], [1.2, H + .24, 1], { skip: 'sb' }); pinn(x, -.3, 1, H, H + 2, H + 3.8); } }); }
    });
    // ---- nave, transept, choir
    const slab = (x0, x1, z0, z1, y, cap = 'lead') => k.flat(cap, outward([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]), y);
    const side = (s, x, z0, z1, y0, y1, n, o) => k.wall('stone', s > 0 ? [x, z0] : [x, z1], s > 0 ? [x, z1] : [x, z0], y0, y1, n ? bays(n, .3, z1 - z0 - .3, { arch: true, depth: .4, glass: 'glass', ...o }).map((q, i) => (i % 3 === 1 ? { ...q, glass: 'lit' } : q)) : []);
    for (const s of [-1, 1]) {
      const E = s < 0 ? -13 : 10, C = s < 0 ? -16.8 : 13.8, N = AX + s * 5.6;
      side(s, N, -25, 25, near ? 18.6 : 19, 23.9, 10, { w: 2.2, y0: 20.8, y1: 23.2, arch: .7 }); side(s, E, -21, 25, near ? 9.6 : 10, 18.8, 9, { w: 2.2, y0: 11.4, y1: 17, arch: 1.1 }); side(s, C, -21, 25, 0, 9, 9, { w: 1.9, y0: 3, y1: 7.6, arch: .9 });
      k.quad('lead', [C, 9, -21], [C, 9, 25], [E, 10.6, 25], [E, 10.6, -21], [s * .3, 1, 0]); k.wall('stone', s > 0 ? [N, -21] : [C, -21], s > 0 ? [C, -21] : [N, -21], 0, 9); k.wall('stone', s > 0 ? [N, -21] : [E, -21], s > 0 ? [E, -21] : [N, -21], 9, 18.8);
      k.within({ x: E, z: 2, r: s * Math.PI / 2 }, () => k.course('trim', 0, 46, 18.2, 18.9, .35)); k.within({ x: N, z: 0, r: s * Math.PI / 2 }, () => k.course('trim', 0, 50, 23.4, 24, .35));
      // Each aisle bay carries its own small slate pyramid.
      const m = (E + N) / 2, w = Math.abs(E - N); for (let i = 0; i < 9; i++) { const z = -21 + (i + .5) * 46 / 9; k.spire('slate', rect(w, 46 / 9, m, z), 18.9, 21.6); }
      for (let i = 0; i <= 9; i++) { const z = -20.6 + i * 45.2 / 9; if (z > -3 && z < 10) continue; k.block('stone', [E + s * .8, 10.4, z], [1.6, 20.8, 1], { skip: 'b' }); pinn(E + s * .8, z, .9, 20.8, 22, 23.6); if (near) { const p = [N, 23, z], q = [E + s * .3, 20.2, z]; for (const e of [-1, 1]) k.quad('stone', [p[0], p[1], z + e * .22], [q[0], q[1], z + e * .22], [q[0], q[1] - .8, z + e * .22], [p[0], p[1] - 1.1, z + e * .22], [0, 0, e]); k.quad('stone', [p[0], p[1], z - .22], [q[0], q[1], z - .22], [q[0], q[1], z + .22], [p[0], p[1], z + .22], [0, 1, 0]); k.quad('stone', [p[0], p[1] - 1.1, z - .22], [q[0], q[1] - .8, z - .22], [q[0], q[1] - .8, z + .22], [p[0], p[1] - 1.1, z + .22], [0, -1, 0]); } }
      // Transept arm.
      const X = s < 0 ? -13.4 : 10.4; k.wall('stone', s > 0 ? [X, -1.6] : [X, 8.6], s > 0 ? [X, 8.6] : [X, -1.6], 9, 22.6, [{ u: 5.1, w: 4, y0: 11.4, y1: 20.8, arch: 2.4, pointed: true, depth: .45, glass: 'glass', mull: near ? 2 : 0 }], { top: [[10.2, 22.6], [5.1, 31.2], [0, 22.6]] }); for (const z of [-1.6, 8.6]) k.wall('stone', (z < 0) === (s > 0) ? [N, z] : [X, z], (z < 0) === (s > 0) ? [X, z] : [N, z], near ? 18.6 : 18.9, 22.6);
      for (const z of [-1.2, 8.2]) { k.block('stone', [X + s * .5, 13, z], [1.2, 26, 1.2], { skip: 'b' }); pinn(X + s * .5, z, 1, 26, 27.4, 29.6); }
    }
    k.within({ x: AX, z: -13.5, r: Math.PI / 2 }, () => k.roof('slate', 23.5, 11.9, 24, 9.2, { gable: 'stone' })); k.within({ x: AX, z: 11.7, r: Math.PI / 2 }, () => k.roof('slate', 27, 11.9, 24, 7.1, {}));
    k.within({ x: -1.5, z: 3.5 }, () => k.roof('slate', 23.6, 10.8, 22.6, 8.4, {}));
    // Round choir, ambulatory and the Lady chapel behind it.
    const arc = (R, n) => Array.from({ length: n + 1 }, (_, i) => [AX - (R > 9 ? .5 : 0) + R * Math.cos(Math.PI * i / n), 25 + R * Math.sin(Math.PI * i / n)]), n = near ? 8 : 6, rings = [arc(5.6, n), arc(11.6, n), arc(15.3, n)];
    for (let i = 0; i < n; i++) { const [p, q] = [rings[0][i], rings[0][i + 1]], [a, b] = [rings[1][i], rings[1][i + 1]], [c, d] = [rings[2][i], rings[2][i + 1]], out = [p[0] - AX, 6, p[1] - 24], l = (e, f) => Math.hypot(f[0] - e[0], f[1] - e[1]);
      k.wall('stone', p, q, near ? 18.6 : 19, 24, [{ u: l(p, q) / 2, w: 1.3, y0: 20.8, y1: 23.2, arch: .5, depth: .3 }]); k.poly('slate', [[p[0], 24, p[1]], [q[0], 24, q[1]], [AX, 31.1, 25.2]], out);
      k.wall('stone', a, b, near ? 9.6 : 10, 18, [{ u: l(a, b) / 2, w: 2, y0: 11.4, y1: 16.4, arch: true, depth: .35 }]); k.quad('slate', [a[0], 18, a[1]], [b[0], 18, b[1]], [q[0], 21, q[1]], [p[0], 21, p[1]], out);
      k.wall('stone', c, d, 0, 8.6, [{ u: l(c, d) / 2, w: 1.9, y0: 3, y1: 7.2, arch: true, depth: .35 }]); k.quad('lead', [c[0], 8.6, c[1]], [d[0], 8.6, d[1]], [b[0], 10.6, b[1]], [a[0], 10.6, a[1]], out);
      const t = Math.PI * (i + .0) / n; if (i) { k.within({ x: a[0], z: a[1], r: t + Math.PI / 2 }, () => { k.block('stone', [0, 10, -.6], [.9, 20, 1.6], { skip: 'b' }); pinn(0, -.6, .8, 20, 21, 22.6); }); } }
    { const o = circle(5.6, near ? 14 : 8, -.6, 41.6); k.walls('stone', o, 0, 15.6, (i, L) => (L > 2 && i % 2 === 0 ? [{ u: L / 2, w: 1.5, y0: 6, y1: 12.6, arch: true, depth: .35 }] : [])); k.band('trim', o, 15, 15.7, .35, { under: true }); k.spire('slate', o, 15.7, 19); }
    // ---- bell tower with its stair turret and domed lantern
    k.within({ x: 7.65, z: -16.1 }, () => {
      const S = 6.7, T = 46; k.walls('stone', rect(S, S), 0, T, (i, L) => [...[-1, 1].map((e) => ({ u: L / 2 + e * 1.15, w: 1.25, y0: 28.6, y1: 37.4, arch: true, depth: near ? .6 : .3, glass: 'shade', keepDepth: true })), { u: L / 2, w: 1.1, y0: 21, y1: 24.6, arch: true, depth: .35, glass: 'glass' }]);
      for (const [y, b] of [[19.4, .3], [26.6, .35], [38.4, .3], [T - .8, .5]]) k.band('trim', rect(S, S), y, y + .7, b, { under: true });
      k.sides(S, S, (q, L) => { if (near) for (let i = 0; i < 6; i++) for (const e of [-1, 1]) k.block('trim', [e * 1.15, 29.6 + i * 1.25, .3], [1.25, .2, .5], { skip: 's' }); k.poly('dial', circle(1.25, near ? 14 : 8, 0, 41.8).map(([x, y]) => [x, y, near ? -.22 : -.32]), [0, 0, -1]); if (near) { k.block('trim', [0, 42.15, -.27], [.1, .8, .1], { skip: 's' }); k.block('trim', [.25, 41.8, -.27], [.55, .1, .1], { skip: 's' }); } for (const e of [-1, 1]) k.block('stone', [e * (L / 2 - .5), 22.4, -.3], [1, 44.8, .6], { skip: 'sb' }); k.balustrade('trim', -L / 2, L / 2, T, .15, { h: 1.1, t: .3, pitch: 3.3, gap: .6 }); });
      k.flat('lead', rect(S, S), T); k.lathe('slate', 0, 0, [[2.4, T], [2.2, 47.4]], 8, { facet: true, from: Math.PI / 8 }); const o = circle(1.7, 8, 0, 0, Math.PI / 8); k.walls('stone', o, 47.4, 50.8, (i, L) => [{ u: L / 2, w: .8, y0: 47.8, y1: 50.2, arch: true, depth: .3, glass: 'shade' }]); k.flat('lead', circle(2.3, 8, 0, 0, Math.PI / 8), 47.4); k.band('trim', o, 50.5, 51, .3, { under: true, lid: true }); k.dome('slate', 0, 0, 1.8, 51, 1.9, near ? 12 : 8, near ? 4 : 3); k.block('lead', [0, 53.7, 0], [near ? .16 : .25, 2, near ? .16 : .25], { skip: 'b' });
      k.within({ x: 1.2, z: -3.5 }, () => { k.lathe('stone', 0, 0, [[1.4, 0], [1.4, 46.8]], near ? 10 : 6); k.lathe('trim', 0, 0, [[1.4, 46.6], [1.65, 46.8], [1.65, 47.1]], near ? 10 : 6, { crisp: true }); k.lathe('slate', 0, 0, [[1.65, 47.1], [1, 48.2], [0, 48.8]], near ? 10 : 6); });
    });
  });
  return k.finish();
}
