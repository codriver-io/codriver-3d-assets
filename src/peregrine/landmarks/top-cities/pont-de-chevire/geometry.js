// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic } from './pont-de-chevire-parts.js';
import { SPEC, PALETTES } from './config.js';
import { X, Y, N, S, toStreet } from './pont-de-chevire-profile.js';

// The centre line X(z), the road level Y(z) and the ends N and S are in the profile; north is -z.
const P1 = -192, P2 = 50, HW = 12.7;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { rib: 'soffit', paint: 'asphalt' } }), { near } = k, q = classic(k, { trim: 'concrete' });
  // Stations along the arc; piers every 64 to 66 m on the viaducts, 242 m apart across the Loire.
  const fine = [[N, 0]]; for (let z = N + 1; z <= S; z++) fine.push([z, fine.at(-1)[1] + Math.hypot(1, X(z) - X(z - 1))]);
  const sOf = (z) => { const i = Math.min(fine.length - 2, Math.max(0, Math.floor(z - N))); return fine[i][1] + (fine[i + 1][1] - fine[i][1]) * (z - fine[i][0]); }, zOf = (s) => { let a = N, b = S; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (sOf(m) < s) a = m; else b = m; } return a; };
  const north = Array.from({ length: 8 }, (_, i) => zOf(sOf(P1) * (i + 1) / 9)), south = [118, 182, 246, 310, 374, 438, 502, 566, 630, 694, 746], piers = [...north, P1, P2, ...south];
  const dir = (z) => { const d = (X(Math.min(S, z + 1)) - X(Math.max(N, z - 1))) / (Math.min(S, z + 1) - Math.max(N, z - 1)), l = Math.hypot(1, d); return [d / l, 1 / l]; };
  // Offset u to the right hand looking south is west (-x).
  const pt = (z, u, y) => { const [dx, dz] = dir(z); return [X(z) - dz * u, y, z + dx * u]; };
  const depth = (z) => { const river = Math.min(Math.abs(z - P1), Math.abs(z - P2)); if (z > P1 - 60 && z < P2 + 60) { const inside = z > P1 && z < P2, r = inside ? 48 : 60, base = inside ? 4.6 : 3.6; return base + (river < r ? (9.4 - base) * (1 - river / r) ** 2 : 0); } return 3.6; };
  const steel = (z) => z > -152 && z < 10;
  const Z = [N, S, -152, 10, ...piers]; const step = near ? 12 : 16; for (let i = 0, a = [N, ...piers, S].sort((x, y) => x - y); i < a.length - 1; i++) { const m = Math.max(1, Math.round((a[i + 1] - a[i]) / step)); for (let j = 1; j < m; j++) Z.push(a[i] + (a[i + 1] - a[i]) * j / m); }
  const st = [...new Set(Z)].sort((a, b) => a - b).filter((z, i, a) => !i || z - a[i - 1] > 2.5 || [S, -152, 10, ...piers].includes(z));
  for (let i = 0; i < st.length - 1; i++) {
    const a = st[i], b = st[i + 1], m = (a + b) / 2, box = steel(m) ? 'steel' : 'concrete', under = steel(m) ? 'steel' : 'soffit', up = [0, 1, 0], ya = Y(a), yb = Y(b), da = depth(a), db = depth(b), [dx, dz] = dir(m);
    const run = (mat, u0, y0, u1, y1, h, e0 = y0, e1 = y1) => k.quad(mat, pt(a, u0, ya + y0), pt(b, u0, yb + e0), pt(b, u1, yb + e1), pt(a, u1, ya + y1), h);
    run('asphalt', -HW + .4, 0, HW - .4, 0, up);
    for (const s of [-1, 1]) {
      const out = [-dz * s, 0, dx * s], inn = [dz * s, 0, -dx * s];
      run('fascia', s * HW, -.9, s * HW, 1, out); run('fascia', s * HW, 1, s * (HW - .4), 1, up); run('fascia', s * (HW - .4), 1, s * (HW - .4), 0, inn);
      run(under, s * HW, -.9, s * 5.2, -1.7, [out[0] * .1, -1, out[2] * .1]); run(box, s * 5.2, -1.7, s * 3.9, -da, [out[0], -.25, out[2]], -1.7, -db);
      run('concrete', s * .3, 0, s * .22, .85, out);
    }
    run('concrete', -.22, .85, .22, .85, up); run(box, -3.9, -da, 3.9, -da, [0, -1, 0], -db, -db);
  }
  // Transverse ribs below the cantilevered deck edges, lane dashes and lamp posts.
  if (near) {
    const total = sOf(S); for (let s = 4; s < total; s += 7.4) { const z = zOf(s), y = Y(z); for (const d of [-1, 1]) q.beam(steel(z) ? 'steel' : 'rib', pt(z, d * (HW - .3), y - 1.05), pt(z, d * 5, y - 2.3), .4, .7); }
    for (let s = 6; s < total; s += 26) { const a = zOf(s), b = zOf(s + 8); for (const u of [-7.6, -4.2, 4.2, 7.6]) k.quad('paint', pt(a, u - .12, Y(a) + .06), pt(b, u - .12, Y(b) + .06), pt(b, u + .12, Y(b) + .06), pt(a, u + .12, Y(a) + .06), [0, 1, 0]); }
  }
  { const total = sOf(S), t = near ? .2 : .4; for (let s = 24, i = 0; s < total; s += 48, i++) { const z = zOf(s), y = Y(z), d = i % 2 ? 1 : -1; const m = pt(z, d * (HW - .2), y + 5.6); k.block('mast', m, [t, 9.4, t], { skip: 'b' }); if (near) q.beam('mast', pt(z, d * (HW - .2), y + 10), pt(z, d * (HW - 2.4), y + 10.3), .16, .16, { ends: true }); }
  }
  // Piers: broad twin-shafted river piers on flared feet, single faceted shafts with splayed heads on land.
  const pier = (z, river) => {
    const [dx, dz] = dir(z), top = Y(z) - depth(z), [x] = pt(z, 0, 0); if (top < 1) return;
    k.within({ x, z, r: -Math.atan2(dx, dz) }, () => {
      const ring = (w, d, c = .8) => [[-w, -d + c], [-w + c, -d], [w - c, -d], [w, -d + c], [w, d - c], [w - c, d], [-w + c, d], [-w, d - c]];
      if (river) { const foot = ring(9, 6.4, 1.6), neck = ring(5.2, 3, .9); k.prism('footing', ring(10.4, 7.6, 1.8), -1, 1.4); k.loft('concrete', foot, 1.4, neck, 13); k.flat('concrete', neck, 13); for (const s of [-1, 1]) { const leg = ring(1.95, 3, .6).map(([u, v]) => [u + s * 3.2, v]); k.walls('concrete', leg, 13, top - .6, null, { keep: true }); } k.block('soffit', [0, top - .4, 0], [10.2, .9, 6], { skip: '' }); return; }
      const w = 3.7, d = 1.7, h = Math.min(4.2, top * .4), shaft = ring(w, d, .6); k.walls('concrete', shaft, 0, top - h, null, { keep: true }); k.loft('concrete', shaft, top - h, ring(5, 1.9, .6), top - .3); k.flat('concrete', ring(5, 1.9, .6), top - .3); if (near) { for (const s of [-1, 1]) k.block('soffit', [0, (top - h) / 2, s * (d + .04)], [.7, top - h - 1, .12], { skip: s < 0 ? 'sbt' : 'nbt' }); for (const s of [-1, 1]) k.block('soffit', [s * 2.6, top - .1, 0], [1.4, .5, 1.6], { skip: 'bt' }); }
    });
  };
  for (const z of piers) pier(z, z === P1 || z === P2);
  // Abutments at both ends.
  for (const [z, s] of [[N, -1], [S, 1]]) { const [dx, dz] = dir(z), [x] = pt(z, 0, 0), y = Y(z); k.within({ x, z, r: -Math.atan2(dx, dz) }, () => { k.block('concrete', [0, (y - 3.4) / 2, -s * 1.6], [24.6, y - 3.4, 3.2], { skip: 'b' }); k.block('concrete', [0, y / 2 - .25, -s * .4], [24, y - .5, .8], { skip: 'b' }); }); }
  return toStreet(k.finish());
}
