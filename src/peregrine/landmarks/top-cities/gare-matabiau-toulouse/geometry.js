import { masonry, rect, circle, bays, offset } from './gare-matabiau-toulouse-parts.js';
import { SPEC, PALETTES } from './config.js';

const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
const MID = 2.1, W0 = -53.2, W1 = -40.6, E0 = 45, E1 = 58, FRONT = -11.8, TIP = -28, REAR = 14, CORNICE = 16.4, ROOF = 17.2;
/** Convex section shared by the three square domes: [inset share, height share]. */
const SECTION = { near: [[0, 0], [.02, .16], [.07, .33], [.16, .5], [.29, .66], [.47, .8], [.71, .92], [1, 1]], far: [[0, 0], [.07, .33], [.29, .66], [1, 1]] };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', zinc: 'shed', door: 'iron', void: 'iron', arms: 'stone', armsRed: 'stone', gold: 'stone' } }), { near } = k;
  const ARMS = ['arms', 'armsRed', 'gold'];
  let count = 0;
  /** A coat of arms on the wall face through (x, z), facing local north turned by r. */
  const shield = (x, y, z, r = 0) => k.within({ x, z, r }, () => {
    if (!near) return; const mat = ARMS[count++ % 3], f = .54, s = [[-.55, .75], [.55, .75], [.55, -.2], [0, -.85], [-.55, -.2]].map(([a, b]) => [a * (near ? .74 : 1.25), y + b * (near ? .74 : 1.25)]);
    if (near) { const o = [[-.75, 1.15], [.75, 1.15], [1.05, .3], [.8, -.8], [0, -1.35], [-.8, -.8], [-1.05, .3]].map(([a, b]) => [a, y + b]); k.poly('trim', o.map(([a, b]) => [a, b, -.28]), [0, 0, -1]); o.forEach((p, i) => { const q = o[(i + 1) % o.length]; k.quad('trim', [p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], -.28], [p[0], p[1], -.28], [p[0] + q[0], p[1] + q[1] - 2 * y, 0]); }); }
    k.poly(mat, s.map(([a, b]) => [a, b, -f]), [0, 0, -1]); s.forEach((p, i) => { const q = s[(i + 1) % s.length]; k.quad(mat, [p[0], p[1], near ? -.28 : 0], [q[0], q[1], near ? -.28 : 0], [q[0], q[1], -f], [p[0], p[1], -f], [p[0] + q[0], p[1] + q[1] - 2 * y, 0]); });
  });
  const arch = (u, w, o = {}) => ({ u, w, y0: 0, y1: 10.5, arch: .75, depth: .7, side: 'trim', mull: 2, bar: .06, steps: near ? 6 : 3, ...o });
  const pane = (u, w = 1.05, y0 = 13, y1 = 15.8) => ({ u, w, y0, y1, depth: .35, side: 'trim', mull: w > .9 ? 1 : 0, bar: .05 });
  const cornice = (x0, x1, z, y0 = CORNICE, y1 = ROOF, by = .75) => { k.block('trim', [(x0 + x1) / 2, (y0 + y1) / 2, z - by / 2], [x1 - x0, y1 - y0, by], { skip: 's' }); if (near) for (let i = 0, n = Math.round((x1 - x0) / 1.3); i < n; i++) k.block('trim', [x0 + (i + .5) * (x1 - x0) / n, y0 - .17, z - .25], [.4, .34, .5], { skip: 'st' }); };
  /** Square dome: convex slate sides, a stone lip, a low zinc cap and a finial. */
  const imperial = (cx, cz, a, b, a1, b1, y0, y1) => {
    const S = SECTION[detail], ring = (s) => rect(2 * (a + (a1 - a) * s), 2 * (b + (b1 - b) * s), cx, cz);
    S.slice(1).forEach((p, i) => k.loft('slate', ring(S[i][0]), y0 + (y1 - y0) * S[i][1], ring(p[0]), y0 + (y1 - y0) * p[1]));
    const top = rect(2 * a1, 2 * b1, cx, cz); k.band('trim', top, y1 - .1, y1 + .4, .35, { under: true }); k.loft('slate', offset(top, .05), y1 + .4, offset(top, -.3), y1 + 1.05); k.band('slate', offset(top, -.3), y1 + 1.05, y1 + 1.3, .25, { under: true }); k.spire('slate', offset(top, -.1), y1 + 1.3, y1 + 1.75); k.lathe('iron', cx, cz, [[.28, y1 + 1.5], [.3, y1 + 1.9], [.07, y1 + 2.2], [0, y1 + 3]], near ? 6 : 4);
  };
  /** Stone dormer with a round head, on a slate face looking north in the local frame. */
  const dormer = (x, z, r, y, w = 1.3, h = 2.1, d = 1.6) => k.within({ x, z, r }, () => {
    const c = near ? 5 : 3, hw = w / 2 + .32, H = Array.from({ length: c + 1 }, (_, i) => { const t = i / c * Math.PI; return [Math.cos(t) * hw, y + h - hw * .45 + Math.sin(t) * hw * .8]; }), out = [[-hw, y], [hw, y], ...H];
    k.poly('trim', out.map(([a, b]) => [a, b, 0]), [0, 0, -1]); out.slice(1).forEach((p, i) => { const q = out[(i + 2) % out.length]; k.quad('trim', [p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], d], [p[0], p[1], d], [p[0] + q[0], p[1] + q[1] - 2 * y - h, 0]); });
    const s = near ? .26 : .56, g = [[-w / 2, y + .3], [w / 2, y + .3], [w / 2, y + h - .7], [w * .3, y + h - .3], [-w * .3, y + h - .3], [-w / 2, y + h - .7]]; k.poly('glass', g.map(([a, b]) => [a, b, -s]), [0, 0, -1]); g.forEach((p, i) => { const q = g[(i + 1) % g.length]; k.quad('trim', [p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], -s], [p[0], p[1], -s], [p[0] + q[0], p[1] + q[1] - 2 * y - h, 0]); });
  });

  // X runs along the front towards the north, -Z faces the canal, +Z the tracks.
  k.within({ r: -101 * Math.PI / 180 }, () => {
    // ---- Main front: six arched bays, the clock pavilion, six arched bays.
    const C0 = MID - 8.9, C1 = MID + 8.9, CZ = FRONT - .7;
    for (const [x0, x1] of [[W1, C0], [C1, E0]]) {
      const len = x1 - x0, step = len / 6, us = bays(6, 0, len, {}).map((o) => o.u);
      k.wall('stone', [x0, FRONT], [x1, FRONT], 0, CORNICE, [...us.map((u) => arch(u, 3.45)), ...us.flatMap((u) => [pane(u - .95), pane(u + .95)])]);
      cornice(x0, x1, FRONT); if (near) { k.block('trim', [x0 + len / 2, 11.95, FRONT - .16], [len, .45, .32], { skip: 's' }); for (const u of us) for (const y of [4.6, 7.9]) k.block('iron', [x0 + u, y, FRONT + .4], [3.4, .34, .3], { skip: 'sew' }); }
      for (let i = 0; i < 6; i++) { if (i) shield(x0 + i * step, 14.4, FRONT); if (near) k.block('trim', [x0 + us[i], 10.8, FRONT - .15], [.8, 1, .3], { skip: 's' }); }
      const M = box(x0, x1, FRONT + .1, -2.6), m = offset(M, -.95); k.loft('slate', M, ROOF, m, 20.1); k.band('trim', m, 20.1, 20.35, .12, {}); k.spire('zinc', m, 20.35, 20.7);
      for (const u of us) dormer(x0 + u, FRONT - .05, 0, ROOF + .15);
    }
    k.wall('stone', [C0, CZ], [C1, CZ], 0, CORNICE, [-4.5, 0, 4.5].flatMap((d) => [arch(8.9 + d, 3.1), pane(8.9 + d - .85), pane(8.9 + d + .85)])); cornice(C0 - .3, C1 + .3, CZ);
    for (const [x, s] of [[C0, -1], [C1, 1]]) k.quad('stone', [x, 0, CZ], [x, 0, FRONT], [x, CORNICE, FRONT], [x, CORNICE, CZ], [s, 0, 0]);
    for (const s of [-1, 1]) shield(MID + s * 7.4, 14.4, CZ); if (near) { k.block('trim', [MID, 11.95, CZ - .16], [17.8, .45, .32], { skip: 's' }); for (const d of [-4.5, 0, 4.5]) for (const y of [4.6, 7.9]) k.block('iron', [MID + d, y, CZ + .4], [3.05, .34, .3], { skip: 'sew' }); for (const d of [-6.7, -2.25, 2.25, 6.7]) k.block('trim', [MID + d, 6.1, CZ - .15], [.8, 11.3, .3], { skip: 'st' }); }
    // Segmental gable, the clock in its own arched frame, the dome behind.
    const n = near ? 8 : 4, R = (8.9 * 8.9 + 3.9 * 3.9) / 7.8, arc = (r, x) => ROOF + 3.9 - R + Math.sqrt(Math.max(0, r * r - x * x)), xs = Array.from({ length: 2 * n + 1 }, (_, i) => -8.9 + i * 8.9 / n);
    xs.slice(1).forEach((x, i) => { const p = xs[i], mid = (x + p) / 2, z = CZ + .1, f = z - .6, a = arc(R, p), b = arc(R, x), T = .75; k.quad('stone', [MID + p, ROOF, z], [MID + x, ROOF, z], [MID + x, b, z], [MID + p, a, z], [0, 0, -1]); k.quad('trim', [MID + p, a, f], [MID + x, b, f], [MID + x, b, -9.4], [MID + p, a, -9.4], [mid, R, 0]); if (Math.abs(mid) < 2.4) return; const la = Math.max(ROOF, a - T), lb = Math.max(ROOF, b - T); k.quad('trim', [MID + p, la, f], [MID + x, lb, f], [MID + x, b, f], [MID + p, a, f], [0, 0, -1]); if (la > ROOF || lb > ROOF) k.quad('trim', [MID + p, la, f], [MID + x, lb, f], [MID + x, lb, z], [MID + p, la, z], [-mid, -R, 0]); });
    if (near) for (const s of [-1, 1]) { k.boss('trim', MID + s * 4.2, 18.6, CZ + .1, 1.3, .9, .35, .4, 8); k.boss('trim', MID + s * 6.2, 17.95, CZ + .1, .9, .45, .28, .2, 7); }
    const head = [[-2.5, ROOF], [2.5, ROOF], ...Array.from({ length: near ? 9 : 5 }, (_, i, A = near ? 8 : 4) => [2.5 * Math.cos(i / A * Math.PI), 22.3 + 1.7 * Math.sin(i / A * Math.PI)])], hz = CZ - .75;
    k.poly('trim', head.map(([a, b]) => [MID + a, b, hz]), [0, 0, -1]); head.slice(1).forEach((p, i) => { const q = head[(i + 2) % head.length]; k.quad('trim', [MID + p[0], p[1], hz], [MID + q[0], q[1], hz], [MID + q[0], q[1], -8.5], [MID + p[0], p[1], -8.5], [p[0] + q[0], p[1] + q[1] - 41, 0]); });
    const disc = (mat, r, d) => { const c = circle(r, near ? 24 : 12), e = hz - d; k.poly(mat, c.map(([a, b]) => [MID + a, 19.95 + b, e]), [0, 0, -1]); c.forEach((p, i) => { const q = c[(i + 1) % c.length]; k.quad(mat, [MID + p[0], 19.95 + p[1], hz], [MID + q[0], 19.95 + q[1], hz], [MID + q[0], 19.95 + q[1], e], [MID + p[0], 19.95 + p[1], e], [p[0], p[1], 0]); }); };
    if (near) { disc('iron', 1.75, .28); disc('clock', 1.5, .56); } else { const I = circle(1.35, 12), O = circle(1.8, 12), e = hz - .6; k.poly('clock', I.map(([a, b]) => [MID + a, 19.95 + b, e]), [0, 0, -1]); O.forEach(([a, b], j) => { const [c, d] = O[(j + 1) % 12], [g, h] = I[(j + 1) % 12], [m, n] = I[j]; k.quad('iron', [MID + a, 19.95 + b, e], [MID + c, 19.95 + d, e], [MID + g, 19.95 + h, e], [MID + m, 19.95 + n, e], [0, 0, -1]); k.quad('iron', [MID + a, 19.95 + b, e], [MID + c, 19.95 + d, e], [MID + c, 19.95 + d, hz], [MID + a, 19.95 + b, hz], [a, b, 0]); }); }
    if (near) { k.block('iron', [MID, 20.5, hz - .66], [.14, 1.1, .2], { skip: 's' }); k.block('iron', [MID - .4, 19.95, hz - .66], [.85, .14, .2], { skip: 's' }); }
    imperial(MID, -7.2, 8.7, 4.8, 5.5, 2.2, ROOF, 24.2);

    // ---- End pavilions: one tall arch, three windows between shields, a dome with stone dormers.
    for (const [x0, x1, outer] of [[W0, W1, -1], [E0, E1, 1]]) {
      const P = box(x0, x1, TIP, -17), cx = (x0 + x1) / 2, cz = (TIP - 17) / 2, H = 17.3;
      const face = (len) => [arch(len / 2, 4.6, { mull: 3 }), ...[-1.75, 0, 1.75].map((d) => pane(len / 2 + d, 1.15))];
      k.walls('stone', P, 0, H, (i, len) => (i === 2 ? [] : (i === 1 && outer > 0) || (i === 3 && outer < 0) ? face(len).slice(near ? 0 : 1) : face(len)));
      k.band('trim', P, H, H + .9, .85, { under: true }); if (near) { k.band('trim', P, 11.75, 12.2, .32); k.band('trim', P, 0, .9, .28); }
      const sides = [[cx, TIP, 0, 6.3], [x1, cz, Math.PI / 2, 5.5], [x0, cz, -Math.PI / 2, 5.5]];
      for (const [x, z, r, half] of sides) { for (const s of [-1, 1]) k.within({ x, z, r }, () => shield(s * (half - 1.65), 14.4, 0)); if (near) k.within({ x, z, r }, () => { for (const y of [4.6, 7.9]) k.block('iron', [0, y, .4], [4.5, .34, .3], { skip: 'sew' }); for (let i = 0, m = Math.round(half * 1.5); i < m; i++) k.block('trim', [-half + (i + .5) * 2 * half / m, H - .18, -.25], [.42, .36, .5], { skip: 'st' }); for (const s of [-1, 1]) k.block('trim', [s * (half - .5), 18.65, .1], [1, .95, .7]); }); }
      const D = offset(P, -.35); k.flat('trim', P, H + .9);
      imperial(cx, cz, (D[1][0] - D[0][0]) / 2, (D[2][1] - D[1][1]) / 2, 3.1, 2.4, H + .9, 24.4);
      for (const [x, z, r] of sides) dormer(x - Math.sin(r) * .3, z + Math.cos(r) * .3, r, 18.2, 1.5, 3.4, 3); dormer(cx, -17.3, Math.PI, 18.2, 1.5, 3.4, 3);
      // Stretch of the wing between pavilion and front, seen from the forecourt.
      const xi = outer < 0 ? x1 : x0, a = outer < 0 ? [xi, -17] : [xi, FRONT], b = outer < 0 ? [xi, FRONT] : [xi, -17];
      k.wall('stone', a, b, 0, CORNICE, [arch(2.6, 2.6, { mull: 1 }), pane(1.75), pane(3.45)]); k.within({ x: xi, z: (FRONT - 17) / 2, r: outer < 0 ? Math.PI / 2 : -Math.PI / 2 }, () => cornice(-2.6, 2.6, 0));
      k.flat('zinc', box(x0, x1, -17, FRONT), ROOF);
    }

    // ---- Body towards the tracks: brick with stone dressings, slate mansard, flat zinc.
    const SX = -58.5, WALL = 12.4, brick = (len, m) => { const l = []; for (let i = 0; i < m; i++) { const u = (i + .5) * len / m; l.push({ u, w: 2.2, y0: 0, y1: 4.6, arch: .8, depth: .5, glass: 'door', side: 'trim', mull: 1 }, { ...pane(u, 1.4, 8.7, 11.2), arch: .25, steps: 2 }); } return l; };
    const rear = [[E1, REAR], [SX, REAR]], south = [[SX, REAR], [SX, 4]], notch = [[W0, 4], [W0, -17]];
    k.wall('brick', ...rear, 0, WALL, brick(E1 - SX, 22)); k.wall('brick', ...south, 0, WALL, brick(10, 2)); k.wall('brick', [SX, 4], [W0, 4], 0, WALL); k.wall('brick', ...notch, 0, WALL, brick(21, 4).filter((o) => o.y0 > 5));
    if (near) { k.surround('trim', ...rear, brick(E1 - SX, 22), .3, .26); k.surround('trim', ...south, brick(10, 2), .3, .26); k.surround('trim', ...notch, brick(21, 4).filter((o) => o.y0 > 5), .3, .26); k.block('trim', [(E1 + SX) / 2, 6.9, REAR + .15], [E1 - SX, .5, .3], { skip: 'n' }); for (const [x, z] of [[SX, REAR], [SX, 4], [W0, -16.4]]) k.block('trim', [x + .35, WALL / 2, z - (z > 10 ? .35 : -.35)], [1.24, WALL, 1.24], { skip: 'bt' }); }
    // Cornice and mansard follow the same broken outline, drawn as an open run.
    const run = [[E1, REAR], [SX, REAR], [SX, 4], [W0, 4], [W0, -17]], inn = [[E1, REAR - 1.7], [SX + 1.7, REAR - 1.7], [SX + 1.7, 5.7], [W0 + 1.7, 5.7], [W0 + 1.7, -17]], out = [[E1, REAR + .55], [SX - .55, REAR + .55], [SX - .55, 3.45], [W0 - .55, 3.45], [W0 - .55, -17]];
    run.slice(1).forEach((q, i) => { const p = run[i], o = out[i], o2 = out[i + 1], v = inn[i], v2 = inn[i + 1], h = [-(p[1] - q[1]), 0, p[0] - q[0]], hint = [h[0], 0, h[2]]; const Y = WALL + .7; k.quad('trim', [o[0], WALL, o[1]], [o2[0], WALL, o2[1]], [o2[0], Y, o2[1]], [o[0], Y, o[1]], hint); k.quad('trim', [o[0], Y, o[1]], [o2[0], Y, o2[1]], [q[0], Y, q[1]], [p[0], Y, p[1]], [0, 1, 0]); k.quad('trim', [o[0], WALL, o[1]], [o2[0], WALL, o2[1]], [q[0], WALL, q[1]], [p[0], WALL, p[1]], [0, -1, 0]); k.quad('slate', [p[0], Y, p[1]], [q[0], Y, q[1]], [v2[0], ROOF, v2[1]], [v[0], ROOF, v[1]], [hint[0], 30, hint[2]]); });
    for (let i = 0; i < 22; i++) dormer(E1 - (i + .5) * (E1 - SX) / 22, REAR - .2, Math.PI, WALL + .8, 1.15, 2.3, 1.7); for (const z of [6.5, 11.5]) dormer(SX + .2, z, -Math.PI / 2, WALL + .8, 1.15, 2.3, 1.7); for (const z of [-14, -8.8, -3.6, 1.6]) dormer(W0 + .2, z, -Math.PI / 2, WALL + .8, 1.15, 2.3, 1.7);
    k.flat('zinc', [[W0 + 1.7, FRONT], [E1, FRONT], [E1, REAR - 1.7], [SX + 1.7, REAR - 1.7], [SX + 1.7, 5.7], [W0 + 1.7, 5.7]], ROOF);
    k.wall('stone', [E1, -17], [E1, FRONT], 0, ROOF); k.wall('stone', [E1, FRONT], [E1, REAR], 0, WALL + .7, []); k.poly('slate', [[E1, WALL + .7, FRONT], [E1, WALL + .7, REAR], [E1, ROOF, REAR - 1.7], [E1, ROOF, FRONT]], [1, 0, 0]);
    for (let i = 0; i < 6; i++) k.within({ x: -35 + i * 15, z: 1.8 }, () => { k.block('zinc', [0, ROOF + .55, 0], [4.4, 1.1, 5.4], { cap: 'roofGlass' }); });
    k.block('zinc', [-44, 19.7, -6.4], [6.4, 5, 5.2]); for (const [x, z] of [[-55.5, 9], [54.5, 6], [22, 9]]) k.block('brick', [x, 18.5, z], [1.1, 2.8, 2]);
    // Glazed canopy along the front, on iron posts.
    const K0 = W1 + 1.4, K1 = E0 - 1.4, KZ = -16.7; for (const s of [1, -1]) k.quad('roofGlass', [K0, 4.35, FRONT - .7], [K1, 4.35, FRONT - .7], [K1, 4.75, KZ], [K0, 4.75, KZ], [0, s, .1 * s]);
    k.block('iron', [(K0 + K1) / 2, 4.65, KZ - .1], [K1 - K0, .5, .2], { skip: '' }); for (let i = 0; i <= (near ? 16 : 8); i++) { const x = K0 + .2 + i * (K1 - K0 - .4) / (near ? 16 : 8); k.block('iron', [x, 4.4, (KZ + FRONT) / 2 - .1], [near ? .16 : .3, .3, 4.6], { skip: '' }); k.block('iron', [x, 2.2, KZ + .7], [near ? .2 : .34, 4.4, near ? .2 : .34], { skip: 'bt' }); }
    // Low brick building against the south wing.
    const L = box(-59, W0, -27, 3.4); k.walls('brick', L, 0, 3.6, (i, len) => (i === 3 ? bays(5, 2, len - 2, { w: 3, y0: 1.2, y1: 2.9, depth: .3 }) : i === 0 ? [{ u: len / 2, w: 3, y0: 0, y1: 2.8, depth: .3, glass: 'door' }] : [])); k.band('trim', L, 3.6, 4.1, .3, { under: true, lid: true });

    // ---- North annex round its court.
    const A = box(E1 + .7, 106.5, -21.5, REAR), court = box(65, 96, -11, 1), eave = 7, up = offset(A, -1.6), hole = [[...court].reverse()];
    k.walls('stone', A, 0, eave, (i, len) => (i === 2 || i === 3 ? [] : bays(i ? 7 : 9, 1.2, len - 1.2, { w: 2.7, y0: 0, y1: 5.4, arch: true, depth: .5, glass: 'door', side: 'trim', mull: 1 }))); k.band('trim', A, eave, eave + .7, .5, { under: true });
    k.loft('slate', A, eave + .7, up, 11); k.flat('zinc', up, 11, true, hole); k.walls('stone', hole[0], 4.9, 11, (i, len) => bays(Math.round(len / 3.6), .5, len - .5, { w: 1.4, y0: 7.4, y1: 9.6, depth: .3 }), { keep: true }); k.flat('zinc', court, 4.9);
    for (let i = 0; i < 9; i++) dormer(E1 + 1.9 + (i + .5) * 45.4 / 9, -21.3, 0, eave + .8, 1.15, 2.3, 1.6); for (let i = 0; i < 7; i++) dormer(106.3, -20.3 + (i + .5) * 33 / 7, Math.PI / 2, eave + .8, 1.15, 2.3, 1.6);
    k.within({ x: 80, z: -15.8 }, () => k.roof('zinc', 9.5, 7.6, 11, 1.5, { hip: 3.5 })); k.within({ x: 76.5, z: 7.4 }, () => k.roof('zinc', 32, 8.8, 11, 2, { hip: 4.4 })); k.prism('stone', box(93.3, 104.5, 2, 10), 11, 15.1, { cap: 'zinc' });
    if (near) for (const x of [75, 80.5, 86]) k.block('zinc', [x, 6.1, -5], [3.2, 2.4, 7]);

    // ---- Two gabled train sheds, open below and at both ends.
    const slope = [[14.2, 8], [25, 12], [35.2, 8], [47.2, 12], [61, 7.3]], on = (z) => { const i = Math.max(1, slope.findIndex((p) => p[0] >= z)), [a, b] = [slope[i - 1], slope[i]]; return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]); }, X0 = -53, XA = 106.5, XB = 57.2;
    const strip = (mat, x0, x1, z0, z1) => { const g = (on(z1) - on(z0)) / (z1 - z0); for (const [s, d] of [[1, 0], [-1, .4]]) k.quad(s < 0 && mat === 'shed' ? 'iron' : mat, [x0, on(z0) - d, z0], [x1, on(z0) - d, z0], [x1, on(z1) - d, z1], [x0, on(z1) - d, z1], [0, s, -g * s]); };
    for (const [z0, r, z1, g0, g1, x1, gx] of [[14.2, 25, 35.2, 20.4, 28.8, XA, 100.5], [35.2, 47.2, 61, 42.6, 51.4, XB, 49]]) {
      strip('shed', X0, x1, z0, g0); strip('shed', X0, x1, g1, z1); for (const [a, b] of [[g0, r], [r, g1]]) { strip('shed', X0, -43.5, a, b); strip('roofGlass', -43.5, gx, a, b); strip('shed', gx, x1, a, b); }
      for (const [x, s] of [[X0, -1], [x1, 1]]) for (const [a, b] of [[z0, r], [r, z1]]) k.quad('iron', [x, on(a), a], [x, on(b), b], [x, on(b) - .4, b], [x, on(a) - .4, a], [s, 0, 0]);
      const m = Math.round((x1 - X0) / (near ? 10 : 20)); for (let i = 0; i <= m; i++) { const x = X0 + .5 + i * (x1 - X0 - 1) / m, zc = (z0 + z1) / 2; k.block('iron', [x, 7.1, zc], [near ? .3 : .5, near ? .35 : .5, z1 - z0], { skip: '' }); for (const f of near ? [-.5, -.25, 0, .25, .5] : [0]) { const z = r + f * (z1 - z0) * .8, h = on(z) - .4 - 7.25; if (h > .2) k.block('iron', [x, 7.25 + h / 2, z], [.22, h, .22], { skip: 'bt' }); } for (const z of z0 < 20 && x > XB ? [34.6] : z0 < 20 ? [] : [35.2, 60.4]) k.block('iron', [x, 3.6, z], [near ? .4 : .55, 7.2, near ? .4 : .55], { skip: 'bt' }); }
    }
    k.quad('iron', [X0, 6.9, 61], [XB, 6.9, 61], [XB, 7.3, 61], [X0, 7.3, 61], [0, 0, 1]); k.quad('iron', [XB, 7.6, 35.2], [XA, 7.6, 35.2], [XA, 8, 35.2], [XB, 8, 35.2], [0, 0, 1]);
  });
  return k.finish();
}
