// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, circle, outward, rect } from './brussels-south-charleroi-airport-parts.js';
import { SPEC, PALETTES } from './config.js';

const deg = Math.PI / 180;
/** Terminal 1, set out from the mapped outline: X runs east-north-east along it, +Z to the apron. */
export const FRAME = { x: 0, z: 0, r: -24.4 * deg };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { roofRib: 'roof', metal: 'white', concrete: 'clad', tent: 'white' } }), { near } = k;
  const span = (u0, u1, pitch) => { const n = Math.max(1, Math.round((u1 - u0) / pitch)); return Array.from({ length: n }, (_, i) => [u0 + i * (u1 - u0) / n, u0 + (i + 1) * (u1 - u0) / n]); };
  const beam = (mat, p, q, t) => {
    const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(...d), e = d.map((v) => v / l);
    const up = Math.abs(e[1]) > .99 ? [1, 0, 0] : [0, 1, 0], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const a0 = cr(e, up), al = Math.hypot(...a0), a = a0.map((v) => v / al * t / 2), b = cr(e, a);
    const at = (o, s, r) => [0, 1, 2].map((i) => o[i] + a[i] * s + b[i] * r);
    for (const [s0, r0, s1, r1] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) k.quad(mat, at(p, s0, r0), at(p, s1, r1), at(q, s1, r1), at(q, s0, r0), [0, 1, 2].map((i) => a[i] * (s0 + s1) + b[i] * (r0 + r1)));
  };
  /** Ribbon windows along a wall of length L. */
  const bays = (L, y0, y1, pitch, pier = .6, depth = .4) => span(.4, L - .4, pitch).map(([a, b]) => ({ u: (a + b) / 2, w: b - a - pier, y0, y1, depth, side: 'white', mull: near && b - a > 4 ? 1 : 0, bar: .08 }));

  k.within(FRAME, () => {
    // ---- Apron front: the long gallery glazed in a deep white frame. The apron lies 6 m below the street, so it starts at y = 0.
    const F = 59.5, U0 = -134, U1 = 134, L = U1 - U0, TOP = 5.8, FG = F + .2;
    k.wall('white', [U1, FG], [U0, FG], 0, TOP, bays(L, .5, 5.1, near ? 4.7 : 5.6, near ? .7 : 1, .5));
    k.block('clad', [(U0 + U1) / 2, TOP + .35, F - .6], [L + .6, .7, 2.6], { skip: '' });
    // Wing ends and backs, with their flat roofs.
    for (const [a, b] of [[U0, -76], [90, U1]]) {
      const west = a === U0, u = west ? U0 : U1;
      k.wall('clad', west ? [u, FG] : [u, 44], west ? [u, 44] : [u, FG], 0, TOP, bays(FG - 44, 1, 4.8, 5, .8));
      k.wall('clad', west ? [-92, 44] : [U1, 44], west ? [U0, 44] : [90, 44], 0, TOP, bays(west ? 42 : 44, 1, 4.8, 6, 1));
      k.quad('roof', [a, TOP, 44], [b, TOP, 44], [b, TOP, F - .9], [a, TOP, F - .9], [0, 1, 0]);
    }

    // ---- Main hall: a flat roof 10 m above the street.
    const A = -76, B = 90, V0 = 1, V1 = 52, H = 10;
    k.quad('roof', [A, H, V0], [B, H, V0], [B, H, V1], [A, H, V1], [0, 1, 0]);
    k.wall('clad', [A, V1], [A, V0], 0, H, bays(V1 - V0, 1.2, 4.4, near ? 5 : 10, 1));
    k.wall('clad', [B, V0], [B, V1], 0, H, bays(V1 - V0, 1.2, 4.4, near ? 5 : 10, 1));
    k.wall('clad', [A, V0], [B, V0], 0, H, bays(B - A, 5.8, 9, near ? 6 : 12, .9));
    // Set-back upper storey on the apron side: clerestory, the deep sunshade and the long blank panel over it.
    // The west third is the sign wall: a narrow glass strip, the sunshade and a tall blank panel; east of its fin the storey is glass.
    const M = -19;
    k.wall('clad', [B, V1], [A, V1], TOP, H, [...bays(B - M - 1, 6.3, 9.6, near ? 4.7 : 7, .3, .5), ...bays(M - A - 1, 6.3, 7.5, near ? 4.7 : 9.4, .25, .5).map((o) => ({ ...o, u: o.u + B - M }))]);
    k.block('dark', [(A + M) / 2 - 1.2, 7.85, V1 + 1.6], [M - A + 2.4, .22, 3.2], { skip: 'n' });
    k.block('metal', [(A + M) / 2, 9.35, V1 + .7], [M - A, 2.7, 1.4], { skip: '' });
    k.block('white', [M + .3, 8.45, V1 + .9], [.6, 5.3, 1.8], { skip: 'nb' });
    k.block('dark', [-27.5, 11.05, V1 - 4], [8, 2.1, 5]);
    if (near) { k.block('dark', [-50, 10.35, V1 - 4], [30, .7, 3]); for (const u of [-31, -29.6]) k.lathe('metal', u, V1 - 2.2, [[.07, 10], [.04, 14.2]], 4); }
    // The look-out cab hangs in front of the sign wall, over the gallery roof.
    k.within({ x: -42, z: V1 }, () => {
      const ring = (e) => outward([[-4 - e, .2], [4 + e, .2], [4 + e, 2.8 + e * .4], [2.7 + e * .5, 5.4 + e], [-2.7 - e * .5, 5.4 + e], [-4 - e, 2.8 + e * .4]]);
      k.walls('dark', ring(0), TOP, 6.7); k.loft('glass', ring(0), 6.7, ring(.7), 9.4);
      k.walls('dark', ring(1), 9.4, 10.3); k.flat('dark', ring(1), 9.4, false); k.flat('roof', ring(1), 10.3);
      if (near) { const p = ring(.06), q = ring(.76); p.forEach(([x, z], j) => { if (z > 1) beam('dark', [x, 6.6, z], [q[j][0], 9.5, q[j][1]], .5); }); }
    });
    k.quad('roof', [A, TOP, V1], [B, TOP, V1], [B, TOP, F - .9], [A, TOP, F - .9], [0, 1, 0]);
    // Two raised monopitch roof lights that climb towards the apron, and roof plant.
    for (const u of [-60, 70]) k.within({ x: u, z: 0 }, () => {
      const y = (v) => H + .6 + 2.4 * (v - 12) / 34;
      for (const x of [-5, 5]) k.poly('metal', [[x, H, 12], [x, H, 46], [x, y(46), 46], [x, y(12), 12]], [Math.sign(x), 0, 0]);
      k.quad('roofRib', [-5, y(12), 12], [5, y(12), 12], [5, y(46), 46], [-5, y(46), 46], [0, 1, 0]);
      k.quad('glass', [-5, H, 46], [5, H, 46], [5, y(46), 46], [-5, y(46), 46], [0, 0, 1]);
      k.quad('metal', [-5, H, 12], [5, H, 12], [5, y(12), 12], [-5, y(12), 12], [0, 0, -1]);
    });
    for (const u of [-42, -14, 14, 40]) k.block('roofRib', [u, H + .25, (V0 + V1) / 2], [1.2, .5, V1 - V0 - 3]);
    for (const [u, v, w, d] of [[-28, 24, 16, 8], [26, 30, 12, 12], [2, 14, 14, 9]]) k.block('clad', [u, H + 1, v], [w, 2, d]);

    // ---- Landside glazed gallery along the whole front, with its lower walkway roof.
    for (const [a, b] of [[-141.5, -76], [-76, 90], [90, 182]]) {
      const len = b - a;
      k.wall('white', [a, -4.6], [b, -4.6], 0, 10.2, [...bays(len, 1, 4.2, near ? 6 : 12, 1), ...bays(len, 6, 9.8, near ? 4 : 12, near ? .35 : 1)]);
      if (b <= -76 || a >= 90) k.wall('clad', [b, V0], [a, V0], 0, 10.2, bays(len, 6, 9.8, near ? 6 : 12, 1));
      k.quad('roof', [a, 10.2, -4.6], [b, 10.2, -4.6], [b, 10.2, V0], [a, 10.2, V0], [0, 1, 0]);
    }
    for (const [u, s] of [[-141.5, -1], [182, 1]]) k.quad('clad', [u, 0, -4.6], [u, 0, V0], [u, 10.2, V0], [u, 10.2, -4.6], [s, 0, 0]);
    k.block('metal', [20, 5.2, -7.9], [322, .5, 6.6], { skip: '' });
    for (let u = -138; u <= 178; u += near ? 9 : 27) k.lathe('metal', u, -10.6, [[.24, 0], [.24, 4.95]], near ? 6 : 4);

    // ---- The entrance forecourt canopy: a long thin wing, its nose turned up, on leaning steel masts.
    const C0 = -26, Z0 = -25, Z1 = -5.2;
    const top = [[Z0, 8], [Z0 + 3, 7.3], [-17, 6.9], [-11, 7], [Z1, 7.4]];
    for (const [a, b] of [[C0, 100]]) {
      for (let i = 0; i < top.length - 1; i++) {
        const [z0, y0] = top[i], [z1, y1] = top[i + 1];
        k.quad('metal', [a, y0, z0], [b, y0, z0], [b, y1, z1], [a, y1, z1], [0, 1, 0]);
        k.quad('white', [a, y0 - (i ? .8 : .25), z0], [b, y0 - (i ? .8 : .25), z0], [b, y1 - .8, z1], [a, y1 - .8, z1], [0, -1, 0]);
        for (const [u, s] of [[a, -1], [b, 1]]) k.quad('clad', [u, y0 - (i ? .8 : .25), z0], [u, y0, z0], [u, y1, z1], [u, y1 - .8, z1], [s, 0, 0]);
      }
      k.quad('clad', [a, 7.75, Z0], [b, 7.75, Z0], [b, 8, Z0], [a, 8, Z0], [0, 0, -1]);
      k.quad('clad', [a, 6.6, Z1], [b, 6.6, Z1], [b, 7.4, Z1], [a, 7.4, Z1], [0, 0, 1]);
      for (let u = a + 8; u < b - 4; u += near ? 18 : 36) {
        beam('metal', [u, 0, -17], [u + 2.6, 6.5, -21], near ? .4 : .7);
        beam('metal', [u, 0, -17], [u - 2.6, 6.5, -13], near ? .4 : .7);
      }
    }
    // Timber-clad tapering pylons at the canopy ends.
    for (const u of [C0 - 3, 103]) k.within({ x: u, z: -17 }, () => {
      const lo = rect(2.6, 4), hi = rect(3.4, 7.4);
      k.loft('wood', lo, 0, hi, 9.4); k.flat('dark', hi, 9.4);
    });

    // ---- White tensile canopies over the bus stands: peaked cloths on masts.
    for (const u of near ? [8, 20, 32, 44] : [14, 38]) {
      const h = near ? 6 : 12, v = -41.5, d = 5.4, corners = [[u - h, v - d], [u + h, v - d], [u + h, v + d], [u - h, v + d]];
      corners.forEach((p, i) => {
        const q = corners[(i + 1) % 4], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        const tip = [u, 7.6, v], P = [p[0], 4.6, p[1]], Q = [q[0], 4.6, q[1]], M = [m[0], 3.8, m[1]];
        for (const t of [[P, M, tip], [M, Q, tip]]) { k.poly('tent', t, [0, 1, 0]); k.poly('tent', t.map(([x, y, z]) => [x, y - .14, z]), [0, -1, 0]); }
      });
      k.lathe('metal', u, v, [[.22, 0], [.18, 7.4], [0, 8.4]], near ? 6 : 4);
      for (const [x, z] of corners) k.block('metal', [x, 2.3, z], [.22, 4.6, .22]);
    }

    // ---- The lower gate wing running east.
    const G = [[133.4, 36.1], [236, 36.1], [236, 55.6], [133.4, 55.6]];
    k.wall('white', [236, 55.6], [134, 55.6], 0, 5, [...bays(102, .6, 4.2, near ? 5 : 10, near ? .6 : 1.2)]);
    k.wall('clad', [134, 36.1], [236, 36.1], 0, 5, bays(102, 1, 4, near ? 5 : 10, 1.2));
    k.wall('clad', [236, 36.1], [236, 55.6], 0, 5, bays(19.5, 1, 4, 5, .9));
    k.flat('roof', G.map(([u, v]) => [u === 133.4 ? 134 : u, v]), 5);
    k.block('clad', [185, 5.3, 55.6], [102, .6, 1], { skip: '' });
  });
  return k.finish();
}
