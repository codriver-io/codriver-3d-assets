import { masonry, classic, circle, outward, offset } from './hotel-de-ville-de-rennes-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, BASE = 5.7, EAVE = 16.2;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'granite' }, far: { trim: 'stone', step: 'granite', door: 'lead', void: 'lead', relief: 'stone' } }), { near } = k, q = classic(k);
  const low = { y0: .9, y1: 4.6, w: 1.65, arch: true, dress: 'full', mull: 1 }, main = { y0: 6.7, y1: 10.4, w: 1.55, dress: 'full', mull: 1 }, attic = { y0: 12.2, y1: 14.3, w: 1.4, arch: .3, dress: 'head', mull: 1 };
  // Rusticated granite ground floor, two pale storeys above, a bold cornice.
  const face = (a, c, n, o = {}) => {
    q.front(a, c, 0, BASE, { n, e: 1, rows: n ? [low] : [], mat: 'granite', dressMat: 'granite', belts: [[BASE - .15, .3, .28, true]], ...o.low });
    q.front(a, c, BASE, EAVE, { n, e: 1, rows: n ? [main, attic] : [], belts: [[11.5, .22, .14], [EAVE - .75, .3, .3], [EAVE - .25, .5, .6, true]], quoins: o.quoins, ...o.up });
    if (near) q.along(a, c, (L) => { for (let y = .5; y < 5.2; y += .62) k.block('granite', [L / 2, y, -.03], [L, .06, .06], { skip: 'sew' }); });
  };
  k.within({ r: 1 * DEG }, () => {
    // Two pavilions facing the square to the east, five bays each, with a pedimented centre.
    const AT = [-8.9, -5, 0, 5, 8.9], side = AT.filter((v) => v);
    const pavilion = (x, z, L, D, chim, out) => {
      const E = x + D / 2, W = x - D / 2, N = z - L / 2, S = z + L / 2;
      face([E, N], [E, S], 0, { low: { add: [...side.map((c) => ({ ...low, c })), { c: 0, w: 2.2, y0: 0, y1: 4.5, arch: .8, glass: 'door', depth: .5, dress: 'full' }] }, up: { quoins: true, add: [...side.flatMap((c) => [{ ...main, c }, { ...attic, c }]), { ...main, c: 0, w: 1.9, y1: 10.9, arch: true }, { ...attic, c: 0 }] } });
      face([E, S], [W, S], 5, {}); face([W, S], [W, N], 6, {}); face([W, N], [E, N], 5, {});
      q.along([E, N], [E, S], (l) => {
        k.block('trim', [l / 2, BASE + .1, -.75], [6.8, .26, 1.5], { skip: 's' }); if (near) q.balustrade([[l / 2 - 3.2, -1.2], [l / 2 + 3.2, -1.2]], BASE + .24, .95, { open: true, posts: 0, mat: 'lead', pitch: .45 });
        for (const s of [-1, 1]) for (const d of near ? [2.05, 3] : [2.5]) k.block('trim', [l / 2 + s * d, (BASE + 11.4) / 2 + .1, -.2], [near ? .6 : 1.4, 11.4 - BASE, .4], { skip: 'sb' });
        k.block('trim', [l / 2, 11.65, -.3], [7, .5, .6], { skip: 's' }); q.pediment(l / 2, 11.9, 3.1, 1.25, .6, .1, { t: .3, field: 'trim' });
      });
      k.within({ x, z, r: Math.PI / 2 }, () => { k.roof('slate', L + 1.2, D + 1.2, EAVE, 7.7, { hipW: out < 0 ? 8.4 : 6, hipE: out < 0 ? 6 : 8.4 });
        q.along([-L / 2, -D / 2], [L / 2, -D / 2], (l) => { for (const c of [-7, 0, 7]) q.dormer(l / 2 + c, EAVE + 1.25, 1, 1.7, 1.5, 2, { style: 'arc', g: .75, arch: true, open: .55 }); }); });
      for (const [a, b, top] of chim) q.chimney(a, b, 1.1, 2.1, 19, top);
    };
    pavilion(12, -18.6, 24.2, 19.8, [[8.6, -9.4, 25.8], [15.4, -10.6, 26.2]], -1);
    pavilion(13.4, 38.8, 26, 20.6, [[9, 32.4, 26.2], [18.4, 33, 25.6]], 1);
    // Rear returns.
    for (const [z, D, x0, x1] of [[-25.4, 10.5, -3.9, 2.1], [46.3, 11.2, -2.2, 3.1]]) {
      face([x0, z + D / 2], [x0, z - D / 2], 3); face([x0, z - D / 2], [x1, z - D / 2], 2); face([x1, z + D / 2], [x0, z + D / 2], 2);
      k.within({ x: (x0 + 6) / 2, z }, () => k.roof('slate', 7 - x0, D + 1, EAVE, 3.9, { hipW: 5, hipE: 0 }));
    }
    // Quadrant wings curving back to the tower.
    const quadrant = (cx, cz, t0, t1, back) => {
      const n = 7, R = 7.4, P = (r, i) => { const t = (t0 + (t1 - t0) * i / n) * DEG; return [cx + r * Math.cos(t), cz + r * Math.sin(t)]; }, B = (i) => { const f = i / n, j = Math.max(1, back.findIndex((v) => v[0] >= f - 1e-9)), a = back[j - 1], b = back[j], u = (f - a[0]) / (b[0] - a[0]); return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; };
      for (let i = 0; i < n; i++) {
        const a = P(R, i), c = P(R, i + 1), [p, r] = t1 > t0 ? [a, c] : [c, a], L = Math.hypot(a[0] - c[0], a[1] - c[1]), o = i % 2 ? [{ ...low, w: 1.2, u: L / 2 }] : [], up = i % 2 ? [{ ...main, w: 1.15, u: L / 2 }, { ...attic, w: 1.05, u: L / 2 }] : [];
        k.wall('granite', r, p, 0, BASE, o); k.wall('stone', r, p, BASE, EAVE, up, { side: 'trim' });
        q.along(r, p, (l) => { for (const [y, h, by] of [[BASE - .15, .3, .28], [EAVE - .25, .5, .6]]) k.block('trim', [l / 2, y, -by / 2], [l + .1, h, by], { skip: 'sew' }); });
        const [e0, e1, r0, r1, b0, b1] = [P(R - .6, i), P(R - .6, i + 1), P(14, i), P(14, i + 1), B(i), B(i + 1)];
        k.quad('slate', [e0[0], EAVE, e0[1]], [e1[0], EAVE, e1[1]], [r1[0], 22.5, r1[1]], [r0[0], 22.5, r0[1]], [0, 1, 0]);
        for (const T of [[[b0[0], EAVE, b0[1]], [b1[0], EAVE, b1[1]], [r1[0], 22.5, r1[1]]], [[b0[0], EAVE, b0[1]], [r1[0], 22.5, r1[1]], [r0[0], 22.5, r0[1]]]]) k.poly('slate', T, [0, 1, 0]);
        if (near && (i === 2 || i === 5)) { const t = (t0 + (t1 - t0) * (i + .5) / n) * DEG; k.within({ x: cx + R * Math.cos(t), z: cz + R * Math.sin(t), r: t + Math.PI / 2 + Math.PI }, () => q.dormer(0, EAVE + 1.4, 1, 1.5, 1.4, 1.6, { style: 'arc', g: .65, arch: true, open: .5 })); }
      }
    };
    quadrant(17.5, 3, 180, 270, [[0, -4.1, 3], [.5, -4.1, -11.1], [.75, 3, -11.1], [1, 12, -11.1]]);
    quadrant(17.8, 17.1, 180, 90, [[0, -3.3, 17.1], [.5, -3.3, 28.8], [.75, 3, 28.8], [1, 12, 30]]);
    for (const [z, x0, x1, xr, d] of [[3, -4.1, 10.7, 3.5, 1], [17.1, -3.3, 11, 3.8, -1]]) k.poly('slate', [[x0, EAVE, z], [x1, EAVE, z], [xr, 22.5, z]], [0, 0, d]);
    // Straight returns where the curves meet the pavilions and the tower.
    for (const [x, z0, z1, e] of [[17.5, -6.6, -4.4, -1], [17.8, 24.5, 25.9, 1], [10.1, 3, 4.4], [10.4, 15.2, 17.1]]) { face([x, z0], [x, z1], 0); if (e) k.poly('slate', [[x, EAVE, e < 0 ? -3.8 : 23.9], [x, EAVE, e < 0 ? -7.4 : 26.6], [x, EAVE + 3.1, e < 0 ? -7.4 : 27.4]], [1, 0, 0]); }
    face([-2.7, 28.2], [-3.5, -10.5], 10); face([-3.5, -10.5], [2.1, -10.5], 1); face([3.2, 28.2], [-2.7, 28.2], 1);
    k.flat('lead', outward([[-3.4, 2.8], [10.6, 2.8], [10.6, 17.2], [-3, 17.2]]), EAVE + .25);
    // Frontispiece: deep empty niche between coupled columns under a carved pediment.
    const A = [11.3, 4.3], Z = [11.3, 15.3];
    k.wall('stone', A, Z, 0, 17.4, [{ u: 5.5, w: 4.2, y0: 1.7, y1: 11.3, arch: true, depth: 1.5, glass: 'relief', side: 'stone', keepDepth: true }]); k.wall('stone', [8, 4.3], A, 0, 17.4); k.wall('stone', Z, [8, 15.3], 0, 17.4); k.flat('lead', outward([[8, 4.3], A, Z, [8, 15.3]]), 17.4);
    q.along(A, Z, () => {
      for (const s of [-1, 1]) { k.block('granite', [5.5 + s * 4.15, 3.2, -.35], [2.7, 6.4, .7], { skip: 'sb' }); k.block('trim', [5.5 + s * 4.15, 6.6, -.4], [2.9, .4, .9], { skip: 's' }); for (const d of near ? [3.5, 4.75] : [4.15]) k.column('trim', 5.5 + s * d, -.45, near ? .36 : .7, 6.8, 14.5); k.block('trim', [5.5 + s * 4.15, 15, -.45], [2.9, .9, .9], { skip: 's' }); }
      k.archivolt('trim', [0, 0], [11, 0], 5.5, 9.2, 2.1, .5, .25); k.block('trim', [5.5, 16.2, -.45], [11.6, 1.3, .9], { skip: 's' }); q.pediment(5.5, 16.9, 5, 2.7, .9, 1.4, { field: 'stone' });
      if (near) { k.boss('relief', 5.5, 18.1, -.62, 1.5, 1, .5); for (const s of [-1, 1]) k.boss('relief', 5.5 + s * 1.7, 17.7, -.62, .9, .6, .35, s); k.boss('relief', 5.5, 13.2, 0, 1.7, .7, .45); for (const s of [-1, 1]) k.boss('relief', 5.5 + s * 1.9, 12.9, 0, .9, .55, .3, s); k.block('granite', [5.5, .95, -.5], [4.4, 1.5, 1.6], { skip: 'sb' }); k.block('granite', [5.5, .15, -1.1], [7, .3, 2.2], { skip: 'sb' }); }
    });
    // Tower: round drum, open clock stage, dark metal belfry, bulb and gilded spire.
    k.within({ x: 4.2, z: 9.8 }, () => {
      const ring = (R, a = 21) => outward([0, 90, 180, 270].flatMap((c) => [c - a, c + a, c + 45].map((t) => [R * Math.cos(t * DEG), R * Math.sin(t * DEG)]))), cardinal = (p, c) => { const t = Math.atan2(p[1] + c[1], p[0] + c[0]) / DEG; return Math.abs(t / 90 - Math.round(t / 90)) < .02; };
      const pierced = (mat, R, y0, y1, o, t) => { const r = ring(R), inn = [...offset(r, -t)].reverse(), bay = (g) => (i, L) => (cardinal(g[i], g[(i + 1) % g.length]) ? [{ ...o, u: L / 2, glass: null }] : []); k.walls(mat, r, y0, y1, bay(r), { depth: t, side: 'trim', keep: true }); k.walls(mat, inn, y0, y1, bay(inn), { depth: 0, keep: true }); };
      k.prism('granite', ring(5.5), EAVE, 19.6, { top: false }); k.band('trim', ring(5.2), 19.2, 19.9, .5, { lid: true });
      pierced('stone', 4.8, 19.9, 28.6, { w: 2.5, y0: 20.5, y1: 27, arch: true }, .8); k.band('trim', ring(4.8), 27.4, 28.6, .9, { under: true }); k.flat('lead', ring(5.7), 28.62); k.flat('void', ring(4.1), 28.5, false);
      for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => { for (const t of near ? [31, 41, 49, 59] : [38, 52]) { const a = t * DEG; k.column('trim', 5.05 * Math.cos(a), 5.05 * Math.sin(a), near ? .36 : .6, 19.9, 27.4, { seg: 6 }); } });
      k.within({ x: 4.2, r: Math.PI / 2 }, () => { q.clock(0, 25, 1.45, .25, { rim: 'lead' }); k.poly('lead', circle(1.7, 10).map(([a, b]) => [a, 25 + b, .05]), [0, 0, 1]); if (near) k.block('trim', [0, 23.7, 0], [2.5, .2, .3], { skip: 'ew' }); });
      q.balustrade(ring(5.3), 28.6, 1.05, { posts: 0, pitch: .55 });
      pierced('lead', 3.7, 28.7, 36.3, { w: 1.9, y0: 30.2, y1: 35, arch: true }, .6); k.flat('lead', ring(3.6), 29.9); k.band('lead', ring(3.7), 35.7, 36.6, .8, { under: true }); k.flat('void', ring(3.2), 36.2, false);
      for (let i = 0; i < 4; i++) { const t = (45 + 90 * i) * DEG; k.block('lead', [3.9 * Math.cos(t), 32.2, 3.9 * Math.sin(t)], [1.3, 7, .9], { r: t }); if (near) k.block('lead', [4.5 * Math.cos(t), 30.2, 4.5 * Math.sin(t)], [.9, 3, .8], { r: t }); }
      if (near) k.lathe('gold', 0, 0, [[1, 31.2], [.75, 32], [.55, 32.8], [0, 33.1]], 8); k.block('lead', [0, 33.4, 0], [.3, .3, 6.2], { skip: '' });
      const s = near ? 14 : 8; k.lathe('lead', 0, 0, [[4.5, 36.6], [3.5, 37.6], [2.5, 38.3], [2.45, 38.8], [2.85, 39.7], [2.75, 40.7], [1.8, 41.6], [.95, 42.3], [.7, 43.4]], s); k.lathe('gold', 0, 0, [[.95, 43.4], [.95, 43.8], [.4, 44.2], [.6, 44.9], [.35, 45.5], [.24, 46.8], [0, 49]], near ? 8 : 5);
    });
  });
  return k.finish();
}
