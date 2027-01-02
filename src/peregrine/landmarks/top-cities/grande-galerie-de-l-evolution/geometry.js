import { masonry, rect, circle, outward, bays } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the gallery; the garden front faces -Z, its eleven bays run along X.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { shade: 'glass' }, far: { trim: 'stone', shade: 'glass', relief: 'stone', door: 'glass', lead: 'slate', skylight: 'zinc' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const Z = -27.3, W = 54.4, B = 4.945;
    // Garden front: low windows, medallions, tall windows between engaged columns.
    k.within({ z: Z }, () => {
      k.facade('stone', W, 0, 19.2, 11, [{ w: 2.7, y0: 2.9, y1: 7.2, arch: .5, depth: .5, mull: 1 }, { w: 2.9, y0: 12.2, y1: 17.7, arch: .8, depth: .55, mull: 1 }], { lit: 5, seed: 1 });
      k.course('base', 0, W, 0, 2.2, .45); k.course('trim', 0, W, 9, 9.7, .4); k.course('trim', 0, W, 17.95, 18.35, .3); k.course('trim', 0, W, 19.2, 20.1, .85); k.course('trim', 0, W, 20.1, 21, .25, 0, { skip: 's' });
      if (near) for (let i = 0; i < 11; i++) k.course('trim', (i - 5) * B, 3.1, 2.45, 2.9, .3);
      for (let i = 0; i <= 11; i++) { const x = (i - 5.5) * B; k.pilasters('stone', [x], near ? 1.5 : 1.3, 2.2, 9, .28, { plain: true }); if (i && i < 11) { if (near) { k.lathe('trim', x, 0, [[.8, 10.6], [.76, 14], [.66, 17]], 10, { from: Math.PI, sweep: Math.PI }); k.block('trim', [x, 10.15, -.45], [1.6, .9, .9], { skip: 'sb' }); k.lathe('trim', x, 0, [[.66, 17], [.95, 17.7], [.95, 17.95]], 8, { from: Math.PI, sweep: Math.PI }); } else k.block('stone', [x, 13.8, -.3], [1.1, 8.2, .6], { skip: 'sbt' }); } }
      for (let i = 0; i < 11; i++) { const x = (i - 5) * B; if (i === 5) { k.block('trim', [x, 10.1, -.55], [2.6, .8, 1.1], { skip: 's' }); if (near) { const c = circle(1, 18).map(([a, b]) => [x + a * 1.55, 12.35 + b * 2]); k.poly('relief', c.map(([a, b]) => [a, b, -.5]), [0, 0, -1]); c.forEach((p, j) => { const q = c[(j + 1) % 18], o = ([a, b]) => [x + (a - x) * 1.2, 12.35 + (b - 12.35) * 1.16], [P, Q] = [o(p), o(q)], d = [p[0] - x, p[1] - 12.35, 0]; k.quad('trim', [P[0], P[1], -.75], [Q[0], Q[1], -.75], [q[0], q[1], -.75], [p[0], p[1], -.75], [0, 0, -1]); k.quad('trim', [P[0], P[1], -.75], [Q[0], Q[1], -.75], [Q[0], Q[1], .5], [P[0], P[1], .5], d); k.quad('trim', [p[0], p[1], -.75], [q[0], q[1], -.75], [q[0], q[1], -.5], [p[0], p[1], -.5], [-d[0], -d[1], 0]); }); k.block('trim', [x, 11.15, -.85], [1.5, 1.3, .8], { skip: 'sb' }); k.limb('trim', [x, 11.6, -.85], [x, 13.2, -.75], .5, .4); k.boss('trim', x, 13.65, -.6, .27, .33, .3, 0, 8); for (const s of [-1, 1]) k.limb('trim', [x + s * .45, 13, -.85], [x + s * .75, 11.9, -1.15], .18, .13); } else k.block('trim', [x, 12.3, -.35], [3, 4, .7], { skip: 's' }); } else if (near) { const c = circle(.92, 14, x, 10.95); k.poly('trim', c.map(([a, b]) => [a, b, -.24]), [0, 0, -1]); c.forEach((p, j) => { const q = c[(j + 1) % 14]; k.quad('trim', [p[0], p[1], -.24], [q[0], q[1], -.24], [q[0], q[1], 0], [p[0], p[1], 0], [p[0] - x, p[1] - 10.95, 0]); }); k.boss('relief', x, 10.95, -.24, .5, .6, .22, i, 7); } }
    });
    // Front range: steep slate roof with a glazed strip along the ridge.
    k.wall('stone', [W / 2, -16.6], [-W / 2, -16.6], 21, 22.4); k.flat('lead', rect(W, 10.7, 0, -21.95), 21);
    k.within({ z: -21.6 }, () => { const lo = rect(W, 9.4), hi = rect(W, 5.6); k.loft('slate', lo, 21, hi, 27.4); k.roof('slate', W, 5.6, 27.4, 1.6, {}); for (const s of [-1, 1]) for (const [x, w] of [[0, 14], [-17, 5], [17, 5]]) { const n = [0, 2.8, s * 1.6], q = (u, t) => [u, 29 - t * 1.6 + .32, s * t * 2.8]; k.quad('skylight', q(x - w / 2, .15), q(x + w / 2, .15), q(x + w / 2, .85), q(x - w / 2, .85), n); if (near) for (const e of [-1, 1]) k.quad('lead', q(x + e * w / 2, .15), q(x + e * w / 2, .85), [x + e * w / 2, 27.64, s * 2.38], [x + e * w / 2, 28.76, s * .42], [e, 0, 0]); } if (near) { k.block('lead', [0, 27.45, -2.95], [W, .3, .3], { skip: 'b' }); for (const x of k.spread(7, W - 5)) { k.block('trim', [x, 23.4, -4.35], [1.5, 1.9, 1.3], { skip: 'sb' }); k.poly('shade', circle(.5, 10, x, 23.5).map(([a, b]) => [a, b, -5.25]), [0, 0, -1]); } } });
    // Two corner pavilions with arched doorways and square slate domes.
    for (const s of [-1, 1]) k.within({ x: s * 32.2, z: -23.3 }, () => {
      const w = 9.9, d = 10.6; k.walls('stone', rect(w, d), 0, 20.6, (i, L) => (i === 0 ? [{ u: L / 2, w: 4, y0: 3, y1: 15.4, arch: true, depth: 1.9, glass: 'stone', keepDepth: true, steps: near ? 12 : 6 }] : []));
      k.within({ z: -d / 2 }, () => {
        k.quad('door', [-1.3, 3, 1.62], [1.3, 3, 1.62], [1.3, 7.6, 1.62], [-1.3, 7.6, 1.62], [0, 0, -1]); k.quad('shade', [-1.3, 9.4, 1.62], [1.3, 9.4, 1.62], [1.3, 13, 1.62], [-1.3, 13, 1.62], [0, 0, -1]);
        for (const x of [-3.7, 3.7]) { if (near) { k.block('base', [x, 1.6, -.75], [1.9, 3.2, 1.5], { skip: 'sb' }); k.lathe('stone', x, -.7, [[.7, 3.2], [.66, 9], [.56, 15.4]], 10); k.lathe('trim', x, -.7, [[.56, 15.4], [.9, 16.5]], 10); k.block('trim', [x, 16.7, -.75], [1.9, .4, 1.5], { skip: 's' }); } else k.block('stone', [x, 8.4, -.6], [1.5, 16.8, 1.2], { skip: 'sb' }); }
        k.block('stone', [0, 17.7, -.7], [w - .2, 1.6, 1.4], { skip: 's' }); k.course('trim', 0, w + .6, 18.5, 19.5, 1.9); k.steps('base', 0, 6, 0, 3, 9, .38, { spread: .4 });
        k.block('stone', [0, 21.9, -.1], [7.4, 2.8, 1.4], { skip: 'b' }); k.pediment('trim', 0, 8.4, 23.3, 2.2, 1.2, 1.6, { field: 'relief', roof: 'lead' }); if (near) { k.boss('relief', 0, 21.8, -.8, 1.9, .9, .3, 1, 9); for (const x of [-2.7, 2.7]) k.boss('relief', x, 21.6, -.8, .6, .8, .3, x, 7); }
      });
      k.band('trim', rect(w, d), 19.7, 20.6, .7, { lid: true, under: true }); k.walls('stone', rect(w - .6, d - .6), 20.6, 22);
      const at = (t) => { const c = Math.cos(t), y = 22 + 8.2 * Math.sin(t); return [rect(1.2 + (w - 2) * c, 1.2 + (d - 2) * c), y]; }, n = near ? 7 : 4; for (let i = 0; i < n; i++) { const [a, y0] = at(i / n * Math.PI / 2), [c, y1] = at((i + 1) / n * Math.PI / 2); k.loft('slate', a, y0, c, y1); }
      k.block('lead', [0, 30.5, 0], [1.6, .7, 1.6]); k.urn('lead', 0, 30.8, 0, 1.6); k.block('lead', [0, 33.9, 0], [near ? .14 : .22, 3.6, near ? .14 : .22], { skip: 'b' });
    });
    // Lower ranges round the glazed hall (the west side follows the street).
    const base = outward([[-45.9, -25.7], [45.8, -25.7], [45.8, 37.4], [46.7, 48.3], [-47.4, 36.8]]), side = (n) => (i, L) => (L > 20 ? bays(n(L), 1.4, L - 1.4, { w: 2.4, y0: 3.4, y1: 7.6, depth: .35 }).flatMap((o, j) => [o, { ...o, y0: 11.6, y1: 16.6, arch: .6, glass: j % 5 === 2 ? 'lit' : 'glass' }]) : []);
    k.walls('stone', base, 0, 19.4, (i, L) => (i === 0 ? [] : side((l) => Math.round(l / 4.9))(i, L)), { skip: [0] });
    for (const s of [-1, 1]) { k.wall('stone', s < 0 ? [-45.9, -25.7] : [37.1, -25.7], s < 0 ? [-37.1, -25.7] : [45.8, -25.7], 0, 19.4, bays(2, .3, 8.4, { w: 2.2, y0: 11.8, y1: 16.6, arch: .6, depth: .4, glass: 'glass' }).flatMap((o) => [o, { ...o, y0: 3, y1: 7, arch: .4 }])); k.within({ x: s * 41.5, z: -25.7 }, () => { k.course('trim', 0, 8.7, 19.2, 20.1, .6); k.course('trim', 0, 8.7, 9, 9.6, .35); }); }
    for (const [i, a, c] of [[0, base[1], base[2]], [1, base[2], base[3]], [2, base[3], base[4]], [3, base[4], base[0]]]) { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.within({ x: (a[0] + c[0]) / 2, z: (a[1] + c[1]) / 2, r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { k.course('trim', 0, L, 18.8, 19.7, .5); if (near && L > 20) k.course('trim', 0, L, 9, 9.5, .3); }); }
    k.flat('lead', base, near ? 19.4 : 19.4);
    // Low hipped zinc roofs of those ranges, as four sloping belts round the hall.
    const belt = (a, y0, c, y1) => a.forEach((p, i) => { const j = (i + 1) % a.length; k.quad('zinc', [p[0], y0, p[1]], [a[j][0], y0, a[j][1]], [c[j][0], y1, c[j][1]], [c[i][0], y1, c[i][1]], [0, 1, 0]); });
    belt([[-45.9, -16.4], [45.8, -16.4], [46.2, 47.6], [-47, 36.4]], 19.6, [[-40.4, -16.2], [40.4, -16.2], [40.4, 27], [-40.4, 27]], 21.8); k.flat('zinc', rect(80.8, 43.2, 0, 5.4), 21.8);
    // Dormers behind the front range, then the hall: skirts and the white lantern roof.
    if (near) for (const x of k.spread(11, W)) { k.block('trim', [x, 22.8, -12.6], [1.3, 2, 4.4], { skip: 'b' }); k.quad('shade', [x - .4, 22.2, -10.18], [x + .4, 22.2, -10.18], [x + .4, 23.4, -10.18], [x - .4, 23.4, -10.18], [0, 0, 1]); }
    k.within({ z: 5.2 }, () => {
      const H = 58.4; k.walls('zinc', rect(H, 29.8), 21.8, 24.6); k.loft('zinc', rect(H + .8, 30.6), 24.6, rect(H - 4, 17), 26.8); if (near) k.flat('zinc', rect(H + .8, 30.6), 24.6, false);
      k.walls('skylight', rect(H - 4, 16.6), near ? 26.6 : 26.8, 28.7); if (near) for (const s of [-1, 1]) for (let i = 0; i <= 18; i++) k.block('lead', [(i / 18 - .5) * (H - 4.6), 27.7, s * 8.4], [.22, 2, .24], { skip: s < 0 ? 'sb' : 'nb' });
      k.roof('hall', H - 3, 18, 28.7, 1.6, { gable: 'hall', eave: true });
      // Glazed sheds at both ends of the hall.
      for (const s of [-1, 1]) k.within({ x: s * (H / 2 + 5.4), z: 0 }, () => { const x0 = -5.2, x1 = 5.2, z = 14.6, a = s > 0 ? 24.2 : 22.6, b = s > 0 ? 22.6 : 24.2; k.quad('skylight', [x0, a, -z], [x1, b, -z], [x1, b, z], [x0, a, z], [0, 1, 0]); for (const e of [-1, 1]) k.poly('lead', [[x0, 21.8, e * z], [x1, 21.8, e * z], [x1, b, e * z], [x0, a, e * z]], [0, 0, e]); const q = s * 5.2; k.quad('lead', [q, 21.8, -z], [q, 21.8, z], [q, 22.6, z], [q, 22.6, -z], [s, 0, 0]); if (near) for (let i = 1; i < 12; i++) k.quad('lead', [x0, a + .22, -z + i * z / 6 - .12], [x1, b + .22, -z + i * z / 6 - .12], [x1, b + .22, -z + i * z / 6 + .12], [x0, a + .22, -z + i * z / 6 + .12], [0, 1, 0]); });
    });
  });
  return k.finish();
}
