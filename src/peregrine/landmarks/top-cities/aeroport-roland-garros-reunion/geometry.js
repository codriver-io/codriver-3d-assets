// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Roland Garros Airport, Saint-Denis / Sainte-Marie: the departures terminal (flat
// road canopy, vaulted silver gallery, round rotunda), the 2024 arrivals hall with
// its two curved roofs either side of an open canyon, the link between them and the
// control tower. y = 0 is the departures road; the apron is about 5 m lower.
// No aircraft, no lettering.
import { masonry, rect, circle } from './aeroport-roland-garros-reunion-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rib: 'roof', frame: 'wall', wood: 'wood', pv: 'pv', deck: 'roof', drum: 'glass' } }), { near } = k;
  const range = (a, b, step) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };
  const lerp = (a, b, t) => a + (b - a) * t;
  // Piecewise linear over [[x, y], ...].
  const curve = (pts) => (x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])); return pts.at(-1)[1]; };

  // A glazed wall from a to b (outside on the left hand) with mullions and floor lines.
  function curtain(a, b, y0, y1, { pitch = 3.2, floors = [], glass = 'glow', bar = .16 } = {}) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, n = [uz, 0, -ux];
    const at = (u, y, d = 0) => [a[0] + ux * u + n[0] * d, y, a[1] + uz * u + n[2] * d];
    k.quad(glass, at(0, y0), at(L, y0), at(L, y1), at(0, y1), n);
    for (const u of range(0, L, near ? pitch : pitch * 4)) k.bar('frame', at(u, y0, near ? .14 : .55), at(u, y1, near ? .14 : .55), near ? bar : .7, near ? bar : .5);
    for (const y of floors) k.bar('frame', at(0, y, near ? .2 : .55), at(L, y, near ? .2 : .55), near ? .22 : .5, near ? .4 : .7);
  }

  k.within({ r: 25.7 * Math.PI / 180 }, () => {
    // ================= departures terminal =================
    const W = -73, E = 112;                      // ends of the gallery
    // North (apron) block: flat roof at 12, glazed towards the apron.
    curtain([W, -104], [E, -104], -4.6, 11, { pitch: 5.4, floors: [0.2, 5] });
    k.wall('wall', [W, -87], [W, -104], -4.6, 11.8);
    k.wall('wall', [E, -104], [E, -87], -4.6, 11.8);
    k.wall('wall', [W, -104], [E, -104], 11, 11.8, [], {});
    k.flat('deck', [[W, -104], [E, -104], [E, -87], [W, -87]], 11.8);
    // Vaulted silver roof over the gallery.
    const vault = curve([[-87, 11.8], [-83, 12.6], [-79, 13.9], [-73, 16.6], [-68, 17.8], [-63, 17.8], [-59, 16.7], [-55, 14.8], [-53, 14]]);
    const zs = near ? [-87, -84, -81, -78, -75, -72, -69, -66, -63, -60, -57, -55, -53] : [-87, -79, -73, -67, -61, -56, -53];
    const vaultRoof = (mat, x0, x1, lift = 0) => { for (let i = 0; i < zs.length - 1; i++) { const a = zs[i], b = zs[i + 1]; k.quad(mat, [x0, vault(a) + lift, a], [x1, vault(a) + lift, a], [x1, vault(b) + lift, b], [x0, vault(b) + lift, b], [0, 1, (vault(a) - vault(b)) / (b - a)]); } };
    vaultRoof('roof', W - 1.2, 66);
    vaultRoof('roof', 89, E + 2);
    vaultRoof('rib', 66, 89);
    // Standing-seam ribs and the four roof openings.
    if (near) for (const x of range(W, E + 1.5, 7.5)) if (!(x > 66 && x < 89)) for (let i = 0; i < zs.length - 1; i++) k.bar('rib', [x, vault(zs[i]) + .14, zs[i]], [x, vault(zs[i + 1]) + .14, zs[i + 1]], .35, .18);
    for (const x of [-66, -23, 12, 30]) { k.block('rib', [x, 17.95, -69], [7, .9, 6]); k.block('glass', [x, 18.45, -69], [5.8, .16, 4.8]); }
    // Gable ends of the vault (glazed), and the south eave with its clerestory.
    for (const [x, dir] of [[W, -1], [E, 1]]) {
      for (let i = 0; i < zs.length - 1; i++) { const a = zs[i], b = zs[i + 1]; k.quad('glow', [x, -4.6, a], [x, -4.6, b], [x, vault(b) - .3, b], [x, vault(a) - .3, a], [dir, 0, 0]); }
      for (const z of near ? zs.slice(1, -1) : [-73, -63]) k.bar('frame', [x + dir * (near ? .2 : .55), -4.6, z], [x + dir * (near ? .2 : .55), vault(z) - .2, z], near ? .2 : .7, near ? .2 : .5);
      for (const y of [.5, 5.5, 10.5]) k.bar('frame', [x + dir * (near ? .25 : .55), y, -87], [x + dir * (near ? .25 : .55), y, -53], near ? .25 : .6, near ? .45 : .7);
      // Curved white fascia along the vault's end.
      for (let i = 0; i < zs.length - 1; i++) k.bar('wall', [x + dir * 1.25, vault(zs[i]) - .15, zs[i]], [x + dir * 1.25, vault(zs[i + 1]) - .15, zs[i + 1]], .5, .7, true);
    }
    // South wall of the gallery above the flat deck: the dark clerestory under the vault's eave.
    curtain([E, -54], [W, -54], 10, 13.4, { pitch: 3.75, glass: 'glow' });
    k.wall('wall', [E, -54], [W, -54], 13.4, 14.1);
    k.wall('wall', [E, -54], [W, -54], 9.6, 10);
    // Flat plant deck between the gallery and the road canopy.
    k.flat('deck', [[W, -54], [E + 2, -54], [E + 2, -41], [W, -41]], 9.7);
    if (near) for (const x of range(W + 6, 70, 8.4)) { k.block('wall', [x, 10.4, -50.5], [5.2, 1.4, 2.4]); k.block('drum', [x + 1.2, 10.15, -45], [1.6, .9, 1.6]); }
    else for (const x of range(W + 6, 70, 17)) k.block('wall', [x, 10.4, -50.5], [11, 1.4, 2.6]);
    // The round rotunda standing out of the roof.
    k.prism('drum', circle(12, near ? 32 : 14, 77, -68), 12, 19.3, { top: false });
    k.prism('glass', circle(12.15, near ? 32 : 14, 77, -68), 14.8, 17.4, { top: false });
    k.band('wall', circle(12, near ? 32 : 14, 77, -68), 19.3, 20.1, .6, { lid: true, solid: true });
    if (near) for (let i = 0; i < 16; i++) { const t = i / 16 * Math.PI * 2; k.bar('frame', [77 + Math.cos(t) * 12.25, 14.8, -68 + Math.sin(t) * 12.25], [77 + Math.cos(t) * 12.25, 17.4, -68 + Math.sin(t) * 12.25], .22, .22); }
    // West and east walls of the lower blocks.
    k.wall('wall', [W, -53], [W, -87], -4.6, -4.5);
    k.wall('wall', [W, -31], [W, -53], -1.5, 9.7);
    k.wall('wall', [E, -53], [E, -31], -1.5, 9.7);
    curtain([E, -87], [E, -53], -4.6, 9.7, { pitch: 4, floors: [0.3, 5] });

    // ---- the road front: dark glazing set back under a long flat roof on slim columns ----
    curtain([E, -31], [W, -31], .3, 9.7, { pitch: 2.6, floors: [3.6, 6.8], glass: 'glow' });
    k.wall('concrete', [E, -30.9], [W, -30.9], -1.5, .3);
    // Canopy slab (eave) and its fascia; the eastern end is cut diagonally.
    const eave = [[W - 2, -41], [112, -41], [134, -26], [130, -21.5], [W - 2, -24]];
    k.prism('wall', eave, 10.6, 11.35, { bottom: true, top: false });
    k.flat('deck', eave, 11.35);
    // Photovoltaic bands on the canopy.
    for (const [z0, z1] of near ? [[-39.4, -36.4], [-35.6, -32.6], [-31.8, -28.8], [-28, -25.4]] : [[-39.4, -33], [-31.8, -25.4]]) k.block('pv', [27, 11.55, (z0 + z1) / 2], [186, .22, z1 - z0]);
    if (near) for (const x of range(-66, 120, 9.3)) k.block('frame', [x, 11.72, -32.4], [.3, .16, 14]);
    // Columns at the kerb, bracing under the roof.
    for (const x of range(W + 1, 124, near ? 12.3 : 24.6)) {
      k.column('frame', x, -24.8, near ? .34 : .6, -.6, 10.6, { seg: 8 });
      if (near) { k.bar('frame', [x, 8.4, -24.8], [x - 2.8, 10.6, -24.8], .22, .22); k.bar('frame', [x, 8.4, -24.8], [x + 2.8, 10.6, -24.8], .22, .22); }
    }
    // Entrance porches.
    for (const x of [-48, -8, 32, 68]) {
      k.block('wall', [x, 4.1, -29], [7.4, .5, 4.4], { skip: '' });
      curtain([x + 3, -28.2], [x - 3, -28.2], .3, 3.85, { pitch: 1.5, glass: 'glass', bar: .1 });
      k.wall('frame', [x - 3, -28.2], [x - 3, -31], .3, 3.85); k.wall('frame', [x + 3, -31], [x + 3, -28.2], .3, 3.85);
    }
    // The low flat canopy at the west end of the kerb.
    const low = [[-56, -24.9], [-21.5, -24.9], [-22, -23.6], [-31.4, -15], [-56, -15]];
    k.prism('wall', low, 4.1, 4.65, { bottom: true, top: false }); k.flat('roof', low, 4.65);
    for (const x of near ? [-54.5, -45, -35.5] : [-54.5, -35.5]) k.column('frame', x, -16.5, near ? .22 : .5, -.6, 4.1, { seg: 6 });
    // The glazed block at the east end of the kerb.
    curtain([118, -31], [E, -31], .3, 9.7, { pitch: 2.4, floors: [5] });
    curtain([118, -40], [118, -31], .3, 9.7, { pitch: 3, floors: [5] });
    k.wall('wall', [E, -40], [118, -40], -1.5, 9.7); k.flat('deck', [[E, -40], [118, -40], [118, -31], [E, -31]], 9.7);
    k.wall('concrete', [118, -40], [118, -31], -1.5, .3); k.wall('concrete', [118, -31], [E, -31], -1.5, .3);

    // ================= link between the two halls =================
    for (const x of [-81, -76]) for (const z of [-44, -36]) k.column('frame', x, z, .35, -5.4, 1.4, { seg: 6 });
    curtain([-72.8, -36], [-83.5, -36], 1.9, 7.4, { pitch: 2.2 }); curtain([-83.5, -44], [-72.8, -44], 1.9, 7.4, { pitch: 2.2 });
    k.block('wall', [-78.1, 1.65, -40], [10.9, .55, 8.6], { skip: '' }); k.block('roof', [-78.1, 7.65, -40], [10.9, .55, 8.6], { skip: '' });

    // ================= arrivals hall (2024) =================
    const X0 = -160, C0 = -139, C1 = -128, X1 = -83, Z0 = -39, Z1 = 50, G = -5.4;
    const ridge = curve([[-41, 14], [-20, 16.2], [-2, 17.8], [15, 19.3], [30, 18], [52, 14.4]]);
    const wave = (z) => .45 * Math.cos((z - 15) / 10 * Math.PI * 2);
    const west = (x, z) => { const t = (x - X0 + 1.2) / (C0 - X0 + 1.2); return 9.3 + (ridge(z) - 9.3) * Math.pow(t, 2.1) + wave(z) * Math.min(1, t * 2); };
    const east = (x, z) => { const t = (x - C1) / (X1 + 1.5 - C1); return 9.3 + (ridge(z) + .4 - 9.3) * Math.pow(Math.max(0, 1 - t), 1.75); };
    const nz = near ? 36 : 12;
    k.patch('roof', (u, v) => { const x = lerp(X0 - 1.2, C0, u), z = lerp(Z0 - .5, Z1, v); return [x, west(x, z), z]; }, near ? 10 : 5, nz, [0, 1, 0]);
    k.patch('roof', (u, v) => { const x = lerp(C1, X1 + 1.5, u), z = lerp(Z0 - .5, Z1 + .8, v); return [x, east(x, z), z]; }, near ? 16 : 7, near ? 24 : 8, [0, 1, 0]);
    // The ribs that ride the waves of the west roof, and the seams of the east roof.
    for (let z = -35; z <= 46; z += near ? 10 : 20) { const xs = range(X0 - 1.2, C0, near ? 3 : 8); for (let i = 0; i < xs.length - 1; i++) k.bar('rib', [xs[i], west(xs[i], z) + .16, z], [xs[i + 1], west(xs[i + 1], z) + .16, z], .7, .2); }
    if (near) for (let z = -30; z <= 46; z += 10) { const xs = range(C1, X1 + 1.5, 4); for (let i = 0; i < xs.length - 1; i++) k.bar('rib', [xs[i], east(xs[i], z) + .13, z], [xs[i + 1], east(xs[i + 1], z) + .13, z], .22, .16); }
    // Timber soffit and white fascia along the deep eaves.
    const eaves = [[west, X0 - 1.2, C0, Z0 - .5, Z1], [east, C1, X1 + 1.5, Z0 - .5, Z1 + .8]];
    for (const [h, a, b, za, zb] of eaves) {
      k.patch('wood', (u, v) => { const x = lerp(a, b, u), z = lerp(za, zb, v); return [x, h(x, z) - .75, z]; }, near ? 10 : 4, near ? 16 : 6, [0, -1, 0]);
      for (const [z, d] of [[za, -1], [zb, 1]]) { const xs = range(a, b, near ? 2.5 : 7); for (let i = 0; i < xs.length - 1; i++) k.quad('wall', [xs[i], h(xs[i], z) - .75, z], [xs[i + 1], h(xs[i + 1], z) - .75, z], [xs[i + 1], h(xs[i + 1], z) + .02, z], [xs[i], h(xs[i], z) + .02, z], [0, 0, d]); }
      for (const [x, d] of [[a, -1], [b, 1], ...[]]) { if (x === C0 || x === C1) continue; const zz = range(za, zb, near ? 2.5 : 8); for (let i = 0; i < zz.length - 1; i++) k.quad('wall', [x, h(x, zz[i]) - .75, zz[i]], [x, h(x, zz[i + 1]) - .75, zz[i + 1]], [x, h(x, zz[i + 1]) + .02, zz[i + 1]], [x, h(x, zz[i]) + .02, zz[i]], [d, 0, 0]); }
    }
    // End walls: full-height glazing that follows the roof curve, white base, louvres.
    const zN = -37, zS = 46.5;
    for (const [z, d] of [[zN, -1], [zS, 1]]) for (const [h, a, b] of [[west, X0, C0], [east, C1, X1]]) {
      const xs = range(a, b, near ? 2.6 : 8);
      for (let i = 0; i < xs.length - 1; i++) {
        const [p, q] = [xs[i], xs[i + 1]];
        k.quad('glow', [p, -3.6, z], [q, -3.6, z], [q, h(q, z) - .7, z], [p, h(p, z) - .7, z], [0, 0, d]);
        k.quad('wall', [p, G, z], [q, G, z], [q, -3.6, z], [p, -3.6, z], [0, 0, d]);
      }
      for (const x of xs) k.bar('frame', [x, -3.6, z + d * (near ? .14 : .55)], [x, h(x, z) - .7, z + d * (near ? .14 : .55)], near ? .16 : .6, near ? .2 : .5);
      for (const y of near ? [-3.5, -.6, 2.3, 5.2, 8.1] : [-3.5, 3]) k.bar('frame', [a, y, z + d * (near ? .2 : .55)], [b, y, z + d * (near ? .2 : .55)], near ? .2 : .55, near ? .25 : .7);
      if (near) for (let i = 0; i < xs.length - 1; i += 2) { const cx = (xs[i] + xs[i + 1]) / 2; k.block('drum', [cx, -2.1, z + d * .2], [1.8, 2.5, .2]); }
    }
    // Side walls under the eaves.
    for (const [x, d] of [[X0, -1], [X1, 1]]) {
      const a = d < 0 ? [x, zS] : [x, zN], b = d < 0 ? [x, zN] : [x, zS];
      curtain(a, b, -2.8, 8.7, { pitch: 3.6, floors: [1.2, 5] });
      k.wall('wall', a, b, G, -2.8);
      for (const z of range(zN, zS, near ? 10.4 : 20.8)) k.bar('frame', [x + d * .8, G, z], [x + d * .8, 8.9, z], near ? .45 : .8, near ? .45 : .8);
    }
    // The open canyon across the hall: glazed flanks up to the parapets, low roof, struts.
    for (const [x, h, hx, face] of [[C0, west, C0, 1], [C1, east, C1, -1]]) {
      const zz = range(zN, zS, near ? 3.5 : 12);
      for (let i = 0; i < zz.length - 1; i++) {
        const [p, q] = [zz[i], zz[i + 1]];
        k.quad('glow', [x, 8.6, p], [x, 8.6, q], [x, h(hx, q) - .7, q], [x, h(hx, p) - .7, p], [face, 0, 0]);
        k.bar('wall', [x, h(hx, p) + .25, p], [x, h(hx, q) + .25, q], .7, .8);
      }
      for (const z of range(zN, zS, near ? 4.4 : 17.4)) k.bar('frame', [x + face * (near ? .15 : .55), 8.6, z], [x + face * (near ? .15 : .55), h(hx, z) - .6, z], near ? .18 : .6, near ? .18 : .6);
    }
    k.flat('deck', [[C0, zN], [C1, zN], [C1, zS], [C0, zS]], 8.6);
    for (const z of range(-30, 40, near ? 8.75 : 17.5)) {
      const y = Math.min(west(C0, z), east(C1, z)) - 2.4;
      k.bar('frame', [C0, y, z], [C1, y, z], near ? .35 : .8, near ? .35 : .8);
      if (near) { k.bar('frame', [C0, 8.7, z], [(C0 + C1) / 2, y, z], .25, .25); k.bar('frame', [C1, 8.7, z], [(C0 + C1) / 2, y, z], .25, .25); }
      k.block('glass', [(C0 + C1) / 2, 8.82, z], [7.6, .2, 3.4]);
    }
    // Canyon mouths: the glazed gap down to the ground and the timber portal frame.
    for (const [z, d] of [[zN, -1], [zS, 1]]) {
      k.quad('glass', [C0, G, z - d * 1.5], [C1, G, z - d * 1.5], [C1, 12, z - d * 1.5], [C0, 12, z - d * 1.5], [0, 0, d]);
      for (const x of range(C0, C1, near ? 2.2 : 5.5)) k.bar('frame', [x, G, z - d * 1.3], [x, 12, z - d * 1.3], near ? .2 : .6, near ? .2 : .5);
      for (const x of [C0 + .5, C1 - .5]) k.bar('wood', [x, G, z + d * .9], [x, 14, z + d * .9], 1.1, 1.1, true);
      k.bar('wood', [C0, 14, z + d * .9], [C1, 14, z + d * .9], 1.2, 1.2, true);
    }
    // Arrivals doors and their flat canopy on the side that faces the departures road.
    k.block('wall', [-81.6, 1.25, 16], [3, .45, 34], { skip: '' });
    for (const z of near ? [1, 11, 21, 31] : [1, 31]) k.column('frame', -80.6, z, near ? .22 : .5, G, 1.05, { seg: 6 });
  });

  // ================= control tower =================
  k.within({ x: 184.6, z: 10.1 }, () => {
    k.within({ r: 25.7 * Math.PI / 180 }, () => {
      k.walls('wall', rect(5.8, 5.8), -3, 17.4, (i, L) => [3, 7, 11, 14.5].map((y) => ({ u: L / 2, w: 1.1, y0: y, y1: y + 1.8, depth: .25, glass: 'glass' })));
      for (const [dx, dz] of [[-2.9, -2.9], [2.9, -2.9], [2.9, 2.9], [-2.9, 2.9]]) k.bar('wall', [dx, -3, dz], [dx, 17.4, dz], .8, .8);
      const oct = (r) => circle(r, 8, 0, 0, Math.PI / 8);
      k.prism('wall', oct(4.6), 17.4, 18.2, { bottom: true });
      k.prism('glow', oct(3.3), 18.2, 20.9, { top: false });
      for (const p of oct(3.4)) k.bar('frame', [p[0], 18.2, p[1]], [p[0], 20.9, p[1]], near ? .16 : .5, near ? .16 : .5);
      k.band('wall', oct(3.6), 20.9, 21.5, .35, { lid: true, solid: true });
      k.prism('drum', oct(2), 21.5, 22.3);
      // Gallery railing.
      const rail = oct(4.55);
      rail.forEach((p, i) => { const q = rail[(i + 1) % rail.length]; if (near) { k.bar('frame', [p[0], 19.2, p[1]], [q[0], 19.2, q[1]], .12, .12); k.bar('frame', [p[0], 18.2, p[1]], [p[0], 19.2, p[1]], .12, .12); } });
      k.tube('frame', [0, 22.3, 0], [0, 26.5, 0], near ? .14 : .3, near ? .06 : .25);
      if (near) { k.tube('frame', [1.2, 22.3, 1], [1.2, 24.5, 1], .07); k.tube('frame', [-1.3, 22.3, -.8], [-1.3, 23.8, -.8], .07); }
    });
  });
  return k.finish();
}
