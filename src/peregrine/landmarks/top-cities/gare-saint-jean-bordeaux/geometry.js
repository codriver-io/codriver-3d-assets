import { masonry, rect, circle, bays, offset } from './gare-saint-jean-bordeaux-parts.js';
import { SPEC, PALETTES } from './config.js';

const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
/** Measured section of the train shed, [z, height], from the building side to the open tracks. */
const SHED = [[26, 14.8], [28.5, 17], [34, 19.8], [40, 22.3], [46, 24.2], [56, 25.6], [66, 24.2], [71, 21.8], [76, 19.4], [79.5, 16.6], [81.6, 13.4], [82.6, 11.6]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', zinc: 'shed', iron: 'void', white: 'stone' } }), { near } = k;
  /** Distant clock: a pale dial and its dark rim in one plane, on a drum that stands clear of the wall. */
  const dial = (y, r0, r1, z, back) => { const I = circle(r0, 12), O = circle(r1, 12); k.poly('white', I.map(([a, b]) => [a, y + b, z]), [0, 0, -1]); O.forEach(([a, b], j) => { const [c, d] = O[(j + 1) % 12], [e, f] = I[(j + 1) % 12], [g, h] = I[j]; k.quad('iron', [a, y + b, z], [c, y + d, z], [e, y + f, z], [g, y + h, z], [0, 0, -1]); k.quad('iron', [a, y + b, z], [c, y + d, z], [c, y + d, back], [a, y + b, back], [a, b, 0]); }); };
  const win = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, depth: .35, side: 'trim', ...o });

  // X runs along the front towards the north, -Z faces the city, +Z the tracks.
  k.within({ r: -75 * Math.PI / 180 }, () => {
    // ---- Train shed: one curved roof, a raised lantern and three bands of glazing.
    const X0 = -148, X1 = 150.5, G0 = -139, G1 = 143, on = (z) => { const i = Math.max(1, SHED.findIndex((p) => p[0] >= z)), [a, b] = [SHED[i - 1], SHED[i]]; return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]); };
    const strip = (mat, x0, x1, z0, z1, up = 0) => { const zs = [z0, ...SHED.map((p) => p[0]).filter((z) => z > z0 && z < z1), z1]; zs.slice(1).forEach((z, i) => { const a = zs[i], slope = (on(z) - on(a)) / (z - a); k.quad(mat, [x0, on(a) + up, a], [x1, on(a) + up, a], [x1, on(z) + up, z], [x0, on(z) + up, z], [0, 1, -slope]); }); };
    for (const [z0, z1, glazed] of [[26, 33.5, 0], [33.5, 40.5, 1], [40.5, 46, 0], [66, 71.5, 0], [71.5, 78, 1], [78, 82.6, 0]]) { if (!glazed) strip('shed', X0, X1, z0, z1); else { strip('shed', X0, G0, z0, z1); strip('roofGlass', G0, G1, z0, z1); strip('shed', G1, X1, z0, z1); } }
    strip('shed', X0, G0, 46, 66); strip('shed', G1, X1, 46, 66);
    const L = 1.5; strip('roofGlass', G0, G1, 48.5, 63.5, L); strip('shed', G0, G1, 46, 48.5, L); strip('shed', G0, G1, 63.5, 66, L);
    for (const [z, s] of [[46, -1], [66, 1]]) k.quad('steel', [G0, on(z), z], [G1, on(z), z], [G1, on(z) + L, z], [G0, on(z) + L, z], [0, 0, s]);
    for (const [x, s] of [[G0, -1], [G1, 1]]) k.poly('steel', [[x, on(46), 46], [x, on(46) + L, 46], [x, on(56) + L, 56], [x, on(66) + L, 66], [x, on(66), 66], [x, on(56), 56]], [s, 0, 0]);
    // Glazing bars across the bands, one every other truss.
    if (near) for (let i = 0; i <= 20; i++) { const x = G0 + (i + .5) * (G1 - G0) / 21; for (const [z0, z1, up] of [[33.5, 40.5, .24], [48.5, 63.5, L + .24], [71.5, 78, .24]]) strip('shed', x - .45, x + .45, z0, z1, up); }
    // Ends: glazed fans on iron ribs, open below.
    for (const [x, s] of [[X0 + .6, -1], [X1 - .6, 1]]) {
      const prof = SHED.map(([z, y]) => [z, y - .25]), Y = 7.2;
      k.poly('glass', [[x, Y, 26.4], ...prof.map(([z, y]) => [x, y, z]), [x, Y, 82.4]], [s, 0, 0], [...prof.slice(1).map((_, i) => [0, i + 1, i + 2]), [0, prof.length, prof.length + 1]]);
      for (let i = 0; i <= (near ? 14 : 6); i++) { const z = 27 + i * (55 / (near ? 14 : 6)); k.block('steel', [x + s * (near ? .12 : .4), (Y + on(z)) / 2, z], [.3, on(z) - Y - .4, .34], { skip: 'bt' }); }
      for (const y of near ? [Y + .2, 13.2, 18.6] : [Y + .2]) { const za = SHED.find((p) => p[1] > y + .6)?.[0] ?? 26, zb = [...SHED].reverse().find((p) => p[1] > y + .6)[0]; k.block('steel', [x + s * .14, y, (za + zb) / 2], [.3, .5, zb - za], { skip: '' }); }
      k.quad('void', [x - s * 5, 0, 26.2], [x - s * 5, 0, 82.4], [x - s * 5, Y, 82.4], [x - s * 5, Y, 26.2], [s, 0, 0]);
      for (const [z, w] of [[26.8, 1.6], [82, 1.4]]) k.block('stone', [x, Y / 2, z], [2.4, Y, w]);
    }
    // Track side: blue steel frame, tall panes, a flat awning over the outer platform.
    k.quad('glass', [X0, 5.2, 82.6], [X1, 5.2, 82.6], [X1, 11.6, 82.6], [X0, 11.6, 82.6], [0, 0, 1]);
    k.quad('void', [X0, 0, 82.2], [X1, 0, 82.2], [X1, 5.2, 82.2], [X0, 5.2, 82.2], [0, 0, 1]);
    const N = near ? 33 : 11; for (let i = 0; i <= N; i++) k.block('steel', [X0 + .4 + i * (X1 - X0 - .8) / N, 5.9, 82.75], [near ? .55 : .9, 11.8, .5], { skip: 'bt' });
    if (near) k.block('steel', [1, 8.5, 82.72], [X1 - X0, .3, .3], { skip: 's' + 'n' }); k.block('steel', [1, 11.7, 82.75], [X1 - X0, .5, .5], { skip: '' });
    k.block('shed', [1, 5.2, 85], [X1 - X0, .35, 4.4], { skip: '' });
    k.quad('stone', [X0, 0, 26], [X0, 0, 25], [X0, 16, 25], [X0, 14.8, 26], [-1, 0, 0]);

    // ---- Departures hall.
    const HX0 = 33, HX1 = 100, HZ = -3.6, EAVE = 14.4, hall = box(HX0, HX1, HZ, 25.6), mid = (HX0 + HX1) / 2;
    const HW = HX1 - HX0, tall = bays(9, 9.5, HW - 9.5, { w: 3.4, y0: 6.6, y1: 12.2, arch: 1.4, depth: .8, side: 'trim', keepDepth: true, glass: 'glass' }), doors = bays(9, 9.5, HW - 9.5, { w: 3, y0: 0, y1: 4.9, depth: .6, glass: 'door', mull: 1, side: 'trim' });
    k.walls('stone', hall, 0, EAVE, (i, len) => (len > 50 && i === 0 ? [...doors, ...tall] : []));
    k.band('trim', hall, EAVE, EAVE + .9, .7, { under: true }); if (near) { k.band('trim', hall, 5.6, 6, .26); k.band('trim', hall, 13, 13.4, .26); }
    // Dark red window frames: jambs, two mullions, a foot and a transom at the spring of the arch.
    for (const o of tall) { const x = HX0 + o.u, z = HZ + (near ? .6 : .45), t = near ? .3 : .6; for (const [d, w, top] of near ? [[-1.56, .26, 11.3], [-.56, .2, 11.9], [.56, .2, 11.9], [1.56, .26, 11.3]] : [[0, .5, 11.8]]) k.block('door', [x + d, (6.6 + top) / 2, z], [w, top - 6.6, t], { skip: 'sb' }); for (const y of near ? [6.75, 10.7] : [10.7]) k.block('door', [x, y, z - .02], [3.36, near ? .3 : .5, t + .04], { skip: 's' }); }
    // Pilasters between the bays; the corner bays stand forward under low pediments.
    for (let i = 0; i <= 9; i++) for (const s of near ? [-1, 1] : [0]) k.block('trim', [HX0 + 9.5 + i * 48 / 9 + (i === 0 ? s * .48 + .2 : i === 9 ? s * .48 - .2 : s * .48), 9.6, HZ - (near ? .2 : .3)], [near ? .62 : 1.3, 6.8, .5], { skip: 's' });
    for (const x of [HX0 + 4.4, HX1 - 4.4]) { k.prism('stone', box(x - 4.2, x + 4.2, HZ - .9, HZ + .05), 0, 14.6, {}); k.within({ x, z: HZ - .5 }, () => { k.block('trim', [0, 14.9, 0], [9.4, .7, 2], { skip: '' }); k.poly('trim', [[-4.7, 15.25, -.9], [4.7, 15.25, -.9], [0, 17.2, -.9]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('trim', [s * 4.7, 15.25, -.9], [0, 17.2, -.9], [0, 17.2, 3], [s * 4.7, 15.25, 3], [s, 2, 0]); if (near) { k.boss('stone', 0, 15.95, -.9, 1.5, .55, .25, .3, 8); k.quad('door', [-1.1, 0, -.68], [1.1, 0, -.68], [1.1, 3.4, -.68], [-1.1, 3.4, -.68], [0, 0, -1]); } }); }
    // Steep slate roof, flat and glazed on top.
    const r1 = offset(hall, -.2), r2 = offset(hall, -3.2), r3 = offset(hall, -7.2), r4 = offset(hall, -9.5);
    k.loft('slate', r1, EAVE + .9, r2, 19.6); k.loft('slate', r2, 19.6, r3, 22); k.loft('slate', r3, 22, r4, 22.7); k.flat('slate', r4, 22.7);
    for (const x of [mid - 17.5, mid, mid + 17.5]) k.within({ x, z: 11 }, () => { k.roof('roofGlass', 12.5, 7.6, 22.75, 1.4, { hip: 3 }); });
    // Clock in its aedicule, on the axis.
    k.within({ x: mid, z: HZ - .55 }, () => { k.block('trim', [0, 17.5, .8], [4.2, 4.6, 2.6]); k.block('trim', [0, 20, .8], [5, .5, 3], { skip: '' }); k.lathe('trim', 0, .8, [[2.1, 20.2], [1.3, 21.4], [0, 21.9]], near ? 8 : 4, { from: Math.PI / 4 }); if (near) k.poly('white', circle(1.45, 18).map(([a, b]) => [a, 17.7 + b, -.64]), [0, 0, -1]); else dial(17.7, 1.4, 1.95, -1.1, -.5); if (near) { k.block('iron', [0, 18.2, -.7], [.14, 1, .06], { skip: 's' }); k.block('iron', [.35, 17.7, -.7], [.75, .14, .06], { skip: 's' }); for (const s of [-1, 1]) k.block('trim', [s * 2.9, 16.4, .8], [1.4, 2.4, 1.6]); } });
    // Glass marquise on iron brackets.
    const c0 = HX0 + 7.5, c1 = HX1 - 7.5, zc = HZ - 6; for (const s of [1, -1]) k.quad('roofGlass', [c0, 5.5, HZ], [c1, 5.5, HZ], [c1, 4.9, zc], [c0, 4.9, zc], [0, s, -.1 * s]);
    k.block('iron', [mid, 4.9, zc], [c1 - c0, .55, .25], { skip: '' }); if (near) for (let i = 0; i <= 14; i++) k.block('iron', [c0 + i * (c1 - c0) / 14, 5.05, (HZ + zc) / 2], [.18, .35, 6], { skip: '' });

    // ---- The two mansarded pavilions round their courts.
    for (const [x0, x1, court] of [[-19, 6.5, [-9.5, -2.5, 1, 18]], [125.5, 150.3, [135, 142, 3, 19]]]) {
      const P = box(x0, x1, -16.6, 25.7), c = box(...court), xm = (x0 + x1) / 2, H = 18.3, NB = 5;
      const floors = (len, n, portal) => { const l = []; for (let i = 0; i < n; i++) { const u = (i + .5) * len / n; if (portal && i === (n - 1) / 2) { l.push({ u, w: 3.4, y0: 0, y1: 5.6, arch: true, depth: 1, glass: 'door', side: 'trim', keepDepth: true }, win(u, 2.6, 7.4, 16.2, { mull: 1 })); continue; } l.push(win(u, 1.7, 0, 3.6, { glass: 'door' }), win(u, 1.35, 6.2, 9, { mull: 1 }), win(u, 1.35, 10.4, 13, { mull: 1 }), win(u, 1.3, 14, 16.2, { mull: 1 })); } return l; };
      k.walls('stone', P, 0, H, (i, len) => { if (i === 2) return []; if (i === 0) return floors(len, NB, true); const n = 9; return floors(len, n).filter((o) => { const z = i === 1 ? -16.6 + o.u : 25.7 - o.u; const lim = 1.2; return z < lim || o.y0 > 13.5; }); });
      if (near) for (const y of [5, 9.7]) k.band('trim', P, y, y + .45, .26); k.band('trim', P, H, H + .8, .7, { under: true });
      if (near) for (let i = 0; i < NB; i++) if (i !== 2) for (const y of [6.1, 10.3]) k.block('iron', [x0 + (i + .5) * (x1 - x0) / NB, y + .5, -16.85], [1.9, .9, .4], { skip: 's' });
      const q1 = offset(P, -.3), q2 = offset(P, -1.7), q3 = offset(P, -4.4); k.loft('slate', q1, H + .8, q2, 23.4); k.loft('zinc', q2, 23.4, q3, 25); k.flat('zinc', q3, 25, true, [[...c].reverse()]); k.walls('stone', [...c].reverse(), 0, 25, null, { keep: true });
      // Stone dormers, the clock gable on the street front, chimneys.
      const dormer = (x, z, r) => k.within({ x, z, r }, () => { k.block('trim', [0, 20.5, 1], [1.9, 2.6, 2.2]); k.poly('trim', [[-1.15, 21.8, -.15], [1.15, 21.8, -.15], [0, 22.7, -.15]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('trim', [s * 1.15, 21.8, -.15], [0, 22.7, -.15], [0, 22.7, 1.9], [s * 1.15, 21.8, 1.9], [s, 1.2, 0]); k.quad('glass', [-.55, 19.6, -.36], [.55, 19.6, -.36], [.55, 21.4, -.36], [-.55, 21.4, -.36], [0, 0, -1]); });
      for (let i = 0; i < NB; i++) if (i !== 2) dormer(x0 + (i + .5) * (x1 - x0) / NB, -16.4, 0);
      for (let i = 0; i < 9; i++) if (near || i % 2 === 0) { const z = -16.6 + (i + .5) * 42.3 / 9; if (z > 24) continue; dormer(x0 + .2, z, -Math.PI / 2); dormer(x1 - .2, z, Math.PI / 2); }
      k.within({ x: xm, z: -16.6 }, () => { k.block('trim', [0, 21.3, .9], [4.4, 4.4, 2.4]); k.lathe('trim', 0, .9, [[2.7, 23.5], [1.7, 24.6], [0, 25.1]], near ? 10 : 4, { from: Math.PI / 4 }); if (near) k.poly('white', circle(1.25, 16).map(([a, b]) => [a, 21.7 + b, -.42]), [0, 0, -1]); else dial(21.7, 1.25, 1.8, -.9, -.3); if (near) { k.block('iron', [0, 22.1, -.48], [.12, .85, .05], { skip: 's' }); k.block('iron', [.3, 21.7, -.48], [.6, .12, .05], { skip: 's' }); k.block('trim', [0, 6.4, -.75], [5.2, .5, 1.6], { skip: 's' }); k.block('trim', [0, 7, -1.4], [5, .8, .25]); for (const s of [-1, 1]) k.block('trim', [s * 2.2, 4.6, -.5], [.9, 3.2, 1], { skip: 's' }); } });
      if (near) for (const z of [-8, 6, 22]) for (const s of [-1, 1]) k.block('stone', [xm + s * 7.4, 25.6, z], [1, 2.4, 2.2]);
    }

    // ---- Link ranges and low wings, slate roofed; arched ground floor with small windows over it.
    const low = (x0, x1, z0, eave, ridge, n, zr = 25.6) => {
      const R = box(x0, x1, z0, zr); k.walls('stone', R, 0, eave, (i, len) => (i === 0 ? [...bays(n, 1, len - 1, { w: 2.5, y0: 0, y1: 5, arch: .7, depth: .5, glass: 'door', side: 'trim', mull: 1 }), ...bays(n, 1, len - 1, { w: 2, y0: 6.8, y1: 10, arch: .5, depth: .35, side: 'trim', mull: 1 })] : []));
      k.band('trim', R, eave, eave + .7, .5, { under: true }); if (near) k.band('trim', R, 5.8, 6.2, .26);
      const a = offset(R, -.1), b = offset(R, -4.2); k.loft('slate', a, eave + .7, b, ridge); k.flat('zinc', b, ridge);
    };
    low(6.5, 33, 1.7, 11.6, 17, 5); low(100, 125.5, 1.7, 11.6, 16.6, 5); low(-138, -55.5, 11.2, 11.8, 14, 16); low(-45, -19, 10.4, 11.6, 14.2, 5);
    // ---- Two small towers that mark the ends of the south wing.
    for (const [x0, x1, top] of [[-148, -138, 21.3], [-55.5, -45, 19.2]]) { const R = box(x0, x1, 6.2, 25.8); k.walls('stone', R, 0, 14, (i, len) => (i % 2 === 0 && i < 2 ? [win(len / 2, 3, 0, 5.2, { arch: .8, glass: 'door', mull: 1 }), win(len / 2, 3, 7, 11.4, { arch: true, mull: 1 })] : [])); k.band('trim', R, 14, 14.8, .5, { under: true }); const b = offset(R, -2.6); k.loft('slate', offset(R, -.1), 14.8, b, top); k.flat('zinc', b, top); if (near) k.band('trim', R, 5.9, 6.3, .26); }
  });
  return k.finish();
}
