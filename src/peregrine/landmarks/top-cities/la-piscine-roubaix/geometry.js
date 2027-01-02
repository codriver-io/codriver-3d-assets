// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, rect, outward, offset } from './la-piscine-roubaix-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'glass', iron: 'zinc', joint: 'brickwall', white: 'trim' } }), { near } = k, q = classic(k, { wall: 'brickwall', roof: 'roof' });
  const RAD = Math.PI / 180;
  // -Z is the entrance garden, the great pool hall runs north to south on the +X side, the cloister garden lies west of it.
  k.within({ r: 24.5 * RAD }, () => {
    const OUT = outward([[-13.7, -96.9], [12.9, -101.8], [14.5, -93.2], [31.9, -96.3], [34, -85.5], [39, -51.5], [40, -20.1], [40.3, 17.9], [24.3, 18.4], [15.1, 19.1], [-26.2, 19.4], [-26.1, 12.1], [-25.4, -3.2], [-27.4, -21.3], [-28.2, -29.5], [-37.1, -27.8], [-66.6, -22.5], [-68.2, -30.9], [-29.2, -37.9], [-30.6, -46.4], [-30.8, -56], [-6.7, -60.1]]);
    const COURT = [[-17.7, -25.5], [-17.8, -30.6], [-9.6, -30.7], [4.4, -30.9], [4.6, -25.7], [7.3, -23.2], [7.3, -18.9], [4.7, -18.8], [5.2, 3.7], [7.8, 3.6], [7.9, 7.8], [5.4, 10.5], [-17, 10.8], [-19.6, 8.3], [-20.3, -22.7]], IN = [...outward(COURT)].reverse(), H = 6.6;
    // Low museum galleries: grey stone towards the street and garden, brick along the old baths.
    OUT.forEach((a, i) => { const c = OUT[(i + 1) % OUT.length], L = q.span(a, c), old = Math.max(a[1], c[1]) > -26 && Math.min(a[1], c[1]) > -40, n = Math.max(1, Math.round(L / 5)); q.front(a, c, 0, H, { n, mat: old ? 'brickwall' : 'stone', rows: old && L > 6 ? [{ y0: 1.2, y1: 3.8, w: 1.7, dress: 'full', mull: 1 }] : [], belts: old ? [[4.9, .3, .15], [H - .4, .4, .3, true]] : [[H - .3, .3, .15]] }); });
    k.flat('roof', OUT, H, true, [IN]);
    // Cloister fronts: orange brick, white-framed doors, small arched lights above.
    IN.forEach((a, i) => { const c = IN[(i + 1) % IN.length], L = q.span(a, c); q.front(a, c, 0, H, { n: Math.max(1, Math.round(L / 3.7)), rows: L > 3 ? [{ y0: .3, y1: 3, w: Math.min(2.4, L * .5), dress: 'full', mull: 3 }, { y0: 4.3, y1: 5.5, w: 1.2, arch: .3, only: L > 9 ? undefined : [0], skip: L > 20 ? Array.from({ length: 9 }, (_, j) => j).filter((j) => j % 2) : [] }] : [], belts: [[H - .4, .4, .3, true]] }); });
    // Raised cloister wings with a glazed upper storey under thin projecting roofs.
    const lantern = (x, z, w, d, h) => { const R = outward(rect(w, d, x, z)); k.walls('glass', R, H, h - .25); k.prism('zinc', offset(R, near ? .7 : .9), h - .25, h, { bottom: true }); R.forEach((p, i) => q.along(p, R[(i + 1) % 4], (L) => { const n = Math.max(1, Math.round(L / (near ? 2.6 : 9))); for (let j = 0; j <= n; j++) k.block('white', [Math.min(L - .1, Math.max(.1, j * L / n)), (H + h) / 2, -.06], [near ? .16 : .5, h - H - .2, near ? .14 : .5], { skip: 'sbt' }); })); };
    lantern(-23.4, -9, 5, 31, 8.5); lantern(-6, 15.2, 34, 6.2, 8.6);
    // Northern halls and the older range reaching west to the street.
    k.block('stone', [13.6, 7.6, -75], [37, 2, 37], { skip: 'b' }); if (near) for (const [x, z, d] of [[21, -83, 14], [27, -66, 20], [6, -78, 18]]) k.block('white', [x, 8.9, z], [2.4, .7, d], { skip: 'b' });
    k.within({ x: -48.6, z: -30.1, r: -10.2 * RAD }, () => { q.wing({ L: 38, D: 9, h: 10.6, n: 9, m: 2, rows: [{ y0: 1, y1: 3.8, w: 1.8, dress: 'full', mull: 1 }, { y0: 6.3, y1: 9, w: 1.8, arch: .3, dress: 'full', mull: 1 }], belts: [[5, .4, .2, true]], cornice: [.7, .5], roof: { kind: 'hip', h: 2.6, hip: 4 } }); });
    // Entrance pavilion: a long glass box under a thin flying roof, slatted roof lights behind.
    k.within({ x: -8.6, z: -50, r: -8 * RAD }, () => { const X = 21.6, Z = 7.4; k.walls('stone', outward(rect(2 * X, 2 * Z)), 0, 10.4, null, { skip: [0] }); k.flat('roof', rect(2 * X, 2 * Z), 10.4);
      q.along([-X, -Z - .3], [X, -Z - .3], (L) => { const u0 = 13; k.quad('glass', [u0, .2, 0], [L, .2, 0], [L, 10, 0], [u0, 10, 0], [0, 0, -1]); k.quad('brickwall', [0, 0, 0], [u0, 0, 0], [u0, 6, 0], [0, 6, 0], [0, 0, -1]); k.quad('glass', [0, 6, 0], [u0, 6, 0], [u0, 10, 0], [0, 10, 0], [0, 0, -1]); const n = near ? 14 : 5; for (let i = 0; i <= n; i++) k.block('iron', [u0 + i * (L - u0) / n, 5, near ? -.08 : -.3], [near ? .16 : .5, 10, near ? .16 : .6], { skip: 'bts' }); if (near) for (const y of [2.8, 5.4, 7.8]) k.block('iron', [(u0 + L) / 2, y, -.06], [L - u0, .12, .12], { skip: 'sew' }); });
      k.prism('zinc', outward(rect(2 * X + 9, 2 * Z + 7, -2, -2.4)), 10.6, 11.1, { bottom: true }); for (const x of near ? [-24, -17, -10] : [-22]) k.block('iron', [x, 5.3, -Z - 4.4], [near ? .3 : .6, 10.6, near ? .3 : .6], { skip: 'bt' });
      for (let i = 0; i < (near ? 7 : 3); i++) k.block('white', [2 + 0, 11.35, -6 + i * (near ? 2 : 4.6)], [32, .6, near ? .9 : 2], { skip: 'b' }); });
    // Old brick chimney kept beside the path.
    k.lathe('brickwall', -12.4, -68, [[1.9, 0], [1.9, 5.3], [2.05, 5.4], [2.05, 5.7], [1.85, 5.8], [1.8, 8.2]], near ? 20 : 10); k.lathe('joint', -12.4, -68, [[1.8, 8.2], [1.4, 8.2], [1.4, 7.6], [0, 7.6]], near ? 20 : 10);
  });
  // The pool hall of 1932 under its metal barrel vault.
  k.within({ x: 0, z: 0, r: 22.5 * RAD }, () => {
    const c = 26.3, R = 10.7, Y0 = 9.8, RISE = 7.7, Z0 = -43.6, Z1 = 16.6, n = near ? 20 : 10, P = Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * (1 - i / n); return [c + R * Math.cos(t), Y0 + RISE * Math.sin(t)]; });
    k.quad('brickwall', [c - R, H0, Z0], [c - R, H0, Z1], [c - R, Y0, Z1], [c - R, Y0, Z0], [-1, 0, 0]); k.quad('brickwall', [c + R, H0, Z0], [c + R, H0, Z1], [c + R, Y0, Z1], [c + R, Y0, Z0], [1, 0, 0]);
    for (let i = 0; i < n; i++) { const [a, ya] = P[i], [b, yb] = P[i + 1]; k.quad('vault', [a, ya, Z0], [b, yb, Z0], [b, yb, Z1], [a, ya, Z1], [ya - yb, b - a, 0]); if (near) for (let z = Z0 + 3; z < Z1; z += 4) k.quad('zinc', [a, ya + .1, z - .06], [b, yb + .1, z - .06], [b, yb + .1, z + .06], [a, ya + .1, z + .06], [ya - yb, b - a, 0]); }
    // Ends: brick gables with the half-round sunburst window.
    for (const [z, s] of [[Z0, -1], [Z1, 1]]) { k.poly('brickwall', [[c - R, 0, z], ...P.map(([x, y]) => [x, y, z]), [c + R, 0, z]], [0, 0, s]); k.within({ x: c, z, r: s > 0 ? Math.PI : 0 }, () => { const m = near ? 16 : 8, r = 5.2, y = 10.4, d = near ? -.15 : -.5; k.poly('sun', Array.from({ length: m + 1 }, (_, i) => [r * Math.cos(Math.PI * i / m), y + r * Math.sin(Math.PI * i / m), d]), [0, 0, -1]); if (near) { k.archivolt('trim', [-20, 0], [20, 0], 20, y, r, .5, .3); for (let i = 1; i < 8; i++) { const t = Math.PI * i / 8; q.beam('iron', [1.2 * Math.cos(t), y + 1.2 * Math.sin(t), d - .08], [r * Math.cos(t), y + r * Math.sin(t), d - .08], .12, .12); } k.block('trim', [0, y - .2, -.2], [11.2, .4, .5], { skip: 's' }); } }); }
    // Row of small arched dormers along both flanks.
    for (let i = 0; i < 9; i++) { const z = -38 + i * 6.2; for (const s of [-1, 1]) k.within({ x: c + s * 9.4, z, r: s * Math.PI / 2 }, () => { const w = 1.25, m = near ? 8 : 4, y = 11.6, A = Array.from({ length: m + 1 }, (_, j) => { const t = Math.PI * (1 - j / m); return [w * Math.cos(t), y + 1.15 * Math.sin(t)]; }); k.poly('glass', [[-w, y - .3, -.9], ...A.map(([u, v]) => [u, v, -.9]), [w, y - .3, -.9]], [0, 0, -1]); for (let j = 0; j < m; j++) { const [u, v] = A[j], [e, f] = A[j + 1]; k.quad('zinc', [u, v, -1.05], [e, f, -1.05], [e, f, 2.2], [u, v, 2.2], [v - f, e - u, 0]); } }); }
    // Side aisle towards the park, a storey higher in its southern half.
    { const A = outward(rect(6, 36, 39.2, -1.6)); A.forEach((a, i) => { const d = A[(i + 1) % 4], L = q.span(a, d); q.front(a, d, 0, 9.6, { n: L > 20 ? 9 : 1, rows: L > 20 ? [{ y0: 1.2, y1: 3.8, w: 1.8, dress: 'full', mull: 1 }, { y0: 6, y1: 8.3, w: 1.8, dress: 'full', mull: 1 }] : [], belts: [[5, .35, .2, true], [9.1, .5, .35, true]] }); }); k.flat('roof', A, 9.55); }
  });
  return k.finish();
}
const H0 = 6;
