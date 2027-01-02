import { masonry, classic, rect, circle, outward, offset } from './memorial-de-vimy-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { shade: 'stone' } }), { near } = k, q = classic(k, { trim: 'stone', wall: 'stone' });
  // X looks out over the plain (north-east); the ridge rises behind. Zero is the grass at the foot of the front wall.
  k.within({ x: 19.4, z: -16.6, r: -39 * Math.PI / 180 }, () => {
    const G = 6.5, P = 8.1;
    // Grass of the ridge: level behind the monument, falling away on every side.
    { const I = outward([[-22, -33], [13.4, -33], [13.4, 33], [-22, 33]]); k.flat('grass', I, G, true, [[[-14, -20], [12, -20], [12, 20], [-14, 20]].reverse()]); k.quad('grass', [-62, 0, -58], [-22, G, -33], [-22, G, 33], [-62, 0, 58], [-1, 3, 0]);
      for (const s of [-1, 1]) { k.quad('grass', [-62, 0, s * 58], [32, 0, s * 52], [13.4, G, s * 33], [-22, G, s * 33], [0, 3, s]); k.poly('grass', [[13.4, G, s * 33], [32, 0, s * 52], [32.4, 0, s * 33.9]], [2, 3, 0]); k.block('stone', [16.6, 3.2, s * 23.35], [6.6, 6.4, 4.9], { skip: 'b' }); k.block('stone', [23.4, .3, s * 24.65], [7.4, .6, 1.8], { skip: 'b' }); } }
    // Long front wall leaning back, and the terrace behind it.
    { const Z = 21, c = [[27.4, 0], [25.9, 7.3], [18, 7.3], [18, P], [-10.9, P], [-11.3, 6]]; for (let i = 0; i + 1 < c.length; i++) { const [a, y] = c[i], [b, z] = c[i + 1]; k.quad('stone', [a, y, -Z], [a, y, Z], [b, z, Z], [b, z, -Z], [z - y, a - b, 0]); } for (const s of [-1, 1]) k.poly('stone', [...c, [-11.3, 0]].map(([x, y]) => [x, y, s * Z]), [0, 0, s]);
      if (near) { for (let i = 1; i < 7; i++) { const y = i * 1.04, x = 27.4 - 1.5 * y / 7.3; k.quad('shade', [x + .1, y, -Z], [x + .1, y, Z], [x + .09, y + .06, Z], [x + .09, y + .06, -Z], [1, 0, 0]); } } k.block('stone', [25.5, 7.6, 0], [1, .7, 2 * Z], { skip: 'b' }); }
    // Low walls of the rear side, broken by the steps from the ridge.
    for (const s of [-1, 1]) { for (const [x0, x1, y] of [[-11.2, -10.3, 8.9]]) k.block('stone', [(x0 + x1) / 2, (6 + y) / 2, s * 14.3], [x1 - x0, y - 6, 13], { skip: 'b' }); k.block('stone', [1, (6 + 8.9) / 2, s * 20.9], [24, 2.9, .9], { skip: 'b' }); k.block('stone', [-11.6, 7.3, s * 8.4], [2.2, 1.8, 2], { skip: 'b' }); reclining(-11.6, s * 8.4, 8.2, s); }
    function reclining(x, z, y, s) { const r = near ? 6 : 4; k.lathe('stone', x, z + s * .4, [[.55, y], [.6, y + .6], [.45, y + 1.15], [.3, y + 1.3], [.28, y + 1.6], [0, y + 1.75]], r); k.block('stone', [x, y + .28, z - s * .5], [.8, .56, 1.5], { skip: 'b' }); }
    for (let i = 0, n = near ? 7 : 3; i < n; i++) k.block('stone', [-14.9 + 3.7 * (i + .5) / n, 6 + (P - 6) * (i + 1) / n / 2, 0], [3.7 / n + .01, (P - 6) * (i + 1) / n, 14.6], { skip: 'be' });
    // Stepped base of the pylons.
    { const n = near ? 8 : 4; for (let i = 0; i < n; i++) { const t = i / n, a = 9.4 - 5.2 * t, b = 13.4 - 6 * t, y = P + 3 * i / n; k.block('stone', [0, y + 1.5 / n, 0], [2 * a, 3 / n, 2 * b], { skip: 'b' }); } }
    // The two pylons, tapering, with narrower carved faces turned to each other.
    for (const s of [-1, 1]) { const Y0 = P + 2.6, Y1 = s < 0 ? 31.2 : 31.4, z = (v) => s * v, box = (x, a, b) => outward([[-x, z(a)], [x, z(a)], [x, z(b)], [-x, z(b)]]), A = box(2.9, 2.4, 6.35), B = box(2.45, 2.5, 5.6); k.loft('stone', A, Y0, B, Y1 - .7); const C = box(2.1, 2.7, 5.2); k.loft('stone', B, Y1 - .7, C, Y1); k.flat('stone', C, Y1);
      const D = box(1.75, 1.35, 2.6), E = box(1.45, 1.6, 2.6); k.loft('stone', D, Y0, E, 27.5); k.flat('stone', E, 27.5); const F = box(1.1, 1.8, 3), J = box(.9, 1.9, 3); k.loft('stone', F, 27, J, 32); k.flat('stone', J, 32);
      if (near) for (const x of [-1, 1]) k.block('stone', [x * 2.05, 18.6, z(2.15)], [.35, 15, .7], { skip: 'b' });
      // Carved figures standing out near the top.
      for (const [x, y, h] of [[1.3, 26.4, 3.2], [-1.3, 26.4, 3.2], [1.95, 23, 2.9], [-1.95, 23, 2.9], [0, 23.6, 3.4]]) { if (near || x > 0 || !x) { q.figure(x, z(1.35), y, h, 'stone'); if (near) k.block('stone', [x, y - .4, z(1.6)], [.8, .9, .8], { skip: '' }); } }
      q.figure(0, z(2.1), 31.6, s < 0 ? 2.2 : 1.3, 'stone'); }
    // Dying soldier and torch bearer between the pylons, on their own step.
    k.block('stone', [.6, 11.6, 0], [3, 1.4, 2.4], { skip: 'b' }); q.figure(1, -.3, 12.2, 2.4, 'stone'); reclining(.4, .5, 12.2, 1);
    // Canada mourning, alone at the edge of the terrace; the tomb on the grass below.
    k.block('stone', [24.6, 8.1, 0], [1.6, 1.7, 1.6], { skip: 'b' }); q.figure(24.6, 0, 8.9, 3.4, 'stone');
    k.block('stone', [29.3, .3, 0], [2.6, .6, 6], { skip: 'b' }); k.block('stone', [29.2, 1.2, 0], [1.6, 1.3, 4.2], { skip: 'b' }); if (near) k.lathe('stone', 29.2, -.8, [[.45, 1.85], [.32, 2.05], [0, 2.15]], 8);
    // End blocks with their sculptured groups, and the stairs sweeping down to the plain.
    for (const s of [-1, 1]) { k.block('stone', [23.4, 3.9, s * 22.4], [8, 7.8, 3], { skip: 'b' }); k.block('stone', [28.4, 1.3, s * 23.2], [3.4, 2.6, 4.6], { skip: 'b' }); for (const [x, d, h] of near ? [[28, -1.3, 3.3], [28.7, -.2, 3.5], [27.9, .9, 3.3], [29, 1.3, 2.2]] : [[28.3, 0, 3.4]]) q.figure(x, s * (23.2 + d), 2.6, h, 'stone');
      const n = near ? 16 : 6; for (let i = 0; i < n; i++) { const y = 7.4 * (n - i) / n, x = 14.6 + 17.4 * i / n, w = 6.2 + 1.6 * i / n; k.block('stone', [x + 8.7 / n, y / 2, s * (25.4 + w / 2)], [17.4 / n + .01, y, w], { skip: 'bw' }); }
      k.poly('stone', [[13.4, 0, s * 32.6], [13.4, 8.2, s * 32.6], [16, 8.2, s * 32.6], [32.4, 1.3, s * 34], [32.4, 0, s * 34]], [0, 0, s]); k.poly('stone', [[13.4, 0, s * 31.9], [13.4, 8.2, s * 31.9], [16, 8.2, s * 31.9], [32.4, 1.3, s * 33.3], [32.4, 0, s * 33.3]], [0, 0, -s]); k.quad('stone', [16, 8.2, s * 32.6], [32.4, 1.3, s * 34], [32.4, 1.3, s * 33.3], [16, 8.2, s * 31.9], [.4, 1, 0]); k.quad('stone', [13.4, 8.2, s * 32.6], [16, 8.2, s * 32.6], [16, 8.2, s * 31.9], [13.4, 8.2, s * 31.9], [0, 1, 0]); k.quad('stone', [32.4, 0, s * 34], [32.4, 0, s * 33.3], [32.4, 1.3, s * 33.3], [32.4, 1.3, s * 34], [1, 0, 0]); k.block('stone', [13.9, 4.1, s * 28.6], [1, 8.2, 8], { skip: 'b' }); }
  });
  void circle; void offset; void rect;
  return k.finish();
}
