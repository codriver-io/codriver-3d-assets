import { masonry, rect } from './fort-saint-nicolas-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local metres, +X east and +Z south, unturned: the works are irregular. y = 0 is the boulevard cut through the fort.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', glass: 'dark' } }), { near } = k, turrets = [];
  const opt = { deck: 'deck', trim: 'trim' }, work = (ring, y0, y1, o = {}) => k.rampart('stone', ring, y0, y1, { ...opt, ...o });
  // Lower fort on the harbour: a court closed by thick walls, the pentagonal bastion and its terrace.
  const court = [[-7.7, -41.5], [-5.5, -130], [-6.5, -154], [18.5, -157.5], [25, -139], [36, -71], [35.5, -41.5]];
  const low = [[-18.5, -41], [-12.4, -131], [-32, -150], [-28.6, -164], [-10, -181], [26, -192], [39.6, -119], [40.5, -70], [38, -41]];
  work(low, -2.5, 5.2, { by: .8, t: 1.6, hole: court }); court.forEach((p, i) => k.wall('stone', court[(i + 1) % court.length], p, .3, 5.2)); k.flat('deck', court, .3);
  work([[-18.5, -41], [-12.4, -131], [-5.4, -130.5], [-8, -41]], 5.2, 9.2, { by: .1, t: 1, ph: 1.1 });
  work([[35.6, -119], [71, -117.8], [80.4, -84.5], [41.4, -70.2]], -2.5, 9.3, { deck: 'roof', by: 1, t: 2.2, ph: 1.4 }); k.prism('stone', rect(13, 12, 54, -96), 9.3, 11.4, { cap: 'deck' });
  work([[41, -70.6], [72, -81], [90, -40.5], [38.5, -41]], -2.5, 4.1, { by: .5, ph: 1 });
  if (near) for (let i = 0; i < 9; i++) { const z = -52 - i * 8; k.quad('dark', [35.2 + i * -.03, .6, z], [35.2, .6, z + 2.4], [35.2, 3.2, z + 2.4], [35.2, 3.2, z], [-1, 0, 0]); }
  // Hill of the upper fort: rock and grass in three steps, hidden by the real ground where the map has relief.
  const foot = [[-128, 15], [-104, 18], [-92, -8], [-32, -16], [34, -15.5], [62, -6], [91, -8], [90, 30], [84, 62], [73, 92], [73, 122], [56, 134], [62, 164], [38, 186], [-8, 197], [-60, 190], [-93, 172], [-121, 120], [-119, 70]];
  const mid = [[-104, 28], [-92, 22], [-84, 2], [-32, -4], [26, -1.5], [58, 3], [80, 6], [76, 30], [67, 60], [57, 88], [59, 112], [48, 128], [47, 160], [28, 176], [-8, 187], [-58, 181], [-84, 166], [-108, 118], [-107, 70]];
  const high = [[-60, 40], [-54, 34], [-47, 30], [-32, 30], [0, 26], [20, 26], [52, 30], [62, 36], [59, 60], [51, 88], [55, 106], [46, 120], [44.5, 160], [12, 166], [-8, 174], [-56, 172], [-78, 160], [-88, 118], [-82, 76]];
  // Rock is not cut level: the ledge half-way up rises and falls, and below it the cliff is steeper than above.
  const ledge = mid.map((_, i) => 15 + (i > 3 && i < 15 ? [2.4, -1.8, 1.2, 2.8, -2.4, .8, 2.2, -2.8, 1.6, -1, 2][i % 11] : 0)), lvl = (y, i) => Array.isArray(y) ? y[i] : y; for (let i = 4; i < 14; i++) mid[i] = [mid[i][0] * .6 + foot[i][0] * .4, mid[i][1] * .6 + foot[i][1] * .4];
  // The harbour side is a bare cliff right up to the walls; the other slopes are grown over above their rock foot.
  const step = (mat, a, ya, b, yb, i) => { const j = (i + 1) % a.length, n = [a[j][1] - a[i][1], .4, a[i][0] - a[j][0]]; const P = [[a[i][0], lvl(ya, i), a[i][1]], [a[j][0], lvl(ya, j), a[j][1]], [b[j][0], lvl(yb, j), b[j][1]], [b[i][0], lvl(yb, i), b[i][1]]]; if (mat !== 'rock') return k.quad(mat, ...P, n);
    // Bare rock is broken up: ledges and hollows between fixed edges, the same in both versions.
    const c = Math.max(1, Math.round(Math.hypot(a[j][0] - a[i][0], a[j][1] - a[i][1]) / (near ? 9 : 18))), R = near ? 3 : 2, l = Math.hypot(n[0], n[2]), rnd = (p, q, s) => { const v = Math.sin((i * 31 + p * 7.3 + q * 17.7 + s * 3.1 + (lvl(ya, 0) > 0 ? 15 : 0)) * 12.9898) * 43758.5453; return v - Math.floor(v) - .5; };
    const at = (p, q) => { const s = p / c, t = q / R, lo = [0, 1, 2].map((v) => P[0][v] * (1 - s) + P[1][v] * s), hi = [0, 1, 2].map((v) => P[3][v] * (1 - s) + P[2][v] * s), o = lo.map((v, w) => v * (1 - t) + hi[w] * t); if (p && p < c && q && q < R) { const d = rnd(p, q, 0) * 5; return [o[0] + n[0] / l * d, o[1] + rnd(p, q, 1) * 3, o[2] + n[2] / l * d]; } return o; };
    for (let p = 0; p < c; p++) for (let q = 0; q < R; q++) { const A = at(p, q), B = at(p + 1, q), C = at(p + 1, q + 1), E = at(p, q + 1); if ((p + q) % 2) { k.poly(mat, [A, B, C], n); k.poly(mat, [A, C, E], n); } else { k.poly(mat, [A, B, E], n); k.poly(mat, [B, C, E], n); } } };
  foot.forEach((p, i) => { step('rock', foot, 0, mid, ledge, i); step(i > 3 && i < 14 ? 'rock' : 'grass', mid, ledge, high, 27, i); }); k.flat('grass', high, 27);
  // Mouth of the old tunnel in the cliff, about 85 m along it from the boulevard.
  k.face([85, 62], [74, 92], (L) => { const u = L / 2, r = 4, y = 3.2; k.slab('trim', u - 5.2, u + 5.2, 0, 8.4, 1.6); k.archivolt('trim', [0, 0], [L, 0], u, y, r, .9, 1.9); k.poly('dark', [[u - r, .1], [u + r, .1], [u + r, y], ...Array.from({ length: 7 }, (_, i) => { const t = (i + 1) / 8 * Math.PI; return [u + r * Math.cos(t), y + r * Math.sin(t)]; }), [u - r, y]].map(([a, b]) => [a, b, -1.75]), [0, 0, -1]); });
  // Outer works towards the boulevard.
  work([[-133, -20.5], [-93.6, -19.5], [-86.6, 3], [-98, 19], [-113, 18]], 0, 21, { by: 2, ph: 1.2, t: 1.6 }); k.lathe('stone', -103, 0, [[5.3, 21], [5.1, 24.2], [2.6, 24.3], [2.3, 28.6]], near ? 14 : 8, { crisp: true }); k.lathe('dark', -103, 0, [[2.3, 28.6], [0, 27.6]], near ? 14 : 8);
  work([[-93, -14], [-36, -23], [-31, -16], [27, -18], [28, -3], [-28, -3], [-34, -8], [-88, 4]], 0, 14.2, { by: 1.2, ph: .8, t: 1 });
  work([[-99, 19], [-87, 4], [-74, 60], [-73, 78], [-80, 78]], 8, 25, { by: 1.4, ph: 1, t: 1.1 });
  // Star-shaped false-braye round the citadel.
  const star = [[-46, 28.5], [-14, 44], [8, 16.5], [30, 42], [67, 29.5], [59, 66], [45, 66], [43.7, 86], [62, 105], [43.6, 117.6], [43.6, 162], [11, 158], [11, 178], [-6, 187], [-26, 176], [-26.5, 161.7], [-80, 176], [-68, 124], [-77, 92], [-47.5, 68]];
  work(star, 20, 32.2, { by: 1.3, ph: 1.5, t: 1.4 });
  work([[-106, 89], [-77, 73], [-61, 122], [-68, 126], [-80, 104], [-89.5, 113]], 16, 34, { by: 2, ph: 2.2, t: 2 });
  work([[-60, 88], [-35, 80], [-33, 90], [-40, 94], [-44, 104], [-38, 113], [-39, 121], [-58, 117], [-66, 98]], 30, 37.4, { by: .7, ph: 1, t: 1 });
  k.prism('stone', rect(11, 15, 9, 46), 32.2, 36.4, { top: false }); k.within({ x: 9, z: 46, r: Math.PI / 2 }, () => k.roof('roof', 16, 12, 36.4, 2.4, { gable: 'stone' }));
  // Citadel: four pointed bastions on a square with an open court.
  const Y = 43.6, yard = [[.7, 80], [13, 80], [7, 115.5], [-12, 115.5]];
  for (const b of [[[-30.5, 53.5], [-9, 63], [-10.5, 86], [-28.6, 85]], [[22.7, 65], [46, 54.5], [38, 83], [22.7, 82]], [[-39, 121], [-24, 121], [-26, 144], [-52, 149.5]], [[9, 119], [30.5, 121.5], [34, 149.5], [8, 142]]]) work(b, 31.6, 41.4, { by: 1.2, ph: 1.6, t: 1.5 });
  work([[-9.4, 74.5], [30, 74.5], [17.5, 128.5], [-24.5, 130.5]], 31.6, Y, { by: 1, ph: 1.6, t: 1.4, hole: yard }); yard.forEach((p, i) => { const q = yard[(i + 1) % 4], a = q, c = p, L = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.round(L / 5); k.wall('stone', a, c, 32.3, Y, Array.from({ length: n }, (_, j) => ({ u: (j + .5) * L / n, w: 2.6, y0: 32.5, y1: 36.6, arch: true, depth: .5, glass: 'dark' }))); }); k.flat('deck', yard, 32.3);
  turrets.push([45, 55.5, Y - .6], [-51, 148.6, Y - .6]);
  for (const [x, z, y] of turrets) k.turret('stone', x, z, y, .8, 3);
  // Gate on the boulevard side.
  k.face([-60, -19.3], [-52, -20.6], (L) => { k.slab('trim', .4, L - .4, 0, 7.4, 1.4); k.quad('dark', [L / 2 - 1.8, .1, -1.52], [L / 2 + 1.8, .1, -1.52], [L / 2 + 1.8, 5, -1.52], [L / 2 - 1.8, 5, -1.52], [0, 0, -1]); });
  return k.finish();
}
