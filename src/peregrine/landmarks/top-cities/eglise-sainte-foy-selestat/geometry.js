import { masonry, rect, circle, bays, offset } from './eglise-sainte-foy-selestat-parts.js';
import { SPEC, PALETTES } from './config.js';

// Romanesque church of pink Vosges sandstone. -X is the west front, the axis runs along X; heights from LiDAR HD over 173.77 m.
const D = Math.PI / 180;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { door: 'dark', carved: 'trim' } }), { near } = k;
  const win = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, depth: .35, glass: 'glass', side: 'trim', ...o });
  // Blind triple arcade and open twin arcade, as on both west towers and the lantern.
  const blind = (L, y0, y1, w = .72) => (near ? [-1, 0, 1].map((i) => win(L / 2 + i * w * 1.28, w, y0, y1, { glass: 'infill', depth: .3 })) : [win(L / 2, w * 3.4, y0, y1, { glass: 'infill', depth: .3 })]);
  const twin = (L, y0, y1, w = .85) => (near ? [-1, 1].map((i) => win(L / 2 + i * w * .68, w, y0, y1, { glass: 'dark', depth: .8 })) : [win(L / 2, w * 2.1, y0, y1, { glass: 'dark', depth: .5 })]);
  const slope = (mat, a, b, c, d, up) => k.quad(mat, a, b, c, d, up);

  k.within({ x: 0, z: -1.2, r: -3 * D }, () => {
    const zc = -.45, W = -22.5; // church axis and west front
    // Two west towers; each carries four gables and a rhombic stone helm.
    for (const z of [-6.25, 5.1]) {
      const h = 2.75, x = W + h, ring = rect(2 * h, 2 * h, x, z), g = 26, p = 31, t = 35.9;
      k.walls('stone', ring, 0, 16.4, (i, L) => (near ? [win(L / 2, .5, 3.2, 4.3, { glass: 'dark' }), win(L / 2, .55, 11.6, 12.9, { glass: 'dark' })] : []));
      k.walls('stone', ring, 16.4, 21, (i, L) => blind(L, 17.1, 19.7)); k.walls('stone', ring, 21, g, (i, L) => twin(L, 21.6, 24.5));
      for (const [y, by] of [[8.2, .1], [16.4, .2], [21, .2], [g, .28]]) if (near || y > 9) k.band('trim', ring, y - .18, y + .16, by);
      if (near) { k.band('trim', ring, 0, .6, .14); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) for (const y of [16.6, 21.2]) k.block('trim', [x + u * (h - .3), y + 2.2, z + v * (h - .3)], [.78, 4.4, .78], { skip: 'bt' }); }
      const o = .2, H = h + o, c = [[-H, -H], [H, -H], [H, H], [-H, H]].map(([u, v]) => [x + u, g + .16, z + v]), m = [[0, -H], [H, 0], [0, H], [-H, 0]].map(([u, v]) => [x + u, p, z + v]), tip = [x, t, z];
      const gr = rect(2 * H, 2 * H, x, z); gr.forEach((a, i) => { const b = gr[(i + 1) % 4], L = 2 * H; k.wall('gable', a, b, g + .16, g + .17, near ? [-1, 0, 1].map((j) => win(L / 2 + j * .82, .58, g + .75, g + (j ? 2 : 2.75), { glass: 'dark', depth: .5 })) : [win(L / 2, 1.9, g + .7, g + 2.4, { glass: 'dark' })], { top: [[L, g + .17], [L / 2, p], [0, g + .17]] }); });
      for (let i = 0; i < 4; i++) { const s = [m[i][0] - x + m[(i + 1) % 4][0] - x, 1.5, m[i][2] - z + m[(i + 1) % 4][2] - z]; k.poly('helm', [c[(i + 1) % 4], m[(i + 1) % 4], tip, m[i]], s); }
      if (near) for (let i = 0; i < 4; i++) { k.bar('trim', c[i], m[i], .22, .2); k.bar('trim', m[i], c[(i + 1) % 4], .22, .2); }
      k.lathe('trim', x, z, [[.2, t - .35], [.34, t + .1], [.2, t + .4], [.36, t + .8], [0, t + 1.25]], near ? 8 : 5);
    }

    // West front between the towers: porch with three blind arches, a window, and a red gable.
    const za = -3.5, zb = 2.35, L = zb - za, mid = (z) => zb - z, X = W + .25;
    k.wall('stone', [X, zb], [X, za], 0, 10.8, [win(mid(zc), 2, 0, 4.1, { glass: 'door', depth: 1.5, side: 'carved' }), ...(near ? [win(mid(zc) - 2.05, 1, 1.5, 3.1, { glass: 'dark', mull: 1, bar: .16 }), win(mid(zc) + 2.05, 1, 1.5, 3.1, { glass: 'dark', mull: 1, bar: .16 })] : []), win(mid(zc), 1.05, 7.9, 10.1)]);
    k.wall('gable', [X, zb], [X, za], 10.8, 11, near ? [-1, 0, 1].map((j) => win(L / 2 + j * .85, .6, 11.2, j ? 12.4 : 13)) : [win(L / 2, 2.1, 11.2, 12.8)], { top: [[L, 11], [L / 2, 16.1], [0, 11]] });
    for (const s of [-1, 1]) { const zz = s < 0 ? za : zb, m = (za + zb) / 2; k.bar('trim', [X - .1, 11, zz], [X - .1, 16.2, m], .34, .3); }
    k.block('trim', [X - .12, 10.75, (za + zb) / 2], [.34, .3, L], { skip: 'e' });
    if (near) {
      for (const [u, r] of [[-2.05, .82], [0, 1.25], [2.05, .82]]) k.archivolt('trim', [X, zb], [X, za], mid(zc) + u, u ? 3.9 : 4.25, r, .2, .16);
      for (const u of [-2.95, -1.2, 1.2, 2.95]) k.block('trim', [X - .1, 3.65, zc + u], [.24, 7.3, .3], { skip: 'eb' });
      k.block('trim', [X - .14, 7.45, (za + zb) / 2], [.4, .32, L], { skip: 'e' }); k.block('trim', [X - .1, 16.9, (za + zb) / 2], [.18, 1.5, .2]); k.block('trim', [X - .1, 17, (za + zb) / 2], [.18, .22, .8]);
    }

    // Nave with clerestory pairs, lean-to aisles.
    const n0 = zc - 4.25, n1 = zc + 4.25, x0 = W + 5.5, x1 = 3.7, eave = 11.9, ridge = 16, len = x1 - x0, pairs = (y0, y1, w) => Array.from({ length: 4 }, (_, i) => (i + .5) * len / 4).flatMap((u) => (near ? [-1, 1].map((s) => win(u + s * 1.05, w, y0, y1)) : [win(u, w * 2.6, y0, y1)]));
    k.wall('stone', [x0, n0], [x1, n0], 8, eave, pairs(9.3, 11, .85)); k.wall('stone', [x1, n1], [x0, n1], 8, eave, pairs(9.3, 11, .85));
    const gable = (xa, xb, z, h, e, y) => { for (const s of [-1, 1]) { slope('roof', [xa, e - .1, z + s * (h + .4)], [xb, e - .1, z + s * (h + .4)], [xb, y, z], [xa, y, z], [0, 1, s]); k.quad('trim', [xa, e - .45, z + s * (h + .4)], [xb, e - .45, z + s * (h + .4)], [xb, e - .1, z + s * (h + .4)], [xa, e - .1, z + s * (h + .4)], [0, 0, s]); if (near) k.quad('trim', [xa, e - .45, z + s * h], [xb, e - .45, z + s * h], [xb, e - .45, z + s * (h + .4)], [xa, e - .45, z + s * (h + .4)], [0, -1, 0]); } };
    gable(W + .3, 18.7, zc, 4.25, eave, ridge);
    for (const [s, z, n] of [[-1, -8.95, n0], [1, 7.65, n1]]) {
      const a = s < 0 ? [x0, z] : [x1, z], b = s < 0 ? [x1, z] : [x0, z]; k.wall('stone', a, b, 0, 6.6, [...bays(near ? 5 : 3, .6, len - .6, win(0, .95, 3.4, 5.3)).map((o, i) => (s < 0 && i === (near ? 3 : 1) ? { ...o, w: 1.7, y0: 0, y1: 3.4, glass: 'door', depth: .7 } : o))]);
      slope('roof', [x0, 6.55, z + s * .4], [x1, 6.55, z + s * .4], [x1, 8.6, n], [x0, 8.6, n], [0, 1, s]); k.quad('trim', [x0, 6.25, z + s * .4], [x1, 6.25, z + s * .4], [x1, 6.55, z + s * .4], [x0, 6.55, z + s * .4], [0, 0, s]);
      if (near) for (let i = 1; i < 5; i++) k.block('trim', [x0 + i * len / 5, 3.1, z + s * .1], [.55, 6.2, .3], { skip: s < 0 ? 'sb' : 'nb' });
    }

    // Transept: gables with a wheel window over two arched windows.
    const tc = 7.95, th = 4.3, tn = -11.05, ts = 10;
    for (const [s, z] of [[-1, tn], [1, ts]]) {
      const a = s < 0 ? [tc - th, z] : [tc + th, z], b = s < 0 ? [tc + th, z] : [tc - th, z], R = near ? 12 : 8;
      k.wall('stone', a, b, 0, 11.9, [win(th - 1.25, 1.1, 2.9, 6), win(th + 1.25, 1.1, 2.9, 6)], { top: [[2 * th, 11.9], [th, 16.1], [0, 11.9]] });
      const disc = (r, by, mat) => { const p = Array.from({ length: R }, (_, i) => { const t = i / R * Math.PI * 2; return [tc + Math.cos(t) * r, 9 + Math.sin(t) * r, z + s * by]; }); k.poly(mat, p, [0, 0, s]); }; disc(1.75, near ? .12 : .12, 'trim'); disc(1.15, near ? .24 : .7, 'glass');
      if (near) { for (let i = 0; i < 4; i++) { const t = i * Math.PI / 4; k.bar('trim', [tc + Math.cos(t) * 1.15, 9 + Math.sin(t) * 1.15, z + s * .4], [tc - Math.cos(t) * 1.15, 9 - Math.sin(t) * 1.15, z + s * .4], .14, .12); } for (const q of [-1, 1]) k.block('trim', [tc + q * (th - .3), 5.9, z + s * .12], [.9, 11.8, .34], { skip: s < 0 ? 'sb' : 'nb' }); }
      for (const q of [-1, 1]) k.bar('trim', [tc + q * (th + .15), 11.9, z + s * .05], [tc, 16.2, z + s * .05], .36, .34); k.lathe('trim', tc, z, [[.25, 16.1], [.35, 16.6], [0, 17.2]], near ? 7 : 4);
    }
    k.wall('stone', [tc - th, n0], [tc - th, tn], 0, 11.9, [win(1.4, .9, 8.9, 10.9)]); k.wall('stone', [tc - th, ts], [tc - th, n1], 0, 11.9, [win(ts - n1 - 1.4, .9, 8.9, 10.9)]); k.wall('stone', [tc + th, tn], [tc + th, n0], 0, 11.9, []); k.wall('stone', [tc + th, n1], [tc + th, ts], 0, 11.9, []);
    for (const s of [-1, 1]) { const z = s < 0 ? tn : ts; for (const q of [-1, 1]) { slope('roof', [tc + q * (th + .4), 11.8, z], [tc + q * (th + .4), 11.8, zc], [tc, 16.02, zc], [tc, 16.02, z], [q, 1, 0]); k.quad('trim', [tc + q * (th + .4), 11.45, z], [tc + q * (th + .4), 11.45, zc + s * 4.25], [tc + q * (th + .4), 11.8, zc + s * 4.25], [tc + q * (th + .4), 11.8, z], [q, 0, 0]); } }

    // Octagonal lantern: blind arcade, open arcade, and a tall stone spire with a slight belly.
    const O = (r, y) => circle(r, 8, tc - .2, zc, Math.PI / 8), lan = O(4.55);
    k.walls('stone', lan, 11.5, 17.1); k.walls('stone', lan, 17.1, 22, (i, l) => blind(l, 17.9, 20.3, .56)); k.walls('stone', lan, 22, 26.8, (i, l) => twin(l, 22.6, 25.3, .74));
    for (const y of [17.1, 22, 26.8]) k.band('trim', lan, y - .2, y + .18, .24);
    if (near) for (const [x, z] of O(4.42)) for (const y of [17.3, 22.2]) k.block('trim', [x, y + 2.2, z], [.75, 4.4, .75], { r: Math.atan2(z - zc, x - tc + .2), skip: 'bt' });
    const prof = [[4.8, 26.95], [3.95, 30.1], [2.85, 34.2], [1.6, 38.3], [.32, 41.7]]; for (let i = 0; i < 4; i++) k.loft('helm', O(prof[i][0]), prof[i][1], O(prof[i + 1][0]), prof[i + 1][1]);
    if (near) for (let i = 0; i < 4; i++) { const t = i * Math.PI / 2, u = Math.cos(t), v = Math.sin(t); k.block('dark', [tc - .2 + u * 1.75, 37.2, zc + v * 1.75], [.6, .9, .6], { r: t, skip: 'b' }); }
    k.lathe('trim', tc - .2, zc, [[.34, 41.6], [.5, 42.1], [.28, 42.4], [.42, 43], [0, 43.4]], near ? 8 : 5); k.tube('dark', [tc - .2, 43.2, zc], [tc - .2, 44.6, zc], .07, .05, 4);

    // Choir, round apse and two apsed chapels.
    const cx = 18.4; k.wall('stone', [tc + th, n0], [cx, n0], 0, eave, [win(3, .9, 9.1, 11)]); k.wall('stone', [cx, n1], [tc + th, n1], 0, eave, [win(3, .9, 9.1, 11)]);
    k.wall('stone', [cx, n0], [cx, n1], 0, eave, [], { top: [[8.5, eave], [4.25, ridge], [0, eave]] });
    const arc = (x, z, r, n) => Array.from({ length: n + 1 }, (_, i) => { const t = -Math.PI / 2 + i / n * Math.PI; return [x + Math.cos(t) * r, z + Math.sin(t) * r]; });
    const apse = (x, z, r, n, e, y, w, y0, y1) => { const p = arc(x, z, r, n), q = arc(x, z, r + .35, n), odd = (i) => (near ? i % 2 === 1 : i === 1 || i === n - 2); for (let i = 0; i < n; i++) { const l = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); k.wall('stone', p[i], p[i + 1], 0, e, odd(i) ? [win(l / 2, Math.min(w, l * .62), y0, y1)] : []); k.poly('roof', [[q[i][0], e - .05, q[i][1]], [q[i + 1][0], e - .05, q[i + 1][1]], [x, y, z]], [p[i][0] - x, 2, p[i][1] - z]); k.quad('trim', [q[i][0], e - .35, q[i][1]], [q[i + 1][0], e - .35, q[i + 1][1]], [q[i + 1][0], e - .05, q[i + 1][1]], [q[i][0], e - .05, q[i][1]], [p[i][0] - x + .01, 0, p[i][1] - z]); } };
    apse(cx, zc, 4.1, near ? 9 : 5, 9.8, 13.6, 1.1, 5.2, 7.9);
    for (const [s, z] of [[-1, -7.3], [1, 6.6]]) { const o = 2.6, zo = z + s * 2.35; k.wall('stone', s < 0 ? [tc + th, zo] : [15, zo], s < 0 ? [15, zo] : [tc + th, zo], 0, 6.6, []); slope('roof', [tc + th, 6.55, zo + s * .3], [15.2, 6.55, zo + s * .3], [15.2, 9.2, s < 0 ? n0 : n1], [tc + th, 9.2, s < 0 ? n0 : n1], [0, 1, s]); k.wall('stone', [15, z - o + .25], [15, z + o - .25], 0, 6.6, [], { top: s < 0 ? [[4.7, 9.1], [0, 6.6]] : [[4.7, 6.6], [0, 9.1]] }); apse(15, z, 2.2, near ? 7 : 4, 5.2, 7.2, .7, 2.6, 4.2); }

    // Low sacristy against the south transept.
    k.walls('stone', [[4, ts], [12.8, ts], [12.8, 13.4], [11.4, 14.9], [4, 14.9]], 0, 4.3, (i, l) => (l > 6 && i ? bays(3, .5, l - .5, { w: 1, y0: 1.5, y1: 3.2, depth: .2, glass: 'glass', side: 'trim' }) : []));
    k.poly('roof', [[3.8, 4.25, 15.2], [11.5, 4.25, 15.2], [11, 6.3, ts + .02], [3.8, 6.3, ts + .02]], [0, 1, 1]); k.poly('roof', [[11.5, 4.25, 15.2], [13.1, 4.25, 13.6], [13.1, 4.25, ts], [11, 6.3, ts + .02]], [1, 1, .4]); k.poly('stone', [[4, 4.3, 14.9], [4, 4.3, ts], [4, 6.2, ts]], [-1, 0, 0]);
  });
  return k.finish();
}
