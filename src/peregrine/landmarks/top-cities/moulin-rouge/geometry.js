import { masonry, rect, circle } from './moulin-rouge-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x along the boulevard, z towards it; the street front stands at z = 1.5.
const F = 1.5, MX = -2.8, MZ = -3, HUB = 13.2, ARM = 7.5, SPIN = .66;
/** Plain wings of the block behind the front: [x0, x1, z0, z1, height, storeys, bays along the long sides]. */
const WINGS = [
  [8, 16.1, -13.4, F, 17.6, 5, 1], [8, 17, -40, -13.4, 17, 5, 1], [-14, 8, -40, -12, 11, 0, 0], [-29.5, -14, -19.4, -14, 10.6, 3, 1], [-21, -14, -40, -19.4, 6.5, 2, 1],
  [-27, 0, -66, -46, 16.6, 5, 1], [0, 20, -72, -40, 19.5, 6, 1], [20, 41, -71, -38, 22, 7, 1], [-20, 0, -75.5, -66, 14, 4, 1],
];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { trim: 'white', screen: 'slate' }, far: { trim: 'plaster', white: 'plaster', gold: 'window', panel: 'red', screen: 'dark', brick: 'plaster', glow: 'window' } }), { near } = k;
  const south = (mat, x0, x1, z, y0, y1, list = [], opt = {}) => k.wall(mat, [x1, z], [x0, z], y0, y1, list.map((o) => ({ ...o, u: o.x - x0 })), { left: true, ...opt });
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  /** Storeys of plain windows on a wall of length L. */
  const windows = (L, y0, h, n, from = 0) => { const out = [], pitch = near ? 2.7 : 4.6, c = Math.max(1, Math.floor((L - 1.2) / pitch)); for (let s = from; s < n; s += near ? 1 : 1) for (let i = 0; i < c; i++) out.push({ u: L / 2 + (i - (c - 1) / 2) * pitch, w: near ? 1.1 : 1.7, y0: y0 + s * h + h * .28, y1: y0 + s * h + h * .84, depth: .22, glass: 'zinc' }); return out; };

  k.within({ r: 20 * Math.PI / 180 }, () => {
    // ---- The block behind: rendered Paris houses and the theatre hall, zinc roofs.
    for (const [x0, x1, z0, z1, h, n] of WINGS) { const ring = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], front = z1 === F; k.walls(n ? 'plaster' : 'trim', ring, 0, h, (i, L) => (!n ? [] : windows(L, front && i === 2 ? 7.6 : .4, front && i === 2 ? 3.1 : h / n, front && i === 2 ? 3 : n, !front && i === 2 ? 1 : 0)), { skip: [] });
      if (!n) { k.flat('zinc', ring, h); if (near) for (let i = 0; i < 4; i++) box('trim', x0 + 3 + i * 4.6, x0 + 5.4 + i * 4.6, -30, -27, h, h + .9); continue; }
      const W = x1 - x0, D = z1 - z0; k.band('trim', ring, h - .35, h, .22, { lid: false }); k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: W < D ? Math.PI / 2 : 0 }, () => { const a = Math.max(W, D), c = Math.min(W, D); k.roof('zinc', a, c, h, Math.min(3, c * .16), { hip: c * .22 }); if (near) for (let i = 0; i < Math.round(a / 9); i++) k.block('brick', [-a / 2 + 4 + i * 9, h + 1.7, c * .22], [1.8, 2.6, .7]); }); }
    // Garden court on the west side.
    k.prism('trim', [[-29.6, -46], [-21, -46], [-21, -19.4], [-30, -19.4]], 0, 4.2, { cap: 'terrace' });

    // ---- Low street front under a roof terrace: dark doors, red hoardings, sign fascia.
    k.walls('plaster', [[-14.1, -12], [8, -12], [8, F], [-14.1, F]], 0, 7, null, { skip: [2, 1, 0] }); k.flat('terrace', [[-14.1, -12], [8, -12], [8, F], [-14.1, F]], 7);
    const doors = [-11.6, -8.4, -5.2, -2, 1.2, 4.4].map((x) => ({ x, w: 2.5, y0: .1, y1: 2.6, glass: 'dark', depth: .4, mull: 1 })); south('red', -14.1, 8, F, 0, 2.95, doors); south('screen', -14.1, 8, F, 2.95, 7);
    box('red', -13.9, 7.6, F, F + 1.5, 2.7, 2.95, 'n'); box('panel', -8.6, 7.4, F, F + .3, 3.1, 5.5, 'nb'); box('gold', -13.8, -9, F, F + .3, 3.1, 5.5, 'nb'); box('white', -14.1, 8, F, F + .55, 6.35, 7, 'n'); box('glow', -13.9, 7.8, F + .12, F + .5, 7, near ? 7.14 : 7.35, 'b');
    if (near) {
      for (let i = 0; i < 14; i++) { const x = -7.8 + i * 1.12, h = .9 + .5 * Math.abs(Math.sin(i * 2.3)); k.poly(i % 3 ? 'white' : 'gold', [[x - .2, 3.3, F + .34], [x + .22, 3.3, F + .34], [x + .3 * Math.sin(i), 3.3 + h * .7, F + .34], [x + .12, 3.4 + h, F + .34], [x - .1, 3.4 + h, F + .34], [x - .3, 3.3 + h * .6, F + .34]], [0, 0, 1]); }
      for (let x = -13.6; x < 7.8; x += 1.05) k.block('screen', [x, 7.55, F - .2], [.05, 1.1, .05], { skip: 'b' }); for (const y of [7.6, 8.1]) k.block('screen', [-3, y, F - .2], [21.6, .06, .06], { skip: '' });
    } else for (let i = 0; i < 5; i++) { const x = -7 + i * 3.2; k.poly('white', [[x - .45, 3.35, F + .7], [x + .45, 3.35, F + .7], [x + .6, 4.5, F + .7], [x + .1, 5.25, F + .7], [x - .5, 4.6, F + .7]], [0, 0, 1]); }

    // ---- The mill: a red drum with a slate cap and four lattice sails.
    const S = near ? 24 : 12; k.lathe('red', MX, MZ, [[3.75, 7], [3.55, 11.2]], S); k.lathe('red', MX, MZ, [[3.55, 11.2], [3.8, 11.3], [3.8, 11.55], [3.45, 11.65], [3.4, 13]], S); k.lathe('red', MX, MZ, [[3.4, 13], [4.35, 12.75]], S); k.lathe('slate', MX, MZ, [[4.35, 12.75], [4.35, 12.95], [1.9, 15.2], [0, 16.6]], S);
    for (let i = 0; i < 5; i++) k.within({ x: MX, z: MZ, r: (i - 2) * .52 }, () => {
      const z = near ? 3.68 : 3.95, shape = (w, y0, y1, dz = 0) => [[-w, y0, z + dz], [w, y0, z + dz], [w, y1 - w * .9, z - .05 + dz], [w * .6, y1 - w * .25, z - .06 + dz], [0, y1, z - .07 + dz], [-w * .6, y1 - w * .25, z - .06 + dz], [-w, y1 - w * .9, z - .05 + dz]];
      k.poly('window', shape(.62, 8.3, 10.6, .02), [0, 0, 1]); if (!near) return;
      for (const s of [-1, 1]) k.block('red', [s * .7, 9.2, z - .02], [.16, 2, .24], { skip: 'n' }); k.block('red', [0, 8.2, z], [1.7, .18, .34], { skip: 'n' }); for (const s of [-1, 1]) k.quad('red', [s * .78, 10.05, z + .08], [s * .62, 10.05, z + .08], [0, 10.65, z + .06], [0, 10.85, z + .06], [0, 0, 1]);
      for (const s of [-1, 1]) for (const c of [-.75, 0, .75]) { const p = (t) => [s * (t - .5) * 1.16, 9.2 + c + (t - .5) * 1.5, z + .06], a = p(0), b = p(1); if (a[1] < 8.25 || b[1] > 10.4) continue; k.quad('red', [a[0], a[1] - .05, a[2]], [a[0], a[1] + .05, a[2]], [b[0], b[1] + .05, b[2]], [b[0], b[1] - .05, b[2]], [0, 0, 1]); }
      k.poly('window', [[0, 11.85, 3.52], [.36, 12.22, 3.52], [0, 12.6, 3.52], [-.36, 12.22, 3.52]], [0, 0, 1]);
    });
    // Sails turn in an upright plane just in front of the cap, on a hub with a spiral disc.
    const pz = MZ + 4.9, bar = (a, b, w, d, mat = 'neon') => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * w / 2, ny = dx / L * w / 2, A = (p, s, t) => [MX + p[0] + nx * s, HUB + p[1] + ny * s, pz + t * d / 2]; k.quad(mat, A(a, -1, 1), A(b, -1, 1), A(b, 1, 1), A(a, 1, 1), [0, 0, 1]); k.quad(mat, A(a, -1, -1), A(b, -1, -1), A(b, 1, -1), A(a, 1, -1), [0, 0, -1]); for (const s of [-1, 1]) k.quad(mat, A(a, s, -1), A(b, s, -1), A(b, s, 1), A(a, s, 1), [nx * s, ny * s, 0]); };
    k.block('slate', [MX, HUB, MZ + 4.1], [.5, .5, 1.6], { skip: '' }); for (let i = 0; i < 4; i++) { const t = SPIN + i * Math.PI / 2, P = (r, s) => [Math.cos(t) * r - Math.sin(t) * s, Math.sin(t) * r + Math.cos(t) * s], half = (r) => .34 + .5 * r / ARM, n = near ? 7 : 3, w = near ? .11 : .2;
      for (const s of [-1, 1]) bar(P(.5, s * half(.5)), P(ARM, s * half(ARM)), w, .12); if (near) bar(P(.4, 0), P(ARM, 0), .1, .16, 'red'); for (let j = 0; j <= n; j++) { const r = .8 + (ARM - .8) * j / n; bar(P(r, -half(r) - .1), P(r, half(r) + .1), w, .12); if (j < n) { const r1 = .8 + (ARM - .8) * (j + 1) / n; bar(P(r, -half(r)), P(r1, half(r1)), w * .7, .06); if (near) bar(P(r, half(r)), P(r1, -half(r1)), w * .7, .06); } } }
    const disc = (mat, r, z) => k.poly(mat, Array.from({ length: near ? 16 : 8 }, (_, i) => { const a = i / (near ? 8 : 4) * Math.PI; return [MX + Math.cos(a) * r, HUB + Math.sin(a) * r, z]; }), [0, 0, 1]); disc('red', .85, pz + .16); disc('red', .85, pz - .16); if (near) { disc('neon', .55, pz + .24); }

    // ---- Rounded marquee over the entrance, with the little striped dance-hall lantern on top.
    const cx = 12, R = 4.1, seg = near ? 16 : 7, arc = (r, y) => Array.from({ length: seg + 1 }, (_, i) => { const a = i / seg * Math.PI; return [cx + Math.cos(a) * r, y, F + Math.sin(a) * r * .82]; });
    const skin = (mat, r, y0, y1) => { const a = arc(r, y0), b = arc(r, y1); for (let i = 0; i < seg; i++) k.quad(mat, a[i], a[i + 1], b[i + 1], b[i], [a[i][0] + a[i + 1][0] - 2 * cx, 0, a[i][2] + a[i + 1][2] - 2 * F]); }; const lid = (mat, r, y, up) => k.poly(mat, [...arc(r, y)], [0, up, 0]);
    skin('red', R, 5, 8.1); lid('white', R, 8.1, 1); lid('glow', R, 5, -1); if (!near) for (const y of [5, 7.5]) { skin('white', R + .3, y, y + .55); lid('white', R + .3, y + .55, 1); lid('white', R + .3, y, -1); } if (near) { for (const y of [5.02, 7.75]) { skin('white', R + .16, y, y + .3); lid('white', R + .16, y + .3, 1); lid('white', R + .16, y, -1); } for (let i = 1; i < seg; i += 1) { const a = i / seg * Math.PI, x = cx + Math.cos(a) * (R + .1), z = F + Math.sin(a) * (R + .1) * .82; k.within({ x, z, r: Math.PI / 2 - a }, () => { k.block('neon', [0, 6.55, .06], [near ? .34 : .5, 1.7, .1], { skip: 'n' }); }); } }
    south('dark', 8.05, 15.95, F + (near ? .3 : .6), 0, 5, [10, 12, 14].map((x) => ({ x, w: 1.7, y0: .1, y1: 3, glass: 'window', depth: .2 }))); if (near) box('glow', 9, 15, F + .3, F + .45, 3.6, 4.4, 'n'); if (near) for (const s of [-1, 1]) { const x = cx + s * (R - .45); box('white', x - .3, x + .3, F, F + .6, 0, 5, 'nb'); }
    const lx = 12.6, lz = F + 1.3, oct = (r) => circle(r, 8, lx, lz, Math.PI / 8); k.prism('red', oct(1.25), 8.1, 8.9); if (near) for (const [x, z] of oct(1.15)) k.block('neon', [x, 10, z], [.16, 2.3, .16], { r: .4, skip: 'b' }); k.prism('panel', oct(near ? .85 : 1.15), 8.9, 11.1, { top: false }); k.band('red', oct(1.2), 11, 11.3, .14, { lid: true, under: true });
    const cap = [oct(1.55), oct(.95), oct(.12)], ys = [11.2, 12.4, 13.6]; for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) { const n = (i + 1) % 8, a = cap[j], b = cap[j + 1]; k.quad(i % 2 ? 'white' : 'red', [a[i][0], ys[j], a[i][1]], [a[n][0], ys[j], a[n][1]], [b[n][0], ys[j + 1], b[n][1]], [b[i][0], ys[j + 1], b[i][1]], [(a[i][0] + a[n][0]) / 2 - lx, .4, (a[i][1] + a[n][1]) / 2 - lz]); } k.flat('red', oct(1.55), 11.2, false);
    if (near) { k.lathe('screen', 6.9, F - .5, [[.05, 7], [.04, 12.5]], 5); for (const [i, m] of ['flagBlue', 'white', 'red'].entries()) for (const s of [-1, 1]) k.quad(m === 'flagBlue' ? 'slate' : m, [6.95 + i * .5, 10.9 - i * .1, F - .5 + s * .015], [7.45 + i * .5, 10.8 - i * .1, F - .5 + s * .015], [7.45 + i * .5, 12.2 - i * .1, F - .5 + s * .015], [6.95 + i * .5, 12.3 - i * .1, F - .5 + s * .015], [0, 0, s]); }
  });
  return k.finish();
}
