import { masonry, bays, rect, circle, offset, outward } from './cathedrale-saint-sauveur-aix-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X runs from the west front to the apse, +Z faces the place de l'Université in the south.
// y = 0 is the street in front of the portal; the ground climbs 4 m towards the apse and simply covers the wall feet there.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { ledge: 'white' }, far: { ledge: 'white', lead: 'roof', louvre: 'dark', tymp: 'shade' } }), { near } = k;
  const oct = (r, x, z) => circle(r / Math.cos(Math.PI / 8), 8, x, z, Math.PI / 8), W = (mat, x, z1, z0, y0, y1, o, opt) => k.wall(mat, [x, z1], [x, z0], y0, y1, o, opt);
  /** Square pinnacle: shaft, a small moulding and a crocketed point. */
  const pinnacle = (mat, x, z, r, y0, y1, y2) => { k.prism(mat, rect(r * 2, r * 2, x, z), y0, y1, { top: false }); if (near) k.band(mat, rect(r * 2, r * 2, x, z), y1 - .3, y1, .16, { under: true }); k.spire(mat, rect(r * 2, r * 2, x, z), y1, y2);
    if (near) for (let i = 1; i < 4; i++) { const y = y1 + (y2 - y1) * i / 4.4, q = r * (1 - i / 4.4) + .07; k.block(mat, [x, y, z], [q * 2.3, .16, q * 2.3], { skip: '' }); } };
  /** Buttress with a stepped, sloping head, standing out along dx. */
  const buttress = (mat, x0, x1, z, w, y1, drop) => { const s = Math.sign(x1 - x0), a = z - w / 2, b = z + w / 2; k.quad(mat, [x1, 0, a], [x1, 0, b], [x1, y1 - drop, b], [x1, y1 - drop, a], [s, 0, 0]); k.quad(mat, [x1, y1 - drop, a], [x1, y1 - drop, b], [x0, y1, b], [x0, y1, a], [s, 1, 0]); for (const [q, n] of [[a, -1], [b, 1]]) k.poly(mat, [[x0, 0, q], [x1, 0, q], [x1, y1 - drop, q], [x0, y1, q]], [0, 0, n]); };

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const C = 2.15, F = -26, N0 = -6.5, N1 = 10.5, win = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, pointed: true, depth: .5, glass: 'glass', mull: near && w > 1.5, ...o });
    // West front: the pale carved middle with its deep portal and the great window.
    const top = [[13.3, 20.6], [6.65, 21.5], [0, 20.6]];
    W('white', F, C + 6.65, C - 6.65, 0, 20.6, [{ u: 6.65, w: 8, y0: 0, y1: 10.3, arch: true, pointed: true, glass: null, depth: 1.1, keepDepth: true, side: 'shade' }], { top });
    W('shade', F + 1.1, C + 5, C - 5, 0, 11.5, [{ u: 5, w: 6.5, y0: 0, y1: 9.2, arch: true, pointed: true, glass: null, depth: 1.1, keepDepth: true, side: 'shade' }]);
    W('shade', F + 2.2, C + 4, C - 4, 0, 11, [{ u: 4, w: 5.2, y0: 0, y1: 8.1, arch: true, pointed: true, glass: 'tymp', depth: .5, keepDepth: true }]);
    for (const s of [-1, 1]) k.block('door', [F + 2.5, 2.4, C + s * 1.32], [.3, 4.8, 2.2]);
    k.block('white', [F + 2.45, 2.7, C], [.4, 5.4, .42]); k.block('white', [F + 2.45, 4.85, C], [.45, .5, 5.2], { skip: '' });
    // Pointed mouldings that follow the recesses.
    const ogive = (x, w, y1, by, band, mat) => { const n = near ? 5 : 2, q = (i, o) => { const t = Math.abs(i) / n, sd = Math.sign(i) || 0, kk = 1 - t; return [x - by, y1 - w / 2 + (w / 2 + o * 1.15) * Math.sin(kk * Math.PI / 2 * .92) / Math.sin(Math.PI / 2 * .92), C + sd * (w / 2 + o) * (1 - kk * kk * .15 - kk * .85)]; }; for (let i = -n; i < n; i++) { const [c, d, e, g] = [q(i, 0), q(i + 1, 0), q(i + 1, band), q(i, band)], up = [0, Math.abs(e[2] - g[2]), (e[1] - g[1]) * (i < 0 ? -1 : -1)], bk = (v) => [x, v[1], v[2]]; k.quad(mat, c, d, e, g, [-1, 0, 0]); k.quad(mat, g, e, bk(e), bk(g), [0, up[1], up[2]]); } };
    ogive(F, 8, 10.3, .3, .5, 'ledge'); if (near) ogive(F + 1.1, 6.5, 9.2, .25, .4, 'white');
    // Great window: dark glass set in a proud moulded frame.
    const gw = { u: 6.65, w: 4.5 };
    const shape = (w, y0, y1) => { const r = w / 2, spring = y1 - w * .8, n = near ? 6 : 3, p = [[-r, y0], [-r, spring]]; for (let i = 1; i <= n; i++) { const t = i / n; p.push([-r * (1 - t ** 1.7), spring + (y1 - spring) * Math.sin(t * Math.PI / 2)]); } for (let i = n - 1; i >= 0; i--) { const t = i / n; p.push([r * (1 - t ** 1.7), spring + (y1 - spring) * Math.sin(t * Math.PI / 2)]); } p.push([r, y0]); return p; };
    const fan = (n) => Array.from({ length: n - 2 }, (_, i) => [0, i + 1, i + 2]), A = shape(gw.w, 12.7, 19.1), B = shape(gw.w + 1.1, 12.2, 19.8), at = (p, d) => [F - d, p[1], C + p[0]];
    k.poly('glass', A.map((p) => at(p, .12)), [-1, 0, 0], fan(A.length));
    for (let i = 1; i < A.length; i++) { k.quad('ledge', at(A[i - 1], .34), at(A[i], .34), at(B[i], .34), at(B[i - 1], .34), [-1, 0, 0]); const m = [(B[i][0] + B[i - 1][0]) / 2, (B[i][1] + B[i - 1][1]) / 2 - 15]; k.quad('ledge', at(B[i - 1], 0), at(B[i], 0), at(B[i], .34), at(B[i - 1], .34), [0, m[1], m[0]]); k.quad('ledge', at(A[i - 1], .12), at(A[i], .12), at(A[i], .34), at(A[i - 1], .34), [0, -m[1], -m[0]]); }
    if (near) { for (const z of [-1.12, 0, 1.12]) k.block('white', [F - .24, 15.2, C + z], [.24, 5, .12], { skip: 'b' }); for (const y of [16.7]) k.block('white', [F - .24, y, C], [.24, .14, 4.4], { skip: '' }); } else { k.quad('white', [F - .26, 12.7, C - .14], [F - .26, 12.7, C + .14], [F - .26, 18.9, C + .14], [F - .26, 18.9, C - .14], [-1, 0, 0]); k.quad('white', [F - .26, 16.5, C - 2.1], [F - .26, 16.5, C - .14], [F - .26, 16.8, C - .14], [F - .26, 16.8, C - 2.1], [-1, 0, 0]); k.quad('white', [F - .26, 16.5, C + .14], [F - .26, 16.5, C + 2.1], [F - .26, 16.8, C + 2.1], [F - .26, 16.8, C + .14], [-1, 0, 0]); }
    // Balustrades, ogee gable over the portal, the niches and the statue of Saint Michael on the coping.
    k.block('ledge', [F - .22, 11.55, C], [.44, .35, 13.3], { skip: '' }); if (near) for (let i = -9; i <= 9; i++) { if (Math.abs(i) > 1) k.block('ledge', [F - .3, 12.1, C + i * .7], [.14, .75, .2]); }
    k.within({ x: F - .55, z: C, r: -Math.PI / 2 }, () => { for (const d of [-1, 1]) k.poly('ledge', [[-2, 10.35, .09 * d], [2, 10.35, .09 * d], [.75, 12.2, .09 * d], [.24, 14.6, .09 * d], [-.24, 14.6, .09 * d], [-.75, 12.2, .09 * d]], [0, 0, d]); for (const s of [-1, 1]) for (const [p, q] of [[[2, 10.35], [.75, 12.2]], [[.75, 12.2], [.24, 14.6]]]) k.quad('ledge', [s * p[0], p[1], -.09], [s * p[0], p[1], .09], [s * q[0], q[1], .09], [s * q[0], q[1], -.09], [s, .5, 0]); k.block('ledge', [0, 15.7, 0], [.26, 2.2, .22], { skip: 'b' }); k.block('ledge', [0, 15.9, 0], [1.25, .3, .24], { skip: '' }); if (near) for (const s of [-1, 1]) for (const [u, y] of [[1.45, 11.3], [.75, 12.4], [.5, 13.5]]) k.block('ledge', [s * u, y, 0], [.34, .3, .34], { skip: '' }); });
    for (const s of [-1, 1]) k.quad('ledge', [F - .3, 20.75, C + s * 6.65], [F - .3, 21.65, C], [F - .3, 22.3, C], [F - .3, 21.4, C + s * 6.65], [-1, 0, 0]);
    for (const s of [-1, 1]) { k.quad('ledge', [F - .3, 21.4, C + s * 6.65], [F - .3, 22.3, C], [F + .2, 22.3, C], [F + .2, 21.4, C + s * 6.65], [0, 1, 0]); k.quad('ledge', [F + .2, 20.6, C + s * 6.65], [F + .2, 21.5, C], [F + .2, 22.3, C], [F + .2, 21.4, C + s * 6.65], [1, 0, 0]); k.quad('ledge', [F - .3, 20.75, C + s * 6.65], [F - .3, 21.65, C], [F, 21.65, C], [F, 20.75, C + s * 6.65], [0, -1, 0]); }
    k.lathe('white', F, C, [[.45, 22.2], [.5, 22.7], [.3, 22.9], [.46, 23.6], [.38, 24.4], [.16, 24.7], [.24, 25], [0, 25.35]], near ? 8 : 5);
    for (const s of [-1, 1]) { const z = C + s * 5.75; k.prism('white', rect(1.7, 1.5, F - .75, z), 0, 11.6, { cap: 'ledge' }); pinnacle('white', F - .8, z, .72, 11.6, 21.6, 25.2); if (near) for (const y of [13.6, 17.4]) k.spire('ledge', rect(.4, 1, F - 1.6, z), y, y + 2.6);
      if (near) { for (const y of [3.4, 7.6]) { k.block('ledge', [F - 1.72, y, z], [.3, .3, 1], { skip: '' }); k.lathe('white', F - 1.72, z, [[.26, y + .15], [.3, y + 1], [.2, y + 1.75], [.17, y + 2], [0, y + 2.2]], 6); k.spire('ledge', rect(.5, .9, F - 1.8, z), y + 2.5, y + 3.7); }
        k.block('ledge', [F - .3, 14, C + s * 3.75], [.5, .3, .8], { skip: '' }); k.lathe('white', F - .3, C + s * 3.75, [[.26, 14.15], [.3, 15], [.2, 15.75], [0, 16.2]], 6); k.spire('ledge', rect(.5, .7, F - .3, C + s * 3.75), 17, 19.4); } }
    // Yellow stone either side of it: the block with the big southern buttress, and the strip against the tower.
    const S = -24.4, R = 17.4; W('stone', S, R, C + 6.65, 0, 20.4); W('stone', S, C - 6.65, -6, 0, 20.4); k.wall('white', [F, C - 6.65], [S, C - 6.65], 0, 20.6, []); k.wall('white', [S, C + 6.65], [F, C + 6.65], 0, 20.6, []);
    k.wall('stone', [-15.4, R], [S, R], 0, 20.4, [], {}); k.wall('stone', [-15.4, N1], [-15.4, R], 0, 20.4); k.flat('lead', outward([[F, C - 6.65], [F, C + 6.65], [S, C + 6.65], [S, R], [-15.4, R], [-15.4, C - 6.65]]), 20.38);
    for (const [x, z, y, o] of [[S, 15.5, 13.2, 'front'], [S, C - 7.4, 13.2, 'front']]) { k.prism('stone', rect(2.4, z > 9 ? 3.2 : 1.4, x - 1.1, z), 0, y, { cap: 'ledge' }); k.prism('stone', rect(1.7, z > 9 ? 2.4 : 1.2, x - .85, z), y, 19.4, { cap: 'ledge' }); pinnacle('stone', x - .7, z, z > 9 ? .75 : .5, 19.4, 21.6, 26.5); void o; }
    k.block('ledge', [S - .12, 20.55, 13.2], [.5, .4, 8.3], { skip: '' });
    // Nave, its low tiled roof, the lead-roofed northern aisle and the transept.
    k.wall('stone', [-15.4, N0], [17.4, N0], 0, 21.3, near ? bays(3, 9, 31, win(0, 1.7, 19.55, 21, { pointed: false, mull: false })) : []);
    const south = bays(4, 1.5, 31, win(0, 2.2, 15.6, 20.4)); k.wall('stone', [17.4, N1], [-15.4, N1], 0, 21.3, south); W('stone', -15.4, C - 6.65, N0, 0, 21.3);
    k.wall('stone', [-15.4, C - 6.65], [-15.4, N1], 20.38, 21.3, [], { top: [[N1 - C + 6.65, 21.3], [6.4, 24], [0, 21.7]] });
    W('stone', -15.42, N1, C - 6.65, 20.38, 21.3, [], { top: [[N1 - C + 6.65, 21.7], [N1 - C + .25, 24], [0, 21.3]] });
    k.quad('roof', [-15.7, 21.2, N0 - .4], [22.7, 21.2, N0 - .4], [22.7, 24.05, 2], [-15.7, 24.05, 2], [0, 1, -.3]); k.quad('roof', [-15.7, 21.2, N1 + .4], [22.7, 21.2, N1 + .4], [22.7, 24.05, 2], [-15.7, 24.05, 2], [0, 1, .3]);
    k.prism('stone', outward([[-11.3, -15.4], [16.8, -14.2], [16.8, N0 + .1], [-11.3, N0 + .1]]), 0, 19.2, { cap: 'lead' });
    if (near) for (let i = 0; i < 4; i++) { const x = -5.5 + i * 5.6; k.prism('stone', rect(1, 1.6, x, -15.6), 0, 18.2, { cap: 'ledge' }); }
    const T0 = 17.4, T1 = 28.4, Z0 = -12.4, Z1 = 19.2, TX = (T0 + T1) / 2;
    k.walls('stone', outward([[T0, Z0], [T1, Z0], [T1, Z1], [T0, Z1]]), 0, 21.6, (i, L) => L < 15 ? [win(L / 2, 3.4, 9.5, 18.6)] : [], { keep: true, skip: [] });
    for (const [z, n] of [[Z0, -1], [Z1, 1]]) k.poly('stone', [[T0, 21.6, z], [T1, 21.6, z], [TX, 24, z]], [0, 0, n]);
    k.quad('roof', [T0 - .4, 21.5, Z0 - .3], [T0 - .4, 21.5, Z1 + .3], [TX, 24.1, Z1 + .3], [TX, 24.1, Z0 - .3], [-.3, 1, 0]); k.quad('roof', [T1 + .4, 21.5, Z0 - .3], [T1 + .4, 21.5, Z1 + .3], [TX, 24.1, Z1 + .3], [TX, 24.1, Z0 - .3], [.3, 1, 0]);
    for (const [x, z, s] of [[T0, Z1, 1], [T1, Z1, 1], [T1, Z0, -1]]) k.prism('stone', rect(1.5, 2.2, x, z + s * .4), 0, 20.2, { cap: 'ledge' });
    // Choir and apse with tall windows between buttresses, the ring of low chapels at its foot.
    const cx = 31.6, cz = 3.2, r = 7.5, n = 5, arc = (q, m = n) => Array.from({ length: m + 1 }, (_, i) => { const t = -Math.PI / 2 + i / m * Math.PI; return [cx + q * Math.cos(t), cz + q * Math.sin(t)]; }), a = arc(r), low = arc(12.2);
    k.wall('stone', [T1, cz - r], a[0], 0, 21.7); k.wall('stone', a[n], [T1, cz + r], 0, 21.7);
    for (let i = 0; i < n; i++) { const L = Math.hypot(a[i + 1][0] - a[i][0], a[i + 1][1] - a[i][1]); k.wall('stone', a[i], a[i + 1], 0, 21.7, [win(L / 2, 2.1, 10.4, 19.4)]); }
    const e = arc(r + .4); for (let i = 0; i < n; i++) k.poly('roof', [[e[i][0], 21.6, e[i][1]], [e[i + 1][0], 21.6, e[i + 1][1]], [cx - 1, 23.9, 2]], [Math.cos((i + .5) / n * Math.PI - Math.PI / 2), 1.5, Math.sin((i + .5) / n * Math.PI - Math.PI / 2)]);
    k.quad('roof', [T1, 21.6, cz - r - .4], [e[0][0], 21.6, e[0][1]], [cx - 1, 23.9, 2], [TX, 23.9, 2], [0, 1, -.3]); k.quad('roof', [T1, 21.6, cz + r + .4], [e[n][0], 21.6, e[n][1]], [cx - 1, 23.9, 2], [TX, 23.9, 2], [0, 1, .3]);
    k.wall('stone', [T1, cz - 12.2], low[0], 0, 9.2); k.wall('stone', low[n], [T1, cz + 12.2], 0, 9.2); for (let i = 0; i < n; i++) { const L = Math.hypot(low[i + 1][0] - low[i][0], low[i + 1][1] - low[i][1]); k.wall('stone', low[i], low[i + 1], 0, 9.2, near ? [win(L / 2, 1.8, 4.6, 8.2)] : []); }
    const ringLow = [[T1, cz - 12.2], ...low, [T1, cz + 12.2]], ringHi = [[T1, cz - r], ...a, [T1, cz + r]]; for (let i = 1; i < ringLow.length; i++) { const m = [(ringLow[i][0] + ringLow[i - 1][0]) / 2 - cx, 6, (ringLow[i][1] + ringLow[i - 1][1]) / 2 - cz]; k.quad('roof', [ringLow[i - 1][0], 9.2, ringLow[i - 1][1]], [ringLow[i][0], 9.2, ringLow[i][1]], [ringHi[i][0], 10.2, ringHi[i][1]], [ringHi[i - 1][0], 10.2, ringHi[i - 1][1]], m); }
    for (let i = 0; i <= n; i++) k.within({ x: cx, z: cz, r: -Math.PI / 2 + i / n * Math.PI }, () => buttress('stone', r - .1, 13.4, 0, 1.05, 20, 9.5));
    k.prism('stone', outward([[T1, -13.2], [37, -13.2], [37, cz - 12.2 + 3], [T1, cz - 12.2 + 3]]), 0, 11.5, { cap: 'lead' });
    // Old southern nave, its low octagonal lantern, the front with the round window, the baptistery behind the long wall.
    const OZ = 19.6; k.wall('old', [T0, OZ], [-15.3, OZ], 0, 13.2, near ? bays(4, 2, 30, win(0, 1, 9.4, 12, { pointed: false })) : []);
    k.quad('roof', [-15.3, 13.1, OZ + .2], [T0, 13.1, OZ + .2], [T0, 15.3, N1], [-15.3, 15.3, N1], [0, 1, .3]);
    k.walls('old', oct(4.4, 1.3, 15), 12.5, 16, (i, L) => near ? [win(L / 2, .9, 14.7, 15.8, { pointed: false })] : []); k.spire('roof', oct(4.7, 1.3, 15), 15.95, 17.6);
    const P0 = 27.4, P1 = 37, WX = -24.5, EX = -15.3;
    W('old', WX, P0, 17.4, 0, 12, [{ u: 5, w: 2.7, y0: 0, y1: 4.7, arch: true, depth: 1, glass: 'dark', keepDepth: true }], { top: [[10, 12], [5, 14.6], [0, 12]] });
    const RW = circle(1.35, near ? 16 : 8, 0, 0), rose = (q, d) => RW.map(([p, y]) => [WX - d, 9.6 + y * q, 22.4 + p * q]); k.poly('glass', rose(1, .12), [-1, 0, 0], fan(RW.length)); for (let i = 0; i < RW.length; i++) { const j = (i + 1) % RW.length, o = rose(1.28, .28), q = rose(1, .28), o0 = rose(1.28, 0); k.quad('ledge', q[i], q[j], o[j], o[i], [-1, 0, 0]); k.quad('ledge', o0[i], o0[j], o[j], o[i], [0, RW[i][1], RW[i][0]]); }
    if (near) { k.archivolt('ledge', [WX, P0], [WX, 17.4], 5, 3.35, 1.4, .5, .22, {}); for (const s of [-1, 1]) k.block('ledge', [WX - .25, 2, 22.4 + s * 2.4], [.5, 4, .6]); k.block('ledge', [WX - .25, 5.5, 22.4], [.55, .35, 6], { skip: '' }); }
    W('old', WX, P1, P0, 0, 13, [...bays(5, .4, 9.2, { w: 1, y0: 10.2, y1: 12.2, arch: true, glass: 'glass', depth: .35 }), ...near ? [{ u: 3.2, w: .8, y0: 5.4, y1: 7.2, arch: true, glass: 'dark', depth: .35 }, { u: 6.6, w: .8, y0: 5.4, y1: 7.2, arch: true, glass: 'dark', depth: .35 }] : []]);
    k.wall('old', [EX, P1], [WX, P1], 0, 13, [], { top: [[9.2, 13], [4.6, 14.6], [0, 13]] }); k.wall('old', [EX, 17.4], [EX, P1], 0, 13);
    k.quad('roof', [WX - .3, 12.9, P0], [WX - .3, 12.9, P1 + .2], [-19.9, 14.7, P1 + .2], [-19.9, 14.7, P0], [-.3, 1, 0]); k.quad('roof', [EX + .3, 12.9, 17.4], [EX + .3, 12.9, P1 + .2], [-19.9, 14.7, P1 + .2], [-19.9, 14.7, 17.4], [.3, 1, 0]);
    k.quad('roof', [WX - .2, 11.95, 17.4], [WX - .2, 14.65, 22.4], [-19.9, 14.7, 22.4], [-19.9, 14.7, 17.4], [0, 1, -.3]); k.quad('roof', [WX - .2, 11.95, P0], [WX - .2, 14.65, 22.4], [-19.9, 14.7, 22.4], [-19.9, 14.7, P0], [0, 1, .3]);
    k.walls('old', rect(.9, 2.3, -23.9, P0 + .3), 12.4, 16.6, (i, L) => L > 1 ? [{ u: L / 2, w: .95, y0: 14.2, y1: 16.1, arch: true, depth: .3, glass: 'dark', keepDepth: true }] : []); k.within({ x: -23.9, z: P0 + .3, r: Math.PI / 2 }, () => k.spire('ledge', rect(2.7, 1.3), 16.55, 17.9));
    k.prism('old', outward([[EX, OZ], [-1.7, OZ], [-1.7, 32], [EX, 32]]), 0, 8.4, { cap: 'roof' }); k.walls('old', oct(4.6, -8.7, 25.8), 8.4, 12.6, (i, L) => near ? [win(L / 2, 1, 10, 12, { pointed: false })] : []); k.spire('roof', oct(4.95, -8.7, 25.8), 12.55, 14.6);

    // Bell tower: a square shaft with a stair turret, a gallery, then the tall octagon with its crown of pinnacles.
    const Q = [[-23.4, -16.2], [-11.3, -16.2], [-11.3, -4.4], [-23.4, -4.4]], G = 33.4;
    k.walls('stone', Q, 0, G, (i, L) => [win(L / 2, 1.5, 21.5, 28, { pointed: false, glass: 'dark', mull: false })], { keep: false });
    k.band('ledge', Q, G - .5, G + .15, .5, { under: true }); k.flat('lead', outward(Q), G + .02); if (near) { k.band('stone', Q, 20.4, 20.8, .2, { under: true }); }
    for (const [x, z] of [[-11.6, -15.9], [-11.6, -4.7], [-23.1, -4.7]]) { k.prism('stone', rect(1.7, 1.7, x, z), 0, 31, { cap: 'ledge' }); pinnacle('stone', x, z, .55, 31, 34.4, 38); }
    const st = oct(2.5, -23.2, -14.2); k.prism('stone', st, 0, G + .3, { top: false }); k.band('ledge', st, G - .5, G + .3, .35, { under: true }); k.flat('lead', st, G + .3); if (near) k.band('ledge', st, 22, 22.35, .18, { under: true });
    const ox = -15.6, oz = -10.2, o1 = oct(4.35, ox, oz), Y = 49.3;
    k.walls('stone', o1, G, Y, (i, L) => near ? [win(L / 2, 1.3, G + 1.6, G + 13.4, { glass: 'dark', depth: .6, mull: false, keepDepth: true })] : [win(L / 2, 1.3, G + 7.9, G + 13.4, { glass: 'dark', mull: false }), { u: L / 2, w: 1.3, y0: G + 1.6, y1: G + 7.3, glass: 'dark' }]);
    if (near) outward(o1).forEach((p, i, l) => { const q = l[(i + 1) % 8], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], ang = Math.atan2(q[1] - p[1], q[0] - p[0]); k.within({ x: m[0], z: m[1], r: ang }, () => { for (let j = 0; j < 9; j++) k.quad('louvre', [-.64, G + 2.3 + j * 1.12, .1], [.64, G + 2.3 + j * 1.12, .1], [.64, G + 2.62 + j * 1.12, .4], [-.64, G + 2.62 + j * 1.12, .4], [0, 1, -1]);
      k.archivolt('ledge', [-1.8, 0], [1.8, 0], 1.8, G + 12.7, .72, .3, .2, { steps: 5 }); k.spire('ledge', rect(.6, .4, 0, -.18), G + 13.7, G + 15.4); }); });
    o1.forEach(([x, z]) => { const f = 1.03; k.prism('stone', circle(.42, 4, ox + (x - ox) * f, oz + (z - oz) * f, Math.PI / 4), G, Y, { top: false, bottom: false }); pinnacle('white', ox + (x - ox) * .99, oz + (z - oz) * .99, .33, Y + .5, Y + 2.4, Y + 5.1); });
    k.band('ledge', o1, Y - .3, Y + .5, .45, { under: true }); k.flat('lead', outward(o1), Y + .1);
    const inn = offset(outward(o1), -.35), full = offset(outward(o1), .1); k.walls('ledge', full, Y + .5, Y + 1.6, null, { keep: true }); k.walls('ledge', [...inn].reverse(), Y + .1, Y + 1.6, null, { keep: true }); k.flat('ledge', full, Y + 1.6, true, [[...inn].reverse()]);
  });
  return k.finish();
}
