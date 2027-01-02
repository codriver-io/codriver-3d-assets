import { masonry, classic, outward, circle } from './portes-mordelaises-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, OPEN = [9.3, .9], CLAD = [-8.9, .9], R = 5.55;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', deck: 'timber' } }), { near } = k, q = classic(k);
  k.within({ x: 3.5, z: 6.5, r: -41.3 * DEG }, () => {
    const seg = near ? 28 : 14, tower = ([x, z], r = R) => outward(circle(r, seg, x, z)), deg = (p, [x, z]) => Math.atan2(p[1] - z, p[0] - x) / DEG;
    // Two round towers of coursed rubble, slightly battered, with a corbelled parapet.
    const drum = (c, holes) => {
      const foot = tower(c, R + .3), g = tower(c), cap = tower(c, R + .42), lip = tower(c, R - .15);
      k.loft('stone', foot, 0, g, 2.2); g.forEach((p, i) => { const e = g[(i + 1) % seg], a = deg([(p[0] + e[0]) / 2, (p[1] + e[1]) / 2], c), L = Math.hypot(e[0] - p[0], e[1] - p[1]); k.wall('stone', p, e, 2.2, 11.7, holes.filter((h) => Math.abs(((a - h.a + 540) % 360) - 180) < 180 / seg).map((h) => ({ u: L / 2, w: Math.min(h.w, L - .3), y0: h.y0, y1: h.y1, glass: 'glass', depth: .3 })), { side: 'trim' }); });
      if (near) cap.forEach((p, i) => { const e = cap[(i + 1) % seg]; for (const f of [.25, .75]) { const a = [p[0] + (e[0] - p[0]) * f, p[1] + (e[1] - p[1]) * f], t = Math.atan2(a[1] - c[1], a[0] - c[0]); k.block('trim', [a[0] - .22 * Math.cos(t), 11.2, a[1] - .22 * Math.sin(t)], [.62, .9, .34], { r: t, skip: 'tw' }); } });
      k.band('trim', g, 11.6, 11.95, .5, { under: true }); k.walls('stone', cap, 11.95, 13.1, null, { keep: true }); k.walls('stone', [...lip].reverse(), 11.7, 13.1, null, { keep: true }); cap.forEach((p, i) => { const j = (i + 1) % seg; k.quad('stone', [lip[i][0], 13.1, lip[i][1]], [p[0], 13.1, p[1]], [cap[j][0], 13.1, cap[j][1]], [lip[j][0], 13.1, lip[j][1]], [0, 1, 0]); });
    };
    drum(OPEN, [{ a: -118, w: .8, y0: 7.6, y1: 8.7 }, { a: 10, w: .8, y0: 5, y1: 6 }]); k.flat('lead', tower(OPEN, R - .15), 12.2);
    drum(CLAD, [{ a: -152, w: .9, y0: 4.6, y1: 6 }, { a: -160, w: .7, y0: 8.1, y1: 9.3 }, { a: 180, w: 1.2, y0: 1.8, y1: 4.8 }]); k.flat('lead', tower(CLAD, R - .15), 12.2);
    // Red-clad storey on the southern tower, slated and glazed on its outer half.
    const H = Array.from({ length: near ? 16 : 10 }, (_, i) => 360 * i / (near ? 16 : 10) - 90), P = H.map((t) => [CLAD[0] + (R - .45) * Math.cos(t * DEG), CLAD[1] + (R - .45) * Math.sin(t * DEG)]), rim = outward(P);
    rim.forEach((p, i) => { const e = rim[(i + 1) % rim.length], a = ((deg([(p[0] + e[0]) / 2, (p[1] + e[1]) / 2], CLAD) + 360) % 360), red = a > 232 || a < 60, L = Math.hypot(e[0] - p[0], e[1] - p[1]); k.wall(red ? 'red' : 'slate', p, e, 12.2, 15.8, !red && a > 120 ? [{ u: L / 2, w: L * .7, y0: 13.7, y1: 15.2, glass: 'glass', depth: .12 }] : []); if (near && red) q.along(p, e, (l) => { for (let u = .25; u < l; u += .5) k.block('red', [u, 14, -.05], [.07, 3.4, .1], { skip: 'sbt' }); }); });
    k.band('slate', rim, 15.6, 15.95, .35, { under: true }); const lid = outward(P.map(([x, z]) => [CLAD[0] + (x - CLAD[0]) * 1.08, CLAD[1] + (z - CLAD[1]) * 1.08])); lid.forEach((p, i) => { const e = lid[(i + 1) % lid.length]; k.poly('slate', [[p[0], 15.95, p[1]], [e[0], 15.95, e[1]], [CLAD[0] + 2.2, 17.1, CLAD[1] + 2.6]], [0, 1, 0]); });

    // Gatehouse between them: the open passage, two drawbridge slots with a third for the footbridge.
    const X0 = -5.4, X1 = 5.6, F = -3.1, B = 8.3, gate = { w: 3.3, y0: 0, y1: 3.9, arch: true, glass: null, depth: .8, keepDepth: true }, GX = 1.5, u = X1 - GX;
    k.wall('stone', [X0, F], [X1, F], 0, 12, [{ ...gate, u: GX - X0 }, { u: GX - X0, w: 1.3, y0: 7.9, y1: 10.2, glass: 'glass', depth: .25 }, { u: -2.1 - X0, w: .85, y0: .1, y1: 2, arch: true, glass: 'red', depth: .2 }, ...[3.35, -.6, -1.85].map((x, i) => ({ u: x - X0, w: .36, y0: i === 2 ? 5.4 : 4.7, y1: i === 2 ? 8 : 9.9, glass: 'void', depth: .35, keepDepth: true }))], { side: 'trim' });
    k.wall('stone', [X1, B], [-8.8, B], 0, 12, [{ ...gate, u }, ...[-3, .2, 3.6].flatMap((x) => [{ u: X1 - x, w: 1, y0: 6, y1: 7.7, glass: 'glass', depth: .2 }, { u: X1 - x, w: 1, y0: 9.2, y1: 10.8, glass: 'glass', depth: .2 }])], { side: 'trim' });
    k.wall('stone', [-8.8, B], [-8.8, F + 2], 0, 12); k.wall('stone', [X1, F], [X1, B], 0, 12);
    const V = [[-1.65, 0], [-1.65, 2.25], ...[150, 120, 90, 60, 30].map((t) => [1.65 * Math.cos(t * DEG), 2.25 + 1.65 * Math.sin(t * DEG)]), [1.65, 2.25], [1.65, 0]]; for (let i = 0; i < V.length - 1; i++) { const [a, ya] = V[i], [b, yb] = V[i + 1]; k.quad('soffit', [GX + a, ya, F + .75], [GX + b, yb, F + .75], [GX + b, yb, B - .75], [GX + a, ya, B - .75], [-(a + b), 2.2 - (ya + yb), 0]); }
    q.along([X0, F], [X1, F], () => { const o = GX - X0; k.archivolt('trim', [0, 0], [11, 0], o, 2.25, 1.65, .4, .12); k.block('trim', [o, 11.7, -.25], [6.2, .5, .5], { skip: 's' }); if (near) { for (let x = o - 2.8; x < o + 3; x += .7) k.block('trim', [x, 11.2, -.2], [.32, .6, .4], { skip: 's' }); k.block('trim', [o, 6.4, -.14], [.8, 1.4, .28], { skip: 's' }); k.block('trim', [o, 7.75, -.08], [1.7, .22, .16], { skip: 's' }); k.block('red', [o, 9.05, .12], [.1, 2.3, .1], { skip: 's' }); k.block('red', [o, 9.05, .12], [1.3, .1, .1], { skip: 's' }); } });
    // Steep slates with two tall red dormers, then a flatter roof with two small ones.
    const E0 = [[-9, F - .2], [5.9, F - .2], [5.9, B + .3], [-9, B + .3]], M = [[-8.2, F + 1.4], [4.1, F + 1.4], [4.1, B - 1.2], [-8.2, B - 1.2]], T = [[-6.5, 3], [2.4, 3], [2.4, 4.2], [-6.5, 4.2]];
    k.flat('slate', outward(E0), 12, false); k.loft('slate', outward(E0), 12, outward(M), 16.2); k.loft('slate', outward(M), 16.2, outward(T), 19.3); k.flat('slate', outward(T), 19.3);
    q.along([X0, F], [X1, F], () => { for (const x of [.1, 3.2]) { const v = x - X0; k.block('red', [v, 14.2, 1], [1.5, 2.9, 1.9], { skip: 'sb' }); k.block('glass', [v, 14.1, .04], [1, 2.2, .1], { skip: 's' }); k.poly('red', [[v - .85, 15.6, .02], [v + .85, 15.6, .02], [v, 16.5, .02]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('slate', [v + s * .9, 15.55, -.12], [v + s * .9, 15.55, 2.2], [v, 16.55, 2.2], [v, 16.55, -.12], [s, 1, 0]); if (near) { k.block('red', [v, 14.1, -.05], [.09, 2.2, .1], { skip: 'sbt' }); k.block('red', [v, 14.4, -.05], [1, .09, .1], { skip: 's' }); } } if (near) for (const x of [-1.6, 2.2]) { const v = x - X0; k.block('red', [v, 17.6, 3.2], [.7, 1, 1.4], { skip: 'sb' }); k.poly('red', [[v - .45, 18.1, 2.5], [v + .45, 18.1, 2.5], [v, 18.6, 2.5]], [0, 0, -1]); } });
    for (const [x, z] of [[-6, 6.4], [3.4, 6.2]]) q.chimney(x, z, 2, .8, 15, 19.9, 'stone');
    // Timber deck over the old ditch, level with the street, between two parapets.
    k.block('deck', [GX, .08, F - 4.6], [5.6, .16, 9], { skip: 'b' }); for (const s of [-1, 1]) { const x = GX + s * 2.8; k.block('timber', [x, .65, F - 9], [.3, 1.3, .3], { skip: 'b' }); k.block('timber', [x, 1.05, F - 4.6], [.12, .1, 9], { skip: '' }); if (near) for (let z = F - 8.6; z < F - .2; z += .45) k.block('timber', [x, .55, z], [.05, 1, .05], { skip: 'bt' }); else k.block('timber', [x, .6, F - 4.6], [.1, .9, 9], { skip: 'b' }); }
  });
  return k.finish();
}
