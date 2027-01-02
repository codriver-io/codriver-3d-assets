import { masonry, rect, bays, outward } from './hotel-de-ville-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +Z is the front on the Vieux-Port, -Z the bridge over the rue de la Loge. y = 0 is the quay.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone' } }), { near } = k;
  const X = 17.6, W = 8, F = 10, M = 8.6, B = -8.5, EAVE = 18.9, TOP = 19.7, STR = 8;
  /** Flat oval shield standing `by` proud of the plane at depth z0. */
  k.prow = (u, y, w, h, by, z0 = 0) => { const n = near ? 12 : 6, R = Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2 + Math.PI / n; return [u + Math.cos(t) * w / 2, y + Math.sin(t) * h / 2]; }); k.poly('trim', R.map(([a, b]) => [a, b, -z0 - by]), [0, 0, -1]); R.forEach((p, i) => { const q = R[(i + 1) % n]; k.quad('trim', [p[0], p[1], -z0 - by], [q[0], q[1], -z0 - by], [q[0], q[1], -z0], [p[0], p[1], -z0], [(p[0] + q[0]) / 2 - u, (p[1] + q[1]) / 2 - y, 0]); }); };
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // One window axis of a wing: arched ground window, framed blank panel, hooded tall window, small attic window.
    const axis = (u, blind) => [{ u, w: 2, y0: .8, y1: 5, arch: true, depth: .3, ...(blind ? { glass: 'stone' } : {}) }, { u, w: 1.7, y0: 9, y1: 12.8, depth: blind ? .2 : .4, mull: blind ? 0 : 1, bar: .06, ...(blind ? { glass: 'stone' } : {}) }, { u, w: 1.2, y0: 15.2, y1: 17, depth: .3, ...(blind === 2 ? { glass: 'stone' } : {}) }];
    const dress = (u) => { k.slab('trim', u - 1.15, u + 1.15, 5.7, 7.6, .12); if (near) k.slab('panel', u - .85, u + .85, 5.95, 7.35, .05, 's', .12); k.hood('trim', u, 2.9, 13.3, 'seg', .75, .4); if (near) { k.slab('trim', u - 1.15, u + 1.15, 8.6, 8.95, .25); for (const s of [-1, 1]) { k.slab('trim', u + s * 1.02 - .16, u + s * 1.02 + .16, 9, 13.3, .12); k.slab('trim', u + s * .8 - .14, u + s * .8 + .14, 15, 17.1, .12); } k.slab('trim', u - .95, u + .95, 17.1, 17.5, .18); k.slab('trim', u - .95, u + .95, 14.75, 15, .18); k.slab('trim', u - .3, u + .3, 5, 5.55, .3); } };
    const quoins = (L, at = [0, L]) => { for (const u of at) { const a = u ? L - .8 : 0; k.slab('trim', a, a + .8, .8, EAVE - .1, .12); } };
    const wing = [2.9, X - W - 2.9];
    for (const s of [-1, 1]) {
      const a = s > 0 ? [X, F] : [-W, F], c = s > 0 ? [W, F] : [-X, F], L = X - W;
      k.wall('stone', a, c, 0, TOP, wing.flatMap((u) => axis(u))); k.face(a, c, () => { quoins(L); wing.forEach(dress); });
      // Short return where the wing stands in front of the middle.
      if (s > 0) k.wall('stone', [W, F], [W, M], 0, TOP); else k.wall('stone', [-W, M], [-W, F], 0, TOP);
      // Side front: three blind axes, the middle one with the pedimented door.
      const p = s > 0 ? [X, B] : [-X, F], q = s > 0 ? [X, F] : [-X, B], D = F - B, mid = D / 2, three = [3.6, mid, D - 3.6];
      k.wall('stone', p, q, 0, TOP, three.flatMap((u, i) => (i === 1 ? [{ u, w: 1.9, y0: .3, y1: 4.2, arch: true, depth: .5, glass: 'door' }, ...axis(u, 1).slice(1)] : axis(u, 2))));
      k.face(p, q, () => { quoins(D); three.forEach(dress); k.hood('trim', mid, 4.2, 4.5, 'seg', 1, .5); for (const e of [-1, 1]) k.slab('trim', mid + e * 1.5 - .3, mid + e * 1.5 + .3, 0, 4.5, .3); });
      // Wing roof, its ridge running back from the pediment on the quay.
      const x = s * (X + W) / 2, w = X - W + .5; k.within({ x, z: (F + B) / 2, r: Math.PI / 2 }, () => k.roof('roof', F - B, w, TOP + .15, 2.3, { hipW: 4.4 }));
      k.face([x + w / 2, F], [x - w / 2, F], (l) => { k.poly('stone', [[.3, TOP, .02], [l - .3, TOP, .02], [l - .3, TOP + .36, .02], [l / 2, TOP + 2.5, .02], [.3, TOP + .36, .02]], [0, 0, -1]); k.rake('trim', -.45, l + .45, TOP, 2.45, .5, .85, .3); });
      for (const z of [-4.5, 3.7]) k.block('stone', [s * 15.6, 21.8, z], [1.3, 5, 1.9], { skip: 'b' });
    }
    // Middle of the quay front, with the porch and the balcony in front of it.
    const L = 2 * W, c = L / 2;
    k.wall('stone', [W, M], [-W, M], 0, TOP, [{ u: c, w: 2.3, y0: 9, y1: 13, arch: true, depth: .5 }, ...[c - 5.2, c + 5.2].flatMap((u) => [{ u, w: 1.6, y0: 9, y1: 12.4, depth: .4 }, { u, w: 1.5, y0: 15, y1: 17, depth: .15, glass: 'stone' }])]);
    k.face([W, M], [-W, M], () => { for (const u of [c - 5.2, c + 5.2]) k.hood('trim', u, 2.7, 12.9, 'tri', .8, .4); k.archivolt('trim', [0, 0], [L, 0], c, 11.85, 1.15, .4, .3); k.slab('trim', c - 3, c + 3, 14, 14.35, .45);
      // Trophy of arms: a flat shield with two crossed flags on either side.
      const sh = (u, y, w, h, by) => k.prow(u, y, w, h, by); sh(c, 16.55, 1.7, 2.5, .5);
      for (const s of [-1, 1]) for (const [dx, a, len] of [[.55, 62, 2.5], [.7, 34, 2.7]]) { const t = a * Math.PI / 180, p = [c + s * dx, 15.6], d = [s * Math.cos(t), Math.sin(t)], n = [-d[1], d[0]], at = (e, f, z) => [p[0] + d[0] * e + n[0] * f, p[1] + d[1] * e + n[1] * f, -z]; const P = [at(0, -.12, .3), at(len, -.42, .3), at(len, .42, .3), at(0, .12, .3)], Q = P.map((v) => [v[0], v[1], 0]); k.poly('trim', P, [0, 0, -1]); P.forEach((v, i) => { const j = (i + 1) % 4, mx = (P[0][0] + P[2][0]) / 2, my = (P[0][1] + P[2][1]) / 2; k.quad('trim', v, P[j], Q[j], Q[i], [(v[0] + P[j][0]) / 2 - mx, (v[1] + P[j][1]) / 2 - my, 0]); }); } });
    const PZ = 10.6, P = [W, PZ];
    k.wall('stone', P, [-W, PZ], 0, STR - .9, [{ u: c, w: 2.6, y0: .3, y1: 5.2, depth: .7, glass: 'door' }, ...[c - 5, c + 5].map((u) => ({ u, w: 3, y0: .8, y1: 6.2, arch: true, depth: .5, mull: 2, bar: .05 }))]);
    k.wall('stone', [W, F], P, 0, STR - .9); k.wall('stone', [-W, PZ], [-W, F], 0, STR - .9);
    const lid = [[-W - .3, M], [W + .3, M], [W + .3, PZ + .9], [-W - .3, PZ + .9]]; k.walls('trim', lid, STR - .9, STR, null, { keep: true, skip: [0] }); k.flat('trim', lid, STR); k.flat('trim', lid, STR - .9, false);
    k.face(P, [-W, PZ], () => { for (const u of [.6, c - 2.6, c + 2.6, L - .6]) { const r = Math.abs(u - c) < 3; if (r) k.lathe('trim', u, -.35, [[.42, .9], [.36, 5.6]], near ? 8 : 4); else k.slab('trim', u - .5, u + .5, .9, 5.6, .25); k.block('trim', [u, .45, -.3], [1.15, .9, 1]); k.block('trim', [u, 6.1, -.3], [1.05, 1, .85], { skip: '' }); } k.slab('trim', 0, L, 6.6, 7.1, .3); for (const u of [c - 5, c + 5]) k.archivolt('trim', [0, 0], [L, 0], u, 4.7, 1.5, .4, .2); k.prow(c, 6.75, 1.4, 1.8, .3, 1.25);
      for (const [a, b] of [[-.2, c - 2.7], [c - 2.3, c + 2.3], [c + 2.7, L + .2]]) k.balustrade('trim', a, b, STR, 1.05, { z: -.65, pitch: .42 }); });
    k.block('trim', [0, .15, PZ + .8], [7, .3, 1.6]);
    // Rear front, plain, and the bridge room of 1786 over the street.
    k.wall('stone', [-X, B], [X, B], 0, TOP, [3, 7, 11, 24.5, 28.4, 32.2].flatMap((u) => axis(u).map((o) => ({ ...o, mull: 0 }))));
    if (near) k.face([-X, B], [X, B], (l) => { quoins(l); for (const u of [3, 7, 11, 24.5, 28.4, 32.2]) k.hood('trim', u, 2.6, 13.3, 'flat', .3, .3); });
    const bx = [-2.8, 5], N = -16.9, wins = (l) => bays(3, .8, l - .8, { w: 1.3, y0: 10.3, y1: 13.2, depth: .3 }).concat(bays(3, .8, l - .8, { w: 1.2, y0: 15.4, y1: 16.7, depth: .3 })), l = B - N, arch = { u: l / 2, w: 6.6, y0: 0, y1: 8, arch: true, depth: bx[1] - bx[0], glass: null, keepDepth: true, side: 'panel' };
    k.wall('panel', [bx[1], N], [bx[1], B], 0, 18.6, [arch, ...wins(l)]); k.wall('panel', [bx[0], B], [bx[0], N], 0, 18.6, wins(l).concat({ ...arch, depth: 0 })); k.wall('panel', [bx[0], N], [bx[1], N], 0, 18.6);
    k.within({ x: (bx[0] + bx[1]) / 2, z: (B + N) / 2, r: Math.PI / 2 }, () => { k.roof('roof', l, bx[1] - bx[0] + 1, 18.9, 1.9, { gable: 'panel' }); }); for (const [a, c2] of [[[bx[1], N], [bx[1], B]], [[bx[0], B], [bx[0], N]]]) k.face(a, c2, (q) => k.slab('trim', 0, q, 18.4, 18.95, .5));
    // The pavilion behind the street, which the map draws in one outline with the town hall: plain rendered blocks at their measured heights.
    const back = (ring, y, rows, sk = []) => { const r = outward(ring); k.walls('stone', r, 0, y, (i, q) => (q < 4 || sk.includes(i) ? [] : rows.flatMap((v) => bays(Math.round(q / 3.4), .6, q - .6, { w: 1.3, y0: v, y1: v + 2.2, depth: .25 }))), { keep: true }); k.band('trim', r, y - .4, y, .35, { under: true }); };
    back([[-10.8, -34.6], [12.7, -34.6], [12.7, -17.2], [-10.8, -17.2]], 20.2, [1.2, 6.2, 11, 15.6]); k.roof('roof', 24, 18.2, 20.2, 6.4, { hip: 8, x: .95, z: -25.9 }); back([[-16.1, -34.6], [-10.8, -34.6], [-10.8, -18.2], [-16.1, -18.2]], 12.4, [1.2, 6.2]); k.flat('roof', [[-16.4, -34.6], [-10.8, -34.6], [-10.8, -17.9], [-16.4, -17.9]], 12.45);
    back([[-16.1, -51.4], [5.4, -52.4], [9.6, -34.6], [-16.1, -34.6]], 17.8, [1.2, 5.6, 9.8, 13.8]); { const a = [-16.5, 17.8, -51.8], b = [5.8, 17.8, -52.8], c = [10, 17.8, -34.6], d = [-16.5, 17.8, -34.6], e = [-6, 21.6, -45], f = [-5, 21.6, -34.6]; k.quad('roof', a, e, f, d, [-1, 3, 0]); k.quad('roof', b, c, f, e, [1, 3, 0]); k.poly('roof', [a, b, e], [0, 3, -1]); k.poly('stone', [d, c, f], [0, 0, 1]); }
    // String courses and dentilled cornice run round the whole block; the main roof sits between the wings.
    const plan = [[-X, B], [X, B], [X, F], [W, F], [W, M], [-W, M], [-W, F], [-X, F]];
    k.band('trim', plan, EAVE, TOP + .15, .75, { lid: true, under: true }); if (near) { k.band('trim', plan, .02, .8, .22); k.sides(plan, (q) => { if (q < 4) return; for (let u = .5; u < q; u += .95) k.slab('trim', u - .2, u + .2, EAVE - .38, EAVE, .5); }); for (const [a, c2] of [[[X, F], [W, F]], [[-W, F], [-X, F]], [[X, B], [X, F]], [[-X, F], [-X, B]], [[-X, B], [X, B]]]) k.face(a, c2, (q) => k.slab('trim', 0, q, STR, STR + .4, .22)); }
    k.roof('roof', 29, M - B + .4, TOP + .15, 4.15, { hip: 6.5, z: (M + B) / 2 });
  });
  return k.finish();
}
