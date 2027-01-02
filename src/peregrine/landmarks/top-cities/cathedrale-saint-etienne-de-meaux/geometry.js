import { masonry, classic, rect, circle, offset, outward } from './cathedrale-saint-etienne-de-meaux-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'trim' }, far: { void: 'glass', step: 'trim', lead: 'slate', door: 'brown' } }), { near } = k, q = classic(k, { roof: 'tile' });
  const RIDGE = 38, EAVE = 29.2, AISLE = 14.4, SPRING = 19, V = 7, W = 19.2; // central vessel and outer wall, half widths
  const light = (w, y0, y1, o = {}) => ({ w, y0, y1, arch: w * .95, pointed: true, depth: .5, mull: 2, ...o });
  /** Both long sides: `fn(X, s)` draws one side facing -Z; X maps an eastward station into it. */
  const sides = (fn) => { for (const s of [1, -1]) k.within({ r: s > 0 ? 0 : Math.PI }, () => fn((x) => s * x, s)); };
  /** Wall between two eastward stations at distance z from the axis, always written left to right as seen from outside. */
  const run = (X, x0, x1, z, y0, y1, o) => { const [a, c] = [X(x0), X(x1)].sort((m, n) => m - n); q.front([a, -z], [c, -z], y0, y1, o); return [a, c]; };

  k.within({ z: 12.7 }, () => {
    // Nave (3 bays), choir (4 bays): aisles with chapels, lean-to roofs, clerestory, flying buttresses.
    sides((X, s) => {
      for (const [x0, x1, n] of [[-15, 7, 3], [21, 44, 4]]) {
        const [a, c] = run(X, x0, x1, W, 0, AISLE, { n, e: 0, rows: [light(3.6, 4.4, 12.8)], belts: [1.4, 2.8] }), step = (x1 - x0) / n;
        k.band('trim', rect(c - a, .6, (a + c) / 2, -W + .3), AISLE - .5, AISLE, .3); if (near) q.balustrade([[a, -W], [c, -W]], AISLE, 1.1, { open: true, posts: 0, pitch: .7 });
        k.quad('tile', [a, AISLE, -W + .4], [c, AISLE, -W + .4], [c, SPRING, -V], [a, SPRING, -V], [0, 1, -.4]);
        run(X, x0, x1, V, SPRING, EAVE, { n, e: 0, rows: [light(3.9, SPRING + 1, EAVE - 1.1, { mull: 3 })], belts: [[EAVE - .3, .6, .35, true]] }); if (near) q.balustrade([[a, -V - .3], [c, -V - .3]], EAVE, 1.1, { open: true, posts: 0, pitch: .7 });
        for (let i = 0; i <= n; i++) { const x = x0 + i * step, u = X(x); if (x === 7 || x === 21) continue; // pier, two flights of arches and pinnacle
          k.within({ z: -W }, () => q.buttress(u, 1.3, [[8, 2.4], [AISLE + .4, 1.8]])); k.block('stone', [u, 16.6, -W + .4], [1.3, 9.8, 3], { skip: 'b' }); q.pinnacle(u, -W + .4, 1.2, 21.5, 23.6, 27.4);
          q.beam('stone', [u, 20.6, -W + 1.9], [u, 26, -V], .8, 1); if (near) { q.beam('stone', [u, 16.4, -W + 1.9], [u, 20.6, -V], .7, .8); k.block('stone', [u, 23.55, -V - .3], [1, 11.9, .6], { skip: 'sb' }); q.pinnacle(u, -V - .4, .8, 29.2, 30.4, 33); }
        }
      }
      // Transept arm: flamboyant front with a great window, a portal and pierced gable between buttress turrets.
      const T = W + (s < 0 ? 2.2 : .3), [a, c] = [X(7), X(21)].sort((m, n) => m - n);
      q.front([a, -T], [c, -T], 0, EAVE, { n: 1, rows: [{ ...light(7.6, 12.6, 26.6, { mull: 5 }) }, { ...light(3.4, 0, 6.4, { mull: 0, glass: 'door', depth: 1.1, keepDepth: true }) }], top: [[14, EAVE], [7, RIDGE - .4], [0, EAVE]], belts: [[8.6, .5, .4, true], [11.4, .35, .3], [EAVE, .5, .4, true]] });
      k.within({ x: a, z: -T }, () => { q.rose(7, 32.2, 1.7, { petals: 8 }); if (near) { q.pediment(7, 6.6, 2.9, 4.4, .45, .05); for (const u of [3.2, 10.8]) k.wall('trim', [u - .9, -.06], [u + .9, -.06], 2, 8, [{ u: .9, w: 1.1, y0: 2.4, y1: 7.4, arch: 1, pointed: true, depth: .05, glass: 'stone' }]); } });
      for (const u of [a, c]) { k.block('stone', [u, 14.75, -T + .5], [2.4, 29.5, 2.6], { skip: 'b' }); q.pinnacle(u, -T + .5, 1.9, 29.2, 31.8, 38.2); }
      for (const e of [-1, 1]) { const x = e < 0 ? a : c, L = T - V; q.front(e < 0 ? [x, -V] : [x, -T], e < 0 ? [x, -T] : [x, -V], AISLE, EAVE, { n: 2, e: .5, rows: [light(3, SPRING + 1.2, EAVE - 1.2)], belts: [[EAVE - .3, .6, .3, true]] }); q.front(e < 0 ? [x, -W] : [x, -T], e < 0 ? [x, -T] : [x, -W], 0, AISLE, {}); }
      // transept roof running into the nave roof
      const o = .4; for (const e of [-1, 1]) k.poly('tile', [[14 * s + e * (V + o), EAVE, -T + .4], [14 * s, RIDGE, -T + .4], [14 * s, RIDGE, 0], [14 * s + e * (V + o), EAVE, -V - o]], [e, .8, 0]);
    });
    // Main roof, open to nothing at the west gable and hipped over the apse.
    for (const s of [-1, 1]) for (const [x0, x1] of [[-24, 14 - V - .4], [14 + V + .4, 44]]) { const t = x0 < 0; k.poly('tile', t ? [[x0, EAVE, s * (V + .4)], [x1, EAVE, s * (V + .4)], [14, RIDGE, 0], [x0, RIDGE, 0]] : [[x0, EAVE, s * (V + .4)], [x1, EAVE, s * (V + .4)], [x1, RIDGE, 0], [14, RIDGE, 0]], [0, .8, s]); }
    if (near) k.block('lead', [10, RIDGE + .08, 0], [68, .3, .4]);
    // Apse: five clerestory sides, ambulatory and five radiating chapels held by flyers.
    const ang = (i) => -Math.PI / 2 + (i * Math.PI) / 5, at = (r, t) => [44 + r * Math.cos(t), r * Math.sin(t)];
    for (let i = 0; i < 5; i++) {
      const t0 = ang(i), t1 = ang(i + 1), a = at(V, t0), c = at(V, t1), A = at(13.4, t0), B = at(13.4, t1), m = (t0 + t1) / 2, L = Math.hypot(c[0] - a[0], c[1] - a[1]);
      k.wall('stone', a, c, SPRING, EAVE, [{ ...light(2.7, SPRING + 1, EAVE - 1.1), u: L / 2 }], { side: 'trim' }); q.along(a, c, (l) => k.block('trim', [l / 2, EAVE - .3, -.17], [l + .2, .6, .34], { skip: 's' })); if (near) q.balustrade([a, c], EAVE, 1.1, { open: true, posts: 0, pitch: .7 });
      k.poly('tile', [[...at(V + .4, t0)].flatMap((v, j) => (j ? [EAVE, v] : [v])), [...at(V + .4, t1)].flatMap((v, j) => (j ? [EAVE, v] : [v])), [44, RIDGE, 0]], [Math.cos(m), .8, Math.sin(m)]);
      k.wall('stone', A, B, 0, AISLE, [], {}); k.quad('tile', [A[0], AISLE, A[1]], [B[0], AISLE, B[1]], [c[0], SPRING, c[1]], [a[0], SPRING, a[1]], [Math.cos(m), 1, Math.sin(m)]);
      const p = at(13.2, m), ring = outward(circle(3.6, near ? 9 : 6, p[0], p[1], m)); k.walls('stone', ring, 0, 13.4, (j, l) => (near ? [{ ...light(1.35, 4, 12.4, { mull: 1 }), u: l / 2 }] : []), { side: 'trim' }); k.band('trim', ring, 13, 13.5, .3); k.spire('tile', offset(ring, .3), 13.5, 16.4);
      if (i) { const P = at(17.2, t0), I = at(V, t0), r = Math.atan2(P[1] - I[1], P[0] - I[0]); k.within({ x: 44, z: 0, r: t0 }, () => { k.block('stone', [16, 10.4, 0], [2.6, 20.8, 1.2], { skip: 'b' }); q.pinnacle(16, 0, 1.1, 20.8, 23, 27); q.beam('stone', [14.8, 20, 0], [V, 26, 0], .8, 1); if (near) k.block('stone', [V + .3, 23.4, 0], [.6, 11.6, 1], { skip: 'wb' }); }); }
    }
    // West front. Three gabled portals between stepped buttresses, the flamboyant rose, and two unlike towers.
    const F = -30.4, portal = (u) => ({ u, w: 5.2, y0: 0, y1: 8.2, arch: 3.6, pointed: true, depth: 2, glass: 'door', side: 'trim', keepDepth: true });
    const front = (z0, z1, y1, more, o = {}) => q.front([F, z1], [F, z0], 0, y1, { add: [portal((z1 - z0) / 2)], belts: [[14.4, .5, .4, true], 9.4, [24.6, .5, .4, true]], ...o, more });
    const gable = (L) => { const u = L / 2; k.block('trim', [u, .35, -2.2], [6.6, .7, 3], { skip: 'sb' }); for (const s of [-1, 1]) { q.beam('trim', [u + s * 3.3, 7.4, -.7], [u, 15, -.7], .7, .8); if (near) k.block('trim', [u + s * 3.2, 4, -.6], [.7, 7, 1.2], { skip: 'sb' }); } k.poly('trim', [[u - 2.7, 7.9, -.45], [u + 2.7, 7.9, -.45], [u, 14, -.45]], [0, 0, -1]); k.within({ z: -.46 }, () => q.rose(u, 9.9, 1, { petals: 6, glass: 'void' })); q.pinnacle(u, -.7, .5, 14.4, 15.2, 17); };
    // north tower: 48 m, two tall lights a side under a pierced crown
    const NZ = [-19.4, -6.4], TX = [F, F + 13.5], tw = 13;
    front(NZ[0], NZ[1], 27, gable); q.front([TX[0], NZ[0]], [TX[1], NZ[0]], 0, 27, { n: 2, rows: [light(1.7, 16, 23)], belts: [[14.4, .5, .4, true], [24.6, .5, .4, true]] }); q.front([TX[1], NZ[0]], [TX[1], NZ[1]], 11, 27, {}); q.front([TX[1], NZ[1]], [TX[0], NZ[1]], 26, 27, {});
    const C = rect(12, 11.6, (TX[0] + TX[1]) / 2, (NZ[0] + NZ[1]) / 2); k.flat('trim', rect(13.5, 13, (TX[0] + TX[1]) / 2, (NZ[0] + NZ[1]) / 2), 27, true, [[...C].reverse()]);
    k.walls('stone', C, 27, 47.4, (i, L) => [.31, .69].map((f) => light(1.9, 35.6, 45.6, { u: L * f, glass: 'void', depth: .9, mull: 1, side: 'trim' })).concat(near ? [.31, .69].map((f) => light(1.5, 28.6, 33.4, { u: L * f, glass: 'stone', depth: .25, mull: 1, side: 'trim' })) : []), { side: 'trim' });
    for (const [y, b] of [[27.4, .3], [34.6, .35], [46.8, .5]]) k.band('trim', C, y, y + .5, b); k.flat('lead', C, 47.3); q.balustrade(C, 47.3, 1.5, { posts: 0, pitch: .7 });
    for (const [x, z] of C) { const sx = Math.sign(x - (TX[0] + TX[1]) / 2), sz = Math.sign(z - (NZ[0] + NZ[1]) / 2); k.block('stone', [x + sx * .5, 23.3, z + sz * .5], [3.2, 46.6, 3.2], { skip: 'b' }); k.block('stone', [x + sx * 1.1, 13.6, z + sz * .9], [3.6, 27.2, 3.6], { skip: 'b' }); q.pinnacle(x + sx * .3, z + sz * .3, 1.9, 46.6, 50, 54.4); for (const y of near ? [14.4, 27, 34.6, 41] : []) k.block('trim', [x + sx * (y < 28 ? 1.1 : .5), y + .25, z + sz * (y < 28 ? .9 : .5)], [y < 28 ? 4 : 3.6, .5, y < 28 ? 4 : 3.6], { skip: '' }); }
    // nave front
    q.front([F, 6.2], [F, -6.2], 0, 27.4, { add: [portal(6.2)], belts: [[14.4, .5, .4, true], 9.4], more: (L) => { gable(L); q.rose(6.2, 20.8, 4.7, { petals: 16 }); k.block('trim', [6.2, 27.1, -.3], [12.4, .6, .6], { skip: 's' }); } });
    q.balustrade([[F, 6.2], [F, -6.2]], 27.4, 1.3, { open: true, posts: 0, pitch: .8 }); k.flat('trim', rect(4, 12.4, F + 2, 0), 27.4);
    q.front([F + 3.6, V], [F + 3.6, -V], 27.4, EAVE, { top: [[2 * V, EAVE], [V, RIDGE + .6], [0, EAVE]], more: (L) => q.clock(L / 2, 31.6, 1.7, .2) }); k.poly('stone', [[F + 4.1, EAVE, -V], [F + 4.1, EAVE, V], [F + 4.1, RIDGE + .6, 0]], [1, 0, 0]); for (const s of [-1, 1]) k.quad('trim', [F + 3.6, EAVE, s * V], [F + 3.6, RIDGE + .6, 0], [F + 4.1, RIDGE + .6, 0], [F + 4.1, EAVE, s * V], [0, 1, s]);
    for (const z of [-6.3, 6.3]) { k.block('stone', [F - .6, 14, z], [3.6, 28, 2], { skip: 'b' }); q.pinnacle(F - .4, z, 1.4, 28, 31, 35.5); }
    // south side: the unfinished stone base and the slate-hung "black tower"
    const BZ = [6.4, 19.4]; front(BZ[0], BZ[1], 24.8, gable, { add: [portal(6.5), light(2.2, 16.2, 22.4, { u: 4.2 }), light(2.2, 16.2, 22.4, { u: 8.8 })] }); q.front([TX[1], BZ[1]], [TX[0], BZ[1]], 0, 24.8, { n: 2, rows: [light(1.7, 16, 22.6)], belts: [[14.4, .5, .4, true]] }); q.front([TX[1], BZ[0]], [TX[1], BZ[1]], 11, 24.8, {}); k.flat('slate', rect(13.5, 13, (TX[0] + TX[1]) / 2, 12.9), 24.8);
    for (const [x, z] of [[TX[0] - .3, 19.2], [TX[1], 19.2]]) { k.block('stone', [x, 12.4, z], [3, 24.8, 3], { skip: 'b' }); q.pinnacle(x, z, 1.5, 24.8, 27, 31); }
    k.within({ x: TX[0] + 8, z: 12.9 }, () => { const R = rect(9.6, 9.6); k.walls('shingle', R, 24.8, 33.6, () => [2.9, 6.7].flatMap((u) => [27, 30.2].map((y) => ({ u, w: 1.9, y0: y, y1: y + 2.5, arch: .9, glass: 'void', depth: .5 }))), { side: 'shingle' }); k.flat('shingle', offset(R, .6), 33.5, false); k.spire('slate', offset(R, .6), 33.5, 40.6); if (near) for (const [u, y] of [0, 1, 2, 3].flatMap((i) => [[i, 28.2], [i, 31.4]])) k.within({ r: u * Math.PI / 2 }, () => { for (const x of [-1.9, 1.9]) for (const d of [-.7, 0, .7]) k.block('shingle', [x, y + d, -4.85], [1.9, .14, .5], { skip: '' }); }); k.lathe('lead', 0, 0, [[.08, 40.4], [.05, 42.6], [0, 42.7]], 4); });
    // broad steps before the three doors
    k.within({ x: F, r: -Math.PI / 2 }, () => q.steps(0, -2.6, 38, 1.1, 3, near ? 5 : 2));
  });
  // The old chapter house beside the choir: tiled roof, angle turrets, a covered timber stair on the court side.
  k.within({ x: 59.75, z: -20, r: 21.4 * Math.PI / 180 }, () => {
    q.wing({ L: 13.4, D: 26.6, h: 10.4, m: 5, n: 2, rows: [{ y0: 1.4, y1: 4, w: 1.3, dress: 'head' }, { y0: 6, y1: 9, w: 1.4, mull: 1, dress: 'full' }], belts: [5], cornice: [.5, .4] }); k.within({ r: Math.PI / 2 }, () => k.roof('brown', 27.4, 14.2, 10.4, 9.4, { hip: 5.4 }));
    for (const x of [-6.7, 6.7]) for (const z of [-13.3, 13.3]) q.round(x, z, 1.35, 0, 11.8, { n: 10, far: 6, cornice: .4, ov: .3, cone: 4.4, rows: [], roof: 'brown' });
    k.within({ x: -6.7, r: -Math.PI / 2 }, () => { for (const [x, y] of [[-6, 1.6], [-3, 3.2], [0, 4.8], [3, 4.8]]) k.block('stone', [x, y / 2, -1.2], [3, y, 2.4], { skip: 'sb' }); k.quad('brown', [-8, 4.2, -2.9], [5, 8, -2.9], [5, 9.2, 0], [-8, 5.6, 0], [0, 1, -.6]); if (near) for (const x of [-7.4, -4.4, -1.4, 1.6, 4.4]) k.block('door', [x, 3.9 + (x + 8) * .14, -2.4], [.22, 3.4 + (x + 8) * .16, .22], { skip: 'b' }); });
  });
  return k.finish();
}
