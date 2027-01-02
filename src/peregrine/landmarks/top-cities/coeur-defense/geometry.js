// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, outward, offset, rect } from './coeur-defense-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, {}), { near } = k, q = classic(k, { trim: 'panel', wall: 'glass', roof: 'roof' });
  let seed = 7; const chance = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // Z runs along the two slabs, away from the esplanade at -Z... the low blocks and their glass roof lie to +X.
  k.within({ x: 15, z: -73, r: 25.6 * DEG }, () => {
    const F = 3.95, slab = (x0, x1, z0, z1, ends = 'ns') => { const r = (x1 - x0) / 2, c = (x0 + x1) / 2, n = near ? 12 : 7, half = (z, from) => Array.from({ length: n + 1 }, (_, i) => { const t = from + Math.PI * i / n; return [c + r * Math.cos(t), z + r * Math.sin(t)]; }); return outward([...(ends.includes('n') ? half(z0 + r, Math.PI) : [[x0, z0], [x1, z0]]), ...(ends.includes('s') ? half(z1 - r, 0) : [[x1, z1], [x0, z1]])]); };
    /** Curtain wall: a glass skin with a white panel strip per storey and odd white panels among the windows. */
    const skin = (ring, y0, y1, o = {}) => {
      const skip = o.skip || [], by = near ? .15 : .5, O = offset(ring, by), f = near ? F : F * 2, h = near ? 2.15 : 4.6, m = ring.length; k.walls('glass', ring, y0, y1, null, { skip, keep: true });
      const edge = (i, a, b, lids) => { const p = ring[i], r = ring[(i + 1) % m], P = O[i], Q = O[(i + 1) % m]; k.wall('panel', P, Q, a, b); if (lids) { k.quad('panel', [P[0], b, P[1]], [Q[0], b, Q[1]], [r[0], b, r[1]], [p[0], b, p[1]], [0, 1, 0]); if (near) k.quad('panel', [P[0], a, P[1]], [Q[0], a, Q[1]], [r[0], a, r[1]], [p[0], a, p[1]], [0, -1, 0]); } };
      for (let y = y0; y < y1 - 1; y += f) for (let i = 0; i < m; i++) if (!skip.includes(i)) edge(i, y, Math.min(y1, y + h), true);
      if (near) for (let i = 0; i < m; i++) { if (skip.includes(i)) continue; const G = offset(ring, .1), P = G[i], Q = G[(i + 1) % m], L = q.span(P, Q), c = Math.max(1, Math.round(L / 2.8)); q.along(P, Q, () => { for (let j = 0; j < c; j++) { const u = (j + .5) * L / c; k.quad('panel', [u - .1, y0, 0], [u + .1, y0, 0], [u + .1, y1, 0], [u - .1, y1, 0], [0, 0, -1]); } }); }
      if (near && o.fill !== 0) for (let i = 0; i < m; i++) { if (skip.includes(i)) continue; const P = O[i], Q = O[(i + 1) % m], L = q.span(P, Q), c = Math.max(1, Math.round(L / 2.8)); for (let y = y0 + h; y + F - h < y1; y += F) for (let j = 0; j < c; j++) if (chance() < (o.fill ?? .32)) { const at = (u) => [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u]; k.wall('panel', at(j / c), at((j + 1) / c), y, y + F - h); } }
    };
    // Twin slabs with round ends, set side by side but slipped along each other, joined by a narrower core.
    const TOP = 157.5; for (const [z0, z1, x0, x1] of [[-26, 53.1, -30.2, -6.3], [-53.1, 25.1, 6.7, 30.6]]) {
      const R = slab(x0, x1, z0, z1), c = (x0 + x1) / 2, z = (z0 + z1) / 2; skin(R, 0, TOP); k.band('screen', R, TOP - 1.2, 161, near ? .35 : .6); k.walls('screen', [...R].reverse(), 158.6, 161, null, { keep: true }); k.flat('roof', R, 158.6);
      if (near) R.forEach((p, i) => { const r = R[(i + 1) % R.length], L = q.span(p, r); q.along(p, r, () => { for (let u = 1; u < L; u += 2) k.quad('panel', [u - .12, TOP - .8, -.47], [u + .12, TOP - .8, -.47], [u + .12, 160.8, -.47], [u - .12, 160.8, -.47], [0, 0, -1]); }); });
      k.block('roof', [c, 160.6, z], [12, 4, 34]); k.block('screen', [c + 1, 163.4, z + (x0 > 0 ? 6 : -8)], [7, x0 > 0 ? 6.4 : 3.6, 9]);
    }
    { const R = outward(rect(13.2, 25, .15, 0)); const s = R.map((p, i) => i).filter((i) => Math.abs(R[i][0] - R[(i + 1) % 4][0]) < .1); skin(R, 0, 152.6, { skip: s, fill: .12 }); k.flat('roof', R, 152.6); }

    // Low blocks round an atrium, all under one sloping glass sheet.
    const B = outward([[-6, 12.5], [18, 12.5], [18, -10], [104.4, -10], [104.4, 48], [-6, 48]]), H = 37.6, y = (z) => H + (48 - z) * .25, side = (t) => B.findIndex((p, i) => t(p, B[(i + 1) % B.length]));
    const south = side((a, b) => a[1] === 48 && b[1] === 48); skin(B, 0, H, { skip: [south], fill: .2 });
    k.wall('glass', B[south], B[(south + 1) % 6], 0, H); q.along(B[south], B[(south + 1) % 6], (L) => { const n = near ? 28 : 12; for (let i = 0; i <= n; i++) k.block('panel', [Math.min(L - .3, Math.max(.3, i * L / n)), H / 2, -.15], [near ? .3 : 1, H, near ? .4 : 1], { skip: 'sbt' }); for (let v = near ? F : 9; v < H; v += near ? F : 9) k.block('panel', [L / 2, v, -.1], [L, near ? .35 : 1.2, near ? .3 : .9], { skip: 'sew' }); });
    k.poly('atrium', B.map(([x, z]) => [x, y(z), z]), [0, 1, .25]); B.forEach((a, i) => { const b = B[(i + 1) % 6], n = [b[1] - a[1], 0, a[0] - b[0]]; if (y(a[1]) - H < .1 && y(b[1]) - H < .1) return; k.poly('glass', [[a[0], H, a[1]], [b[0], H, b[1]], ...(y(b[1]) > H + .1 ? [[b[0], y(b[1]), b[1]]] : []), ...(y(a[1]) > H + .1 ? [[a[0], y(a[1]), a[1]]] : [])], n); });
    const rim = (a, b, w) => q.beam('panel', [a[0], y(a[1]) + .1, a[1]], [b[0], y(b[1]) + .1, b[1]], w, .7); B.forEach((a, i) => rim(a, B[(i + 1) % 6], 1.8)); for (let x = 32; x < 104; x += near ? 6 : 18) rim([x, -9.5], [x, 47.5], near ? .3 : .9); if (near) for (let z = 0; z < 48; z += 8) rim([z < 14 ? 31 : -5, z], [104, z], .25);
    // Three rounded fingers towards the esplanade, two square blocks behind.
    for (const c of [21.2, 58.1, 95.1]) { const R = slab(c - 9.3, c + 9.3, 48.2, 73.5, 's'), s = R.findIndex((p, i) => p[1] === 48.2 && R[(i + 1) % R.length][1] === 48.2); skin(R, 0, 36, { skip: [s], fill: .25 }); k.band('panel', R, 35.4, 36.9, near ? .3 : .6, { lid: true }); k.block('roof', [c, 37.9, 57], [8, 2, 13]); }
    for (const [x0, x1, t] of [[39.9, 67.7, 53.6], [77, 104.4, 52.4]]) { const R = outward([[x0, -32.8], [x1, -32.8], [x1, -10], [x0, -10]]), s = R.findIndex((p, i) => p[1] === -10 && R[(i + 1) % 4][1] === -10); skin(R, 0, 45.4, { skip: [s], fill: .25 }); k.band('panel', R, 44.8, 46.2, near ? .3 : .6, { lid: true }); k.block('roof', [(x0 + x1) / 2, (t + 46.2) / 2, -19], [16, t - 46.2, 12]); }
  });
  return k.finish();
}
