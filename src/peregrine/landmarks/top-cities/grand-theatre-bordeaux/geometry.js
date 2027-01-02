import { masonry, rect, offset } from './grand-theatre-bordeaux-parts.js';
import { SPEC, PALETTES } from './config.js';

const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const Z0 = -3.6, Z1 = 42.6, PITCH = 44.2 / 11, COL = Array.from({ length: 12 }, (_, i) => -2.6 + i * PITCH);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { shade: 'arcade', door: 'glass' } }), { near } = k;
  const on = (a, b, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => fn(Math.hypot(b[0] - a[0], b[1] - a[1])));
  const at = (L, n) => Array.from({ length: n }, (_, i) => (i + .5) * L / n);
  /** Balustrade between piers on the line a to b: dark gaps in front, closed behind and on top. */
  const rail = (a, b, y0, y1, n) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.wall('trim', a, b, y0, y1, at(L, n).map((u) => ({ u, w: L / n - 1.1, y0: y0 + .22, y1: y1 - .22, depth: .22, glass: 'shade' }))); on(a, b, () => k.block('trim', [L / 2, (y0 + y1) / 2, .25], [L, y1 - y0, .5], { skip: 'nb' })); };

  // X runs from the portico (west, on the square) to the back, Z across the building to the south.
  k.within({ r: -8 * Math.PI / 180 }, () => {
    const R = [[2.2, Z0], [82.7, Z0], [82.7, 10.8], [78.3, 10.8], [78.3, 29], [82.7, 29], [82.7, Z1], [2.2, Z1]];
    // ---- Walls: open arcade, tall windows between giant pilasters, entablature.
    const pilaster = (u) => { const by = near ? .32 : .6; k.block('trim', [u, 6.2, -by / 2], [1, 11.6, by], { skip: 'sb' }); k.block('trim', [u, 11.5, -(by + .15) / 2], [near ? 1.45 : 1.3, 1, by + .15], { skip: 's' }); if (near) k.block('trim', [u, .7, -.26], [1.3, 1.4, .52], { skip: 'sb' }); };
    R.forEach((p, i) => {
      const q = R[(i + 1) % 8], L = Math.hypot(q[0] - p[0], q[1] - p[1]), west = i === 7, n = Math.max(1, Math.round(L / PITCH)), us = west ? at(COL[11] - COL[0], 11).map((u) => u + 1) : at(L, n);
      k.wall('stone', p, q, 0, 14.4, i === 2 || i === 4 ? [] : us.flatMap((u) => [{ u, w: 2.4, y0: west ? 1 : 1.3, y1: 6.2, arch: true, depth: west ? .5 : 1.1, side: 'trim', glass: west ? 'door' : 'arcade', steps: near ? 8 : 4 }, { u, w: 1.65, y0: 7.9, y1: 11.3, depth: .6, side: 'trim', mull: 1 }]));
      on(p, q, () => {
        if (i === 2 || i === 4) return; for (let j = 0; j <= n; j++) { const u = west ? 1 + j * PITCH : clamp(j * L / n, .55, L - .55); if (west && j > 11) continue; pilaster(u); }
        if (near) for (const u of us) { k.block('trim', [u, 7.5, -.15], [2.1, .75, .3], { skip: 's' }); if (!west) k.block('trim', [u, 1.1, -.12], [2.5, .4, .24], { skip: 's' }); }
      });
    });
    if (near) { k.band('trim', R, 6.75, 7.1, .28); k.band('trim', R, 12, 12.6, .3); }
    k.band('trim', R, 13.6, 14.4, near ? .95 : 1, { under: true });
    // Rank of modillions under the cornice.
    if (near) R.forEach((p, i) => { if (i === 7 || i === 2 || i === 4) return; on(p, R[(i + 1) % 8], (L) => { const n = Math.round(L / 1.35); for (let j = 0; j < n; j++) k.block('trim', [(j + .5) * L / n, 13.3, -.32], [.45, .5, .64], { skip: 'st' }); }); });

    // ---- Portico: steps, twelve Corinthian columns, entablature, balustrade and twelve statues.
    const steps = near ? 5 : 2; for (let i = 0; i < steps; i++) { const y = 1 - i / steps, x0 = -2.4 - i * 2.8 / steps; k.prism('trim', box(x0, 2.3, Z0 - .2 - i * .05, Z1 + .2 + i * .05), y - 1 / steps, y, { skip: [1] }); }
    for (const z of COL) {
      k.block('trim', [-.6, 1.35, z], [1.6, .7, 1.6]);
      if (near) { k.lathe('trim', -.6, z, [[.78, 1.7], [.78, 1.9], [.6, 2.1], [.58, 5], [.5, 10.75], [.58, 10.85], [.52, 11], [.62, 11.45], [.88, 11.85]], 12); k.block('trim', [-.6, 11.95, z], [1.7, .22, 1.7], { skip: 't' }); } else { k.lathe('trim', -.6, z, [[.62, 1.7], [.52, 10.9]], 5, { facet: true }); k.block('trim', [-.6, 11.5, z], [1.5, 1.2, 1.5], { skip: 't' }); }
    }
    const P = box(-1.35, 2.3, Z0 + .1, Z1 - .1); k.walls('trim', P, 12.06, 14.4, null, { skip: [1] }); k.flat('stone', P, 12.06, false); { const c = offset(P, .85).map(([x, z]) => [Math.min(x, 2.3), z]), y0 = 13.7; k.walls('trim', c, y0, 14.6, null, { skip: [1] }); k.flat('trim', c, y0, false); k.flat('stone', c, 14.6); }
    if (near) { for (let j = 0; j < 34; j++) k.block('trim', [-1.65, 13.42, Z0 + .8 + j * 44.6 / 33], [.6, .5, .45], { skip: 'et' }); k.block('trim', [-1.55, 13, 19.5], [.4, 1.2, 1.4], { skip: 'e' }); for (const s of [-1, 1]) k.block('trim', [-1.5, 13.25, 19.5 + s * 1.5], [.3, .6, 1.8], { skip: 'e' }); }
    rail([-1.35, COL[11] + .6], [-1.35, COL[0] - .6], 14.6, 15.6, 11); rail([-1.35, COL[0] - .6], [2.4, COL[0] - .6], 14.6, 15.6, 1); rail([2.4, COL[11] + .6], [-1.35, COL[11] + .6], 14.6, 15.6, 1);
    for (const z of COL) k.within({ x: -1.1, z }, () => { k.block('trim', [0, 15.1, 0], [near ? .9 : 1.3, 1.4, 1.1]); k.lathe('trim', 0, 0, near ? [[.46, 15.8], [.5, 16.1], [.33, 16.9], [.43, 17.35], [.3, 17.6], [.13, 17.7], [.2, 17.9], [0, 18.1]] : [[.5, 15.8], [.45, 17.4], [0, 18.1]], near ? 8 : 4, { facet: !near }); if (near) k.block('trim', [-.28, 17, .2], [.42, .5, .42], { r: .6, skip: '' }); });

    // ---- Attic storey with its own balustrade.
    const A = offset(R, -.35); k.walls('stone', A, 14.4, 17.7, (i, L) => (i === 2 || i === 4 ? [] : at(L, Math.max(1, Math.round(L / PITCH))).map((u) => ({ u, w: 1.35, y0: 15.35, y1: 16.9, depth: .35, side: 'trim' }))), { keep: true });
    k.band('trim', A, 17.7, 18.1, near ? .35 : .6, { under: true }); if (near) k.band('trim', A, 14.42, 14.9, .25);
    A.forEach((p, i) => { const q = A[(i + 1) % 8], L = Math.hypot(q[0] - p[0], q[1] - p[1]); rail(p, q, 18.1, 19, Math.max(1, Math.round(L / PITCH))); });

    // ---- Roofs: low roofs all round, the hipped front range round the sky-lit court, then the great house.
    const low = offset(A, -.5), in3 = offset(A, -3.4); low.forEach((p, i) => { const n = (i + 1) % 8, q = low[n]; k.quad('slate', [p[0], 18.7, p[1]], [q[0], 18.7, q[1]], [in3[n][0], 19.6, in3[n][1]], [in3[i][0], 19.6, in3[i][1]], [q[1] - p[1], 3, p[0] - q[0]]); }); k.flat('zinc', in3, 19.6);
    const X0 = A[0][0] + .5, XE = 46.5, N = A[0][1] + .5, S = A[7][1] - .5, H = 22.6, d = 7.6, y0 = 18.9;
    k.quad('slate', [X0, y0, S], [X0, y0, N], [X0 + d, H, N + d], [X0 + d, H, S - d], [-1, 2, 0]); k.quad('slate', [X0, y0, N], [XE, y0, N], [XE, H, N + d], [X0 + d, H, N + d], [0, 2, -1]); k.quad('slate', [X0, y0, S], [XE, y0, S], [XE, H, S - d], [X0 + d, H, S - d], [0, 2, 1]);
    const c = { x0: 17, x1: 30.5, z0: 6.3, z1: 33 }; k.flat('slate', box(X0 + d, c.x0, N + d, S - d), H); for (const [a, b] of [[N + d, c.z0], [c.z1, S - d]]) k.flat('slate', box(c.x0, XE, a, b), H);
    for (const [z, za, s] of [[N, N + d, 1], [S, S - d, -1]]) k.poly('slate', [[XE, y0, z], [XE, H, za], [XE, H, s > 0 ? c.z0 : c.z1], [XE, 19.6, s > 0 ? c.z0 : c.z1], [XE, 19.6, z + s * .5]], [1, 0, 0]);
    k.quad('zinc', [c.x0, 19.6, c.z0], [c.x0, 19.6, c.z1], [c.x0, H, c.z1], [c.x0, H, c.z0], [1, 0, 0]); for (const [z, s] of [[c.z0, 1], [c.z1, -1]]) k.quad('zinc', [c.x0, 19.6, z], [XE, 19.6, z], [XE, H, z], [c.x0, H, z], [0, 0, s]);
    // Twelve small domed skylights and a glazed pyramid light the foyers.
    for (const z of [8.6, 12.3, 27, 30.7]) for (const x of near ? [19.4, 23.6, 27.8] : [21, 26.5]) { k.lathe('zinc', x, z, [[1.7, 19.6], [1.7, 20.3], [1.35, 20.5]], near ? 12 : 6); k.lathe('glass', x, z, [[1.35, 20.5], [.8, 21], [0, 21.2]], near ? 12 : 6); }
    k.prism('zinc', box(18.4, 29.6, 14.4, 25), 19.6, 20.6, { top: false }); k.within({ x: 24, z: 19.7 }, () => { k.roof('slate', 11.6, 11, 20.6, 1.9, { hip: 5.7 }); k.lathe('zinc', 0, 0, [[1.6, 21.6], [1.6, 22.7], [0, 23.4]], near ? 12 : 6); });
    // Front of the auditorium roof, then the high house: round to the front, hipped at the back.
    k.walls('stone', box(30.5, 40, 12.6, 27), 19.6, 24.9, (i, L) => (i === 3 ? at(L, 3).map((u) => ({ u, w: 1.6, y0: 21, y1: 23, depth: .35 })) : [])); k.within({ x: 36, z: 19.8 }, () => k.roof('zinc', 11.4, 15, 24.9, 2.7, { gable: 'stone', eave: true }));
    const arc = near ? 14 : 8, plan = (by) => [[74.3 - by, 5.8 + by], [74.3 - by, 34.2 - by], ...Array.from({ length: arc + 1 }, (_, i) => { const t = i * Math.PI / arc; return [48 - (11 - by) * Math.sin(t), 20 + (14.2 - by) * Math.cos(t)]; })];
    const h0 = plan(0), h1 = plan(3), ridge = h1.map(([x]) => [clamp(x, 46, 66), 20]);
    k.walls('stone', h0, 19.6, 24.6, (i, L) => (L > 20 ? at(L, 5).map((u) => ({ u, w: 1.5, y0: 21.2, y1: 23.2, depth: .35 })) : [])); k.band('trim', h0, 24.2, 24.7, near ? .4 : .6, { under: true });
    h0.forEach((p, i) => { const j = (i + 1) % h0.length, q = h0[j], m = [(p[0] + q[0]) / 2 - 58, 0, (p[1] + q[1]) / 2 - 20], nn = [q[1] - p[1], 0, p[0] - q[0]], s = nn[0] * m[0] + nn[2] * m[2] < 0 ? -1 : 1, hint = [nn[0] * s, Math.hypot(nn[0], nn[2]) * .8, nn[2] * s]; k.quad('slate', [p[0], 24.7, p[1]], [q[0], 24.7, q[1]], [h1[j][0], 28, h1[j][1]], [h1[i][0], 28, h1[i][1]], hint); k.poly('slate', [[h1[i][0], 28, h1[i][1]], [h1[j][0], 28, h1[j][1]], [ridge[j][0], 32.9, 20], [ridge[i][0], 32.9, 20]].filter((v, a, l) => !a || Math.hypot(v[0] - l[a - 1][0], v[2] - l[a - 1][2]) > .01), hint); });
    k.block('zinc', [56, 33, 20], [20.6, .35, near ? .7 : 1.2]); if (near) for (const s of [-1, 1]) k.quad('zinc', [60, 33.1, 20], [60.6, 33.1, 20], [60.6, 28.3, 20 + s * 11.2], [60, 28.3, 20 + s * 11.2], [0, 1, s * .4]);
    for (const s of [-1, 1]) for (const x of near ? [49, 53, 57, 63.5, 67, 70.5] : [51, 57, 63, 69]) k.within({ x, z: 20 + s * 13.2, r: s < 0 ? 0 : Math.PI }, () => { k.block('zinc', [0, 26.3, 1.2], [1.7, 1.7, 2.4], { skip: 'bs' }); k.quad('glass', [-.5, 25.7, near ? -.26 : -.6], [.5, 25.7, near ? -.26 : -.6], [.5, 26.8, near ? -.26 : -.6], [-.5, 26.8, near ? -.26 : -.6], [0, 0, -1]); });
    for (const [x, z] of [[47, 2.2], [76.5, 4], [76.5, 35.5]]) k.block('stone', [x, 20.8, z], [1.8, 2.6, 1.2]);
  });
  return k.finish();
}
