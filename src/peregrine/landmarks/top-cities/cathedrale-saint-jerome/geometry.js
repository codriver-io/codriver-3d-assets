// Saint-Jérôme Cathedral: one tall front tower with silver belfry and spire, two round corner turrets, transepts with round apses.
import { masonry, rect, circle, offset, rose } from './cathedrale-saint-jerome-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Set-out frame: X along the nave (front at -X), the axis on z = 0. */
export const HALF = 14.8, EAVES = 17.3, FLAT = 5, RIDGE = 30.6;
const FRONT = -36.6, CHOIR = 11, SLOPE = (30 - EAVES) / (HALF + .5 - FLAT);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', base: 'stone', door: 'glass', louvre: 'glass' } }), { near } = k;
  const slit = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, depth: .4, mull: w > 1.5 ? 2 : 1, bar: .05, ...o });
  const dress = (a, c, list) => { if (near) k.surround('trim', a, c, list, .28, .14, { left: true, jambs: true, steps: 6 }); };
  const wall = (a, c, y1, list = [], o = {}) => { k.wall('stone', a, c, 0, y1, list, { left: true, ...o }); dress(a, c, list.filter((q) => !q.plain)); };
  /** Tall gablets round a spire. */
  const gablets = (mat, x, z, R, y, w, h, n, from) => { for (let i = 0; i < n; i++) { const t = from + i / n * Math.PI * 2; k.within({ x: x + Math.cos(t) * R, z: z + Math.sin(t) * R, r: t + Math.PI / 2 }, () => { k.poly(mat, [[-w / 2, y, 0], [w / 2, y, 0], [w / 2, y + h * .55, 0], [0, y + h, 0], [-w / 2, y + h * .55, 0]], [0, 0, -1]); for (const e of [-1, 1]) { k.quad(mat, [e * w / 2, y, 0], [e * w / 2, y + h * .55, 0], [e * w / 2, y + h * .55, R * .6], [e * w / 2, y, R * .6], [e, 0, 0]); k.quad(mat, [e * w / 2, y + h * .55, 0], [0, y + h, 0], [0, y + h, R * .8], [e * w / 2, y + h * .55, R * .6], [e, 1, 0]); } }); } };

  k.within({ z: -1, r: 10.4 * Math.PI / 180 }, () => {
    // ---- Nave: steep slopes to a flat top; both long walls with tall round-headed windows and stepped buttresses.
    const cut = -21.6, on = -6.4, side = (x0, x1, us) => { for (const s of [1, -1]) { const a = s > 0 ? [x1, HALF] : [x0, -HALF], c = s > 0 ? [x0, HALF] : [x1, -HALF], L = x1 - x0, list = us.flatMap((x) => { const u = s > 0 ? x - x0 : x1 - x; return [slit(u, 2, 7.6, 14.4), slit(u, 1.5, 2.2, 5, { mull: 1 })]; }); wall(a, c, EAVES, list); k.block('trim', [(x0 + x1) / 2, EAVES - .35, s * (HALF + .22)], [L, .7, .44], { skip: s > 0 ? 'n' : 's' }); } };
    side(FRONT + 1.4, cut, [-31.2, -26.4]); side(on, CHOIR, [-2.4, 3, 7.4]);
    for (const x of near ? [-28.8, -23.6, .3, 5.2] : [-28.8, .3]) for (const s of [-1, 1]) { k.block('stone', [x, 6.5, s * (HALF + .55)], [1.1, 13, 1.1], { skip: s > 0 ? 'nb' : 'sb' }); k.quad('trim', [x - .55, 13, s * (HALF + 1.1)], [x + .55, 13, s * (HALF + 1.1)], [x + .55, 14.6, s * HALF], [x - .55, 14.6, s * HALF], [0, 1, s]); }
    const X0 = FRONT + 1.6, eave = HALF + .5; for (const s of [-1, 1]) { k.quad('roof', [X0, EAVES, s * eave], [CHOIR, EAVES, s * eave], [CHOIR, 30, s * FLAT], [X0, 30, s * FLAT], [0, 1, s]); k.quad('roof', [X0, 30, s * FLAT], [CHOIR, 30, s * FLAT], [CHOIR, RIDGE, 0], [X0, RIDGE, 0], [0, 1, s * .1]); }
    // Front wall of the nave behind the tower.
    k.wall('stone', [FRONT + 1.4, HALF], [FRONT + 1.4, -HALF], 0, EAVES, [], { top: [[2 * HALF, EAVES + .7], [HALF + FLAT, 30.6], [HALF - FLAT, 30.6], [0, EAVES + .7]] });

    // ---- Transepts: gable with a small round window over a round apse with a cone roof.
    const tx = -14, tw = 7.6, end = 18.6, top = 30.8, low = 22.6;
    for (const s of [-1, 1]) k.within({ x: tx, r: s > 0 ? Math.PI : 0 }, () => {
      // Local: -Z is outward, x runs along the gable.
      const a = [-tw, -end], c = [tw, -end], round = rose(k, { wall: 'stone', ring: 'trim', spoke: 'trim' }, a, c, tw, 26, 1.35, { n: 8, w: .35 });
      k.wall('stone', a, c, 0, low, [round], { top: [[2 * tw, low], [tw, top], [0, low]] }); k.wall('stone', [-tw, -HALF + .1], a, 0, low, [slit((end - HALF) / 2, 1.1, 8, 13)]); k.wall('stone', c, [tw, -HALF + .1], 0, low, [slit((end - HALF) / 2, 1.1, 8, 13)]);
      for (const e of [-1, 1]) { const run = (z) => [[e * (tw + .5), low - .5, z], [0, top + .35, z]], [p, q] = run(-end - .4), [p2, q2] = run(-FLAT + 1); k.quad('roof', p, q, q2, p2, [e, 1, 0]); k.quad('trim', p, q, [0, top - .15, -end - .4], [e * (tw + .5), low - 1, -end - .4], [0, 0, -1]); k.wall('stone', ...(e > 0 ? [[tw, -HALF], [tw, -7]] : [[-tw, -7], [-tw, -HALF]]), EAVES, low); }
      const n = near ? 14 : 8, arc = Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI + i / n * Math.PI; return [Math.cos(t) * 5.5, -end + Math.sin(t) * 5.5]; }); arc.slice(1).forEach((q, i) => { const L = Math.hypot(q[0] - arc[i][0], q[1] - arc[i][1]), has = near ? [2, 6, 7, 11].includes(i) : [1, 6].includes(i); k.wall('stone', arc[i], q, 0, 17, has ? [slit(L / 2, .8, 3, 5.6, { arch: undefined }), slit(L / 2, .8, 8.5, 12.5)] : []); });
      k.lathe('trim', 0, -end, [[5.5, 16.4], [5.85, 16.6], [5.85, 17.1], [5.5, 17.1]], n, { from: Math.PI, sweep: Math.PI, crisp: true }); k.lathe('silver', 0, -end, [[5.85, 17.1], [0, 22.4]], n, { from: Math.PI, sweep: Math.PI });
    });

    // ---- Choir: raised half-round end with paired small windows, two round chapels at its shoulders, sacristy behind.
    const R = 10.8, n = near ? 16 : 8, half = (r) => Array.from({ length: n + 1 }, (_, i) => { const t = -Math.PI / 2 + i / n * Math.PI; return [CHOIR + Math.cos(t) * r, Math.sin(t) * r]; }), wallY = 22.3, arc = half(R);
    arc.slice(1).forEach((q, i) => { const L = Math.hypot(q[0] - arc[i][0], q[1] - arc[i][1]); k.wall('stone', arc[i], q, 0, wallY, near ? [slit(L * .3, .55, 18.6, 20.6, { mull: 0 }), slit(L * .7, .55, 18.6, 20.6, { mull: 0 }), ...(i % 3 === 1 ? [slit(L / 2, 1.2, 8, 13)] : [])] : i % 2 ? [slit(L / 2, 1.8, 18.6, 20.6)] : []); });
    k.wall('stone', [CHOIR, -HALF], [CHOIR, -R], 0, EAVES, [], { top: [[HALF - R, wallY + .1], [0, EAVES]] }); k.wall('stone', [CHOIR, R], [CHOIR, HALF], 0, EAVES, [], { top: [[HALF - R, EAVES], [0, wallY + .1]] });
    k.lathe('trim', CHOIR, 0, [[R, 21.6], [R + .4, 21.8], [R + .4, 22.35], [R, 22.35]], n, { from: -Math.PI / 2, sweep: Math.PI, crisp: true }); k.lathe('roof', CHOIR, 0, [[R + .4, 22.35], [FLAT, 30], [0, RIDGE]], n, { from: -Math.PI / 2, sweep: Math.PI, crisp: true });
    for (const s of [-1, 1]) { k.lathe('stone', CHOIR + .6, s * 11.9, [[3.3, 0], [3.3, 14.4]], near ? 14 : 7); k.lathe('silver', CHOIR + .6, s * 11.9, [[3.6, 14.4], [0, 17.6]], near ? 14 : 7); if (near) for (const t of [.2, 1.1]) k.within({ x: CHOIR + .6 + Math.cos(t * s) * 3.33, z: s * 11.9 + Math.sin(t * s) * 3.33, r: t * s + Math.PI / 2 }, () => k.block('glass', [0, 9.6, -.06], [.9, 3.6, .12], { skip: 's' })); }
    const [s0, s1, sz] = [19.5, 35.6, 7.4], hex = [[s0, -sz - 1], [31, -sz - 1], [s1, -4.4], [s1, 2.4], [31, sz - 1], [s0, sz - 1]], ridge = [[s0, 15.6, -1], [28.5, 15.6, -1]];
    hex.slice(1).forEach((q, i) => { const p = hex[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]); wall(p, q, 10.4, (i === 0 || i === 4 ? [2.2, 5.6, 9] : [L / 2]).flatMap((u) => [slit(u, 1.2, 6, 9), slit(u, 1.1, 1.8, 4, { mull: 0 })])); const [A, B] = [offset(hex, .4)[i], offset(hex, .4)[i + 1]]; if (i === 0 || i === 4) k.quad('roof', [A[0], 10.4, A[1]], [B[0], 10.4, B[1]], i ? ridge[0] : ridge[1], i ? ridge[1] : ridge[0], [0, 1, i ? 1 : -1]); else k.poly('roof', [[A[0], 10.4, A[1]], [B[0], 10.4, B[1]], ridge[1]], [1, 1, i === 1 ? -.5 : i === 3 ? .5 : 0]); });
    k.block('stone', [20, 25, 6.2], [1.5, 16, 1.5]); if (near) k.block('trim', [20, 33.1, 6.2], [1.8, .3, 1.8]);
    // Small gabled porches with red doors.
    for (const [x, z, d] of [[-3, HALF, 3.6], [-31, HALF, 2.6]]) { k.within({ x, z: z + d, r: Math.PI }, () => { const g = { u: 1.9, w: 1.7, y0: .02, y1: 3, arch: true, depth: .35, glass: 'door' }; k.wall('stone', [-1.9, 0], [1.9, 0], 0, 3.4, [g], { top: [[3.8, 3.4], [1.9, 5.2], [0, 3.4]] }); k.wall('stone', [1.9, 0], [1.9, d], 0, 3.4); k.wall('stone', [-1.9, d], [-1.9, 0], 0, 3.4); for (const e of [-1, 1]) k.quad('silver', [e * 2.2, 3.1, -.3], [0, 5.35, -.3], [0, 5.35, d], [e * 2.2, 3.1, d], [e, 1, 0]); }); }

    // ---- Tower: rose over the porch, twin tall windows, silver belfry with twin arches, cornice, pediments and spire.
    const cx = -38.5, h = 4.8, S1 = 33.4, B1 = 43.6, C1 = 45, sq = (r, q = cx) => rect(2 * r, 2 * r, q, 0);
    const w0 = [cx - h, h], w1 = [cx - h, -h], front = [rose(k, { wall: 'stone', ring: 'trim', spoke: 'trim' }, w0, w1, h, 13.2, 2.1, { n: 12, w: .7 }), slit(h - 1.4, 1, 21.5, 30), slit(h + 1.4, 1, 21.5, 30), { u: h, w: 2.2, y0: 1.2, y1: 6.2, arch: true, depth: .7, glass: 'door', keepDepth: true }];
    k.wall('stone', w0, w1, 0, S1, front); if (near) { k.archivolt('trim', w0, w1, h, 13.2, 3.1, .5, .3, { steps: 12 }); k.surround('trim', w0, w1, front.slice(1, 3), .25, .15, { jambs: true }); }
    for (const [a, c] of [[[cx - h, -h], [cx + h, -h]], [[cx + h, h], [cx - h, h]]]) { const list = [slit(h - 1.4, 1, 22.5, 30), slit(h + 1.4, 1, 22.5, 30), slit(h, 1.1, 4, 7.4)]; k.wall('stone', a, c, 0, S1, list); if (near) k.surround('trim', a, c, list, .25, .15, { jambs: true }); } k.wall('stone', [cx + h, -h], [cx + h, h], EAVES, S1);
    // Corner buttresses with sloping offsets and a corbelled gallery below the windows.
    for (const sz2 of [-1, 1]) for (const [dx, dz, hh, by] of [[-h - .5, h - .8, 19.5, 1.1], [-h + .8, h + .5, 19.5, 1.1]]) { const x = cx + dx, z = sz2 * dz, wx = dx < -h ? 1 : 1.6, wz = dx < -h ? 1.6 : 1; k.block('stone', [x, 7, z], [wx * 1.5, 14, wz * (dx < -h ? 1 : 1.5)], { skip: 'b', cap: 'trim' }); k.block('stone', [x, 14 + (hh - 14) / 2, z], [wx, hh - 14, wz], { skip: 'b', cap: 'trim' }); }
    k.band('trim', sq(h), 20, 20.7, .6, { under: true }); if (near) for (const s of [-1, 1]) { k.block('trim', [cx - h - .45, 21.1, s * 3.6], [.9, .9, 2.6], { skip: 'eb' }); k.block('trim', [cx - 3.6, 21.1, s * (h + .45)], [2.6, .9, .9], { skip: s > 0 ? 'nb' : 'sb' }); }
    k.band('trim', sq(h), S1 - .7, S1, .35, { under: true, lid: true });
    const twin = [slit(h - .3 - 1.55, 1.9, 34.6, 41.2, { glass: 'louvre', mull: 0, depth: 1.1, keepDepth: true }), slit(h - .3 + 1.55, 1.9, 34.6, 41.2, { glass: 'louvre', mull: 0, depth: 1.1, keepDepth: true })];
    k.walls('silver', sq(h - .3), S1, B1, () => twin); if (near) { const r = sq(h - .3); r.forEach((p, i) => { const q = r[(i + 1) % 4]; for (const o of twin) k.archivolt('silver', p, q, o.u, o.y1 - .95, .95, .3, .22, { steps: 8 }); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { for (const u of [.45, 4.5, 8.55]) { k.block('silver', [u, 37.4, -.2], [u === 4.5 ? .8 : .9, 6.2, .4], { skip: 'sb' }); k.block('silver', [u, 40.35, -.3], [1.15, .5, .6], { skip: 's' }); } }); }); }
    k.band('silver', sq(h - .3), 42, 42.5, .3, { under: true }); k.band('silver', sq(h - .3), B1, C1 - .5, .55, { under: true }); k.band('silver', sq(h - .3), C1 - .5, C1, 1, { under: true, lid: true });
    if (near) for (let q = 0; q < 4; q++) k.within({ x: cx, r: q * Math.PI / 2 }, () => { for (let i = -4; i <= 4; i++) k.block('silver', [i * 1.12, 43.9, -h - .5], [.4, .6, .7], { skip: 's' }); });
    // Four pediments with a disc, corner pinnacles, and the octagonal spire with its ring of gablets.
    for (let q = 0; q < 4; q++) k.within({ x: cx, r: q * Math.PI / 2 }, () => { const z = -h - .2; k.poly('silver', [[-3.6, C1, z], [3.6, C1, z], [0, 48.3, z]], [0, 0, -1]); for (const e of [-1, 1]) k.quad('silver', [e * 3.6, C1, z], [0, 48.3, z], [0, 48.3, -1.5], [e * 3.6, C1, -1.5], [e, 1, 0]); if (near) { const P = (r, t, d) => [Math.cos(t) * r, 46.3 + Math.sin(t) * r, z - d]; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, b = (i + 1) / 10 * Math.PI * 2; k.quad('trim', P(.55, a, .12), P(.8, a, .12), P(.8, b, .12), P(.55, b, .12), [0, 0, -1]); } } k.spire('silver', rect(1.2, 1.2, 4.1, -4.1), C1, 48.6); });
    const oct = (r, y0, m, y1, r2) => { k.lathe(m, cx, 0, [[r, y0], [r2, y1]], 8, { from: Math.PI / 8, facet: true, crisp: true }); };
    oct(3.7, C1, 'silver', 50.2, 3.3); k.lathe('silver', cx, 0, [[3.3, 50.2], [3.6, 50.4], [3.6, 50.7], [2.8, 50.7]], 8, { from: Math.PI / 8, facet: true, crisp: true }); oct(2.8, 50.7, 'silver', 64, .22); gablets('silver', cx, 0, 2.9, 50.7, 1.3, 3.3, near ? 8 : 4, 0); if (near) gablets('silver', cx, 0, 1.25, 58.2, .6, 1.8, 4, 0);
    const cross = (x, z, y0, y1, r, ball) => { k.lathe('silver', x, z, [[.02, y0 - ball], [ball, y0], [0, y0 + ball]], near ? 8 : 4); k.block('silver', [x, (y0 + y1) / 2, z], [r, y1 - y0, r], { skip: '' }); k.block('silver', [x, y0 + (y1 - y0) * .68, z], [r, r, (y1 - y0) * .5], { skip: '' }); }; cross(cx, 0, 64.2, SPEC.height, .16, .4);

    // ---- Round corner turrets: stone shaft, balustrade on corbels, open silver lantern, slim spire. Domed stair turrets between.
    for (const s of [-1, 1]) { const x = -38, z = s * 12, N = near ? 14 : 7, r = 2.75;
      const ring = circle(r, N, x, z); k.walls('stone', ring, 0, 27, (i, L) => (i % (near ? 4 : 3) === 1 ? [slit(L / 2, .7, 22, 25.4, { mull: 0 }), slit(L / 2, .7, 14, 17.6, { mull: 0 }), slit(L / 2, .7, 5, 9, { mull: 0 })] : []));
      if (near) for (const y of [11.5, 19.6]) k.band('trim', ring, y, y + .5, .16);
      k.lathe('trim', x, z, [[r, 26], [3.3, 27.4], [3.3, 28.1]], N, { crisp: true }); k.flat('trim', circle(3.3, N, x, z), 28.1); if (near) for (let i = 0; i < 24; i++) { const t = i / 24 * Math.PI * 2; k.block('trim', [x + Math.cos(t) * 3.08, 28.65, z + Math.sin(t) * 3.08], [.2, 1.1, .2], { r: t, skip: 'bt' }); } k.lathe('trim', x, z, [[2.9, near ? 29.2 : 28.1], [3.3, near ? 29.2 : 28.1], [3.3, 29.6], [2.9, 29.6], [2.9, near ? 29.2 : 28.1]], N, { crisp: true });
      k.lathe('louvre', x, z, [[1.05, 28.1], [1.05, 34.2]], 6); for (let i = 0; i < 8; i++) { const t = (i + .5) / 8 * Math.PI * 2; k.block('silver', [x + Math.cos(t) * 1.75, 31.1, z + Math.sin(t) * 1.75], [near ? .42 : .6, 6, .42], { r: t + Math.PI / 2, skip: 'bt' }); }
      const O = (list) => k.lathe('silver', x, z, list, 8, { from: Math.PI / 8, facet: true, crisp: true }); O([[1.5, 33.6], [2.1, 33.6], [2.1, 34.5], [2.5, 34.7], [2.5, 35.3], [1.95, 35.3], [.16, 45.2]]); gablets('silver', x, z, 1.95, 35.3, 1, 2.6, near ? 8 : 4, 0); cross(x, z, 45.3, 47, .1, .24);
      const X = -34.6, Z = s * 6.6, m = near ? 12 : 6; k.lathe('stone', X, Z, [[2.1, 0], [2.1, 27.2]], m); k.lathe('trim', X, Z, [[2.1, 26.6], [2.4, 26.9], [2.4, 27.4], [2.15, 27.4]], m, { crisp: true }); k.dome('silver', X, Z, 2.2, 27.4, 2.6, m, near ? 4 : 2); if (near) k.lathe('silver', X, Z, [[.35, 29.8], [.3, 30.5], [0, 31]], 6); }

    // ---- Porch: half-round, on columns, with a balustrade and a statue over the entrance; broad steps.
    const px = cx - h, pr = 4.6, bow = (r, d) => { const list = []; const m = near ? 12 : 6; for (let i = 0; i <= m; i++) { const t = Math.PI / 2 + i / m * Math.PI; list.push([px + Math.cos(t) * d, Math.sin(t) * r]); } return list; }, ring = bow(pr, 4.4);
    k.prism('base', bow(pr + .5, 5), 0, 1.2, { skip: [] }); if (near) for (const [r, d, y] of [[pr + 1, 5.5, .8], [pr + 1.5, 6, .4]]) k.prism('base', bow(r, d), 0, y);
    for (const i of near ? [0, 2, 4, 5, 7, 8, 10, 12] : [1, 2, 4, 5]) { const p = bow(pr - .5, 3.9)[i]; k.column('trim', p[0] + (i === 0 || i === 12 ? -.5 : 0), p[1], .42, 1.2, 6.6, { seg: 10, keep: true }); }
    k.prism('trim', ring, 6.6, 8, { bottom: true }); k.band('trim', ring, 7.6, 8, .4, { under: true, lid: true }); const rail = bow(pr - .25, 4.15); rail.slice(1).forEach((q, i) => { const p = rail[i]; k.quad('trim', [p[0], 8, p[1]], [q[0], 8, q[1]], [q[0], 9, q[1]], [p[0], 9, p[1]], [p[0] + q[0] - 2 * px, 0, p[1] + q[1]]); k.quad('trim', [p[0], 8, p[1]], [q[0], 8, q[1]], [q[0], 9, q[1]], [p[0], 9, p[1]], [-(p[0] + q[0] - 2 * px), 0, -(p[1] + q[1])]); }); if (near) { k.block('trim', [px - 3.6, 8.5, 0], [1.1, 1, 1.1]); k.lathe('trim', px - 3.6, 0, [[.5, 9], [.42, 10.2], [.45, 11], [.16, 11.4], [.22, 11.7], [0, 12]], 8); }
  });
  return k.finish();
}
