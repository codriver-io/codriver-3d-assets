import { masonry, rect, circle, bays, offset } from './gare-de-nice-ville-parts.js';
import { SPEC, PALETTES } from './config.js';

const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
/** Measured section of the train shed, [z, height]: the taller vault beside the building, then the one over the outer tracks. */
const V1 = [[10.2, 11], [13.5, 13.8], [17, 15.8], [20.5, 16.8], [24, 17.1], [28, 16.4], [31.5, 14.9], [35, 12.4], [36.5, 11.4]];
const V2 = [[36.5, 11.4], [39, 12.9], [42.5, 15], [46, 16], [49.5, 16.1], [53, 15.2], [56.5, 13.2], [60, 11], [61.6, 9.8]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { lead: 'slate', white: 'shed', void: 'glass', door: 'glass', soffit: 'iron', green: 'awning' } }), { near } = k;

  // -Z is the forecourt, +Z the tracks; X runs along the front towards the west.
  k.within({ r: 148.4 * Math.PI / 180 }, () => {
    // ---- Train shed: two iron vaults, white on the crown and glazed on the flanks, open at the ends.
    const X0 = -83, X1 = 104, L = X1 - X0;
    const strip = (mat, V, x0, x1, up, s, keep = () => true) => { for (let i = 1; i < V.length; i++) { const [a, b] = [V[i - 1], V[i]]; if (!keep(i)) continue; k.quad(mat, [x0, a[1] + up, a[0]], [x1, a[1] + up, a[0]], [x1, b[1] + up, b[0]], [x0, b[1] + up, b[0]], [0, s, -s * (b[1] - a[1]) / (b[0] - a[0])]); } };
    for (const V of [V1, V2]) {
      const mid = (i) => i > 2 && i < 7; strip('shed', V, X0, X1, 0, 1, mid); strip('roofGlass', V, X0 + 6, X1 - 6, 0, 1, (i) => !mid(i)); for (const [a, b] of [[X0, X0 + 6], [X1 - 6, X1]]) strip('shed', V, a, b, 0, 1, (i) => !mid(i));
      strip('soffit', V, X0, X1, -.45, -1);
      // Glazing bars outside, ribs inside.
      const n = near ? 44 : 14; for (let i = 0; i <= n; i++) { const x = X0 + 6 + i * (L - 12) / n; strip('shed', V, x - (near ? .16 : .5), x + (near ? .16 : .5), near ? .36 : .95, 1, (j) => !mid(j)); }
      if (near) for (let i = 1; i < 27; i++) { const x = X0 + i * L / 27; strip('iron', V, x - .22, x + .22, -.95, -1); }
      // End arches in ochre ironwork.
      for (const [x, s] of [[X0, -1], [X1, 1]]) { const d = 1.5, u = near ? .35 : .85; for (let i = 1; i < V.length; i++) { const [a, b] = [V[i - 1], V[i]]; for (const [xx, t] of [[x + s * .3, s], [x - s * .3, -s]]) k.quad('iron', [xx, a[1] + u, a[0]], [xx, b[1] + u, b[0]], [xx, b[1] - d, b[0]], [xx, a[1] - d, a[0]], [t, 0, 0]); const e = (y) => [[x - .3, a[1] + y, a[0]], [x + .3, a[1] + y, a[0]], [x + .3, b[1] + y, b[0]], [x - .3, b[1] + y, b[0]]], g = (b[1] - a[1]) / (b[0] - a[0]); k.quad('iron', ...e(u), [0, 1, -g]); k.quad('iron', ...e(-d), [0, -1, g]); if (near) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + .6]; for (const [z, y] of [m, [b[0], b[1] + .55]]) k.block('iron', [x, y, z], [.5, .6, .8]); k.quad('soffit', [x + s * .55, a[1] - .1, a[0]], [x + s * .55, a[1] - .4, a[0]], [x + s * .55, b[1] - 1.2, b[0]], [x + s * .55, b[1] - .9, b[0]], [s, 0, 0]); } } }
    }
    // Middle row of columns with bracketed heads; outer row with arched lights over an open base.
    const M = near ? 27 : 13, col = (x, z, y, w) => { k.block('iron', [x, y / 2, z], [w, y, w], { skip: 'bt' }); };
    for (let i = 0; i <= M; i++) { const x = X0 + .5 + i * (L - 1) / M; col(x, 36.5, 10.9, near ? .6 : 1); col(x, 61.4, 9.4, near ? .6 : 1); for (const [z, s, y] of [[36.5, -1, 11], [36.5, 1, 11], [61.4, -1, 9.8]]) for (const t of [-1, 1]) k.poly('iron', [[x + t * .2, y - 4.6, z + s * .3], [x + t * .2, y + (z > 60 ? .9 : .6), z + s * 2.1], [x + t * .2, y - .1, z + s * .3]], [t, 0, 0]); }
    const LB = L / M, lights = bays(M, 0, L, { w: LB - (near ? 1.1 : 2), y0: 4.4, y1: 8.9, arch: 2.4, depth: .2, glass: 'roofGlass', mull: 2, bar: .07 });
    k.wall('iron', [X1, 61.7], [X0, 61.7], 4, 9.8, lights); k.wall('iron', [X0, 61.3], [X1, 61.3], 4, 9.5, lights); k.quad('iron', [X0, 4, 61.3], [X1, 4, 61.3], [X1, 4, 61.7], [X0, 4, 61.7], [0, -1, 0]); for (const [x, s] of [[X0, -1], [X1, 1]]) k.quad('iron', [x, 4, 61.3], [x, 4, 61.7], [x, 9.7, 61.7], [x, 9.7, 61.3], [s, 0, 0]);

    /** Brick bays between stone piers: windows with stone arches, a plinth, a cornice. */
    const EAVE = 9.6, arcade = (ring, pitch, opt = {}) => {
      const r = k.walls('brick', ring, 0, EAVE, (i, len) => { if (opt.skip?.includes(i) || len < 4) return []; const n = Math.max(1, Math.round(len / pitch)); return bays(n, .6, len - .6, { w: 2.3, y0: opt.sill ?? 1.2, y1: 6.9, arch: true, depth: .4, side: 'stone', glass: 'glass', mull: 1, bar: .1 }); }, { skip: opt.drop });
      r.forEach((p, i) => { if (opt.skip?.includes(i) || opt.drop?.includes(i)) return; const q = r[(i + 1) % r.length], len = Math.hypot(q[0] - p[0], q[1] - p[1]); if (len < 4) return; const n = Math.max(1, Math.round(len / pitch)); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { for (let j = 0; j <= n; j++) { const u = Math.min(len - .5, Math.max(.5, .6 + j * (len - 1.2) / n)); if (opt.joined === p[0] && opt.joined === q[0] && p[1] + (q[1] - p[1]) * u / len > -4) continue; k.block('stone', [u, 4.5, near ? -.22 : -.37], [near ? 1 : 1.2, 9, near ? .44 : .74], { skip: 'st' }); } }); if (near) k.surround('stone', p, q, bays(n, .6, len - .6, { w: 2.3, y0: opt.sill ?? 1.2, y1: 6.9, arch: true }), .42, .26, { jambs: true, steps: 6 }); });
      if (near) k.band('stone', ring, 0, .9, .3); k.band('stone', ring, 8.5, EAVE, .55, { under: true });
    };
    const mansard = (ring, by, top, top0 = EAVE) => { const a = offset(ring, .3), b = offset(ring, -by); k.flat('stone', a, top0 + .02); k.loft('slate', a, top0 + .04, b, top - .5); k.flat('lead', b, top - .5); };

    // ---- Corner blocks, with cut-off corners towards the forecourt.
    const WA = box(84.5, 104.5, -37.5, 10), WB = [[64, 10], [64, -12], [69, -17], [84.5, -17], [84.5, 10]], EB = [[-86, 10], [-86, -17], [-54, -17], [-49, -12], [-49, 10]], fillW = box(56, 64, -4.6, 10), fillE = box(-49, -45, -4.6, 10);
    arcade(WA, 5); arcade(WB, 5, { drop: [3], joined: 64 }); arcade(EB, 5, { joined: -49 }); arcade(fillW, 5, { skip: [1, 2, 3] }); arcade(fillE, 5, { skip: [1, 2, 3] });
    for (const [r, by, t] of [[WA, 4.6, 14.8], [WB, 4.6, 14.9], [EB, 4.4, 13.9]]) mansard(r, by, t);
    // Between block and pavilion: a plain ridged roof that runs into both.
    const ridged = (x0, x1, S) => { for (let i = 1; i < S.length; i++) { const [[z0, y0], [z1, y1]] = [S[i - 1], S[i]]; k.quad('slate', [x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, y1 > y0 ? -.5 : .5]); } };
    for (const [x0, x1, y] of [[51.4, 68.4, 13.5], [-53.2, -40.6, 13.3]]) ridged(x0, x1, [[-5.15, 9.6], [3, y], [10, 9.8]]);
    // Round dormers along the slate, set back rooflight on the west block.
    const oculus = (x, y, z, r, s = 1) => k.within({ x, z, r }, () => { const n = near ? 10 : 6; const c = circle(.62 * s, n).map(([a, b]) => [a, y + b]), c2 = circle(.95 * s, n).map(([a, b]) => [a, y + b]); for (let i = 0; i < n; i++) { const j = (i + 1) % n; k.quad('lead', [c[i][0], c[i][1], -.9], [c[j][0], c[j][1], -.9], [c2[j][0], c2[j][1], -.9], [c2[i][0], c2[i][1], -.9], [0, 0, -1]); k.quad('lead', [c2[i][0], c2[i][1], -.9], [c2[j][0], c2[j][1], -.9], [c2[j][0], c2[j][1], 1.6], [c2[i][0], c2[i][1], 1.6], [c2[i][0] + c2[j][0], c2[i][1] + c2[j][1] - 2 * y, 0]); } k.poly('void', c.map(([a, b]) => [a, b, -.7]), [0, 0, -1]); });
    if (near) { for (let i = 0; i < 6; i++) { const z = -31 + i * 7; oculus(103.2, 11.6, z, Math.PI / 2, .8); if (z < -19) oculus(86, 11.6, z, -Math.PI / 2, .8); } for (const x of [73, 79]) oculus(x, 11.6, -15.4, 0, .8); for (const x of [-79, -72, -65, -58]) oculus(x, 11.6, -15.4, 0, .8); }
    k.block('roofGlass', [94.5, 14.8, -8], [4, 1.2, 7]); k.block('roofGlass', [-68, 13.8, -3], [9, 1.2, 5]);

    // ---- Two smaller pavilions with an arched door under a carved gable.
    for (const x of [49, -38]) k.within({ x, z: 0 }, () => {
      const P = box(-7, 7, -6.2, 10), door = { u: 7, w: 3.2, y0: 0, y1: 6.5, arch: true, depth: .6, side: 'stone', glass: 'door', keepDepth: true, mull: 1 };
      k.walls('brick', P, 0, 8.4, (i) => (i === 0 ? [door] : [])); for (const u of [-6.1, 6.1]) k.block('stone', [u, 3.9, -6.5], [1.8, 7.8, .6], { skip: 'st' }); if (near) for (const u of [-3.1, 3.1]) k.block('stone', [u, 3.9, -6.3], [1.2, 7.8, .5], { skip: 'st' });
      k.archivolt('stone', [-7, -6.2], [7, -6.2], 7, 4.9, 1.6, .8, near ? .35 : .6, { steps: near ? 10 : 5 }); k.band('stone', P, 7.7, 8.6, .6, { under: true });
      mansard(P, 4.6, 14.1, 8.6);
      // Gable: a low arched panel between two short piers.
      k.block('stone', [0, 9.4, -6.2], [6, 1.6, 1], { skip: 'b' }); const n = near ? 8 : 5, a = Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * i / n; return [-2.6 * Math.cos(t), 10.2 + 1.3 * Math.sin(t)]; }); k.poly('stone', a.map(([u, y]) => [u, y, -6.7]), [0, 0, -1]); k.poly('stone', a.map(([u, y]) => [u, y, -5.7]), [0, 0, 1]); for (let i = 0; i < n; i++) k.quad('stone', [...a[i], -6.7], [...a[i + 1], -6.7], [...a[i + 1], -5.7], [...a[i], -5.7], [a[i][0] + a[i + 1][0], 2, 0]);
      if (near) { k.boss('stone', 0, 10.2, -6.7, 1.3, .7, .3, .4, 9); k.lathe('stone', 0, -6.2, [[.35, 11.4], [.45, 11.8], [.12, 12.4], [0, 12.6]], 8); for (const u of [-5.6, 5.6]) k.lathe('stone', u, -6.2, [[.3, 8.6], [.45, 9.3], [.15, 9.9], [0, 10.2]], 8); }
    });

    // ---- Links: tall doors in brick, slate roofs.
    for (const [x0, x1, r0, r1] of [[17.1, 42, 15.9, 45.4], [-31, -5.5, -34.4, -4.3]]) {
      const w = x1 - x0, n = 5; k.wall('brick', [x0, -2], [x1, -2], 0, 8, bays(n, .4, w - .4, { w: 2.6, y0: 0, y1: 4.9, depth: .5, glass: 'door', side: 'stone', keepDepth: true }));
      for (let i = 0; i <= n; i++) k.block('stone', [x0 + .4 + i * (w - .8) / n, 3.65, near ? -2.2 : -2.35], [near ? 1.3 : 1.5, 7.3, near ? .4 : .7], { skip: 'st' }); k.block('stone', [(x0 + x1) / 2, 7.65, -2.2], [w, .7, 1], { skip: '' }); k.block('stone', [(x0 + x1) / 2, 5.4, -2.15], [w, .5, near ? .6 : 1.2], { skip: 's' });
      k.wall('stone', [x1, 10], [x0, 10], 0, 9.2, near ? bays(n, .4, w - .4, { w: 2.6, y0: 0, y1: 5.6, arch: true, depth: .4, glass: 'door' }) : []);
      ridged(r0, r1, [[-2.75, 7.95], [5, 12], [10.2, 9.15]]);
    }

    // ---- Central pavilion.
    k.within({ x: 5.8, z: 0 }, () => {
      const Z = -7.7, W = 11.3, P = box(-W, W, Z, 10), AX = [-6.7, 0, 6.7], arches = AX.map((x) => ({ u: x + W, w: 3.2, y0: 0, y1: 6.85, arch: true, depth: .9, side: 'stone', keepDepth: true, glass: 'glass', mull: 2, bar: .1 }));
      k.walls('brick', P, 0, 7.95, (i) => (i === 0 ? arches : [])); for (const x of AX) { k.block('door', [x, 2.35, Z + .8], [3.1, 4.7, .3], { skip: 'sb' }); k.archivolt('stone', [-W, Z], [W, Z], x + W, 5.25, 1.6, near ? 1 : 1.1, near ? .35 : .6, { steps: near ? 12 : 6 }); if (near) k.block('stone', [x, 7.45, Z - .3], [.85, 1.1, .8], { skip: 's' }); }
      // Rusticated piers carry shields under the cornice.
      for (const x of [-10.3, -3.4, 3.4, 10.3]) { const w = Math.abs(x) > 5 ? 2 : 1.6; k.block('stone', [x, 4, Z - (near ? .325 : .475)], [w, 8, near ? .65 : .95], { skip: 'sb' }); if (near) { for (let y = .9; y < 6.6; y += .95) k.block('stone', [x, y, Z - .5], [w + .3, .5, .9], { skip: 's' }); k.boss('stone', x, 8.2, Z - .65, .8, 1, .3, .2, 9); } else k.block('stone', [x, 8.1, Z - .9], [1.6, 1.7, 1.2], { skip: 's' }); }
      for (const s of [-1, 1]) for (const z of [Z + 1.2, 8.8]) k.block('stone', [s * W, 4, z], [near ? .7 : 1.3, 8, 2], { skip: 'bt' });
      k.walls('stone', P, 7.95, 9.1, null); k.band('stone', P, 9.1, 9.85, .8, { under: true }); if (near) { k.band('stone', P, 7.9, 8.15, .3, { under: true }); for (let i = 0; i < 28; i++) k.block('stone', [-W + .4 + i * (2 * W - .8) / 27, 8.85, Z - .35], [.35, .5, .7], { skip: 's' }); }
      // Balustrade with urns.
      const T = 11.2, urn = (x, z) => k.lathe('stone', x, z, [[.32, T], [.46, T + .5], [.16, T + .8], [0, T + 1]], 8);
      const q = offset(P, .1); k.walls('stone', q, 9.85, T, (i, len) => { if (i !== 0) return []; if (!near) return [...bays(3, 2.2, 8.3, { w: 1.55 }), ...bays(3, len - 8.3, len - 2.2, { w: 1.55 })].map((o) => ({ ...o, y0: 10.35, y1: 10.95, depth: .6, glass: 'slate' })); return [...bays(10, 2.2, 8.3, { w: .3 }), ...bays(10, len - 8.3, len - 2.2, { w: .3 })].map((o) => ({ ...o, y0: 10.35, y1: 10.95, depth: .25, glass: 'void' })); }); k.flat('lead', q, T); if (near) { for (const p of q) urn(p[0] * .97, p[1] * .97); for (const x of [-3.5, 3.5]) urn(x, Z); }
      // Domed slate roof, steep at the foot and almost flat on the crown.
      const r = (near ? [[-.7, T], [-1, 12.3], [-1.7, 14], [-2.6, 15], [-4.6, 16.2], [-6.8, 16.7]] : [[-.7, T], [-1.7, 14], [-4.6, 16.2], [-6.8, 16.7]]).map(([b, y]) => [offset(P, b), y]); for (let i = 1; i < r.length; i++) k.loft('slate', r[i - 1][0], r[i - 1][1], r[i][0], r[i][1]); k.flat('slate', r.at(-1)[0], r.at(-1)[1]);
      for (const x of [-6.7, 6.7]) oculus(x, 14.1, Z + 1.9, 0, .85); if (near) for (const z of [-3, 4]) for (const s of [-1, 1]) oculus(s * (W - 1.9), 14.1, z, s * Math.PI / 2, .75);
      // Clock gable with scrolls.
      const G = [[-2.7, T], [-2.3, 11.8], [-1.75, 12.1], [-1.6, 13.3], [-1.15, 13.95], [-.5, 14.35], [.5, 14.35], [1.15, 13.95], [1.6, 13.3], [1.75, 12.1], [2.3, 11.8], [2.7, T]], tri = Array.from({ length: 5 }, (_, i) => [[i, i + 1, 10 - i], [i, 10 - i, 11 - i]]).flat(); k.poly('stone', G.map(([x, y]) => [x, y, Z - .5]), [0, 0, -1], tri); k.poly('stone', G.map(([x, y]) => [x, y, Z + 1.3]), [0, 0, 1], tri); for (let i = 0; i < 11; i++) { const [a, b] = [G[i], G[i + 1]]; k.quad('stone', [...a, Z - .5], [...b, Z - .5], [...b, Z + 1.3], [...a, Z + 1.3], [a[1] - b[1], Math.max(.05, b[0] - a[0]), 0]); }
      k.poly('white', circle(.95, near ? 18 : 10).map(([a, b]) => [a, 12.8 + b, Z - (near ? .78 : 1.1)]), [0, 0, -1]); if (!near) for (const [x0, x1, y0, y1] of [[-.1, .1, 12.8, 13.5], [.1, .62, 12.8, 13]]) k.quad('slate', [x0, y0, Z - 1.66], [x1, y0, Z - 1.66], [x1, y1, Z - 1.66], [x0, y1, Z - 1.66], [0, 0, -1]); if (near) { k.archivolt('stone', [-3, Z - .5], [3, Z - .5], 3, 12.8, .95, .3, .35, { steps: 10 }); k.block('void', [0, 13.1, Z - .86], [.1, .62, .06], { skip: 's' }); k.block('void', [.23, 12.8, Z - .86], [.46, .1, .06], { skip: 's' }); k.boss('stone', 0, 11.55, Z - .5, .9, .32, .3, 0, 8); for (const s of [-1, 1]) k.boss('stone', s * 2, 11.95, Z - .5, .5, .65, .4, s, 8); }
      k.lathe('stone', 0, Z + .4, [[.65, 14.25], [.48, 14.6], [.22, 15], [0, 15.4]], near ? 8 : 4, { from: Math.PI / 4 });
    });

    // ---- Marquise: glass on green iron, stepping out round the pavilion.
    const deck = [[-30.8, near ? -5.9 : -6.25, -2.4, -7.5, 5.7, 5.15], [near ? 17.5 : 17.85, 41.8, -2.4, -7.5, 5.7, 5.15], [-7.4, 19, -7.6, -10.1, 5.15, 5.05]];
    for (const [x0, x1, za, zb, ya, yb] of deck) {
      for (const s of [1, -1]) k.quad('awning', [x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], [0, s, 0]); k.block('green', [(x0 + x1) / 2, yb, zb], [x1 - x0, near ? .4 : .5, .3], { skip: '' });
      const y = yb - .4, reach = za - zb, wall = za > -5, w = wall ? za + .1 : -8.6, tip = wall ? zb + .3 * reach : zb + .3, n = Math.round((x1 - x0) / (near ? 4.9 : 9)); for (let i = 0; i <= n; i++) { const x = x0 + .3 + i * (x1 - x0 - .6) / n; k.block('green', [x, y, (za + zb) / 2], [near ? .18 : .4, .3, reach], { skip: '' }); if (near) { for (const t of [-1, 1]) k.poly('green', [[x + t * .08, 2.4, w], [x + t * .08, y, w], [x + t * .08, y, tip], [x + t * .08, y - .6, w - (wall ? 1.35 : .35)]], [t, 0, 0], [[0, 1, 3], [1, 2, 3]]); if (wall) k.block('green', [x, y / 2, za - .12], [.28, y, .28], { skip: 'bt' }); } }
      if (near) for (let x = x0 + 1; x < x1; x += 1.22) k.quad('green', [x - .05, ya + .3, za], [x + .05, ya + .3, za], [x + .05, yb + .3, zb], [x - .05, yb + .3, zb], [0, 1, 0]);
    }
  });
  return k.finish();
}
