import { masonry, rect, bays, outward, offset } from './gare-de-nimes-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X along the tracks (north-east), the monumental front faces -Z (avenue Feuchères), the forecourt lies on +Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { void: 'glass' }, far: { void: 'glass', lattice: 'glass', louvre: 'roof', platform: 'stone', soffit: 'roof', wood: 'stone' } }), { near } = k;
  const DECK = 7.1, X = 52.6, F = -2.4, B = 3.6; // track level, half length and depth of the front building
  const step = 2 * X / 23, bayX = (i) => -X + (i + .5) * step;

  k.within({ x: SPEC.hall[0], z: SPEC.hall[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Front: 23 arcades under 23 round-headed windows, the clock in the middle bay, eight pediments.
    const a = [-X, F], c = [X, F], us = Array.from({ length: 23 }, (_, i) => bayX(i) + X);
    const low = us.map((u) => ({ u, w: 3.3, y0: 0, y1: 5.6, arch: true, depth: 1.1, glass: 'void', side: 'stone' })), up = us.filter((_, i) => i !== 11).map((u) => ({ u, w: 2.7, y0: 8.3, y1: 12.1, arch: true, depth: .5, side: 'trim' }));
    k.wall('stone', a, c, 0, 14.7, [...low, ...up]);
    k.block('trim', [0, 7.05, F - .2], [2 * X + .5, .5, .4], { skip: 's' }); k.block('trim', [0, 14.25, F - .35], [2 * X + .9, .9, .7], { skip: 's' });
    if (near) {
      k.block('trim', [0, 13.3, F - .12], [2 * X + .2, .3, .24], { skip: 's' }); k.block('trim', [0, 8.05, F - .12], [2 * X + .2, .3, .24], { skip: 's' });
      for (const u of us) k.archivolt('trim', a, c, u, 3.95, 1.67, .4, .2, { steps: 10 }); for (const o of up) k.archivolt('trim', a, c, o.u, 10.75, 1.37, .32, .16, { steps: 8 });
      for (let i = 0; i <= 23; i++) { const x = Math.max(-X + .35, Math.min(X - .35, -X + i * step)); k.block('trim', [x, 10.7, F - .11], [.62, 5, .22], { skip: 'sbt' }); k.block('trim', [x, 3.9, F - .1], [1.25, .34, .2], { skip: 's' }); }
    } else for (let i = 0; i <= 23; i += 1) k.block('trim', [Math.max(-X + .35, Math.min(X - .35, -X + i * step)), 10.7, F - .11], [.62, 5, .22], { skip: 'sbt' });
    const dial = (r, z, mat, n = near ? 20 : 10) => k.poly(mat, Array.from({ length: n }, (_, i) => [r * Math.cos(i * 2 * Math.PI / n), 10.9 + r * Math.sin(i * 2 * Math.PI / n), z]), [0, 0, -1]);
    dial(1.15, F - .12, near ? 'trim' : 'glass'); dial(.85, F - .24, 'white'); if (near) { k.quad('glass', [-.05, 10.85, F - .32], [.05, 10.85, F - .32], [.05, 11.5, F - .32], [-.05, 11.5, F - .32], [0, 0, -1]); k.quad('glass', [0, 10.85, F - .32], [0, 10.95, F - .32], [-.45, 10.75, F - .32], [-.45, 10.65, F - .32], [0, 0, -1]); }
    // Ends and back of the front building; its roof is a narrow terrace.
    const end = [{ u: 3, w: 2.7, y0: 8.3, y1: 12.1, arch: true, depth: .5, side: 'trim' }];
    k.wall('stone', [X, F], [X, B], 0, 14.7, end); k.wall('stone', [-X, B], [-X, F], 0, 14.7, end); k.wall('stone', [X, B], [-X, B], DECK, 14.7, near ? up.map((o) => ({ ...o, u: 2 * X - o.u })) : []);
    k.flat('stone', rect(2 * X, B - F, 0, (B + F) / 2), 14.7);
    // Balustrades and pediments in the rhythm two bays / one bay.
    const D = 1.5, z0 = F - .05;
    for (let g = 0; g < 8; g++) {
      const x = -X + (3 * g + 1) * step, w = step + .15, front = [[-w, 14.7], [w, 14.7], [w, 16.1], [0, 18.2], [-w, 16.1]];
      k.within({ x }, () => {
        for (const [z, s] of [[z0, -1], [z0 + D, 1]]) k.poly('stone', front.map(([u, y]) => [u, y, z]), [0, 0, s]);
        for (const s of [-1, 1]) { k.quad('stone', [s * w, 14.7, z0], [s * w, 14.7, z0 + D], [s * w, 16.1, z0 + D], [s * w, 16.1, z0], [s, 0, 0]);
          const p = (u, y, z) => [s * u, y, z], zf = z0 - .3, zb = z0 + D + .15, q = [[w + .4, 16.1], [0, 18.3], [0, 18.75], [w + .4, 16.55]]; k.poly('trim', q.map(([u, y]) => p(u, y, zf)), [0, 0, -1]); k.poly('trim', q.map(([u, y]) => p(u, y, zb)), [0, 0, 1]); k.quad('trim', p(w + .4, 16.55, zf), p(0, 18.75, zf), p(0, 18.75, zb), p(w + .4, 16.55, zb), [s, 2, 0]); k.quad('trim', p(w + .4, 16.1, zf), p(w + .4, 16.55, zf), p(w + .4, 16.55, zb), p(w + .4, 16.1, zb), [s, 0, 0]); if (near) k.quad('trim', p(w + .4, 16.1, zf), p(0, 18.3, zf), p(0, 18.3, zb), p(w + .4, 16.1, zb), [-s, -2, 0]); }
        const n = near ? 10 : 6; k.poly(near ? 'wood' : 'stone', Array.from({ length: n + 1 }, (_, i) => [1.45 * Math.cos(i / n * Math.PI), 15.05 + 1.45 * Math.sin(i / n * Math.PI), z0 - .11]), [0, 0, -1]); if (near) k.archivolt('trim', [-w, z0], [w, z0], w, 15.05, 1.45, .32, .26, { steps: 10 });
      });
      if (g < 7) { const m = x + 1.5 * step, L = step - .3; k.block('trim', [m, 15.65, F + .35], [L, .25, .55], { skip: 'ew' }); k.block('trim', [m, 14.85, F + .35], [L, .3, .5], { skip: 'ewb' }); if (near) for (let i = 0; i < 9; i++) k.block('trim', [m - L / 2 + (i + .5) * L / 9, 15.26, F + .35], [.22, .54, .24], { skip: 'bt' }); else k.quad('stone', [m - L / 2, 15, F + .3], [m + L / 2, 15, F + .3], [m + L / 2, 15.52, F + .3], [m - L / 2, 15.52, F + .3], [0, 0, -1]); }
    }

    // Train hall: a shallow curved roof, seven panels raised above their neighbours with glazed upstands between.
    const curve = [[3.6, 14.6], [6, 15.3], [9, 16.1], [12, 16.6], [15, 16.7], [18, 16.4], [21, 15.8], [24, 15], [26.4, 14.35]], P = near ? curve : [curve[0], curve[2], curve[4], curve[6], curve[8]];
    const lift = (z) => .35 + 1.05 * Math.sin((z - 3.6) / 22.8 * Math.PI), cuts = [-50.6, -41.6, -30.6, -26.6, -16, -12, -1.4, 2.6, 13.4, 17.4, 28.3, 32.3, 45, 49.6];
    cuts.slice(0, -1).forEach((x0, i) => { const x1 = cuts[i + 1], hi = i % 2 ? 1 : 0, y = ([z, h]) => h + (hi ? lift(z) : 0);
      for (let j = 0; j < P.length - 1; j++) { const p = P[j], q = P[j + 1]; k.quad('roof', [x0, y(p), p[0]], [x1, y(p), p[0]], [x1, y(q), q[0]], [x0, y(q), q[0]], [0, 1, 0]); k.quad('soffit', [x0, y(p) - .5, p[0]], [x1, y(p) - .5, p[0]], [x1, y(q) - .5, q[0]], [x0, y(q) - .5, q[0]], [0, -1, 0]);
        if (hi) for (const [x, s] of [[x0, -1], [x1, 1]]) k.quad('lattice', [x, p[1] - .1, p[0]], [x, q[1] - .1, q[0]], [x, y(q), q[0]], [x, y(p), p[0]], [s, 0, 0]);
        for (const [x, s, on] of [[x0, -1, i === 0], [x1, 1, i === cuts.length - 2]]) if (on) k.quad('soffit', [x, p[1] - 1.1, p[0]], [x, q[1] - 1.1, q[0]], [x, q[1], q[0]], [x, p[1], p[0]], [s, 0, 0]); }
      const e = P.at(-1); k.quad('soffit', [x0, y(e) - .5, e[0]], [x1, y(e) - .5, e[0]], [x1, y(e), e[0]], [x0, y(e), e[0]], [0, 0, 1]); });
    for (const x of near ? [-50, -38, -28.5, -14, .6, 15.4, 30.3, 40, 49] : [-50, -28.5, .6, 30.3, 49]) k.block('soffit', [x, 10.7, 25.8], [.6, 7.2, .6], { skip: 'bt' });

    // Platform shelter behind the hall with its raised middle room.
    for (const [x0, x1, y0, y1] of [[-51, -8, 14.9, 13.2], [8, 50.6, 14.9, 12.6]]) { k.quad('white', [x0, y0, 27.2], [x1, y0, 27.2], [x1, y1, 34.8], [x0, y1, 34.8], [0, 1, .2]); k.quad('soffit', [x0, y0 - .5, 27.2], [x1, y0 - .5, 27.2], [x1, y1 - .5, 34.8], [x0, y1 - .5, 34.8], [0, -1, 0]); k.quad('white', [x0, y1 - .5, 34.8], [x1, y1 - .5, 34.8], [x1, y1, 34.8], [x0, y1, 34.8], [0, 0, 1]); k.quad('soffit', [x0, y0 - .5, 27.2], [x1, y0 - .5, 27.2], [x1, y0, 27.2], [x0, y0, 27.2], [0, 0, -1]); for (const [x, s] of [[x0, -1], [x1, 1]]) k.quad('white', [x, y0 - .5, 27.2], [x, y1 - .5, 34.8], [x, y1, 34.8], [x, y0, 27.2], [s, 0, 0]); }
    k.walls('stone', rect(101, 5.4, 0, 31), DECK, 12, (i, L) => bays(Math.max(1, Math.round(L / (near ? 5.3 : 10.6))), .3, L - .3, { w: near ? 2.6 : 5, y0: DECK, y1: 10.6, depth: .3 }));
    k.prism('roof', rect(15.6, 7.3, -2, 31.6), 12, 17.5, { cap: 'roof' }); k.flat('white', rect(100, 5, 0, 36.6), 12.05); k.flat('soffit', rect(100, 5, 0, 36.6), 11.75, false); k.walls('white', rect(100, 5, 0, 36.6), 11.75, 12.05);

    // Buildings and canopies on the platforms either side.
    const tiled = (x0, x1, z0, z1, h, r) => { k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2 }, () => { const w = x1 - x0, d = z1 - z0, g = rect(w, d); k.walls('stone', g, DECK, h, (i, L) => bays(Math.max(1, Math.round(L / (near ? 4.4 : 8.8))), .4, L - .4, { w: near ? 1.5 : 3, y0: 8.4, y1: 11.2, depth: .3 })); k.roof('tile', w + 1.4, d + 1.4, h, r, { hip: 4, eave: true }); }); };
    tiled(-112.5, -58, 25.4, 34.4, 13.4, 1.9); tiled(63.5, 112, 28.6, 37, 13, 2.3); k.prism('stone', rect(9, 7, -129, 29), DECK, 11.9, { cap: 'tile' }); k.prism('stone', rect(5, 6, 131.5, 31.5), DECK, 13.8, { cap: 'tile' });
    for (const [x0, x1, z0, z1] of [[-81, -53, 8, 13.2], [53.5, 107, 8.6, 13.6], [-77, -53.2, 21.8, 27.4], [51, 62, 22, 28]]) { const r = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2); k.prism('white', r, 11.1, 11.6); k.flat('soffit', r, 11.1, false); const n = Math.round((x1 - x0) / (near ? 9 : 18)); for (let i = 0; i < n; i++) k.block('soffit', [x0 + (i + .5) * (x1 - x0) / n, 9.1, (z0 + z1) / 2], [.4, 4, .4], { skip: 'bt' }); }

    // Viaduct: arcaded retaining walls round the raised tracks, ballast and platforms on top.
    const V = outward(SPEC.viaduct), n = V.length, hall = (p, q) => Math.abs(p[0] + q[0]) / 2 < 53.2 && Math.max(p[1], q[1]) < 6;
    const box = (p, q) => Math.min(p[1], q[1]) > 53.5 && Math.max(Math.abs(p[0]), Math.abs(q[0])) < 13.6;
    V.forEach((p, i) => { const q = V[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (hall(p, q) || box(p, q)) return; const m = Math.floor((L - 1) / (near ? 8.2 : 8.2));
      k.wall('viaduct', p, q, 0, 8, m > 0 ? bays(m, .5, L - .5, { w: 5.6, y0: 0, y1: 5.7, arch: true, depth: .8, glass: 'louvre', side: 'viaduct', steps: near ? 10 : 6 }) : []);
      k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { k.block('viaduct', [L / 2, 7, -.22], [L, .4, .44], { skip: 'sew' }); if (near) k.quad('viaduct', [0, DECK, .45], [L, DECK, .45], [L, 8, .45], [0, 8, .45], [0, 0, 1]); k.quad('viaduct', [0, 8, 0], [L, 8, 0], [L, 8, .45], [0, 8, .45], [0, 1, 0]); }); });
    k.flat('ballast', V, DECK);
    // Four tracks: dark sleeper beds, with rails in the near version.
    for (const line of [[[-239, 9], [-153, 15.7], [152, 15.7], [227.8, 17]], [[-239.3, 13], [-153, 18.7], [152, 18.7], [228, 20.5]], [[-239.6, 17], [-150, 33.4], [-134, 40.3], [110, 41], [142, 38.4], [200, 28.7], [228.4, 25]], [[-238.8, 4], [-54, 4.8]]]) for (let i = 1; i < line.length; i++) {
      const [a, c] = [line[i - 1], line[i]], L = Math.hypot(c[0] - a[0], c[1] - a[1]), nx = -(c[1] - a[1]) / L, nz = (c[0] - a[0]) / L, strip = (mat, o, w, y) => k.quad(mat, ...[[a, o - w], [c, o - w], [c, o + w], [a, o + w]].map(([p, d]) => [p[0] + nx * d, y, p[1] + nz * d]), [0, 1, 0]);
      strip('soffit', 0, 1.15, DECK + .06); if (near) for (const o of [-.72, .72]) strip('white', o, .09, DECK + .12); }
    for (const [x0, x1, z0, z1] of [[-150, -53, 7, 13.6], [53, 150, 8, 14], [-140, -53, 20.8, 36.6], [53, 135, 21.6, 38]]) k.prism('platform', rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), DECK, 7.75);
    // Glazed entrance on the forecourt side.
    const lob = rect(26, 9, 0, 58.4); k.walls('lattice', lob, 0, 6.2, null); k.prism('white', offset(lob, .5), 6.2, 6.75, { bottom: true, cap: 'ballast' }); if (near) for (let i = 0; i <= 6; i++) k.block('white', [-13 + i * 26 / 6, 3.1, 63], [.3, 6.2, .3], { skip: 'bt' });
  });
  return k.finish();
}
