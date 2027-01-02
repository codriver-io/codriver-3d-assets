import { masonry, rect } from './colonne-vendome-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: the column's axis, x across the square. The shaft tapers from 1.95 m to 1.6 m under 22 turns of relief.
const Y0 = 8.3, Y1 = 36.2, TURNS = 22, radius = (y) => 1.95 - .35 * ((y - Y0) / (Y1 - Y0)) ** 1.3;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k, S = near ? 24 : 12, ring = (t, r, y) => [Math.cos(t) * r, y, Math.sin(t) * r];
  k.within({ x: -4.7, z: 3.3, r: 33 * Math.PI / 180 }, () => {
    // Granite steps, bronze pedestal with its trophies, cornice, garlands and four eagles.
    k.prism('granite', rect(7.6, 7.6), 0, .45); k.prism('granite', rect(6.8, 6.8), .45, 1.1); k.band('dark', rect(5.8, 5.8), 1.1, 1.9, .3, { lid: true }); k.prism('bronze', rect(5.8, 5.8), 1.1, 5.7, { top: false }); k.band('light', rect(5.8, 5.8), 5.7, 6.05, .2, { lid: true, under: true }); k.band('bronze', rect(5.8, 5.8), 6.05, 6.5, .5, { lid: true, under: true }); k.prism('dark', rect(4.9, 4.9), 6.5, 7.35);
    for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => {
      const f = -2.9; if (i === 0) k.wall('dark', [-.75, f - .12], [.75, f - .12], 1.9, 4.3, []);
      if (near) { for (const x of [-2.55, 2.55]) k.block('light', [x, 3.8, f - .06], [.3, 3.5, .12], { skip: 's' }); let seed = 5 + i; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; for (let c = 0; c < 8; c++) for (let r = 0; r < 6; r++) { const x = -2.1 + c * .58, y = 2.3 + r * .56; if (i === 0 && Math.abs(x) < 1.1 && y < 4.6) continue; k.boss(rnd() < .3 ? 'dark' : 'bronze', x + rnd() * .2, y + rnd() * .2, f, .26 + rnd() * .14, .24 + rnd() * .14, .1, rnd() * 3, 6); }
        const n = 10; for (let j = 0; j < n; j++) { const q = (t) => [-1.9 + 3.8 * t, 7.05 - .5 * Math.sin(Math.PI * t)], [x0, y0] = q(j / n), [x1, y1] = q((j + 1) / n); k.quad('light', [x0, y0 - .16, -2.62], [x1, y1 - .16, -2.62], [x1, y1 + .16, -2.62], [x0, y0 + .16, -2.62], [0, 0, -1]); k.quad('light', [x0, y0 + .16, -2.62], [x1, y1 + .16, -2.62], [x1, y1 + .16, -2.45], [x0, y0 + .16, -2.45], [0, 1, 0]); } }
      // Eagle on the corner, wings folded back along both sides.
      k.within({ x: 2.72, z: -2.72, r: Math.PI / 4 }, () => { k.lathe('dark', 0, 0, near ? [[.3, 6.5], [.42, 7], [.3, 7.6], [.16, 7.9], [.19, 8.05], [0, 8.2]] : [[.38, 6.5], [.4, 7.3], [0, 8.2]], near ? 7 : 4); if (near) k.block('dark', [0, 7.98, -.22], [.12, .12, .22], { skip: '' }); for (const s of [-1, 1]) for (const g of [0, .1]) k.poly('dark', [[s * .22, 6.9, .1 + g], [s * .85, 6.75, .5 + g], [s * 1.35, 7.35, .75 + g], [s * 1.4, 8.15, .8 + g], [s * .95, 8.2, .55 + g], [s * .25, 7.8, .12 + g]], [0, 0, g ? 1 : -1]); });
    });
    // Laurel torus, shaft and the spiral band.
    k.lathe('light', 0, 0, [[2.35, 7.35], [2.55, 7.7], [2.35, 8.1], [1.98, 8.3]], S);
    if (near) {
      k.lathe('bronze', 0, 0, Array.from({ length: 8 }, (_, i) => { const y = Y0 + (Y1 - Y0) * i / 7; return [radius(y), y]; }), S);
      const total = TURNS * S, at = (j, r, dy) => { const y = Y0 + (Y1 - Y0) * j / total; return ring(j / S * Math.PI * 2, radius(y) + r, Math.min(Y1, y + dy)); };
      for (let i = 0; i < total; i++) { const m = (i + .5) / S * Math.PI * 2; k.quad('dark', at(i, .1, 0), at(i + 1, .1, 0), at(i + 1, .1, .17), at(i, .1, .17), [Math.cos(m), 0, Math.sin(m)]); k.quad('dark', at(i, .1, .17), at(i + 1, .1, .17), at(i + 1, 0, .17), at(i, 0, .17), [0, 1, 0]); }
    } else {
      // Far: the shaft itself is cut into a coarser spiral of two tones.
      const p = (Y1 - Y0) / 13, clip = (y) => Math.min(Y1, Math.max(Y0, y)), P = (j, y) => ring(j / S * Math.PI * 2, radius(clip(y)), clip(y));
      for (let j = -S; j < 13 * S; j++) { const a = Y0 + p * j / S, c = Y0 + p * (j + 1) / S, m = (j + .5) / S * Math.PI * 2; for (const [t0, t1, mat] of [[0, .78, 'bronze'], [.78, 1, 'light']]) if (clip(c + p * t1) - clip(a + p * t0) > .01) k.quad(mat, P(j, a + p * t0), P(j + 1, c + p * t0), P(j + 1, c + p * t1), P(j, a + p * t1), [Math.cos(m), 0, Math.sin(m)]); }
    }
    // Soldiers, horses and guns, marching up the band as small raised shapes.
    if (near) { let seed = 21; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pitch = (Y1 - Y0) / TURNS; for (let i = 0; i < TURNS * 26; i++) { const f = i / 26, y = Y0 + pitch * f + .2, t = f * Math.PI * 2 + rnd() * .08, w = .07 + rnd() * .09, h = pitch * (.52 + rnd() * .2), r = radius(y) + .055, q = (dt, dy) => ring(t + dt / r, r, y + dy), l = (rnd() - .5) * .1; if (y + h > Y1) break; k.poly(rnd() < .6 ? 'light' : 'dark', [q(-w, 0), q(w, .02), q(w * .9 + l, h * .7), q(.05 + l, h * .78), q(.05 + l, h), q(l - .05, h), q(l - .05, h * .78), q(l - w * .8, h * .66)], [Math.cos(t), 0, Math.sin(t)]); } }
    // Capital, square platform with railing, drum, cap and the emperor in Roman dress.
    k.lathe('light', 0, 0, [[1.6, 36.2], [1.72, 36.5], [2.05, 37]], S); k.prism('bronze', rect(4.5, 4.5), 37, 37.55, { bottom: true });
    for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => { const n = near ? 9 : 3; for (let j = 0; j < n; j++) k.block('dark', [-2.15 + 4.3 * j / n, 38.05, -2.15], [near ? .07 : .14, 1, near ? .07 : .14], { skip: 'b' }); for (const y of near ? [38, 38.55] : [38.5]) k.block('dark', [0, y, -2.15], [4.3, near ? .08 : .16, near ? .08 : .14], { skip: '' }); });
    k.lathe('bronze', 0, 0, [[1.4, 37.55], [1.36, 39.5]], S); k.lathe('light', 0, 0, [[1.36, 39.5], [1.55, 39.6], [1.55, 39.8], [1.35, 39.9]], S); k.lathe('bronze', 0, 0, [[1.35, 39.9], [1.18, 40.4], [.8, 40.8], [.62, 40.95], [.62, 41.2], [0, 41.2]], S); if (near) k.block('dark', [0, 38.45, -1.36], [.7, 1.7, .16], { skip: 'sb' });
    const y = 41.2, h = 3.3, at = (r, t) => [r * h, y + t * h]; k.lathe('dark', 0, 0, near ? [at(.15, 0), at(.12, .3), at(.105, .55), at(.14, .76), at(.045, .85)] : [at(.14, 0), at(.12, .74), at(.045, .85)], near ? 8 : 4); k.lathe('dark', 0, 0, [at(.045, .85), at(.07, .91), at(.055, .97), at(0, 1)], near ? 7 : 4);
    if (!near) { k.loft('dark', rect(1.2, .75), y, rect(1.5, .7), y + 2.45); k.flat('dark', rect(1.5, .7), y + 2.45); k.lathe('dark', 0, 0, [[.34, y + 2.45], [.38, y + 2.9], [0, y + h]], 5); }
    if (near) { k.block('dark', [.5, y + 2.05, -.1], [.75, .18, .18], { r: .3, skip: '' }); k.lathe('dark', .86, -.0, [[0, y + 2.1], [.17, y + 2.27], [0, y + 2.46]], 6); k.block('dark', [-.44, y + 1.8, 0], [.16, 1, .2], { skip: '' }); k.block('dark', [-.6, y + 1.35, -.2], [.06, 1.9, .06], { skip: '' }); k.block('dark', [0, y + 1.1, .26], [.72, 2.1, .22], { skip: '' }); }
  });
  return k.finish();
}
