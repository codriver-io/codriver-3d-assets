// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, outward, offset } from './stade-bollaert-delelis-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out square to the pitch: X runs along it, +Z towards the railway and the south forecourt.
export const FRAME = { x: 0, z: 0, r: -8 * Math.PI / 180 };
const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
// Each stand: roof outline, the axis its roof falls along and the heights at the pitch side and at the back.
const STANDS = [
  { id: 'north', ring: [[-64.6, -100.8], [55, -102.8], [55.9, -50.6], [-64.6, -49.4]], at: [-4.4, -50], r: 0, w: [-59.6, 59.6], d: 51.5, hi: 32, lo: 24.8 },
  { id: 'east', ring: [[65.2, -68.9], [122.7, -70.4], [122.5, 32.8], [65.4, 35.4]], at: [65.3, -17], r: Math.PI / 2, w: [-51.6, 51.6], d: 57, hi: 34.3, lo: 29.2 },
  { id: 'west', ring: [[-123.7, -67.3], [-67.2, -67.5], [-65.7, 40.6], [-81.4, 40.9], [-94.6, 33.6], [-122.5, 16.7]], at: [-66.2, -14], r: -Math.PI / 2, w: [-53.4, 53.8], d: 57, hi: 34.4, lo: 29.5, cut: [[15.2, 0], [28.4, 7.3], [56.3, 24.2]], side: -1 },
  { id: 'south', ring: [[-53.7, 32], [55, 31.2], [55.6, 72.6], [-34, 73.4], [-53.4, 60.6]], at: [1, 31.8], r: Math.PI, w: [-53.6, 54.2], d: 41, hi: 34, lo: 30.4, cut: [[28.8, 0], [41.6, 19.4]], side: 1 },
];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { edge: 'roof', truss: 'roof', aisle: 'seat', soffit: 'seat', grass2: 'grass' } }), { near } = k, G = -2;
  k.within(FRAME, () => {
    for (const s of STANDS) {
      // Height of the roof plane at a point, from its distance to the pitch side.
      const c = Math.cos(s.r), sn = Math.sin(s.r), out = ([x, z]) => -(-(x - s.at[0]) * sn + (z - s.at[1]) * c), Y = (p) => s.hi - (s.hi - s.lo) * Math.max(0, out(p)) / s.d;
      const ring = outward(s.ring), n = ring.length, eave = ring;
      k.poly('roof', eave.map((p) => [p[0], Y(p), p[1]]), [0, 1, 0]); k.poly('soffit', eave.map((p) => [p[0], Y(p) - 1.5, p[1]]), [0, -1, 0]);
      const inner = (p, q) => out(p) < 3 && out(q) < 3, flank = (p, q) => { const L = len(p, q), o = Math.abs((out(q) - out(p)) / L); return o > .9; };
      ring.forEach((p, i) => { const q = ring[(i + 1) % n], L = len(p, q), nn = [(q[1] - p[1]) / L, 0, -(q[0] - p[0]) / L]; k.quad('edge', [p[0], Y(p) - 1.5, p[1]], [q[0], Y(q) - 1.5, q[1]], [q[0], Y(q), q[1]], [p[0], Y(p), p[1]], nn);
        if (inner(p, q)) return;
        const st = offset(ring, -1.4), a = st[i], b = st[(i + 1) % n], l = len(a, b);
        if (flank(p, q)) return; // the end walls follow the seats, below
        // Back wall: a concrete base, tall pale translucent panels between dark slots, the roof line above.
        k.wall('concrete', a, b, G, 9, near && l > 20 ? Array.from({ length: Math.round(l / 9) }, (_, j) => ({ u: (j + .5) * l / Math.round(l / 9), w: 5.2, y0: .2, y1: 4.2, glass: 'glass', depth: .6 })) : []);
        k.wall('panel', a, b, 9, 0, [], { top: [[l, Y(b) - 1.45], [0, Y(a) - 1.45]] });
        k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => { k.block('edge', [l / 2, 9, -.3], [l, .7, .6], { skip: 's' }); if (l < 20) return; const m = Math.round(l / 9), dp = near ? .5 : .7; for (let j = 0; j <= m; j++) { const u = Math.min(l - .6, Math.max(.6, j * l / m)), y1 = Y([a[0] + (b[0] - a[0]) * u / l, a[1] + (b[1] - a[1]) * u / l]) - 2.6; k.block('glass', [u, (9.4 + y1) / 2, -dp / 2], [near ? 1.3 : 1.6, y1 - 9.4, dp], { skip: near ? 's' : 'stb' }); } });
      });
      k.within({ x: s.at[0], z: s.at[1], r: s.r }, () => {
        // Local frame of the stand: -Z runs up the rows away from the pitch.
        const [w0, w1] = [s.w[0] + 1.6, s.w[1] - 1.6], wc = (w0 + w1) / 2, W = w1 - w0, D = s.d - 2, back = Math.min(D - 6, 36), roofY = (z) => s.hi - (s.hi - s.lo) * z / s.d - 1.5;
        // Where the plan is cut off at a corner the rows stop short of the slanting wall.
        const lost = (z) => { const C = s.cut; if (!C) return 0; let i = 0; while (i < C.length - 2 && z > C[i + 1][0]) i++; const [a, b] = [C[i], C[i + 1]]; return Math.max(0, a[1] + (b[1] - a[1]) * (z + 2.2 - a[0]) / (b[0] - a[0])); };
        const xl = (z) => w0 + (s.side === -1 ? lost(z) : 0), xr = (z) => w1 - (s.side === 1 ? lost(z) : 0);
        const slab = (mat, ya, za, yb, zb, hint) => k.quad(mat, [xl(za), ya, -za], [xr(za), ya, -za], [xr(zb), yb, -zb], [xl(zb), yb, -zb], hint);
        const tier = (z0, y0, z1, y1) => { const x0 = xl(z0), x1 = xr(z0);
          const m = near ? Math.round((z1 - z0) / 1.7) : s.cut ? 3 : 1, dz = (z1 - z0) / m, dy = (y1 - y0) / m;
          if (!near) for (let i = 0; i < m; i++) slab('seat', y0 + i * dy, z0 + i * dz, y0 + (i + 1) * dy, z0 + (i + 1) * dz, [0, 1, 1]);
          else for (let i = 0; i < m; i++) { const a = z0 + i * dz, b = a + dz, A = y0 + i * dy, B = A + dy; k.quad('seat', [xl(a), A, -a], [xr(a), A, -a], [xr(a), B, -a], [xl(a), B, -a], [0, 0, 1]); slab('seat', B, a, B, b, [0, 1, 0]); }
          if (near) for (let j = 1; j < Math.round((x1 - x0) / 13); j++) { const x = x0 + j * (x1 - x0) / Math.round((x1 - x0) / 13); if (x - 1 < xl(z1) || x + 1 > xr(z1)) continue; k.quad('aisle', [x - .6, y0 + dy + .25, -z0 + .1], [x + .6, y0 + dy + .25, -z0 + .1], [x + .6, y1 + dy + .25, -z1 + .1], [x - .6, y1 + dy + .25, -z1 + .1], [0, 1, 1]); }
        };
        // Lower tier behind its red board, a glazed gallery, then the steep upper tier.
        const lz = 13.5, ly = 7.6, uz = 11, uy = 11.4, by = s.lo > 28 ? 25 : 20.5; tier(1.4, .9, lz, ly);
        k.quad('band', [w0, G, -1.4], [w1, G, -1.4], [w1, .9, -1.4], [w0, .9, -1.4], [0, 0, 1]);
        k.quad('glass', [w0, ly, -lz], [w1, ly, -lz], [w1, uy - .6, -lz], [w0, uy - .6, -lz], [0, 0, 1]); k.quad('concrete', [w0, uy - .6, -uz], [w1, uy - .6, -uz], [w1, uy - .6, -lz], [w0, uy - .6, -lz], [0, -1, 0]);
        k.quad('band', [w0, uy - .6, -uz], [w1, uy - .6, -uz], [w1, uy + .8, -uz], [w0, uy + .8, -uz], [0, 0, 1]);
        tier(uz + .1, uy, back, by);
        slab('concrete', by, back, by, D - 1, [0, 1, 0]); { const a = xl(D), b = xr(D); k.quad('panel', [a, by, -D + 1.2], [b, by, -D + 1.2], [b, roofY(D), -D + 1.2], [a, roofY(D), -D + 1.2], [0, 0, 1]); }
        // Raked end walls with translucent screens up to the roof, shown on both faces.
        const line = [[1.4, 1.6], [lz - 1, 8.2], [uz + 3, uy + 1.6], [back, by + 1.2]];
        for (const [x, sg] of [[w0, -1], [w1, 1]]) {
          const short = s.side === sg, Dz = short ? s.cut[0][0] + 1.6 : D, L2 = line.map(([z, y]) => [z, y]).filter(([z]) => z < Dz), last = L2.at(-1), end = short ? [Dz, last[1] + (by - last[1]) * (Dz - last[0]) / (back - last[0])] : [Dz, by + 1.2];
          const conc = [[1.4, G], ...L2, end, [Dz, G]], scr = [[8, roofY(8)], [8, 5.3], ...L2.slice(1), end, [Dz, roofY(Dz)]];
          for (const [mat, P] of [['concrete', conc], ['panel', scr]]) for (const [dx, h] of [[.25 * sg, sg], [-.25 * sg, -sg]]) {
            // Both outlines are walked in fans that stay inside them.
            const pts = P.map(([z, y]) => [x + dx, y, -z]); const fan = mat === 'concrete' ? Array.from({ length: P.length - 2 }, (_, i) => [P.length - 1, i, i + 1]) : [...Array.from({ length: P.length - 3 }, (_, i) => [P.length - 1, i + 1, i + 2]), [P.length - 1, 0, 1]]; k.poly(mat, pts, [h, 0, 0], fan);
          }
          k.quad('edge', [x - .25, roofY(8), -8], [x + .25, roofY(8), -8], [x + .25, 5.3, -8], [x - .25, 5.3, -8], [0, 0, 1]); for (let i = 0; i + 1 < L2.length; i++) { const [a, b] = [L2[i], L2[i + 1]]; if (a[0] > 8 && b[0] > 8) continue; k.quad('concrete', [x - .25, a[1], -a[0]], [x + .25, a[1], -a[0]], [x + .25, b[1], -b[0]], [x - .25, b[1], -b[0]], [0, 1, 0]); }
          k.quad('concrete', [x - .25, G, -1.4], [x + .25, G, -1.4], [x + .25, 1.6, -1.4], [x - .25, 1.6, -1.4], [0, 0, 1]);
          if (near) for (let z = 13; z < Dz - 2; z += 5) { const yb = z < uz + 3 ? 9.4 : Math.min(by + 1.2, uy + 1.6 + (by - .4 - uy) * (z - uz - 3) / (back - uz - 3)); k.block('edge', [x + .32 * sg, (yb + roofY(z)) / 2 + .2, -z], [.25, roofY(z) - yb - .6, .3], { skip: sg > 0 ? 'wbt' : 'ebt' }); }
        }
        // Rafters under the roof and a paler glazed strip along its pitch edge.
        if (near) for (let j = 0; j <= Math.round(W / 12); j++) { const x = w0 + 1 + j * (W - 2) / Math.round(W / 12), z1 = [34, 28, 22, 16, 12].find((z) => z <= back + 4 && x > xl(z) && x < xr(z)) || 12; k.bar('edge', [x, roofY(1) - .55, -1], [x, roofY(z1) - .55, -z1], .5, 1.1); }
        const zg = s.id === 'south' ? 7.2 : s.id === 'north' ? 17 : 13; k.quad('panel', [s.w[0] + 1, s.hi - (s.hi - s.lo) * .8 / s.d + .25, -.8], [s.w[1] - 1, s.hi - (s.hi - s.lo) * .8 / s.d + .25, -.8], [s.w[1] - 1, s.hi - (s.hi - s.lo) * (zg - 1.5) / s.d + .25, -zg + 1.5], [s.w[0] + 1, s.hi - (s.hi - s.lo) * (zg - 1.5) / s.d + .25, -zg + 1.5], [0, 1, 0]);
      });
    }
    // The pitch, mown in bands, with its white lines (the real one lies a little below the street).
    const PX = -.4, PZ = -9.2, flat = (mat, x0, x1, z0, z1, y) => k.quad(mat, [PX + x0, y, PZ + z0], [PX + x1, y, PZ + z0], [PX + x1, y, PZ + z1], [PX + x0, y, PZ + z1], [0, 1, 0]);
    if (!near) flat('grass', -61, 61, -37.5, 37.5, .26); else {
      for (const q of [-1, 1]) { flat('grass', Math.min(q * 52.5, q * 61), Math.max(q * 52.5, q * 61), -37.5, 37.5, .26); flat('grass', -52.5, 52.5, Math.min(q * 34, q * 37.5), Math.max(q * 34, q * 37.5), .26); }
      for (let i = 0; i < 14; i++) flat(i % 2 ? 'grass' : 'grass2', -52.5 + i * 7.5, -45 + i * 7.5, -34, 34, .26);
      const w = .12, line = (x0, x1, z0, z1) => flat('edge', x0 - w, x1 + w, z0 - w, z1 + w, .48);
      for (const q of [-1, 1]) { line(-52.5, 52.5, q * 34, q * 34); line(q * 52.5, q * 52.5, -33.6, 33.6); for (const [d, h] of [[16.5, 20.15], [5.5, 9.15]]) { const x = q * (52.5 - d); line(x, x, -h, h); for (const e of [-1, 1]) line(Math.min(x + q * .3, q * 52.2), Math.max(x + q * .3, q * 52.2), e * h, e * h); } }
      line(0, 0, -33.6, 33.6); const C1 = circle(9.05, 24), C2 = circle(9.3, 24); for (let i = 0; i < 24; i++) { const j = (i + 1) % 24; k.quad('edge', ...[C1[i], C1[j], C2[j], C2[i]].map(([x, z]) => [PX + x, .48, PZ + z]), [0, 1, 0]); }
    }

    // Low reception buildings against the south stand.
    const AN = rect(52, 11.6, 33, 79); k.walls('panel', AN, G, 18.9, (i, L) => (L > 20 ? (near ? [2.4, 7, 11.6].flatMap((y) => Array.from({ length: 9 }, (_, j) => ({ u: (j + .5) * L / 9, w: 4.4, y0: y, y1: y + 2.6, glass: 'glass', depth: .4 }))) : [2.4, 7, 11.6].map((y) => ({ u: L / 2, w: L - 3, y0: y, y1: y + 2.6, glass: 'glass' }))) : [])); k.flat('roof', AN, 18.6); k.prism('concrete', rect(24, 4, 12, 81.6), G, 15, {}); if (near) k.block('soffit', [40, 19.8, 78], [12, 2.4, 5]);

    // Four great roof trusses: a triangular lattice on each side, crossing at four tall masts.
    const MX = [-78.3, 78], MZ = [-66.9, 39.3], TOP = 43.4, LOW = 35.6, half = 2.9;
    const girder = (a, b, turn) => { const L = b - a, n = near ? Math.round(L / 9.4) : Math.round(L / 20), p = (u, y, v) => (turn ? [v, y, u] : [u, y, v]), T = near ? .75 : 1.3, w = near ? .42 : .8; return (v) => {
      k.bar('truss', p(a, TOP, v), p(b, TOP, v), T, T, { caps: true }); for (const s of [-1, 1]) k.bar('truss', p(a + 3, LOW, v + s * half), p(b - 3, LOW, v + s * half), T, T, { caps: true });
      for (let i = 0; i < n; i++) { const u0 = a + i * L / n, u1 = u0 + L / n, m = (u0 + u1) / 2; for (const s of near ? [-1, 1] : [1]) { k.bar('truss', p(u0 + (i ? 0 : 0), TOP, v), p(m, LOW, v + s * half * (near ? 1 : 0)), w, w); k.bar('truss', p(m, LOW, v + s * half * (near ? 1 : 0)), p(u1, TOP, v), w, w); } if (near) { k.bar('truss', p(m, LOW, v - half), p(m, LOW, v + half), .36, .36); if (i + 1 < n) k.bar('truss', p(m, LOW, v - half), p(m + L / n, LOW, v + half), .26, .26); } } }; };
    girder(MX[0] - 11, MX[1] + 9, false)(MZ[0]); girder(MX[0] - 11, MX[1] + 9, false)(MZ[1]); girder(MZ[0] - 11, MZ[1] + 10, true)(MX[0]); girder(MZ[0] - 11, MZ[1] + 10, true)(MX[1]);
    for (const [i, x] of MX.entries()) for (const [j, z] of MZ.entries()) {
      k.lathe('truss', x, z, [[near ? 1.05 : .8, G], [near ? 1.05 : .8, 46], [.8, 70], [.8, 72.4], [0, 73]], near ? 12 : 6);
      const sx = i ? -1 : 1, sz = j ? -1 : 1; for (const [dx, dz] of [[sx * 28, 0], [0, sz * 24], [-sx * 9, 0], [0, -sz * 9]]) k.bar('truss', [x, 69.5, z], [x + dx, TOP + .3, z + dz], near ? .2 : .45); if (near) for (const [dx, dz] of [[-sx * 10, 0], [0, -sz * 10]]) k.bar('truss', [x + dx, TOP - .3, z + dz], [x + dx * 1.5, 2, z + dz * 1.5], .18);
    }
    // Hangers from the trusses down to the roofs.
    if (near) for (const s of STANDS) for (let j = 0; j < 9; j++) { const u = -46 + j * 11.5, tx = s.id === 'east' ? MX[1] : s.id === 'west' ? MX[0] : u, tz = s.id === 'north' ? MZ[0] : s.id === 'south' ? MZ[1] : u - 14; for (const v of [-half, half]) { const X = tx + (s.id === 'east' || s.id === 'west' ? v : 0), Z = tz + (s.id === 'north' || s.id === 'south' ? v : 0); k.bar('truss', [X, LOW, Z], [X, s.id === 'north' ? 29.2 : 32.6, Z], .3); } }
  });
  return k.finish();
}
