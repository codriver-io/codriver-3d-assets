import { masonry, classic, outward, rect } from './gare-de-versailles-chantiers-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'glass', step: 'trim' } }), { near } = k, q = classic(k, { roof: 'zinc', lead: 'zinc' });
  // X runs along the front from west to east, -Z is the forecourt.
  k.within({ x: 16, z: 0, r: -12.7 * DEG }, () => {
    // Concourse hall: a gently bowed stone screen of five tall arches between two pylons.
    const bow = (x) => -12 + 2.6 * (x / 14.9) ** 2, H = 12, xs = [-12.6, -7.56, -2.52, 2.52, 7.56, 12.6];
    const F = xs.map((x) => [x, bow(x)]), back = 9.2;
    for (let i = 0; i < 5; i++) q.front(F[i], F[i + 1], 0, H, { add: [{ c: 0, w: 3, y0: .3, y1: 8.6, arch: true, depth: .7, mull: 2, bar: .09, side: 'trim' }] });
    if (near) for (let i = 0; i < 5; i++) q.along(F[i], F[i + 1], (L) => { for (const y of [3.1, 4.5, 5.9]) k.block('iron', [L / 2, y, .55], [3, .12, .1], { skip: 'sew' }); k.block('iron', [L / 2, 1.6, .5], [2.9, 2.5, .2], { skip: 'sbew' }); for (const u of [-.75, .75]) k.quad('glass', [L / 2 + u - .6, .4, .35], [L / 2 + u + .6, .4, .35], [L / 2 + u + .6, 2.6, .35], [L / 2 + u - .6, 2.6, .35], [0, 0, -1]); k.block('trim', [L / 2, 9.1, -.12], [.7, .8, .24], { skip: 's' }); });
    for (const s of [-1, 1]) { const x = s * 13.75; k.block('stone', [x, 6.6, bow(13) + 1.1], [3.5, 13.2, 3.8]); k.block('trim', [x, 13.6, bow(13) + 1.1], [4.3, .8, 4.6], { skip: '' }); if (near) { k.block('stone', [x, 14.3, bow(13) + 1.1], [2.8, .7, 3]); k.block('stone', [x, 5.6, bow(13) - .9], [2.2, 10.6, .3], { skip: 'sb' }); } }
    // Cornice following the bow, parapet above it.
    for (let i = 0; i < 5; i++) { const a = F[i], b = F[i + 1], o = (p, d) => [p[0], p[1] - d]; for (const [y0, y1, d] of near ? [[11.1, 11.5, .5], [11.5, 11.9, 1]] : [[11.2, 11.9, 1]]) { k.wall('trim', o(a, d), o(b, d), y0, y1); k.quad('trim', [a[0], y1, a[1] - d], [b[0], y1, b[1] - d], [b[0], y1, b[1]], [a[0], y1, a[1]], [0, 1, 0]); k.quad('trim', [a[0], y0, a[1] - d], [b[0], y0, b[1] - d], [b[0], y0, b[1]], [a[0], y0, a[1]], [0, -1, 0]); } }
    const S = [[-14.9, back], [-14.9, -8.3], ...F, [14.8, -8.3], [14.8, back]];
    k.wall('stone', S[0], S[1], 0, H); k.wall('stone', S[8], S[9], 0, H); k.wall('stone', S[9], S[0], 0, H);
    if (near) for (let i = 0; i < 5; i++) { const a = F[i], b = F[i + 1], o = (p) => [p[0], p[1] + .5]; k.wall('stone', o(a), o(b), H - .1, H + 1.3); k.wall('stone', [b[0], b[1] + .9], [a[0], a[1] + .9], H - .3, H + 1.3); k.quad('trim', [a[0], H + 1.3, a[1] + .5], [b[0], H + 1.3, b[1] + .5], [b[0], H + 1.3, b[1] + .9], [a[0], H + 1.3, a[1] + .9], [0, 1, 0]); } else for (let i = 0; i < 5; i++) { const a = F[i], b = F[i + 1]; k.wall('stone', [a[0], a[1] + .6], [b[0], b[1] + .6], H - .1, H + 1.3); k.wall('stone', [b[0], b[1] + 1.6], [a[0], a[1] + 1.6], H - .3, H + 1.3); k.quad('stone', [a[0], H + 1.3, a[1] + .6], [b[0], H + 1.3, b[1] + .6], [b[0], H + 1.3, b[1] + 1.6], [a[0], H + 1.3, a[1] + 1.6], [0, 1, 0]); }
    // Passenger hall over the tracks: glazed aisles, a taller barrel-roofed nave, a tall block at the far end.
    { const A = outward(rect(16.6, 54, 2.7, 36)); k.walls('stone', A, 0, 1); k.walls('glass', A, 1, 4.1); k.prism('zinc', A, 4.1, 4.7, { bottom: false }); k.band('trim', A, 4.2, 4.6, .5, { under: true }); A.forEach((p, i) => q.along(p, A[(i + 1) % 4], (L) => { const n = Math.round(L / (near ? 4.5 : 13.5)); for (let j = 0; j <= n; j++) k.block('stone', [Math.min(L - .3, Math.max(.3, j * L / n)), 2.5, -.08], [near ? .5 : 1.2, 3.2, near ? .4 : 1.1], { skip: 'bt' }); }));
      const m = near ? 8 : 4, P = Array.from({ length: m + 1 }, (_, i) => { const t = -1 + 2 * i / m; return [2.2 + 4.6 * t, 7.6 + 1.6 * (1 - t * t)]; }); for (const s of [-1, 1]) k.quad('glass', [2.2 + s * 4.6, 4.7, 9.2], [2.2 + s * 4.6, 4.7, 63], [2.2 + s * 4.6, 7.6, 63], [2.2 + s * 4.6, 7.6, 9.2], [s, 0, 0]); for (let i = 0; i < m; i++) { const [a, ya] = P[i], [b, yb] = P[i + 1]; k.quad('zinc', [a, ya, 9.2], [b, yb, 9.2], [b, yb, 63], [a, ya, 63], [ya - yb, b - a, 0]); if (near) for (let z = 12; z < 62; z += 4.5) k.quad('trim', [a, ya + .12, z - .15], [b, yb + .12, z - .15], [b, yb + .12, z + .15], [a, ya + .12, z + .15], [ya - yb, b - a, 0]); }
      k.block('stone', [.8, 7, 66.8], [17.4, 14, 7.6], { skip: 'b' }); k.block('glass', [.8, 14.5, 66.8], [16.8, 1.2, 7]); k.block('zinc', [.8, 15.5, 66.8], [18.4, .8, 8.6], { skip: '' }); }
    k.flat('zinc', outward(S), H - .25);
    // The shallow vault over the hall runs across it, its curved gables showing at both sides.
    { const z0 = -6.6, z1 = 8.6, n = near ? 14 : 7, X = 13.4, arc = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [z0 + (z1 - z0) * t, H - .2 + 2.7 * Math.sin(Math.PI * t) ** .8]; });
      for (let i = 0; i < n; i++) { const [a, ya] = arc[i], [b, yb] = arc[i + 1]; k.quad('zinc', [-X, ya, a], [X, ya, a], [X, yb, b], [-X, yb, b], [0, 1, (ya - yb) * 1]); }
      for (const s of [-1, 1]) k.poly('trim', arc.map(([z, y]) => [s * X, y, z]), [s, 0, 0]);
      if (near) for (let x = -10; x <= 10; x += 4) for (let i = 0; i < n; i++) { const [a, ya] = arc[i], [b, yb] = arc[i + 1]; k.quad('trim', [x - .15, ya + .14, a], [x + .15, ya + .14, a], [x + .15, yb + .14, b], [x - .15, yb + .14, b], [0, 1, ya - yb]); }
      if (near) k.block('glass', [0, H + 2.7, 1], [16, .5, 2.4]); }
    // Two-storey wings either side, a thin canopy over the ground floor.
    const wing = (x0, x1, z0, z1, h, n) => { const L = x1 - x0, x = (x0 + x1) / 2, z = (z0 + z1) / 2;
      q.wing({ x, z, L, D: z1 - z0, h, n, m: 4, rows: [{ y0: .3, y1: 3.1, w: L / n - .9, depth: .5, glass: 'void' }, { y0: 5, y1: 6.8, w: 1.3, depth: .3 }], side: [{ y0: 5, y1: 6.8, w: 1.3 }], cornice: [.5, .3], roof: { kind: 'flat' } });
      k.block('trim', [x, 3.75, z0 - .75], [L, .3, 1.5], { skip: 's' }); };
    wing(14.8, 31, -6.6, 7.3, 8.3, 7); wing(-30.8, -14.9, -5.7, 8, 8.6, 7);
    k.block('stone', [36.2, 2.2, -3.6], [9.9, 4.4, 8.2]);
    // Glazed concourse of the 2010s stretching west under one thin flat roof.
    { const R = outward([[-133, -1], [-100.3, -16.5], [-95, -5.6], [-30.8, -5.6], [-30.8, 8.2], [-72, 8.9], [-129.5, 8.6]]);
      k.walls('stone', R, 0, .9); k.walls('glass', R, .9, 4.4); k.prism('zinc', R.map(([x, z]) => [x, z]), 4.4, 5.1, { bottom: false }); k.band('trim', R, 4.5, 5, 1.3, { under: true });
      R.forEach((p, i) => { const t = R[(i + 1) % R.length]; q.along(p, t, (L) => { const n = Math.max(1, Math.round(L / (near ? 4.4 : 13))); for (let j = 0; j <= n; j++) k.block('stone', [Math.min(L - .2, Math.max(.2, j * L / n)), 2.65, -.06], [near ? .35 : .9, 3.5, near ? .3 : 1], { skip: 'bt' }); if (near && L > 20) k.block('iron', [L / 2, 2.7, -.1], [L, .12, .22], { skip: 'sew' }); }); });
      if (near) for (let i = 0; i < 9; i++) k.block('glass', [-92 + i * 6.6, 5.25, .8], [3.6, .4, 1.6]); }
    // Clock pillar standing on the forecourt.
    k.within({ x: -.9, z: -27.9 }, () => { k.block('trim', [0, .35, 0], [2.4, .7, 2.4]); k.block('stone', [0, 3.6, 0], [1.25, 5.8, 1.25]); k.block('trim', [0, 6.75, 0], [1.6, .5, 1.6], { skip: '' }); if (near) { k.block('trim', [0, 7.1, 0], [1.1, .25, 1.1]); for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => k.within({ z: -.625 }, () => q.clock(0, 5.6, .45, .08, { rim: 'trim' }))); } });
  });
  return k.finish();
}
