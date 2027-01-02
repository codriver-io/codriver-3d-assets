import { masonry, rect, circle, outward, bays } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the west front at grade, the front faces -Z, the choir lies to +Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', shade: 'glass', door: 'glass', lead: 'slate', figure: 'stone' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const gable = (mat, x, w, y, h, by, z = 0) => { // steep open gable over a porch
      k.within({ x, y, z }, () => { const X = w / 2, t = near ? .5 : .8; for (const s of [-1, 1]) { k.poly(mat, [[s * X, 0, -by], [s * (X - t * 1.2), 0, -by], [0, h - t * 2.2, -by], [0, h, -by]], [0, 0, -1]); k.quad(mat, [s * X, 0, -by], [0, h, -by], [0, h, 0], [s * X, 0, 0], [s * h, X, 0]); if (near) k.quad(mat, [s * (X - t * 1.2), 0, -by], [0, h - t * 2.2, -by], [0, h - t * 2.2, 0], [s * (X - t * 1.2), 0, 0], [-s * h, -X, 0]); } if (near) { k.block(mat, [0, h + .5, -by / 2], [.35, 1.6, .35], { skip: '' }); k.block(mat, [0, h + .8, -by / 2], [1, .3, .3], { skip: '' }); } }); };
    // Three deep porches under gables.
    const DOORS = [[-9.6, 5, 4, 9.6, 16.4], [-.9, 7.2, 5.6, 13, 20.2], [7.8, 5, 4, 9.6, 16.4]], a = [-13.2, 0], c = [11.6, 0], L = 24.8;
    const holes = DOORS.map(([x, , w, y]) => ({ u: x + 13.2, w, y0: 0, y1: y, arch: w * .62, pointed: true, depth: 3.2, glass: 'shade', side: 'trim', keepDepth: true, steps: near ? 10 : 6 }));
    k.wall('stone', a, c, 0, 28.2, [...holes, { u: 12.3, w: 8, y0: 17, y1: 25, arch: true, depth: .6, glass: 'glass', steps: near ? 16 : 10 }, ...[3.6, 21].map((u) => ({ u, w: 2.6, y0: 16.8, y1: 25.6, arch: 2, pointed: true, depth: .5, glass: 'glass', mull: near ? 1 : 0 }))]);
    for (const [x, , w, y, top] of DOORS) { k.quad('door', [x - w * .3, 0, 2.95], [x + w * .3, 0, 2.95], [x + w * .3, y * .52, 2.95], [x - w * .3, y * .52, 2.95], [0, 0, -1]); gable('trim', x, w + 2.4, y - w * .5, top - y + w * .5, .7); if (near) for (const s of [-1, 1]) for (const [d, h] of [[0, 2.6], [1.1, 2.6]]) k.figure('figure', x + s * (w / 2 + .1 - d * .12), 3.4, d * .9 + .35, h, 0, { arm: 0 }); }
    // Rose tracery: spokes and a ring standing in the glass.
    if (near) k.within({ x: -.9, y: 21, z: .25 }, () => { for (let i = 0; i < 12; i++) { const t = i / 12 * Math.PI * 2; k.limb('trim', [Math.cos(t) * .9, Math.sin(t) * .9, 0], [Math.cos(t) * 3.95, Math.sin(t) * 3.95, 0], .11, .11, 4); } k.lathe; for (let i = 0; i < 16; i++) { const t = i / 16 * Math.PI * 2, u = (i + 1) / 16 * Math.PI * 2; k.limb('trim', [Math.cos(t) * .95, Math.sin(t) * .95, 0], [Math.cos(u) * .95, Math.sin(u) * .95, 0], .12, .12, 4); k.limb('trim', [Math.cos(t) * 2.7, Math.sin(t) * 2.7, 0], [Math.cos(u) * 2.7, Math.sin(u) * 2.7, 0], .1, .1, 4); } });
    // Buttresses that divide the front, with niches near the top.
    for (const x of [-12.7, -5.7, 3.9, 11.2]) { k.block('stone', [x, 7, -.9], [1.7, 14, 1.8], { skip: 'bs' }); k.block('stone', [x, 20.8, -.55], [1.4, 13.6, 1.1], { skip: 'bs' }); k.pinnacle('trim', x, -.7, 1, 27.6, 30.2, 33.6); if (near) { k.block('trim', [x, 14.1, -1], [2, .35, 2.1], { skip: 's' }); k.figure('figure', x, 21, -1.35, 2.5, 0, { arm: 0 }); gable('trim', x, 1.7, 24, 2.4, 1.6); } }
    for (const [y, h] of [[15.2, .5], [26.6, .4]]) k.within({ x: -.8 }, () => k.course('trim', 0, L, y, y + h, .35));
    k.within({ x: -.8 }, () => k.balustrade('trim', -L / 2, L / 2, 28.2, .15, { h: 1.3, t: .3, pitch: 6, gap: .9 }));
    // Gable of the nave between the towers.
    k.poly('stone', [[-6.2, 28.2, 2.2], [4.6, 28.2, 2.2], [-.8, 37.6, 2.2]], [0, 0, -1]); { const r = circle(1.3, near ? 12 : 8, -.8, 31.6); k.poly('glass', r.map(([x, y]) => [x, y, near ? 1.98 : 1.65]), [0, 0, -1]); }
    // Two openwork towers and spires.
    const oct = (r, x, z) => circle(r, 8, x, z, Math.PI / 8);
    for (const x of [-9.3, 7.7]) k.within({ x, z: 4.2 }, () => {
      const W = 7.6; k.walls('stone', rect(W, W), near ? 27.6 : 28.2, 32.4); k.band('trim', rect(W, W), 32, 32.5, .3, { lid: true, under: true });
      const o = oct(3.35, 0, 0); k.walls('stone', o, 32.4, 45.4, (i, l) => [{ u: l / 2, w: l * .54, y0: 33.8, y1: 43.4, arch: 1.5, pointed: true, depth: near ? .5 : .3, glass: 'shade', keepDepth: true }]);
      if (near) for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; for (const y of [35.5, 37.3, 39.1]) k.within({ x: Math.cos(t) * 3.02, z: Math.sin(t) * 3.02, r: t + Math.PI / 2 }, () => k.block('trim', [0, y, 0], [1.4, .25, .5], { skip: 's' })); }
      k.band('trim', o, 45, 45.6, .3, { under: true, lid: true });
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.pinnacle('trim', sx * 3.2, sz * 3.2, 1.25, 32.4, 40.4, 47.2);
      for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, q = 2.9; if (near) k.within({ x: Math.cos(t) * q, z: Math.sin(t) * q, r: t + Math.PI / 2 }, () => { k.poly('trim', [[-1, 45.6, -.3], [1, 45.6, -.3], [0, 49.6, -.3]], [0, 0, -1]); k.quad('trim', [-1, 45.6, -.3], [0, 49.6, -.3], [0, 49.2, .9], [-1, 45.6, .6], [-1, .4, 0]); k.quad('trim', [1, 45.6, -.3], [0, 49.6, -.3], [0, 49.2, .9], [1, 45.6, .6], [1, .4, 0]); }); }
      k.spire('stone', oct(2.75, 0, 0), 45.6, 65); if (near) { for (const [y, r] of [[50.5, 2.06], [55.5, 1.36], [60, .72]]) k.band('trim', oct(r, 0, 0), y, y + .35, .18, { under: true }); k.block('trim', [0, 65.6, 0], [.22, 2.2, .22], { skip: 'b' }); k.block('trim', [0, 65.9, 0], [1, .22, .22], { skip: '' }); } else k.block('trim', [0, 65.6, 0], [.3, 2, .3], { skip: 'b' });
    });
    k.walls('stone', outward([[-13.2, 0], [11.6, 0], [11.6, 8], [-13.2, 8]]), 0, 28.2, null, { skip: [0] }); k.flat('lead', outward([[-13.2, 0], [11.6, 0], [11.6, 8], [-13.2, 8]]), 28.2);
    // Stair turrets, nave, aisles with their buttresses and flying arches.
    const cx = -.6, HN = 5.7, win = (y0, y1, w) => ({ w, y0, y1, arch: w * .8, pointed: true, depth: .4, glass: 'glass', mull: near && w > 2 ? 1 : 0 });
    const roofZ = (x0, z0, z1, half, y, h, opt = {}) => k.within({ x: x0, z: (z0 + z1) / 2, r: Math.PI / 2 }, () => k.roof('lead', z1 - z0, half * 2, y, h, opt));
    for (const s of [-1, 1]) {
      const side = (x, z0, z1, y0, y1, list) => k.wall('stone', s > 0 ? [x, z0] : [x, z1], s > 0 ? [x, z1] : [x, z0], y0, y1, list.map((o) => ({ ...o, u: s > 0 ? o.u : z1 - z0 - o.u })));
      side(cx + s * HN, 8, 42.5, near ? 16.8 : 17, 28, bays(6, 0, 34.5, win(19.4, 26.4, 3))); side(cx + s * 11.7, 8, 42.5, 0, 14, bays(6, 0, 34.5, win(5, 11.8, 2.6)));
      k.within({ x: cx + s * HN, z: 25.25, r: s * Math.PI / 2 }, () => { k.course('trim', 0, 34.5, 27.6, 28.3, .4); k.balustrade('trim', -17.2, 17.2, 28.2, -.05, { h: 1, t: .25, pitch: 5.75, gap: 1.1 }); }); k.within({ x: cx + s * 11.7, z: 25.25, r: s * Math.PI / 2 }, () => k.course('trim', 0, 34.5, 13.4, 14.1, .35));
      k.quad('lead', [cx + s * 11.7, 14.1, 8], [cx + s * 11.7, 14.1, 42.5], [cx + s * HN, 17.4, 42.5], [cx + s * HN, 17.4, 8], [s * .4, 1, 0]);
      const ribs = [13.75, 19.5, 25.25, 31, 36.75, 48.5, 58.5, 64];
      ribs.forEach((z, i) => { const out = i < 5 ? 12.8 : 17.6, x = cx + s * out; k.block('stone', [x, 10.6, z], [2.1, 21.2, 1.3], { skip: 'b' }); k.pinnacle('trim', x, z, 1, 21.2, 24.8, 27.6); const p = [cx + s * (HN + .1), 25, z], q = [x - s * .9, 20.6, z]; if (i < 5 || near) for (const e of [-1, 1]) { k.quad('stone', [p[0], p[1], z + e * .28], [q[0], q[1], z + e * .28], [q[0], q[1] - 1.1, z + e * .28], [p[0], p[1] - 1.5, z + e * .28], [0, 0, e]); if (e > 0) { k.quad('stone', [p[0], p[1], z - .28], [q[0], q[1], z - .28], [q[0], q[1], z + .28], [p[0], p[1], z + .28], [0, 1, 0]); k.quad('stone', [p[0], p[1] - 1.5, z - .28], [q[0], q[1] - 1.1, z - .28], [q[0], q[1] - 1.1, z + .28], [p[0], p[1] - 1.5, z + .28], [0, -1, 0]); } } });
      k.within({ x: cx + s * 13.6, z: 11 }, () => { const o = circle(2.6, 6, 0, 0, Math.PI / 6); k.walls('stone', o, 0, 14); k.spire('lead', o, 14, 17.7); });
      // Transept arm with its own gable, then double aisles beside the choir.
      const X = cx + s * 17.8, z0 = 42.5, z1 = 54.1, m = (z0 + z1) / 2; k.wall('stone', s > 0 ? [X, z0] : [X, z1], s > 0 ? [X, z1] : [X, z0], 0, 28, [{ u: 5.8, w: 6.4, y0: 10.8, y1: 25.6, arch: 4.6, pointed: true, depth: .5, glass: 'glass', mull: near ? 2 : 0 }, { u: 5.8, w: 2.8, y0: 0, y1: 6.2, arch: 2, pointed: true, depth: .8, glass: 'door' }], { top: [[11.6, 28], [5.8, 37.4], [0, 28]] });
      for (const [z, n] of [[z0, -1], [z1, 1]]) { const p = [cx + s * HN, z], q = [X, z]; k.wall('stone', n * s < 0 ? p : q, n * s < 0 ? q : p, near ? 13 : 14, 28, [{ u: 6, w: 3, ...win(18, 25.6, 3) }]); }
      k.wall('stone', s > 0 ? [cx + s * 11.7, z0] : [X, z0], s > 0 ? [X, z0] : [cx + s * 11.7, z0], 0, near ? 13 : 14);
      for (const z of [z0 + .3, z1 - .3]) { k.block('stone', [X + s * .4, 14, z], [1.6, 28, 1.4], { skip: 'b' }); k.pinnacle('trim', X + s * .4, z, 1.1, 28, 32, 36); }
      side(X, 54.1, 65, 0, 14, bays(2, 0, 10.9, win(5, 11.8, 2.8))); side(cx + s * HN, 54.1, 65.5, near ? 16.8 : 17, 28, bays(2, 0, 11.4, win(19.4, 26.4, 3))); k.quad('lead', [X, 14.1, 54.1], [X, 14.1, 65], [cx + s * HN, 17.4, 65], [cx + s * HN, 17.4, 54.1], [s * .3, 1, 0]);
    }
    roofZ(cx, 2.2, 66, HN + .3, 28, 9.2, {}); k.within({ x: cx, z: 48.3 }, () => k.roof('lead', 36, 11.6, 28, 9.2, {}));
    // Round choir and its five chapels.
    const arc = (r, n, z = 65.5) => Array.from({ length: n + 1 }, (_, i) => [cx + r * Math.cos(Math.PI * i / n), z + r * Math.sin(Math.PI * i / n)]);
    const A = arc(HN, near ? 6 : 6); for (let i = 0; i < A.length - 1; i++) { const p = A[i], q = A[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('stone', p, q, near ? 16.8 : 17, 28, [{ u: l / 2, ...win(19.4, 26.4, 1.8) }]); k.poly('lead', [[p[0], 28, p[1]], [q[0], 28, q[1]], [cx, 37.2, 65.9]], [p[0] - cx, 6, p[1] - 65]); }
    const B = arc(17.8, near ? 10 : 6, 65), C = arc(HN, near ? 10 : 6, 65); for (let i = 0; i < B.length - 1; i++) { k.wall('stone', B[i], B[i + 1], 0, 12.6); k.quad('lead', [B[i][0], 12.6, B[i][1]], [B[i + 1][0], 12.6, B[i + 1][1]], [C[i + 1][0], 17.4, C[i + 1][1]], [C[i][0], 17.4, C[i][1]], [B[i][0] - cx, 30, B[i][1] - 65]); }
    for (const [t, d, r] of [[18, 17.4, 3.9], [54, 17.4, 3.9], [90, 21.2, 4.3], [126, 17.4, 3.9], [162, 17.4, 3.9]]) { const u = t * Math.PI / 180; k.within({ x: cx + d * Math.cos(u), z: 65 + d * Math.sin(u) }, () => { const o = circle(r, 8, 0, 0, u + Math.PI / 8); k.walls('stone', o, 0, 13.4, (i, l) => [{ u: l / 2, ...win(4.6, 11.4, 1.7) }]); k.band('trim', o, 12.9, 13.5, .3, { under: true }); k.spire('lead', o, 13.5, 18.4); }); }
  });
  return k.finish();
}
