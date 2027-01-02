// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Palais de l'Europe: a square ring of offices in white bands between red-brown fins, flared
// at the foot, round a court filled by the fan-shaped roof of the assembly chamber.
// The entrance front, with its curved canopy and corner drum, is the +Z side.
import { masonry, rect, circle } from './palais-de-l-europe-strasbourg-parts.js';
import { SPEC, PALETTES } from './config.js';

const HALL = [[-33.7, -9.3], [-33.9, -.1], [-31.5, 6], [-27.5, 12.3], [-21.3, 17.8], [-13.2, 21.6], [-4.3, 23], [4.1, 21], [8.4, 18.3], [10, 13], [15.4, 7.5], [21.3, 6], [24.1, 2.5], [25.1, -6.8], [23.5, -15.9], [19.7, -23.5], [14.6, -29.5], [8.3, -33], [1.5, -35.6], [-7.2, -36.2]];
const INNER = [[-7.3, -29.3], [-7.4, -23.8], [-8, -19.1], [-9.8, -15.5], [-11.9, -12.9], [-15.2, -10.7], [-19.1, -9.7], [-23.7, -9.5]];
const BACK = [[-31.8, -15], [-29.4, -20.6], [-24.4, -27.1], [-18.6, -31.2], [-12.5, -33.5]];
const DOME = [[10, 13], [15.4, 7.5], [21.3, 6], [31.8, 7.8], [37.1, 13], [37.4, 21.2], [37.7, 30], [31.8, 35.2], [23.7, 35.4], [15.5, 35.2], [9.5, 29.7], [7.5, 21.8], [8.4, 18.3]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { frame: 'white', panel: 'white' } }), { near } = k;
  const H = 54, TOP = 25.6, HI = 29.5, IN = 40, CI = 36.2;
  k.within({ r: 42.5 * Math.PI / 180 }, () => {
    const sides = [[-33, -10.5, 12, 36], [-34.5, -12.4, 10, 34], [-36, -12.2, 10.4, 33.2], [-34, -10, 12, 34]];
    sides.forEach((C, q) => k.within({ r: q * Math.PI / 2 }, () => {
      // Bays between the paired fins, and the narrow raised blocks inside each pair.
      const bays = []; let u = -H; for (const c of C) { bays.push([u, c - 2.95, 0], [c - 2.95, c + 2.95, 1]); u = c + 2.95; } bays.push([u, H, 0]);
      const rows = [15.6, 18.9, 22.2];
      for (const [a, b, hi] of bays) {
        const L = b - a, m = (a + b) / 2, z = -H - (hi ? .35 : 0), top = hi ? HI : TOP;
        k.within({ x: a, z }, () => k.wall('white', [0, 0], [L, 0], 14.6, top, (hi ? [...rows, 25.85] : rows).map((y) => ({ u: L / 2, w: L - (hi ? 1.2 : .7), y0: y, y1: y + 1.45, depth: .55, mull: near ? Math.max(1, Math.round(L / 2.4) - 1) : 0, bar: .16 }))));
        if (near) for (const y of rows) k.block('panel', [m, y + 1.85, z - .07], [L - .5, .12, .14], { skip: 's' });
        // Ledge, sloped bronze glazing between white ribs, lip and recessed base.
        // The storey turns the corners on a mitre, except behind the drum (end of side 1, start of side 2).
        const ea = a === -H && q !== 2 ? 1 : 0, eb = b === H && q !== 1 ? 1 : 0, A = (y, d) => [a - ea * (-d - H), y, d], B = (y, d) => [b + eb * (-d - H), y, d], strip = (mat, y0, d0, y1, d1, n) => k.quad(mat, A(y0, d0), B(y0, d0), B(y1, d1), A(y1, d1), n);
        strip('white', 14.9, z, 14.5, -56.5, [0, 1, 0]); strip('white', 14.5, -56.5, 13.2, -56.8, [0, 0, -1]);
        if (hi) { strip('bronze', 13.2, -54.6, 6.9, -54.6, [0, 0, -1]); strip('white', 13.2, -56.8, 13.2, -54.6, [0, -1, 0]); strip('white', 7, -58.2, 7, -54.6, [0, 1, 0]); } else strip('bronze', 13.2, -56.7, 6.9, -58.3, [0, .2, -1]);
        strip('white', 6.9, -58.6, 5, -58.6, [0, 0, -1]); strip('white', 6.9, -58.6, 7, -58.2, [0, 1, 0]); strip('white', 5, -58.6, 3.8, -53.5, [0, -1, 0]);
        if (ea) k.bar('white', A(13.3, -56.85), A(6.8, -58.45), .4, .4);
        const n = Math.max(1, Math.round(L / 3.1)); if (!hi) for (let i = near ? 0 : n; i <= n; i++) { const x = Math.min(b - .16, Math.max(a + .16, a + i * L / n)); k.bar('white', [x, 13.3, -56.85], [x, 6.8, -58.45], .3, .3); } if (near && !hi) for (const t of [.33, .66]) k.bar('frame', [a, 13.2 - 6.3 * t, -56.72 - 1.6 * t], [b, 13.2 - 6.3 * t, -56.72 - 1.6 * t], .1, .14);
        k.within({ x: a, z: -53.5 }, () => k.wall('white', [0, 0], [L, 0], -.8, 4, [{ u: L / 2, w: L - 1.4, y0: .6, y1: 3.2, depth: .4, mull: near ? Math.max(1, Math.round(L / 3) - 1) : 0, bar: .2 }]));
      }
      // Leaning fins: wide at the foot, narrow at the raised roof.
      for (const c of C) for (const s of [-1, 1]) { const x = c + s * 2.95, w = .3, p = [[-53, -.8], [-58.6, -.8], [-60.3, 4.6], [-59.7, 8], [-55.3, HI + .7], [-IN + .3, HI + .7], [-IN + .3, TOP], [-53, TOP]]; for (const t of [-1, 1]) k.poly('fin', p.map(([z, y]) => [x + t * w, y, z]), [t, 0, 0]); for (let i = 1; i < 6; i++) k.quad('fin', [x - w, p[i][1], p[i][0]], [x + w, p[i][1], p[i][0]], [x + w, p[i + 1][1], p[i + 1][0]], [x - w, p[i + 1][1], p[i + 1][0]], [0, i > 3 ? 1 : i < 2 ? -.3 : .3, i > 3 ? 0 : -1]); }
      for (const c of C) { k.block('white', [c, (TOP + HI) / 2 - .1, -47], [5.3, HI - TOP + .2, 13.4], { skip: 'bnew' }); if (near) { k.block('gravel', [c, HI + .06, -47], [4.4, .12, 12], {}); k.block('white', [c + .4, HI + .7, -44], [2, 1.3, 3], {}); } }
      if (near) for (const [a, b, hi] of bays) if (!hi && b - a > 9) { k.block('gravel', [(a + b) / 2, TOP + .06, -47], [Math.min(b - a, 2 * (H - Math.max(Math.abs(a), Math.abs(b)) + (b - a) / 2)) - 1.6, .12, 11.6], {}); k.block('white', [(a + b) / 2 + 2, TOP + .5, -45], [1.4, .9, 1.4], {}); }
      for (const z of [-H + .2, -IN - .2]) k.block('white', [0, TOP + .22, z], [2 * -z - .4, .44, .4], { skip: 'b' });
      // Court front, with the lower corridor running round it.
      k.within({ x: IN, z: -IN, r: Math.PI }, () => k.wall('white', [0, 0], [2 * IN, 0], 15.4, TOP, rows.slice(0, 3).map((y) => ({ u: IN, w: 2 * IN - 3, y0: y + .4, y1: y + 1.9, depth: .5, mull: near ? 23 : 0, bar: .2 }))));
      k.quad('white', [-IN, 15.4, -IN], [IN, 15.4, -IN], [CI, 15.4, -CI], [-CI, 15.4, -CI], [0, 1, 0]);
      k.within({ x: CI, z: -CI, r: Math.PI }, () => k.wall('white', [0, 0], [2 * CI, 0], 0, 15.4, [1.4, 5.2, 9, 12.6].map((y) => ({ u: CI, w: 2 * CI - 3, y0: y, y1: y + 1.9, depth: .5, mull: near ? 21 : 0, bar: .2 }))));
    }));
    { const o = rect(2 * H, 2 * H), i = rect(2 * IN, 2 * IN); k.flat('gravel', o, TOP, true, [[...i].reverse()]); }
    k.flat('paving', rect(2 * CI, 2 * CI), .15);

    // ================= assembly chamber: fan roof, curved link, back roof, small dome =================
    const loop = [...HALL, ...INNER], apex = [-9.2, 20.5, -12], eave = (i) => (i < HALL.length ? 9 : 15.4), shared = (p, q) => DOME.some((d) => d[0] === p[0] && d[1] === p[1]) && DOME.some((d) => d[0] === q[0] && d[1] === q[1]);
    loop.forEach((p, i) => {
      const j = (i + 1) % loop.length, q = loop[j], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.poly('copper', [[p[0], eave(i), p[1]], [q[0], eave(j), q[1]], apex], [0, 1, 0]);
      if (i < HALL.length) k.bar('seam', [p[0], 9.05, p[1]], [apex[0], apex[1] + .05, apex[2]], .35, .3);
      if (i < HALL.length - 1 && !shared(p, q)) k.poly('white', [[p[0] * .97, 0, p[1] * .97], [q[0] * .97, 0, q[1] * .97], [q[0] * .97, 9.1, q[1] * .97], [p[0] * .97, 9.1, p[1] * .97]], [q[1] - p[1], 0, p[0] - q[0]].map((v) => v * Math.sign((q[1] - p[1]) * (p[0] + 6) + (p[0] - q[0]) * (p[1] + 6)))), k.bar('white', [p[0], 8.9, p[1]], [q[0], 8.9, q[1]], .4, .6);
      if (near && i < HALL.length - 1 && L > 5) { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; k.bar('seam', [m[0], 9.05, m[1]], [m[0] * .5 + apex[0] * .5, 14.8, m[1] * .5 + apex[2] * .5], .16, .2); }
    });
    const line = [[-33.7, -9.3], ...[...INNER].reverse(), [-7.2, -36.2]], far = line.map(([x, z]) => { const a = -32 - x, b = -35 - z, l = Math.hypot(a, b); return [x + a / l * 4, z + b / l * 4]; });
    for (let i = 0; i < line.length - 1; i++) { const [a, b, c, d] = [line[i], line[i + 1], far[i + 1], far[i]], up = (p, y) => [p[0], y, p[1]], n = [d[0] - a[0], 0, d[1] - a[1]]; k.quad('white', up(a, 16), up(b, 16), up(c, 16), up(d, 16), [0, 1, 0]); k.quad('white', up(a, 12), up(b, 12), up(c, 12), up(d, 12), [0, -1, 0]); k.quad('white', up(d, 12), up(c, 12), up(c, 16), up(d, 16), n); k.quad('white', up(a, 12), up(b, 12), up(b, 16), up(a, 16), n.map((v) => -v)); if (near) { const o = (p, y) => [p[0] + n[0] / 4 * .06, y, p[1] + n[2] / 4 * .06]; k.quad('glass', o(d, 13), o(c, 13), o(c, 14.6), o(d, 14.6), n); } }
    const back = [far[0], ...BACK, far[far.length - 1]], tip = [-14.4, 13.4, -16.6]; for (let i = 0; i < back.length - 1; i++) { const p = back[i], q = back[i + 1]; k.poly('copper', [[p[0], 7, p[1]], [q[0], 7, q[1]], tip], [0, 1, 0]); k.bar('seam', [p[0], 7.05, p[1]], [tip[0], 13.45, tip[2]], .3, .26); k.quad('white', [p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], 7, q[1]], [p[0], 7, p[1]], [-1, 0, -1]); }
    const c = [24, 14, 22]; DOME.forEach((p, i) => { const q = DOME[(i + 1) % DOME.length]; k.poly('copper', [[p[0], 9, p[1]], [q[0], 9, q[1]], c], [0, 1, 0]); k.bar('seam', [p[0], 9.05, p[1]], [c[0], 14.05, c[2]], .28, .26); if (!shared(p, q)) { const s = 24, t = 22, f = (v, w) => w + (v - w) * .97, n = [(p[0] + q[0]) / 2 - s, 0, (p[1] + q[1]) / 2 - t]; k.quad('white', [f(p[0], s), 0, f(p[1], t)], [f(q[0], s), 0, f(q[1], t)], [f(q[0], s), 9.1, f(q[1], t)], [f(p[0], s), 9.1, f(p[1], t)], n); } });
    k.lathe('white', c[0], c[2], [[1.5, 13.4], [1.5, 14.8], [.4, 15.6], [0, 15.7]], near ? 12 : 6);
    for (const [x, z] of [[-12.4, 25.6], [28, -17]]) { k.block('white', [x, 7.2, z], [5, 14.4, 5], {}); if (near) k.block('gravel', [x, 14.46, z], [4.2, .12, 4.2], {}); }

    // ================= corner drum beside the entrance =================
    k.within({ x: 50.7, z: 48.1 }, () => {
      const f = { from: -45 * Math.PI / 180, sweep: Math.PI }, n = near ? 18 : 9, go = (m, p) => k.lathe(m, 0, 0, p, n, f); go('fin', [[8.2, -.8], [8.6, 1.2]]); go('white', [[10, .8], [10, 4.6]]); go('white', [[10, 4.6], [12.4, 5], [12.5, 6.2], [12.2, 6.3]]); go('bronze', [[12, 6.3], [10.2, 13]]); go('white', [[10.4, 13], [10.1, 13.8], [7, 15.2], [0, 15.4]]); go('fin', [[8.6, 1.2], [10, .8]]);
      for (let i = 0; i <= n; i += near ? 1 : 3) { const t = f.from + i / n * f.sweep, p = (r, y) => [r * Math.cos(t), y, r * Math.sin(t)]; k.bar('white', p(12.15, 6.3), p(10.35, 13), .34, .3); } if (near) go('frame', [[11.35, 9.5], [11.3, 9.7]]);
    });
    // ================= entrance canopy, sweeping up and outwards =================
    k.within({ x: 24.7, z: 56 }, () => {
      const n = near ? 8 : 4, y = (t) => 4.4 + 4.8 * t ** 2, w = 6.6; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, za = 12.6 * a, zb = 12.6 * b; k.quad('fin', [-w, y(a) + .4, za], [w, y(a) + .4, za], [w, y(b) + .4, zb], [-w, y(b) + .4, zb], [0, 1, -.3]); k.quad('fin', [-w, y(a), za], [w, y(a), za], [w, y(b), zb], [-w, y(b), zb], [0, -1, .3]); for (const s of [-1, 1]) { k.quad('fin', [s * w, y(a), za], [s * w, y(b), zb], [s * w, y(b) + .4, zb], [s * w, y(a) + .4, za], [s, 0, 0]); if (near) k.bar('fin', [s * w, y(a) + .4, za], [s * w, y(b) + .4, zb], .3, .5); } }
      k.quad('fin', [-w, y(1), 12.6], [w, y(1), 12.6], [w, y(1) + .4, 12.6], [-w, y(1) + .4, 12.6], [0, 0, 1]); if (near) for (let i = -5; i <= 5; i++) for (let j = 0; j < 4; j++) k.bar('fin', [i * 1.2, y(j / 4) + .45, 12.6 * j / 4], [i * 1.2, y((j + 1) / 4) + .45, 12.6 * (j + 1) / 4], .12, .14);
      for (const s of [-1, 1]) for (const z of [2.5, 7]) k.block('fin', [s * 5.6, y(z / 12.6) / 2, z], [.45, y(z / 12.6), 1.2], {});
    });
  });
  return k.finish();
}
