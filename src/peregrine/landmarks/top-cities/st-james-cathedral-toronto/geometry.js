import { masonry, rect, circle, bays, outward } from './st-james-cathedral-toronto-parts.js';
import { SPEC, PALETTES } from './config.js';

const oct = (r, x = 0, z = 0) => outward(circle(r / Math.cos(Math.PI / 8), 8, x, z, Math.PI / 8));

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', metal: 'copper', door: 'void' } }), { near } = k, S = (n, f) => (near ? n : f);
  const lancet = (u, w, y0, y1, m = 0) => ({ u, w, y0, y1, arch: w * .95, pointed: true, mull: m, bar: .08, depth: .45, side: 'trim' });
  /** Poppy-head finial on every spirelet. */
  const finial = (y) => k.lathe('trim', 0, 0, near ? [[.1, y - .3], [.26, y - .1], [.12, y + .1], [.12, y + .35], [.36, y + .6], [.16, y + .8], [.26, y + 1], [0, y + 1.3]] : [[.1, y - .3], [.36, y + .5], [0, y + 1.3]], S(6, 4));
  /** Octagonal corner turret: battered foot, shaft, blind lancets under a collar, ringed spirelet. */
  const turret = (x, z, r, y1, tip, y0 = 0) => k.within({ x, z }, () => {
    if (y0 < 1 && near) { k.walls('trim', oct(r + .38), 0, 1.2); k.loft('trim', oct(r + .38), 1.2, oct(r + .02), 1.6); k.band('trim', oct(r), 5.8, 6.1, .16, { under: true }); }
    k.walls('stone', oct(r), y0, y1, (i, l) => (near && r > .7 ? [{ u: l / 2, w: l * .42, y0: y1 - 2.6, y1: y1 - .7, arch: .22, pointed: true, depth: .1, glass: 'trim' }] : [])); k.band('trim', oct(r), y1 - .1, y1 + .3, .2, { lid: true, under: true, solid: true });
    k.spire('trim', oct(r + .02), y1 + .3, tip); if (near) for (let j = 1; j < 5; j++) { const t = j / 5; k.band('trim', oct((r + .02) * (1 - t)), y1 + .3 + (tip - y1 - .3) * t - .07, y1 + .3 + (tip - y1 - .3) * t + .02, .06, {}); } finial(tip - .5);
  });
  /** Raking coping over a gable whose face is at z on a wall facing -Z. */
  const coping = (x, half, y0, y1, z, back, by = .22) => { for (const s of [-1, 1]) { const a = [x + s * (half + .15), y0 - .1], b = [x, y1 + .25]; k.quad('trim', [a[0], a[1], z - by], [b[0], b[1], z - by], [b[0], b[1], z + back], [a[0], a[1], z + back], [s, .6, 0]); k.quad('trim', [a[0], a[1], z - by], [b[0], b[1], z - by], [b[0], b[1] - .55, z - by], [a[0] - s * .4, a[1] - .1, z - by], [0, 0, -1]); if (near) k.quad('trim', [a[0] - s * .4, a[1] - .1, z - by], [b[0], b[1] - .55, z - by], [b[0], b[1] - .55, z], [a[0] - s * .4, a[1] - .1, z], [-s, -.6, 0]); } };
  /** Gabled doorway standing in front of a wall that faces -Z. */
  const porch = (w, out, eave, peak, dw, dh) => {
    const door = { u: w / 2, w: dw, y0: 0, y1: dh, arch: dw * .85, pointed: true, depth: .9, glass: 'door', side: 'trim', keepDepth: true }; k.wall('stone', [-w / 2, -out], [w / 2, -out], 0, eave, [door], { top: [[w, eave], [w / 2, peak], [0, eave]] });
    for (const s of [-1, 1]) { k.quad('stone', [s * w / 2, 0, -out], [s * w / 2, 0, 0], [s * w / 2, eave, 0], [s * w / 2, eave, -out], [s, 0, 0]); k.quad('copper', [s * w / 2, eave, -out], [0, peak, -out], [0, peak, .2], [s * w / 2, eave, .2], [s, 1, 0]); }
    coping(0, w / 2, eave, peak, -out, .3, .15); if (near) { const y = dh - dw * .85; k.archivolt('trim', [-w / 2, -out], [w / 2, -out], w / 2, y, dw / 2 + .02, .3, .22, { rise: dw * .87 }); k.archivolt('trim', [-w / 2, -out], [w / 2, -out], w / 2, y, dw / 2 + .42, .22, .12, { rise: dw * .87 + .4 }); k.poly('trim', circle(.42, 10).map(([a, b]) => [a, (dh + peak) / 2 + .25 + b, -out - .1]), [0, 0, -1]); for (const s of [-1, 1]) k.column('trim', s * (dw / 2 + .22), -out - .2, .13, 0, y, { seg: 6 }); }
  };
  /** Transeptal gable, face at z = 0 towards -Z, roof running back to the nave. */
  const arm = (half, eave, peak, depth, win, por, tur) => {
    const W = half * 2; k.wall('stone', [-half, 0], [half, 0], 0, eave, win, { top: [[W, eave], [half, peak], [0, eave]] }); k.within({ z: depth / 2, r: Math.PI / 2 }, () => k.roof('roof', depth - .3, W, eave, peak - eave - .25));
    for (const s of [-1, 1]) k.quad('stone', [s * half, 0, 0], [s * half, 0, depth], [s * half, eave, depth], [s * half, eave, 0], [s, 0, 0]); coping(0, half, eave, peak, 0, .5); k.within({ y: 0, z: .1 }, () => finial(peak + .6));
    if (near) { k.block('trim', [0, 1.2, -.12], [W, .3, .24], { skip: 's' }); for (const o of win) k.archivolt('trim', [-half, 0], [half, 0], o.u, o.y1 - o.w * .95, o.w / 2, .28, .18, { rise: o.w * .95 }); }
    porch(...por); for (const s of [-1, 1]) turret(s * (half - .1), .25, ...tur);
  };

  k.within({ r: SPEC.turn * Math.PI / 180 }, () => { // +Z is the south front on King Street
    const { eave: E, ridge: R } = SPEC, NW = -8.2, NE = 8.4, Z0 = -42.7, Z1 = -7, AW = -12.6, AE = 13.1, AH = 10.6;
    // ---- Nave with its clerestory, lean-to aisles and buttresses.
    const len = Z1 - Z0; k.within({ x: .1, z: (Z0 + Z1) / 2, r: Math.PI / 2 }, () => k.roof('roof', len, NE - NW + .7, E + .1, R - E - .1)); if (near) k.block('metal', [.1, R + .03, (Z0 + Z1) / 2], [.4, .2, len]);
    k.wall('stone', [NE, Z0], [NW, Z0], 9, E, [], { top: [[NE - NW, E], [(NE - NW) / 2, R + .5], [0, E]] }); k.wall('stone', [NW, Z0 + .6], [NE, Z0 + .6], 9, E, [], { top: [[NE - NW, E], [(NE - NW) / 2, R + .5], [0, E]] }); k.within({ z: Z0 + .3, x: .1 }, () => k.within({ r: Math.PI }, () => coping(0, (NE - NW) / 2, E, R + .3, -.35, .75, .1))); k.within({ x: .1, z: Z0 + .3 }, () => finial(R + 1));
    for (const s of [-1, 1]) {
      const wall = s < 0 ? NW : NE, a = s < 0 ? AW : AE, dep = Math.abs(a - wall);
      // frame looking at one flank: X runs along the church, -Z is outside
      k.within({ x: wall, z: (Z0 + Z1) / 2, r: s * Math.PI / 2 }, () => {
        const at = (z) => (z - (Z0 + Z1) / 2) * s, h = len / 2; k.wall('stone', [-h, 0], [h, 0], 9, E, near ? bays(9, .6, len - .6, {}).flatMap(({ u }) => [-.95, 0, .95].map((d) => lancet(u + d, .68, 16, d ? 18 : 18.5))) : bays(9, .6, len - .6, lancet(0, 2.2, 16, 18.4)));
        k.block('trim', [0, E - .1, -.2], [len, .4, .5], { skip: 's' }); if (near) { for (let j = 0; j < 46; j++) k.block('trim', [-h + (j + .5) * len / 46, E - .48, -.12], [.28, .34, .24], { skip: 's' }); k.block('trim', [0, 15.6, -.12], [len, .22, .24], { skip: 's' }); }
        for (const [z0, z1, n] of [[-42.7, -32, 2], [-24.4, -9, 3]]) {
          const [x0, x1] = [at(z0), at(z1)].sort((p, q) => p - q), L = x1 - x0, list = near ? bays(n, 0, L, {}).flatMap(({ u }) => [-.78, .78].map((d) => lancet(u + d, 1.1, 2.9, 8.7))) : bays(n, 0, L, lancet(0, 2.5, 2.9, 8.9));
          k.wall('stone', [x0, -dep], [x1, -dep], 0, AH, list); k.quad('roof', [x0, AH, -dep - .3], [x1, AH, -dep - .3], [x1, 15, 0], [x0, 15, 0], [0, 1, -1]); k.block('trim', [(x0 + x1) / 2, AH - .15, -dep - .15], [L, .35, .5], { skip: 's' });
          if (near) { k.block('trim', [(x0 + x1) / 2, 1.2, -dep - .12], [L, .3, .24], { skip: 's' }); for (const { u } of bays(n, 0, L, {})) { k.archivolt('trim', [x0, -dep], [x1, -dep], u, 7.4, 1.5, .26, .18, { rise: 2.3 }); k.block('trim', [x0 + u, 2.7, -dep - .1], [3.2, .2, .2], { skip: 's' }); } }
          for (let j = 0; j <= n; j++) { const x = x0 + Math.min(L - .5, Math.max(.5, j * L / n)); k.block('stone', [x, 3.1, -dep - .75], [1.1, 6.2, 1.5], { skip: 'sb', cap: 'trim' }); k.block('stone', [x, 8.2, -dep - .45], [.95, 4, .9], { skip: 'sb' }); k.within({ x, z: -dep - .45 }, () => { k.prism('stone', rect(.95, .9), 10.2, 12.6); if (near) k.band('trim', rect(.95, .9), 12.4, 12.7, .1, { lid: true, under: true }); k.spire('trim', oct(.42), 12.6, 15.4); finial(15); }); }
        }
      });
    }
    // Side doors half-way along the nave.
    const mid = { win: (h) => (near ? [-.75, .75].map((d) => lancet(h + d, 1.05, 7.2, 11)) : [lancet(h, 2.4, 7.2, 11.2)]) };
    k.within({ x: -16.6, z: -28.3, r: -Math.PI / 2 }, () => arm(3.5, 10.4, 15.6, 8.6, mid.win(3.5), [3.9, 1.1, 4, 7, 1.9, 4], [.72, 13, 18.6])); k.within({ x: 15.8, z: -28.1, r: Math.PI / 2 }, () => arm(3.5, 10.4, 15.6, 7.6, mid.win(3.5), [3.9, 1.1, 4, 7, 1.9, 4], [.72, 13, 18.6]));

    // ---- Front bays either side of the tower: gables to the garden, raking parapets to King Street.
    const big = (h) => (near ? [lancet(h - 1.15, 1.05, 7.8, 12.4), lancet(h, 1.1, 7.8, 13.4), lancet(h + 1.15, 1.05, 7.8, 12.4)] : [lancet(h, 3.4, 7.8, 13.2)]);
    k.within({ x: -15.6, z: -3.9, r: -Math.PI / 2 }, () => arm(4.6, 11, 17.4, 11, big(4.6), [4.9, 1.5, 4.8, 8.8, 2.5, 5], [.98, 15.4, 22.4])); k.within({ x: 15.1, z: -3.5, r: Math.PI / 2 }, () => arm(4.6, 11, 17.4, 10.6, big(4.6), [4.9, 1.5, 4.8, 8.8, 2.5, 5], [.98, 15.4, 22.4]));
    k.within({ z: 1.6, r: Math.PI }, () => { for (const [a, b] of [[4.8, 15], [-14.6, -4.8]]) {
      const L = b - a, t = a > 0 ? [[L, 11.6], [0, 18]] : [[L, 18], [0, 11.6]], [p, q] = [[a, t[1][1]], [b, t[0][1]]], u = a > 0 ? L * .56 : L * .44, w = near ? [-.8, .8].map((d) => lancet(u + d, 1.1, 2.9, 9)) : [lancet(u, 2.6, 2.9, 9.2)];
      k.wall('stone', [a, 0], [b, 0], 0, 11.6, w, { top: t }); k.wall('stone', [b, .7], [a, .7], 10, 11.6, [], { top: [[L, p[1]], [0, q[1]]] }); k.quad('trim', [p[0], p[1] + .2, -.2], [q[0], q[1] + .2, -.2], [q[0], q[1] + .2, .8], [p[0], p[1] + .2, .8], [0, 1, 0]); k.quad('trim', [p[0], p[1] + .2, -.2], [q[0], q[1] + .2, -.2], [q[0], q[1] - .4, -.2], [p[0], p[1] - .4, -.2], [0, 0, -1]); if (near) { k.archivolt('trim', [a, 0], [b, 0], u, 7.7, 1.5, .28, .18, { rise: 2.4 }); k.block('trim', [(a + b) / 2, 1.2, -.12], [L, .3, .24], { skip: 's' }); }
    } });

    // ---- Choir: polygonal apse, low side rooms and the flat-roofed vestry.
    const AP = [[8.6, -42.6], [8.6, -50.9], [4.1, -55.3], [-3.6, -55.4], [-7.8, -51.2], [-7.9, -42.6]]; for (let i = 0; i < 5; i++) { const p = AP[i], q = AP[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('stone', q, p, 0, 17, L > 7.9 && i !== 2 ? [lancet(L / 2, 1.4, 11.4, 15)] : near ? [-1.15, 0, 1.15].map((d) => lancet(L / 2 + d, 1, 4, d ? 13.6 : 14.4)) : [lancet(L / 2, 3.3, 4, 14.2)]); }
    { const ap = AP.map(([x, z]) => [x, 17, z]), t = [.4, 24, -47], b = [.3, 24, -42.6]; for (const [i, j] of [[1, 2], [2, 3], [3, 4]]) k.poly('roof', [ap[i], ap[j], t], [ap[i][0] + ap[j][0], 2, ap[i][2] + 47]); k.quad('roof', ap[0], ap[1], t, b, [1, 1, 0]); k.quad('roof', ap[4], ap[5], b, t, [-1, 1, 0]); }
    k.band('trim', AP, 16.6, 17.05, .28, { under: true }); if (near) for (const i of [1, 2, 3, 4]) { const [x, z] = AP[i], a = Math.atan2(z + 47, x - .4); k.within({ x: x + Math.cos(a) * .4, z: z + Math.sin(a) * .4, r: a + Math.PI / 2 }, () => { k.block('stone', [0, 7, 0], [1, 14, 1.2]); k.prism('stone', rect(.9, .9), 14, 17.2); k.spire('trim', oct(.42), 17.2, 20.2); finial(19.8); }); }
    for (const [x0, x1, z0] of [[-12.4, -7.9, -49.8], [8.6, 13, -49.2]]) { const w = x0 < 0, o = w ? x0 : x1, i = w ? x1 : x0, c = (z0 - 42.8) / 2, L = -42.8 - z0; k.within({ x: o, z: c, r: w ? -Math.PI / 2 : Math.PI / 2 }, () => k.wall('stone', [-L / 2, 0], [L / 2, 0], 0, 5.6, bays(2, .6, L - .6, lancet(0, 1.1, 1.8, 4.4)))); k.wall('stone', [w ? i : o, z0], [w ? o : i, z0].slice(), 0, 5.6, [], { top: w ? [[4.5, 5.6], [0, 10]] : [[4.4, 10], [0, 5.6]] }); k.wall('stone', [w ? o : i, z0], [w ? i : o, z0], 0, 5.6, [], { top: w ? [[4.5, 10], [0, 5.6]] : [[4.4, 5.6], [0, 10]] }); k.quad('roof', [o, 5.6, z0], [o, 5.6, -42.7], [i, 10, -42.7], [i, 10, z0], [w ? -1 : 1, 1, 0]); }
    const V = [[-7.9, -62.5], [-7.9, -49.8], [-12.3, -49.8], [-12.3, -52.9], [-13.7, -52.9], [-13.7, -57.1], [-14.6, -57.1], [-14.6, -60.8], [-13.8, -60.8], [-13.8, -62.5]]; k.prism('stone', V, 0, 4.2, { cap: 'metal' }); k.band('trim', V, 3.9, 4.5, .15, { under: true }); k.within({ x: -7.9, z: -56.1, r: Math.PI / 2 }, () => { if (near) for (const x of [-4, 0, 4]) k.quad('glass', [x - .6, 1.2, -.12], [x + .6, 1.2, -.12], [x + .6, 3.2, -.12], [x - .6, 3.2, -.12], [0, 0, -1]); });

    // ---- Tower.
    k.within({ z: -2.75 }, () => {
      const H = 4.75, G1 = 24.4, G2 = 29, G3 = 43, box = rect(2 * H, 2 * H); const face = (i, fn) => k.within({ r: i * Math.PI / 2 }, () => k.within({ z: -H }, () => fn(i))); // 0 north, 1 east, 2 south, 3 west
      for (let i = 0; i < 4; i++) face(i, () => {
        const L = 2 * H, low = i === 0 ? 27 : 0, win = i === 0 ? [] : near ? [-1.05, 1.05].map((d) => lancet(H + d, 1.7, 14, 21.4)) : [lancet(H, 3.9, 14, 22.4)];
        k.wall('stone', [-H, 0], [H, 0], low, G2, low ? [] : win); k.wall('stone', [-H, 0], [H, 0], G2, G3, [-2, 0, 2].map((d) => ({ ...lancet(H + d, 1.36, 30.2, d ? 40.2 : 41), depth: .8, glass: 'void' })));
        if (near) {
          if (i) { k.archivolt('trim', [-H, 0], [H, 0], H, 18.6, 2.15, .4, .25, { rise: 4.3 }); k.block('trim', [0, 13.7, -.12], [5, .25, .24], { skip: 's' }); }
          for (const d of [-2, 0, 2]) { for (let j = 0; j < 13; j++) k.block('trim', [d, 30.9 + j * .72, .4], [1.3, .16, .5], { skip: '', }); k.archivolt('trim', [-H, 0], [H, 0], H + d, d ? 38.9 : 39.7, .68, .3, .2, { rise: 1.32 }); }
          for (const d of [-3, -1, 1, 3]) k.column('trim', d, -.2, .16, 30.2, d % 3 ? 39 : 39, { seg: 6 });
          for (let j = 0; j < 7; j++) { const x = (j - 3) * .92; k.quad('void', [x - .27, 26, -.08], [x + .27, 26, -.08], [x + .27, 27.6, -.08], [x - .27, 27.6, -.08], [0, 0, -1]); k.poly('void', [[x - .27, 27.6, -.08], [x + .27, 27.6, -.08], [x, 28.1, -.08]], [0, 0, -1]); k.block('trim', [x + .46, 27, -.13], [.16, 2, .26], { skip: 's' }); }
          for (let j = 0; j < 15; j++) k.block('trim', [(j - 7) * .5, 42.2, -.15], [.26, .55, .3], { skip: 's' });
        }
        k.block('trim', [0, 25.2, -.2], [7.4, .4, .5], { skip: 's' }); k.quad('copper', [-3.7, 28.7, -.75], [3.7, 28.7, -.75], [3.7, 29.9, .05], [-3.7, 29.9, .05], [0, 1, -1]); k.block('trim', [0, 28.5, -.36], [7.4, .4, .74], { skip: 's' }); k.block('trim', [0, 42.7, -.2], [7.4, .4, .5], { skip: 's' });
        // clock in its gable
        k.wall('stone', [-3.4, -.05], [3.4, -.05], G3, 44, [], { top: [[6.8, 44], [5.2, 44], [3.4, 48.6], [1.6, 44], [0, 44]] }); k.poly('stone', [[1.8, 44, .5], [0, 48.6, .5], [-1.8, 44, .5]], [0, 0, 1]); coping(0, 1.85, 44, 48.5, -.05, .6, .2); k.poly('dial', circle(1.18, S(18, 10)).map(([a, b]) => [a, 45.25 + b, -.2]), [0, 0, -1]);
        if (near) { for (let j = 0; j < 12; j++) { const t = j * Math.PI / 6; k.block('void', [Math.sin(t) * .95, 45.25 + Math.cos(t) * .95, -.24], [.11, .2, .06], { skip: 's', }); } } for (const [t, l, w] of [[-55, .62, .12], [60, .92, .08]]) { const x = Math.sin(t * Math.PI / 180), y = Math.cos(t * Math.PI / 180), q = (a, b) => [-(x * a + y * b), 45.25 + y * a - x * b, -.31]; k.poly('void', [q(-.15, w), q(l, w * .5), q(l, -w * .5), q(-.15, -w)], [0, 0, -1]); }
        // spire lucarnes
        const [P0, P1, P2] = SPEC.spire; for (const [y, w, h, z] of near ? [[P0 + .7, 2, 3.7, .5], [P1 + .5, .9, 2, 1.95], [P2 + .4, .6, 1.3, 3]] : [[P0 + .7, 2, 3.7, .5]]) { k.wall('copper', [-w / 2, z], [w / 2, z], y, y + h, near ? [{ u: w / 2, w: w * .62, y0: y + h * .12, y1: y + h * .95, arch: w * .45, pointed: true, depth: .2, glass: 'void', mull: 1, bar: .1 }] : [{ u: w / 2, w: w * .6, y0: y + h * .12, y1: y + h * .95, glass: 'void' }], { top: [[w, y + h], [w / 2, y + h + w * 1.25], [0, y + h]] }); for (const s of [-1, 1]) { k.quad('copper', [s * w / 2, y, z], [s * w / 2, y, z + 1.8], [s * w / 2, y + h, z + 1.8], [s * w / 2, y + h, z], [s, 0, 0]); k.quad('copper', [s * w / 2, y + h, z], [0, y + h + w * 1.25, z], [0, y + h + w * 1.25, z + 2.4], [s * w / 2, y + h, z + 2.4], [s, .7, 0]); } }
      });
      k.flat('copper', box, G3 + .4);
      // Angle buttresses in three set-backs, each closed by gablets, and the corner pinnacles.
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const y00 = sz < 0 ? 16 : 0, stageAt = (o, w, y0, y1) => { const c = H - w / 2 + .12; for (const [a, b, ax] of [[H + o / 2 - w / 2 + .06, c, 0], [c, H + o / 2 - w / 2 + .06, 1]]) { const lx = ax ? w : w + o - .12, lz = ax ? w + o - .12 : w; k.block('stone', [sx * a, (y0 + y1) / 2, sz * b], [lx, y1 - y0, lz], { skip: 'b' }); } };
        const gablet = (o, w, y, h) => { for (const ax of [0, 1]) k.within({ x: ax ? sx * (H - w / 2 + .12) : sx * (H + o), z: ax ? sz * (H + o) : sz * (H - w / 2 + .12), r: ax ? (sz < 0 ? 0 : Math.PI) : (sx < 0 ? -Math.PI / 2 : Math.PI / 2) }, () => { const v = w / 2 + .12; k.poly('trim', [[-v, y, -.12], [v, y, -.12], [0, y + h, -.12]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('trim', [s * v, y, -.12], [0, y + h, -.12], [0, y + h, o + .3], [s * v, y, o + .3], [s, .6, 0]); k.quad('trim', [-v, y, -.12], [v, y, -.12], [v, y, .1], [-v, y, .1], [0, -1, 0]); }); };
        stageAt(1.35, 2.1, y00, 12); if (near && sz > 0) { stageAt(1.6, 2.4, 0, 1.4); stageAt(1.5, 2.25, 11.6, 12); } stageAt(1.15, 1.9, 12, G1); gablet(1.15, 1.9, G1 - .1, 3.1); stageAt(.85, 1.7, G1, 35.4); gablet(.85, 1.7, 35.2, 2); stageAt(.62, 1.55, 35.4, 47); gablet(.62, 1.55, 42.4, 2); gablet(.62, 1.55, 46.9, 2.3);
        k.within({ x: sx * (H - .5), z: sz * (H - .5) }, () => { k.spire('trim', rect(2, 2), 47, 50.4); k.walls('stone', oct(.62), 47, 51.4); k.band('trim', oct(.62), 51.2, 51.6, .16, { lid: true, under: true, solid: true }); k.spire('trim', oct(.6), 51.6, 55); finial(54.6); });
        k.within({ x: sx * 3.9, z: sz * 3.9, r: Math.atan2(-sz, -sx) }, () => k.quad('copper', [0, 49.6, -.12], [0, 49.6, .12], [2.6, 52.6, .12], [2.6, 52.6, -.12], [0, 1, 0]));
      }
      if (near) for (const s of [-1, 1]) for (const z of [-2.6]) k.block('trim', [s * (H + .1), 12, z + 2.6], [.3, .35, 5.6]);
      // Octagonal copper spire with two galleries, crockets, lantern and vane.
      k.loft('metal', oct(4.55), 43.3, oct(4.05), SPEC.spire[0] + .05); const [Y0, Y1, Y2, Y3] = SPEC.spire, r = [4, 2.55, 1.55, .32], P = [Y0, Y1, Y2, Y3]; for (let i = 0; i < 3; i++) { k.loft('copper', oct(r[i]), P[i], oct(r[i + 1] - (i < 2 ? .06 : 0)), P[i + 1]); if (near) for (const [c, s] of circle(1 / Math.cos(Math.PI / 8), 8, 0, 0, Math.PI / 8)) for (let j = 1; j < 11; j++) { const t = j / 11, R0 = r[i] + (r[i + 1] - r[i]) * t + .05; k.block('metal', [c * R0, P[i] + (P[i + 1] - P[i]) * t, s * R0], [.15, .15, .15], { skip: 'b' }); } }
      for (const [i, y] of [[1, Y1], [2, Y2]]) { k.band('metal', oct(r[i] - .02), y - .5, y - .25, .12, { under: true }); k.band('metal', oct(r[i]), y - .1, y + .22, .2, { lid: true, under: true }); }
      k.lathe('metal', 0, 0, [[.34, Y3 - .1], [.44, Y3], [.4, Y3 + .9], [.5, Y3 + 1], [.1, Y3 + 1.5], [.05, 92.7], [0, 92.9]], S(8, 4)); k.block('metal', [0, 91.6, 0], [1.9, .1, .1], { skip: '', r: .5 }); k.within({ r: .5 }, () => { for (const s of [-1, 1]) k.poly('metal', [[.55, 91.35, s * .03], [1.05, 91.65, s * .03], [.55, 91.95, s * .03]], [0, 0, s]); });
    });
    // South porch.
    k.within({ z: 3.4, r: Math.PI }, () => { porch(6.4, 2.6, 5.8, 11, 3, 6.4); for (const s of [-1, 1]) turret(s * 3.3, -2.3, .68, 8.6, 12.8); });
  });
  return k.finish();
}
