// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Centre Vidéotron. Asset frame: +X east, +Z south, y=0 at the plaza, origin at the mapped centre.
// The drum is one ring of columns: a plan radius measured on the LiDAR, a vertical profile that swells to
// mid-height, and two ribbons of glass recessed into it whose height and depth step round the building.
import { masonry, offset, localRing } from './centre-videotron-parts.js';
import { SPEC, PALETTES } from './config.js';
import { FOOTPRINTS } from './footprint.js';

const C = [4, 0]; // centre of the oval
// Outermost radius every 10 degrees from east, turning towards south (LiDAR).
const R = [79, 76.5, 76, 74.5, 73.5, 73.5, 75.5, 77, 79.5, 81, 84.5, 86, 87, 87.5, 86, 83.5, 80, 76.5, 72.5, 68.5, 66.5, 65, 63, 64.5, 64.5, 65.5, 68.5, 71.5, 74.5, 78, 81, 84, 84.5, 84.5, 83.5, 80.5];
// The inner oval where the dome starts (aerial, [x, z]).
const INNER = [[365, 275], [415, 222], [480, 190], [520, 185], [600, 188], [700, 215], [750, 260], [765, 340], [765, 440], [745, 510], [700, 590], [620, 680], [530, 730], [460, 748], [390, 740], [300, 700], [240, 630], [210, 570], [208, 500], [220, 450], [270, 380]]
  .map(([px, py]) => [px / (900 / 210) - 108, py / (900 / 210) - 108]);
const RIM = 33, LEDGE = 32.4, DOME = SPEC.height;

const wrap = (a) => ((a % 360) + 360) % 360;
const away = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
const clamp = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
function radius(a) {
  const t = wrap(a) / 10, i = Math.floor(t), f = t - i, at = (j) => (R[(j + 35) % 36] + 2 * R[(j + 36) % 36] + R[(j + 37) % 36]) / 4;
  return lerp(at(i), at(i + 1), f);
}
const innerPolar = INNER.map(([x, z]) => [wrap(Math.atan2(z - C[1], x - C[0]) * 180 / Math.PI), Math.hypot(x - C[0], z - C[1])]).sort((p, q) => p[0] - q[0]);
function innerRadius(a) {
  const n = innerPolar.length, w = wrap(a);
  let i = innerPolar.findIndex((p) => p[0] > w); if (i < 0) i = 0;
  const [a1, r1] = innerPolar[i], [a0, r0] = innerPolar[(i + n - 1) % n];
  return lerp(r0, r1, wrap(w - a0) / (wrap(a1 - a0) || 1));
}
// Vertical profile: metres inside the outermost radius.
const PROFILE = [[3, -6.4], [6, -4.4], [9, -2.8], [13, -1.1], [18, 0], [24, -.3], [29, -1.3], [RIM, -3]];
function profile(y) {
  for (let i = 1; i < PROFILE.length; i++) if (y <= PROFILE[i][0]) { const [y0, o0] = PROFILE[i - 1], [y1, o1] = PROFILE[i]; return lerp(o0, o1, (y - y0) / (y1 - y0)); }
  return -3;
}
// The dark mouth under the north-west side, and the two ribbons (centre and half height).
const skirt = (a) => 3.6 + 5.6 * clamp((66 - away(a, 228)) / 24);
const upper = (a) => { const f = clamp((Math.min(away(a, 232), away(a, 52)) - 46) / 8); return [lerp(23.6, 21.8, f), lerp(.8, 1.6, f)]; };
const lower = (a) => { const f = clamp((away(a, 246) - 34) / 7); return [lerp(16.2, 14.4, f), lerp(1.65, .9, f)]; };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail);
  const near = k.near, N = near ? 96 : 40, deg = (i) => (i % N) * 360 / N;
  const dir = (a) => [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)];
  const at = (a, o, y) => { const d = dir(a), r = radius(a) + o; return [C[0] + d[0] * r, y, C[1] + d[1] * r]; };
  const slope = (y) => (profile(y + .6) - profile(y - .6)) / 1.2;
  const normal = (a, y) => { const d = dir(a); return [d[0], -slope(y), d[1]]; };
  const hint = (a, y = 0) => { const d = dir(a); return [d[0], y, d[1]]; };

  /** Rows of column a, foot to rim: [y, material of the strip above]. */
  const rows = (a) => {
    const y0 = skirt(a), [lc, lh] = lower(a), [uc, uh] = upper(a), out = [];
    const span = (from, to, n) => { for (let i = 0; i < n; i++) out.push([lerp(from, to, i / n), 'white']); };
    span(y0, lc - lh, near ? 4 : 2);
    out.push([lc - lh, 'glass']);
    span(lc + lh, uc - uh, near ? 3 : 1);
    out.push([uc - uh, 'glass']);
    span(uc + uh, RIM, near ? 3 : 2);
    out.push([RIM, null]);
    return out;
  };
  const SET = near ? .7 : .45;
  for (let i = 0; i < N; i++) {
    const a = deg(i), b = deg(i + 1) || 360, A = rows(a), B = rows(b), m = (a + b) / 2;
    for (let j = 0; j < A.length - 1; j++) {
      const mat = A[j][1], ya = A[j][0], yb = B[j][0], ya1 = A[j + 1][0], yb1 = B[j + 1][0];
      if (mat === 'white') {
        k.smooth('white', [at(a, profile(ya), ya), at(b, profile(yb), yb), at(b, profile(yb1), yb1), at(a, profile(ya1), ya1)], [normal(a, ya), normal(b, yb), normal(b, yb1), normal(a, ya1)]);
      } else {
        const oa = profile(ya) - SET, ob = profile(yb) - SET, oa1 = profile(ya1) - SET, ob1 = profile(yb1) - SET;
        k.quad('glass', at(a, oa, ya), at(b, ob, yb), at(b, ob1, yb1), at(a, oa1, ya1), hint(m));
        // the sill and the head of the recess
        k.quad('frame', at(a, profile(ya), ya), at(b, profile(yb), yb), at(b, ob, yb), at(a, oa, ya), [0, 1, 0]);
        k.quad('frame', at(a, profile(ya1), ya1), at(b, profile(yb1), yb1), at(b, ob1, yb1), at(a, oa1, ya1), [0, -1, 0]);
        if (near) { const t = .14 / (radius(a) * Math.PI / 180); k.quad('frame', at(a - t, oa + .14, ya), at(a + t, oa + .14, ya), at(a + t, oa1 + .14, ya1), at(a - t, oa1 + .14, ya1), hint(a)); }
      }
    }
    // underside of the white skirt and the recessed dark base below it
    const BASE = -7.6, ya = skirt(a), yb = skirt(b);
    k.quad('white', at(a, profile(ya), ya), at(b, profile(yb), yb), at(b, BASE, yb), at(a, BASE, ya), [0, -1, 0]);
    k.quad('base', at(a, BASE, 0), at(b, BASE, 0), at(b, BASE, yb), at(a, BASE, ya), hint(m));
    if (near && i % 2 === 0) { const t = .5 / (radius(a) * Math.PI / 180); k.quad('frame', at(a - t, BASE + .18, 0), at(a + t, BASE + .18, 0), at(a + t, BASE + .18, ya - .3), at(a - t, BASE + .18, ya - .3), hint(a)); }
    // parapet, ledge, the kerb of the inner oval and the dome
    k.quad('white', at(a, -3, RIM), at(b, -3, RIM), at(b, -3.8, RIM), at(a, -3.8, RIM), [0, 1, 0]);
    k.quad('white', at(a, -3.8, LEDGE), at(b, -3.8, LEDGE), at(b, -3.8, RIM), at(a, -3.8, RIM), hint(m + 180));
    const inner = (ang, s, y) => { const d = dir(ang), r = innerRadius(ang) * s; return [C[0] + d[0] * r, y, C[1] + d[1] * r]; };
    k.quad('ledge', at(a, -3.8, LEDGE), at(b, -3.8, LEDGE), inner(b, 1, LEDGE), inner(a, 1, LEDGE), [0, 1, 0]);
    k.quad('frame', inner(a, 1, LEDGE), inner(b, 1, LEDGE), inner(b, 1, 33.6), inner(a, 1, 33.6), hint(m));
    const dome = near ? [[1, 33.6], [.9, 35.6], [.74, 37.3], [.52, 38.8], [.28, 39.7], [0, DOME]] : [[1, 33.6], [.82, 36.6], [.5, 38.9], [0, DOME]];
    for (let j = 0; j < dome.length - 1; j++) {
      const [s0, y0] = dome[j], [s1, y1] = dome[j + 1];
      if (s1) k.quad('roof', inner(a, s0, y0), inner(b, s0, y0), inner(b, s1, y1), inner(a, s1, y1), [0, 1, 0]);
      else k.poly('roof', [inner(a, s0, y0), inner(b, s0, y0), [C[0], y1, C[1]]], [0, 1, 0]);
    }
  }
  // plant and hatches on the ledge
  if (near) for (const a of [18, 62, 108, 160, 205, 252, 300, 344]) {
    const d = dir(a), r = (radius(a) - 3.8 + innerRadius(a)) / 2;
    k.block('frame', [C[0] + d[0] * r, LEDGE + .7, C[1] + d[1] * r], [2.4, 1.4, 2.4], { r: a * Math.PI / 180 });
  }
  hall(k, near);
  return k.finish();
}

/** The glazed entrance hall on the south-east: recessed doors, a glass box above, a thin white roof. */
function hall(k, near) {
  const ring = localRing(FOOTPRINTS[1], SPEC.origin), under = offset(ring, -2.4), lid = offset(ring, 1.8);
  const G = 4.6, TOP = 15.2, SLAB = 16.1;
  const outside = (p, q) => { const x = (p[0] + q[0]) / 2 - C[0], z = (p[1] + q[1]) / 2 - C[1]; return Math.hypot(x, z) > radius(Math.atan2(z, x) * 180 / Math.PI) - 1; };
  k.prism('base', under, 0, G, { top: false });
  k.prism('frame', ring, G, TOP, { top: false });
  k.flat('ledge', ring, G, false);
  k.prism('white', lid, TOP, SLAB, { top: false });
  k.flat('roof', lid, SLAB, true);
  k.flat('white', lid, TOP, false);
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (!outside(p, q) || L < 4) return;
    k.grid('hall', p, q, G + .35, TOP - .25, Math.max(1, Math.round(L / (near ? 2.3 : 4.6))), near ? 3 : 2, { fu: near ? .84 : .86, fv: .93, by: near ? .12 : .28 });
    const u = under[i], v = under[(i + 1) % ring.length], l = Math.hypot(v[0] - u[0], v[1] - u[1]);
    k.grid('glass', u, v, .2, G - .5, Math.max(1, Math.round(l / (near ? 2.6 : 5.2))), 1, { fu: .86, fv: .92, by: near ? .12 : .28 });
  });
  // the long south-east front, from its north-east end to its south-west end
  const a = [100.7, 48.9], b = [34.1, 96.5];
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, n = [uz, -ux];
  const p = (u, out = 0) => [a[0] + ux * u + n[0] * out, a[1] + uz * u + n[1] * out];
  const r = Math.atan2(uz, ux);
  // the two stone entrance piers and the glass fins of the upper front
  for (const u of [L - 11, 13]) { const c = p(u, -1); k.block('stone', [c[0], G / 2, c[1]], [6.5, G, 2.8], { r, skip: 'bt' }); }
  if (near) for (let u = 1.15; u < L; u += 4.6) { const c = p(u, .4); k.block('frame', [c[0], (G + TOP) / 2, c[1]], [.18, TOP - G, .8], { r, skip: 'bt' }); }
  // slim posts carrying the roof past the north-east end
  for (const [u, out] of [[-.6, 1.1], [7, 1.1], [L + .6, 1.1]]) { const c = p(u, out); k.block('frame', [c[0], TOP / 2, c[1]], [.45, TOP, .45], { r, skip: 'bt' }); }
  // two broad steps up from the plaza
  for (const [out, h] of [[3.6, .18], [2.2, .36]]) { const c = p(L / 2, out / 2 - 1.2); k.block('stone', [c[0], h / 2, c[1]], [L - 6, h, out + 2.4], { r }); }
}
