import { masonry, rect, circle, outward } from './chateau-d-eau-toulouse-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { wood: 'dark', rail: 'stone', tile: 'brick' } }), { near } = k, PI = Math.PI;
  const at = (r, t) => [r * Math.cos(t), r * Math.sin(t)];

  // Wide drum: brick wall with lunettes, a bracketed cornice and a parapet round the terrace.
  const N = near ? 32 : 16, R = 9.35, drum = outward(circle(R, N, 0, 0, PI / N)), at8 = N / 8;
  drum.forEach((a, i) => {
    const c = drum[(i + 1) % N], L = Math.hypot(c[0] - a[0], c[1] - a[1]), q = Math.round((Math.atan2((a[1] + c[1]) / 2, (a[0] + c[0]) / 2) / (2 * PI)) * N + N) % N, door = q === Math.round(N * 5 / 8), lun = !door && q % at8 === 0 && q !== at8 / 2;
    k.wall('brickDark', a, c, 0, 5.1, door ? [{ u: L / 2, w: 1.5, y0: 0, y1: 3.3, arch: true, depth: .4, glass: 'wood', side: 'brick' }] : lun ? [{ u: L / 2, w: 1.5, y0: 3, y1: 3.9, arch: true, depth: .35, side: 'brick' }] : []);
    if (near && (lun || door)) k.archivolt('brick', a, c, L / 2, door ? 2.55 : 3.15, .77, .12, .26);
  });
  k.band('stone', drum, 5.1, 5.45, .32, { under: true }); if (near) circle(R + .16, 48).forEach(([x, z], i) => k.block('stone', [x, 4.92, z], [.3, .36, .3], { r: Math.atan2(z, x), skip: 't' }));
  k.walls('brickDark', drum, 5.45, 6.3); const inner = circle(R - .55, N, 0, 0, PI / N); k.flat('stone', drum, 6.3, true, [[...outward(inner)].reverse()]);
  outward(inner).forEach((a, i, r) => { const c = r[(i + 1) % N]; k.quad('brickDark', [a[0], 5.6, a[1]], [c[0], 5.6, c[1]], [c[0], 6.3, c[1]], [a[0], 6.3, a[1]], [-a[0], 0, -a[1]]); });
  k.flat('deck', outward(inner), 5.6);

  // Tower: four flat window bays between broad curved piers that taper upwards.
  const H0 = 5.6, H1 = 20.3, half = 21 * PI / 180, apo = 3.72, bayR = apo / Math.cos(half), lo = 4.6, hi = 4.22, steps = near ? 6 : 2;
  for (let q = 0; q < 4; q++) {
    const t = PI / 4 + q * PI / 2, a = at(bayR, t - half), c = at(bayR, t + half), L = Math.hypot(a[0] - c[0], a[1] - c[1]), [p, s] = outward([[0, 0], a, c]).filter((v) => v[0] || v[1]).map((v) => v), wins = [[H0 + .9, 8.7], [11.9, 14.2], [16.8, 18.9]].map(([y0, y1]) => ({ u: L / 2, w: 1.05, y0, y1, arch: true, depth: .3, mull: 1, side: 'brickDark' }));
    const cr = (s[0] - p[0]) * ((p[1] + s[1]) / 2) - (s[1] - p[1]) * ((p[0] + s[0]) / 2), [f, g] = cr > 0 ? [s, p] : [p, s];
    k.wall('brick', f, g, H0, H1, wins); for (const o of near ? wins : []) { k.archivolt('brickDark', f, g, L / 2, o.y1 - .525, .56, .3, .26); }
    const m = at(apo + .14, t); for (const o of wins) k.block('stone', [m[0], o.y0 - .14, m[1]], [.34, .26, 1.7], { r: t, skip: '' });
    const from = t + half, sweep = PI / 2 - 2 * half;
    for (let i = 0; i < steps; i++) { const u = from + sweep * i / steps, v = from + sweep * (i + 1) / steps, A = at(lo, u), B = at(lo, v), C = at(hi, v), D = at(hi, u), mid = at(1, (u + v) / 2); k.quad('brick', [A[0], H0, A[1]], [B[0], H0, B[1]], [C[0], H1, C[1]], [D[0], H1, D[1]], [mid[0], .02, mid[1]]); }
    for (const [u, sg] of [[from, -1], [from + sweep, 1]]) { const A = at(lo, u), D = at(hi, u), I = at(bayR, u); k.quad('brick', [I[0], H0, I[1]], [A[0], H0, A[1]], [D[0], H1, D[1]], [I[0], H1, I[1]], [-Math.sin(u) * sg, 0, Math.cos(u) * sg]); }
  }
  // Corbel table, gallery and balustrade.
  const n = near ? 32 : 16; if (near) circle(4.3, 28).forEach(([x, z]) => k.block('stone', [x, 20.08, z], [.55, .44, .34], { r: Math.atan2(z, x), skip: 't' }));
  k.lathe('brick', 0, 0, [[4.2, 19.9], [4.55, 20.3], [4.55, 20.8]], n); k.lathe('stone', 0, 0, [[4.7, 20.8], [4.7, 21.05]], n); k.flat('stone', circle(4.7, n), 20.8, false, [[...circle(4.55, n)].reverse()]); k.flat('stone', circle(4.7, n), 21.05);
  circle(4.42, near ? 32 : 16).forEach(([x, z], i) => { const pier = i % (near ? 4 : 2) === 0; k.block('brick', [x, 21.5, z], [.36, .9, near ? (pier ? .8 : .5) : 1.15], { r: Math.atan2(z, x), skip: 'bt' }); });
  for (const [r, f] of [[4.62, 1], [4.22, -1]]) circle(r, n).forEach((a, i, all) => { const c = all[(i + 1) % n]; k.quad('brick', [a[0], 21.95, a[1]], [c[0], 21.95, c[1]], [c[0], 22.2, c[1]], [a[0], 22.2, a[1]], [a[0] * f, 0, a[1] * f]); });
  for (const [y, up] of [[22.2, true], [21.95, false]]) k.flat('brick', circle(4.62, n), y, up, [[...circle(4.22, n)].reverse()]);
  // Lantern: eight brick piers with openings, deep eaves, slate dome and finial.
  const oct = outward(circle(2.4, 8, 0, 0, PI / 8)); k.walls('brick', oct, 21.05, 24.6, (i, L) => [{ u: L / 2, w: 1.1, y0: 22.7, y1: 24, glass: 'dark', depth: .3, side: 'stone' }]);
  const m = near ? 24 : 12; k.lathe('stone', 0, 0, [[2.55, 24.5], [2.95, 24.85], [2.95, 25.05]], m); k.flat('stone', circle(2.55, m), 24.5, false); k.flat('stone', circle(2.95, m), 25.05);
  k.dome('slate', 0, 0, 2.45, 25.05, 1.95, m, near ? 5 : 3); k.lathe('dark', 0, 0, [[.16, 26.9], [.12, 27.4], [0, 28.3]], near ? 6 : 4);

  // Footbridge on one brick arch towards the higher bank.
  k.within({ r: 23 * PI / 180 }, () => {
    for (const s of [-1, 1]) { const a = [9.1, s * 1.5], c = [17.4, s * 1.5]; k.wall('brick', ...(s < 0 ? [a, c] : [c, a]), 0, 5.6, [{ u: s < 0 ? 4 : 4.3, w: 4.6, y0: 0, y1: 4.3, arch: 1.7, depth: 1.5, glass: null }]); k.block('stone', [13.4, 5.72, s * 1.5], [8, .24, .4]); for (let i = 0; i < 9; i += near ? 1 : 4) k.block('rail', [9.9 + i * .92, 6.3, s * 1.5], near ? [.08, .95, .08] : [.3, .95, .3], { skip: 'bt' }); k.block('rail', [13.55, 6.8, s * 1.5], [7.7, near ? .1 : .3, .1]); }
    k.quad('brick', [17.4, 0, -1.5], [17.4, 0, 1.5], [17.4, 5.6, 1.5], [17.4, 5.6, -1.5], [1, 0, 0]); k.quad('deck', [8.9, 5.65, -1.3], [17.4, 5.65, -1.3], [17.4, 5.65, 1.3], [8.9, 5.65, 1.3], [0, 1, 0]);
  });
  // Small gabled pavilion beside it.
  k.within({ x: .3, z: 15.2, r: 18.7 * PI / 180 }, () => {
    const X = 4.45, Z = 2.55, E = 3.9, P = 5.5, door = { u: Z, w: 1.9, y0: 0, y1: 3, arch: true, depth: .35, glass: 'wood', side: 'stone' };
    k.wall('brick', [-X, Z], [-X, -Z], 0, E, [door], { top: [[2 * Z, E], [Z, P], [0, E]] }); k.wall('brick', [X, -Z], [X, Z], 0, E, [], { top: [[2 * Z, E], [Z, P], [0, E]] });
    for (const s of [-1, 1]) { const a = [-X, s * Z], c = [X, s * Z]; k.wall('brick', ...(s < 0 ? [a, c] : [c, a]), 0, E, [2.3, 6.6].map((u) => ({ u, w: 1.1, y0: 1.3, y1: 3.2, arch: .3, depth: .3 }))); k.quad('tile', [-X - .3, E - .1, s * (Z + .35)], [X + .3, E - .1, s * (Z + .35)], [X + .3, P + .12, 0], [-X - .3, P + .12, 0], [0, 1, s * .6]); k.quad('stone', [-X - .3, E - .2, s * (Z + .35)], [X + .3, E - .2, s * (Z + .35)], [X + .3, P, 0], [-X - .3, P, 0], [0, -1, -s * .6]); k.quad('stone', [-X - .3, E - .3, s * (Z + .35)], [X + .3, E - .3, s * (Z + .35)], [X + .3, E - .1, s * (Z + .35)], [-X - .3, E - .1, s * (Z + .35)], [0, 0, s]); for (const e of [-1, 1]) k.quad('stone', [e * (X + .3), E - .3, s * (Z + .35)], [e * (X + .3), E - .1, s * (Z + .35)], [e * (X + .3), P + .12, 0], [e * (X + .3), P - .1, 0], [e, 0, 0]); }
  });
  void rect; return k.finish();
}
