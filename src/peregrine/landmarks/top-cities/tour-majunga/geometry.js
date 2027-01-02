// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, rect } from './tour-majunga-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, {}), { near } = k, q = classic(k, { trim: 'fin', wall: 'pane', roof: 'metal' });
  // X runs along the long faces towards the south-east, +Z is the garden side with the stacked loggias.
  k.within({ x: 31, z: -17, r: 36 * Math.PI / 180 }, () => {
    const at = (E, y) => { for (let i = 0; i + 1 < E.length; i++) if (y <= E[i + 1][1]) return E[i][0] + (E[i + 1][0] - E[i][0]) * (y - E[i][1]) / (E[i + 1][1] - E[i][1]); return E.at(-1)[0]; };
    /** One folded leaf of the tower: W and E are its two edge lines [x, y] from the ground up. */
    const leaf = (z0, z1, W, E) => {
      for (const [z, n] of [[z0, -1], [z1, 1]]) k.poly('pane', [...W.map(([x, y]) => [x, y, z]), ...[...E].reverse().map(([x, y]) => [x, y, z])], [0, 0, n]);
      const a = W.at(-1), b = E.at(-1); k.quad('metal', [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], [a[1] - b[1], b[0] - a[0], 0]);
      for (const [P, s] of [[W, -1], [E, 1]]) for (let i = 0; i + 1 < P.length; i++) { const [xa, ya] = P[i], [xb, yb] = P[i + 1], h = [s * (yb - ya), s * (xa - xb), 0], L = Math.hypot(h[0], h[1]), o = [h[0] / L, h[1] / L];
        k.quad('glass', [xa, ya, z0], [xa, ya, z1], [xb, yb, z1], [xb, yb, z0], h);
        const strip = (za, zb, u0, u1, d) => { const f = (u, z) => [xa + (xb - xa) * u + o[0] * d, ya + (yb - ya) * u + o[1] * d, z]; k.quad('fin', f(u0, za), f(u0, zb), f(u1, zb), f(u1, za), h); };
        const n = near ? Math.round((z1 - z0) / 1.5) : 2; for (let j = 0; j <= n; j++) { const z = z0 + (z1 - z0) * j / n, w = near ? .14 : .45; strip(Math.max(z0, z - w), Math.min(z1, z + w), 0, 1, near ? .14 : .5); }
        if (near) for (let y = Math.ceil(ya / 8.2) * 8.2; y < yb - 1; y += 8.2) strip(z0, z1, (y - ya) / (yb - ya), (y + .7 - ya) / (yb - ya), .28); }
    };
    const A = { W: [[-19.4, 0], [-19.4, 181]], E: [[17.4, 0], [20.4, 38], [16.6, 96], [20.6, 150], [18, 176]] };
    const B = { W: [[-32.6, 0], [-32.6, 162], [-28.4, 187]], E: [[18.4, 0], [21.4, 30], [17, 90], [21.2, 154], [16.4, 198]] };
    const C = { W: [[-31.4, 0], [-31.4, 176]], E: [[19.2, 0], [22, 26], [17.4, 86], [22.2, 143], [17.8, 193]] };
    leaf(-18.2, -10.4, A.W, A.E); leaf(-10.4, 5.6, B.W, B.E);
    // Garden leaf: its face is pierced by sixteen two-storey loggias that slide left and right up the wall.
    const slots = [[-6, 7.2], [-11, .5], [-6, 7.2], [-11, 1.5], [-6, 7], [-12.6, 1.5], [-6, 7.2], [-15.6, .5], [-13, 2.8], [-29.4, 2], [-14.4, 1.5], [-17, -1], [-14.4, 1.5], [-21.6, -8.4], [-15.6, .5], [-21.6, -8.4]].map(([x0, x1], i) => ({ x0, x1, y0: 171.6 - i * 8.2 - 1.2, y1: 171.6 - i * 8.2 + 4.6 }));
    leaf(5.6, 14.9, C.W, C.E, true);
    const Z = 14.9, face = (mat, x0, x1, y0, y1, d) => k.quad(mat, [x0, y0, Z + d], [x1, y0, Z + d], [x1, y1, Z + d], [x0, y1, Z + d], [0, 0, 1]);
    for (const s of slots) { face('void', s.x0, s.x1, s.y0, s.y1, near ? .32 : 1); if (near) { face('fin', s.x0 - .3, s.x1 + .3, s.y1, s.y1 + .5, .46); face('fin', s.x0 - .3, s.x1 + .3, s.y0 - .5, s.y0, .46); const m = s.x0 + (s.x1 - s.x0) * (s.x0 < -11.5 ? .3 : .68); face('glass', Math.min(m, s.x1), s.x1, s.y0, s.y1 - 2.2, .46); k.block('green', [m - .5, s.y0 + .9, Z + .5], [1.6, 1.8, .4], { skip: 'sb' }); } }
    // Storeys: dark panes between pale panels, staggered from floor to floor.
    const rows = (L, z, n, y0, skip = []) => { const step = near ? 4.1 : 12.3, h = near ? 3.5 : 3.2, d = near ? .16 : .5, zz = z + n * d, top = (x) => { const a = L.W.at(-1), b = L.E.at(-1); return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
      for (let f = 0, y = y0; y + h < 190; f++, y += step) { const x0 = Math.max(at(L.W, y), at(L.W, y + h)) + .7, x1 = Math.min(at(L.E, y), at(L.E, y + h)) - .7, w = near ? 1.62 : x1 - x0, c = Math.max(1, Math.round((x1 - x0) / w)), p = (x1 - x0) / c;
        for (let i = 0; i < c; i++) { const a = near ? x0 + i * p + [.1, .62, .3, .8][f % 4] * p * .55 : x0, b = near ? a + p * .6 : x1; if (y + h + (near ? 5 : 7) > top(a) && y + h + 5 > Math.min(top(a), top(b))) { if (near || y + h > top(a) - 2) continue; } let spans = [[a, Math.min(b, x1)]]; for (const s of skip) if (y + h > s.y0 - .4 && y < s.y1 + .4) spans = spans.flatMap(([m, r]) => [[m, Math.min(r, s.x0 - .4)], [Math.max(m, s.x1 + .4), r]]).filter(([m, r]) => r - m > .5); for (const [m, r] of spans) k.quad('glass', [m, y, zz], [r, y, zz], [r, y + h, zz], [m, y + h, zz], [0, 0, n]); } } };
    rows(C, 14.9, 1, 9.6, slots); rows(A, -18.2, -1, 9.6); rows({ W: B.W, E: [[-19.8, 0], [-19.8, 190]] }, -10.4, -1, 9.6);
    // Tall clear lobby and the low glazed wing at the south-east foot.
    k.wall('glass', [19, 15.1], [-31, 15.1], 0, 8); if (near) for (let x = -30; x < 19; x += 4.9) k.block('fin', [x, 4, 15.25], [.35, 8, .5], { skip: 'nb' });
    k.block('fin', [-6, 8.4, 15.2], [50, .8, 1.6], { skip: 'n' });
    k.prism('glass', rect(13.4, 13, 26.2, -4), 0, 22.4, { top: false }); k.flat('metal', rect(13.4, 13, 26.2, -4), 22.4); for (let y = 3.8; y < 22; y += near ? 3.7 : 7.4) k.band('fin', rect(13.4, 13, 26.2, -4), y, y + (near ? .5 : 1.2), near ? .2 : .5);
    // Plant on the roof behind the raised tops.
    k.block('metal', [2, 195.4, -3.4], [16, 3, 6]); q.beam('fin', [-28.4, 187.7, 5.4], [16.4, 198.7, 5.4], .5, .8); q.beam('fin', [-28.4, 187.7, -10.2], [16.4, 198.7, -10.2], .5, .8);
  });
  return k.finish();
}
