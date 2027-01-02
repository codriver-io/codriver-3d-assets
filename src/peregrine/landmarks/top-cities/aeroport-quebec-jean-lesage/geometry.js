// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Jean-Lesage terminal. Asset frame: +X east, +Z south, y=0 at the apron, origin at the mapped centre.
// The mapped outline is cut into roof-level zones read off the LiDAR; only edges of the outline are dressed.
import { masonry, outward, circle, localRing } from './aeroport-quebec-jean-lesage-parts.js';
import { SPEC, PALETTES } from './config.js';
import { FOOTPRINTS } from './footprint.js';

const G = 4.6; // head of the ground floor
// [roof height, ring] ; together they cover the mapped outline.
const ZONES = [
  [15, [[-5, -96], [104, -205], [88, -221], [83, -215], [54, -186], [27, -158], [-3, -128], [-31, -101], [-38, -93]]], // north-east pier
  [16.5, [[-38, -93], [-46, -82], [-53, -71], [-57, -63], [-60, -54], [-64, -43], [-66, -30], [-67, -22], [-20, -22], [-8, -45], [-8, -60], [-5, -96]]], // central hall
  [12, [[-5, -96], [16, -75], [51, -40], [1, 10], [-18, 30], [-24, 35], [-26, 34], [-29, 38], [-34, 30], [-30, -22], [-20, -22], [-8, -45], [-8, -60]]], // landside wing
  [11.8, [[-67, -22], [-30, -22], [-34, 30], [-29, 38], [-46, 130], [-52, 161], [-79, 156], [-80, 159], [-88, 158], [-96, 155], [-101, 153], [-100, 149], [-88, 88], [-87, 78], [-78, 34], [-76, 21], [-70, -9]]], // south hall
  [5, [[-96, 155], [-98, 166], [-100, 176], [-102, 176], [-103, 175], [-104, 180], [-101, 180], [-102, 187], [-95, 199], [-97, 200], [-98, 201], [-96, 204], [-93, 203], [-82, 222], [-75, 218], [-77, 215], [-93, 185], [-88, 158]]], // south gate finger
];
const HIGH = [15.6, [[-79.6, 42], [-87, 78], [-88, 88], [-95.1, 124], [-79, 127], [-71, 88], [-61, 44]]]; // raised airside gallery
const OUTLINE = [[-76, 21], [-78, 34], [-79.6, 42], [-87, 78], [-88, 88], [-95.1, 124], [-100, 149], [-101, 153], [-96, 155], [-98, 166], [-100, 176], [-102, 176], [-104, 180], [-101, 180], [-102, 187], [-95, 199], [-98, 201], [-96, 204], [-93, 203], [-82, 222], [-75, 218], [-77, 215], [-93, 185], [-88, 158], [-80, 159], [-79, 156], [-52, 161], [-46, 130], [-29, 38], [-24, 35], [-18, 30], [1, 10], [51, -40], [16, -75], [-5, -96], [104, -205], [88, -221], [83, -215], [54, -186], [27, -158], [-3, -128], [-31, -101], [-38, -93], [-46, -82], [-53, -71], [-57, -63], [-60, -54], [-64, -43], [-66, -30], [-70, -9]];
// Boarding bridges as mapped: from the gate lounge out to the aircraft door.
const BRIDGES = [
  [[-97, 200], [-102, 192], [-106, 193], [-102, 201], [-119, 202], [-133, 229]], [[-102, 176], [-107, 167], [-118, 164], [-150, 192]], [[-100, 149], [-123, 145], [-148, 152]],
  [[-88, 88], [-109, 87], [-142, 105]], [[-78, 34], [-99, 33], [-131, 54]], [[-70, -9], [-86, -7], [-125, 11]], [[-60, -54], [-75, -54], [-107, -38]], [[-31, -101], [-45, -105], [-95, -103]],
  [[-3, -128], [-22, -130], [-64, -145]], [[27, -158], [12, -165], [-30, -175]], [[54, -186], [37, -189], [-1, -207]], [[83, -215], [68, -224], [23, -244]],
];

const inside = (ring, x, z) => ring.reduce((odd, p, i) => { const q = ring[(i + 1) % ring.length]; return (p[1] > z) !== (q[1] > z) && x < p[0] + (q[0] - p[0]) * (z - p[1]) / (q[1] - p[1]) ? !odd : odd; }, false);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { metal: 'roof', dark: 'glass' } });
  const near = k.near, by = near ? .14 : .3;

  for (const [h, ring] of ZONES) {
    if (h > 6) { k.prism('base', ring, 0, G, { top: false }); k.prism('white', ring, G, h, { cap: 'roof' }); } else k.prism('white', ring, 0, h, { cap: 'roof' });
  }
  k.prism('white', HIGH[1], 11.8, HIGH[0], { cap: 'roof' });

  // ---- the outline's facades ----
  const ring = outward(OUTLINE);
  ring.forEach((a, i) => {
    const c = ring[(i + 1) % ring.length], dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz);
    if (L < 3.5) return;
    const ux = dx / L, uz = dz / L, n = [uz, -ux], mx = (a[0] + c[0]) / 2 - n[0] * .7, mz = (a[1] + c[1]) / 2 - n[1] * .7;
    const H = Math.max(0, ...[...ZONES, HIGH].filter(([, r]) => inside(r, mx, mz)).map(([h]) => h)) || 11.8;
    const bays = (w) => Math.max(1, Math.round(L / w));
    if (H <= 6) { k.grid('glass', a, c, 1.3, H - .9, bays(near ? 3 : 6), 1, { fu: .82, fv: .9, by }); return; }
    const land = n[0] > .45 && mx > -56 && mz > -90;
    // ground floor: doors and windows between concrete piers
    k.grid(land ? 'glass' : 'dark', a, c, .25, G - .55, bays(land ? (near ? 3.4 : 6.8) : (near ? 6 : 12)), 1, { fu: land ? .86 : .62, fv: .96, by });
    // upper curtain wall: frosted screen on the landside, clear glass to the apron
    k.grid(land ? 'screen' : 'glass', a, c, G + .5, H - 1.25, bays(near ? (land ? 3 : 2.4) : (land ? 6 : 4.8)), near ? 3 : 2, { fu: near ? .92 : .9, fv: near ? .93 : .9, by });
    // the white eave along the top
    const at = (u, y, o) => [a[0] + ux * u + n[0] * o, y, a[1] + uz * u + n[1] * o], o = near ? .6 : .65, y0 = H - 1, y1 = H + .25, out = [n[0], 0, n[1]];
    k.quad('frame', at(0, y0, o), at(L, y0, o), at(L, y1, o), at(0, y1, o), out);
    k.quad('frame', at(0, y1, o), at(L, y1, o), at(L, y1, -.3), at(0, y1, -.3), [0, 1, 0]);
    k.quad('frame', at(0, H, -.3), at(L, H, -.3), at(L, y1, -.3), at(0, y1, -.3), out.map((v) => -v));
    k.quad('frame', at(0, y0, o), at(L, y0, o), at(L, y0, 0), at(0, y0, 0), [0, -1, 0]);
    for (const [u, s] of [[0, -1], [L, 1]]) k.quad('frame', at(u, y0, -.3), at(u, y0, o), at(u, y1, o), at(u, y1, -.3), [ux * s, 0, uz * s]);
    // the floor line: a thin dark ledge over the ground floor
    k.quad('dark', at(0, G, by + .06), at(L, G, by + .06), at(L, G + .45, by + .06), at(0, G + .45, by + .06), out);
  });

  // ---- landside canopies ----
  const canopy = (a, c, depth) => {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L, n = [uz, -ux], at = (u, o) => [a[0] + ux * u + n[0] * o, a[1] + uz * u + n[1] * o];
    const slab = outward([at(0, 0), at(L, 0), at(L, depth), at(0, depth)]);
    k.prism('frame', slab, G + .1, G + .75, { cap: 'roof', bottom: true });
    for (let u = 2; u < L; u += near ? 9 : 18) { const p = at(u, depth - .8); k.block('metal', [p[0], (G + .1) / 2, p[1]], [.45, G + .1, .45], { r: Math.atan2(uz, ux), skip: 'bt' }); }
  };
  canopy([-29, 38], [-46, 130], 8.5); // a -> c runs south, so the slab reaches east
  // the free-standing canopy along the diagonal forecourt, as mapped
  const walk = localRing(FOOTPRINTS[3], SPEC.origin);
  k.prism('frame', walk, G - .2, G + .45, { cap: 'roof', bottom: true });
  const spine = [[-10.5, 52], [-6, 39], [3, 28.5], [13, 18], [32, -1], [52, -20], [70, -40]];
  for (let i = 1; i < spine.length; i++) {
    const p = spine[i - 1], q = spine[i], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / (near ? 9 : 18)));
    for (let j = 0; j < n; j++) { const t = (j + .5) / n; k.block('metal', [p[0] + (q[0] - p[0]) * t, (G - .2) / 2, p[1] + (q[1] - p[1]) * t], [.4, G - .2, .4], { skip: 'bt' }); }
  }

  // ---- roof plant and the penthouse over the hall ----
  const unit = (x, z, y, w, d, h, r = 0) => k.block('metal', [x, y + h / 2, z], [w, h, d], { r });
  for (const [x, z, w, d] of [[-52, 52, 9, 7], [-57, 74, 6, 12], [-55, 98, 10, 8], [-63, 122, 7, 10], [-52, 138, 8, 6], [-68, 146, 5, 5]]) unit(x, z, 11.8, w, d, 2.2, -.18);
  for (const [x, z, w, d] of [[-44, -48, 12, 6], [-30, -66, 8, 8], [-50, -30, 6, 10]]) unit(x, z, 16.5, w, d, 2, -.6);
  k.block('white', [-24, 17.9, -54], [20, 2.8, 8], { r: -.75, cap: 'roof', skip: 'b' });
  for (const [x, z] of [[14, -50], [28, -34], [2, -20], [-14, 2]]) unit(x, z, 12, 7, 5, 1.5, -.78);
  if (near) for (let t = .1; t < .95; t += .12) unit(-5 + 100 * t - 8.5, -109 - 107 * t, 15, 3.4, 2.4, 1.2, -.8);

  // ---- boarding bridges on their posts ----
  for (const path of BRIDGES) {
    const pts = near ? path : [path[0], path[path.length - 2], path[path.length - 1]];
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1], q = pts[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]), r = Math.atan2(q[1] - p[1], q[0] - p[0]);
      k.block('white', [(p[0] + q[0]) / 2, 5.3, (p[1] + q[1]) / 2], [L + .6, 2.8, 3], { r, cap: 'roof', skip: '' });
      if (near) for (const s of [-1, 1]) k.within({ x: (p[0] + q[0]) / 2, z: (p[1] + q[1]) / 2, r }, () => k.quad('dark', [-L / 2 + .8, 5, s * 1.62], [L / 2 - .8, 5, s * 1.62], [L / 2 - .8, 6, s * 1.62], [-L / 2 + .8, 6, s * 1.62], [0, 0, s]));
    }
    const [x, z] = path[path.length - 1], [px, pz] = path[path.length - 2];
    k.prism('metal', circle(2.1, near ? 8 : 6, x, z), 3.7, 7, { cap: 'roof', bottom: true });
    const t = .82; k.block('metal', [px + (x - px) * t, 1.95, pz + (z - pz) * t], [1, 3.9, 3.4], { r: Math.atan2(z - pz, x - px), skip: 'bt' });
  }

  tower(k, near);
  return k.finish();
}

/** The control tower and the low building it stands on. */
function tower(k, near) {
  const base = localRing(FOOTPRINTS[1], SPEC.origin);
  const south = outward([[23, 61], [40, 56], [44, 46], [59, 46], [66, 43], [67, 51], [64, 66], [59, 65], [58, 68]]);
  k.prism('base', base, 0, 5, { cap: 'roof' });
  k.prism('white', south, 5, 10.2, { cap: 'roof' });
  for (const [ring, y0, y1] of [[base, 1.2, 4], [south, 6.4, 8.8]]) ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (L > 6) k.grid('glass', p, q, y0, y1, Math.round(L / (near ? 3 : 6)), 1, { fu: .7, fv: 1, by: near ? .14 : .3 });
  });
  const x = 51.5, z = 43.5, n = near ? 16 : 8, ring = (r) => circle(r, n, x, z);
  k.prism('tower', ring(4.6), 0, 34, { top: false });
  if (near) for (let y = 13; y < 32; y += 4.2) for (const s of [0, Math.PI]) k.within({ x, z, r: s + .7 }, () => k.quad('dark', [4.72, y, -.6], [4.72, y, .6], [4.72, y + 1.8, .6], [4.72, y + 1.8, -.6], [1, 0, 0]));
  // flare, gallery, the slanted glass of the cab, its roof
  k.loft('tower', ring(4.6), 34, ring(6.6), 36.4);
  k.prism('frame', ring(7.4), 36.4, 37.3, { cap: 'metal', bottom: true });
  k.loft('glass', ring(5.9), 37.3, ring(7), 40.9);
  k.prism('frame', ring(7.5), 40.9, 41.7, { cap: 'roof', bottom: true });
  k.prism('metal', ring(3), 41.7, SPEC.height, { cap: 'roof' });
  for (let i = 0; i < n; i += 2) { const a = ring(5.95)[i], b = ring(7.05)[i]; k.beam('frame', [a[0], 37.3, a[1]], [b[0], 40.9, b[1]], .22); }
}
