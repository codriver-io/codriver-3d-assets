// Saint-Hyacinthe Cathedral: rough grey stone, twin towers with copper spires, gable with a round window over three deep arches.
import { masonry, rect, circle, offset, rose } from './cathedrale-saint-hyacinthe-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Set-out frame: X along the nave (front at +X), axis on z = AXIS; towers stand OFF from it. */
export const AXIS = -2.2, OFF = 10.2, FRONT = 44.6;
const TOWER = 40.9, G = 1.8, CORNICE = 19.8, BELFRY = 28.5;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', base: 'stone', statue: 'stone' } }), { near } = k;
  const slit = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, depth: .4, mull: 1, bar: .05, ...o });
  const wall = (a, c, y0, y1, list = [], o = {}) => { k.wall('stone', a, c, y0, y1, list, o); if (near && list.length) k.surround('trim', a, c, list, .25, .13, { jambs: true, steps: 6 }); };
  const along = (x0, x1, n, w, y0, y1) => Array.from({ length: n }, (_, i) => slit((i + .5) * (x1 - x0) / n, w, y0, y1));

  k.within({ x: -22, z: -18, r: 46.2 * Math.PI / 180 }, () => k.within({ z: AXIS }, () => {
    // ---- Nave and choir: clerestory over lean-to aisles, white metal roofs.
    const N = 7.2, A = 11.1, W = -22, T0 = -4.6, T1 = 13.4, E = TOWER - 3.6;
    for (const [x0, x1, n] of [[W, T0, 3], [T1, E, 5]]) for (const s of [-1, 1]) {
      const run = (z) => (s > 0 ? [[x1, z], [x0, z]] : [[x0, -z], [x1, -z]]); wall(...run(N), 11, 18, along(x0, x1, n, 1.3, 13, 16.6)); wall(...run(A), 0, 8.5, along(x0, x1, n, 1.4, 2.8, 6.9));
      k.quad('roof', [x0, 8.4, s * (A + .4)], [x1, 8.4, s * (A + .4)], [x1, 11.5, s * N], [x0, 11.5, s * N], [0, 1, s]); if (near) for (let i = 0; i <= n; i++) { const x = x0 + .5 + i * (x1 - x0 - 1) / n; k.block('stone', [x, 3.6, s * (A + .4)], [.9, 7.2, .8], { skip: s > 0 ? 'nb' : 'sb', cap: 'trim' }); }
    }
    k.roof('roof', E - W + .8, 2 * N + 1, 17.8, 4.9, { x: (E + W) / 2, z: 0 }); wall([W, N], [W, -N], 0, 18, [], { top: [[2 * N, 18], [N, 22.5], [0, 18]] }); for (const s of [-1, 1]) k.wall('stone', ...(s > 0 ? [[W, A], [W, N]] : [[W, -N], [W, -A]]), 0, 8.5, [], { top: s > 0 ? [[A - N, 11.4], [0, 8.5]] : [[A - N, 8.5], [0, 11.4]] });
    // ---- Transepts with a round window and three tall lights.
    const c = (T0 + T1) / 2, w = (T1 - T0) / 2, D = 17;
    for (const s of [-1, 1]) k.within({ x: c, r: s > 0 ? Math.PI : 0 }, () => {
      const a = [-w, -D], b = [w, -D], list = [w - 3.4, w, w + 3.4].map((u) => slit(u, 1.4, 5.5, u === w ? 11.5 : 10.5)), round = rose(k, { wall: 'stone', ring: 'trim', spoke: 'trim' }, a, b, w, 16, 1.7, { n: 8 });
      k.wall('stone', a, b, 0, 18, [...list, round], { top: [[2 * w, 18], [w, 22.6], [0, 18]] }); if (near) k.surround('trim', a, b, list, .25, .13, { jambs: true, steps: 6 });
      wall(b, [w, -N], 0, 18, along(0, D - N, 2, 1.3, 6, 11)); wall([-w, -N], a, 0, 18, along(0, D - N, 2, 1.3, 6, 11)); for (const e of [-1, 1]) if (near) k.block('stone', [e * (w - .6), 7.5, -D - .4], [1.2, 15, .8], { skip: 'sb', cap: 'trim' });
    });
    k.within({ x: c, r: Math.PI / 2 }, () => k.roof('roof', 2 * D + .8, 2 * w + .8, 17.8, 5));
    // ---- Sacristy behind the choir and the side chapel on the south.
    const [s0, s1, sh] = [-43.6, W, 8]; for (const s of [-1, 1]) wall(...(s > 0 ? [[s1, sh], [s0, sh]] : [[s0, -sh], [s1, -sh]]), 0, 7.5, along(s0, s1, 5, 1.2, 2.4, 5.6)); wall([s0, sh], [s0, -sh], 0, 7.5, along(-sh, sh, 3, 1.2, 2.4, 5.6)); k.roof('roof', s1 - s0 + .5, 2 * sh + .8, 7.4, 5.5, { x: (s0 + s1) / 2 - .2, hipW: 5 });
    const [p0, p1, pz] = [-22.4, -8.6, 21.6]; wall([p1, A], [p1, pz], 0, 7.6, along(A, pz, 3, 1.1, 2.4, 5.8)); wall([p1, pz], [p0, pz], 0, 7.6, along(p0, p1, 3, 1.1, 2.4, 5.8)); wall([p0, pz], [p0, sh], 0, 7.6, along(sh, pz, 4, 1.1, 2.4, 5.8)); k.within({ x: (p0 + p1) / 2, z: (pz + 6) / 2, r: Math.PI / 2 }, () => k.roof('roof', pz - 6 + .6, p1 - p0 + .8, 7.5, 3.8, { hipE: 4.5, hipW: .5 }));

    // ---- Front between the towers: gable, corbel table, round window, two statues and the three arches of the porch.
    const M = 5.7, a = [FRONT, -M], b = [FRONT, M], round = rose(k, { wall: 'stone', ring: 'trim', spoke: 'statue' }, a, b, M, 15.2, 2.1, { n: 12, w: .55, depth: .6 });
    const arches = [[1.75, 2.5, 8.1], [M, 3.1, 9.2], [2 * M - 1.75, 2.5, 8.1]].map(([u, ww, y1]) => ({ u, w: ww, y0: G, y1, arch: true, depth: near ? 2.6 : .4, glass: near ? null : 'glass' }));
    for (const [z0, z1] of [[-6.5, -M], [M, 6.5]]) k.wall('stone', [FRONT, z0], [FRONT, z1], 0, CORNICE + .4); // returns to the towers
    k.wall('stone', a, b, G, CORNICE, [round, ...arches, ...[1.35, 2 * M - 1.35].map((u) => slit(u, 1.05, 12.1, 16, { mull: 0, depth: .5, glass: 'stone' }))], { top: [[2 * M, CORNICE], [M, 24.2], [0, CORNICE]] });
    // Vestibule behind the arches: back wall with three doors, floor and ceiling.
    const back = FRONT - 2.6; k.wall('stone', [back, -M], [back, M], G, 9.4, arches.map(({ u, y1 }) => ({ u, w: 1.8, y0: G, y1: y1 - 3, depth: .3, glass: 'door' }))); k.flat('stone', rect(2.6, 2 * M, FRONT - 1.3, 0), 9.4, false); k.flat('base', rect(2.6, 2 * M, FRONT - 1.3, 0), G); k.wall('stone', [FRONT, -M], [back, -M], G, 9.4); k.wall('stone', [back, M], [FRONT, M], G, 9.4);
    k.within({ x: FRONT, r: Math.PI / 2 }, () => {
      // Local: x = +Z of the nave frame, -Z outward.
      if (near) { for (const o of arches) { const u = o.u - M, r = o.w / 2; k.archivolt('trim', [-M, 0], [M, 0], o.u, o.y1 - r, r, .5, .25, { steps: 10 }); } for (const u of [-2.45, 2.45]) { for (const d of [-.45, .45]) k.column('trim', u + d, -.35, .3, G + .8, 6.7, { seg: 8 }); k.block('trim', [u, G + .4, -.35], [1.9, .8, 1.1], { skip: 'sb' }); k.block('trim', [u, 6.85, -.35], [2, .5, 1.1], { skip: 's' }); } for (const u of [-5.35, 5.35]) { k.column('trim', u, -.3, .28, G + .5, 6.7, { seg: 8 }); } }
      // String course that rises to a gablet over the middle arch.
      k.block('trim', [-3.9, 10.9, -.14], [3.6, .5, .28], { skip: 's' }); k.block('trim', [3.9, 10.9, -.14], [3.6, .5, .28], { skip: 's' }); for (const e of [-1, 1]) { const q = [[e * 2.1, 10.65], [e * 2.1, 11.2], [0, 12.85], [0, 12.3]]; k.quad('trim', ...q.map(([x, y]) => [x, y, -.28]), [0, 0, -1]); if (near) { k.quad('trim', [e * 2.1, 11.2, -.28], [0, 12.85, -.28], [0, 12.85, 0], [e * 2.1, 11.2, 0], [e, 1, 0]); k.quad('trim', [e * 2.1, 10.65, -.28], [0, 12.3, -.28], [0, 12.3, 0], [e * 2.1, 10.65, 0], [-e, -1, 0]); } }
      // Raking coping and corbels.
      for (const e of [-1, 1]) { const P = (t, d) => [e * M * (1 - t), CORNICE + 4.4 * t + d]; const q = (p, z) => [p[0], p[1], z]; k.quad('trim', q(P(0, .5), -.35), q(P(1, .5), -.35), q(P(1, -.25), -.35), q(P(0, -.25), -.35), [0, 0, -1]); k.quad('trim', q(P(0, .5), -.35), q(P(1, .5), -.35), q(P(1, .5), .6), q(P(0, .5), .6), [e, 1, 0]); k.quad('stone', q(P(0, .5), .6), q(P(1, .5), .6), q(P(1, -3), .6), q(P(0, -2), .6), [0, 0, 1]); if (near) for (let i = 0; i < 7; i++) { const [x, y] = P((i + .5) / 7, -1); k.block('trim', [x, y, -.14], [.34, 1, .28], { skip: 's' }); } }
      if (near) { k.block('trim', [0, 25.5, .1], [.28, 1.9, .28]); k.block('trim', [0, 25.8, .1], [1.15, .28, .28], { skip: '' }); for (const e of [-1, 1]) k.lathe('statue', e * (M - 1.35), .05, [[.34, 12.1], [.3, 12.6], [.36, 12.7], [.3, 13.9], [.32, 14.3], [.12, 14.6], [.17, 14.85], [0, 15.1]], 8); }
    });

    // ---- Towers: battered stage with buttresses, belfry with round corners, copper spire between four pinnacles.
    for (const s of [-1, 1]) k.within({ x: TOWER, z: s * OFF }, () => {
      const h = 3.75, sq = (r) => rect(2 * r, 2 * r), B = 3.35;
      const face = (i, L) => { const inner = i === (s > 0 ? 0 : 2), m = L / 2; if (inner) return []; const list = [slit(m - .75, .9, 12.2, 15, { mull: 0 }), slit(m + .75, .9, 12.2, 15, { mull: 0 })]; return i === 1 ? [...list, slit(m, 1.9, G, 6, { glass: 'door', depth: .7, keepDepth: true, mull: 0 })] : i === 3 ? [] : [...list, slit(m, 1.2, 4, 7.5)]; };
      const ring = sq(h); ring.forEach((p, i) => { const q = ring[(i + 1) % 4], list = face(i, 2 * h); k.wall('stone', p, q, i === 1 ? 0 : 0, CORNICE, list.map((o) => ({ ...o, y0: o.y0 }))); if (near && list.length) k.surround('trim', p, q, list, .3, .16, { jambs: true, steps: 6 }); });
      for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => {
        if (q === (s > 0 ? 0 : 2)) return; // the side towards the nave
        for (const e of [-1, 1]) { const x = e * (h - .55); k.block('stone', [x, 6.2, -h - .5], [1.5, 12.4, 1], { skip: 'sb' }); k.quad('trim', [x - .75, 12.4, -h - 1], [x + .75, 12.4, -h - 1], [x + .75, 13, -h - .55], [x - .75, 13, -h - .55], [0, 1, -1]); k.block('stone', [x, 15.4, -h - .28], [1.4, 6, .56], { skip: 'sb', cap: 'trim' }); }
        if (near) { k.block('trim', [0, 10.9, -h - .12], [5, .5, .24], { skip: 's' }); for (let i = 0; i < 6; i++) k.block('trim', [-1.75 + i * .7, 17.9, -h - .12], [.32, 1.2, .24], { skip: 's' }); }
      });
      k.band('trim', sq(h), CORNICE - .7, CORNICE, .6, { under: true, lid: true });
      k.walls('stone', sq(B), CORNICE, BELFRY, (i, L) => [slit(L / 2, 1.5, 20.9, 26, { glass: 'glass', mull: 2, depth: .8 }), ...(near ? [-1.5, -.5, .5, 1.5].map((d) => slit(L / 2 + d * .85, .5, 26.6, 27.7, { mull: 0 })) : [])]);
      if (near) sq(B).forEach((p, i, r) => k.surround('trim', p, r[(i + 1) % 4], [slit(B, 1.5, 20.9, 26)], .3, .16, { jambs: true, steps: 8 }));
      const n = near ? 10 : 6; for (const x of [-1, 1]) for (const z of [-1, 1]) { const X = x * (B - .15), Z = z * (B - .15); k.lathe('stone', X, Z, [[1.15, CORNICE], [1, 21.5], [1, 31.2]], n); k.lathe('trim', X, Z, [[1, 28.1], [1.35, 28.4], [1.35, 28.9], [1, 28.9]], n, { crisp: true }); k.lathe('copper', X, Z, [[1.15, 31.2], [.95, 31.6], [.6, 32.2], [.55, 33], [.5, 33.1], [0, 36.2]], n, { crisp: true }); }
      k.band('trim', sq(B), 28.1, BELFRY, .45, { under: true, lid: true }); sq(B).forEach((p, i, r) => { const q = r[(i + 1) % 4]; k.wall('stone', p, q, BELFRY, 29.8, [], { top: [[2 * B, 29.8], [B + .8, 29.8], [B, 30.6], [B - .8, 29.8], [0, 29.8]] }); });
      k.flat('roof', sq(B), 29);
      const oct = (list) => k.lathe('copper', 0, 0, list, 8, { from: Math.PI / 8, facet: true, crisp: true }); oct([[2.95, 29], [2.75, 31.6], [2.9, 31.7], [2.9, 32]]); oct([[2.6, 32], [2, 36.4], [2.12, 36.5], [2.05, 37], [1.3, 41.4], [1.38, 41.5], [1.3, 41.9], [.35, 47], [.35, 47.5], [0, 47.8]]);
      for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => { const z = -3; k.poly('copper', [[-1.7, 29, z], [1.7, 29, z], [1.7, 32, z], [0, 34, z], [-1.7, 32, z]], [0, 0, -1]); for (const e of [-1, 1]) k.quad('copper', [e * 1.95, 31.7, z - .15], [0, 34.1, z - .15], [0, 34.1, -1.6], [e * 1.95, 31.7, -1.6], [e, 1, 0]); if (near) { const P = (r, t) => [Math.cos(t) * r, 32.1 + Math.sin(t) * r, z - .14]; k.poly('statue', Array.from({ length: 12 }, (_, i) => P(.62, i / 12 * Math.PI * 2)), [0, 0, -1]); } });
      k.block('trim', [0, 49, 0], [.14, 3, .14], { skip: 'b' }); k.block('trim', [0, 49.3, 0], [.14, .14, 1.5], { skip: '' }); if (near) for (const [y, z] of [[48.8, .55], [48.8, -.55], [49.8, .55], [49.8, -.55]]) k.block('trim', [0, y, z], [.1, .3, .3], { skip: '' });
    });

    // ---- Terrace with a wide stair on the axis.
    const X = 50, Z = 15.5; for (const s of [-1, 1]) { k.prism('base', rect(X - FRONT, Z - 4, (X + FRONT) / 2, s * (Z + 4) / 2), 0, G); if (near) k.block('trim', [X - .15, G + .25, s * (Z + 4) / 2], [.3, .5, Z - 4]); } k.prism('base', rect(2.6, 8, FRONT + 1.3, 0), 0, G);
    if (near) for (let i = 0; i < 7; i++) k.block('base', [FRONT + 2.6 + .22 + i * .44, (G - (i + 1) * G / 8) / 2, 0], [.44, G - (i + 1) * G / 8, 8], { skip: 'bnsw' }); else k.quad('base', [FRONT + 2.6, G, -4], [FRONT + 2.6, G, 4], [X - .3, 0, 4], [X - .3, 0, -4], [1, 1, 0]);
  }));
  return k.finish();
}
