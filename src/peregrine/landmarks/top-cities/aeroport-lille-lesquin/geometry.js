// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle } from './aeroport-lille-lesquin-parts.js';
import { SPEC, PALETTES } from './config.js';

// Main roof: one plane rising to the apron side. Measured on IGN LiDAR HD.
const plane = (x, z) => 13.7 + .08 * (z + 60);
// The raked wing at the east end.
const rake = (x) => Math.min(27.2, 11 + Math.max(0, x - 73) * .235);
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { soffit: 'roof', steel: 'mullion' } }), { near } = k;

  /** Curtain wall a to b (outside on the left), from y0 up to top(x, z). */
  function glazed(a, b, top, { y0 = 0, pitch = 4, bands = [4.6, 8.4], mat = 'glass', frame = 'mullion', lean = 0 } = {}) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), n = [dz / L, 0, -dx / L], count = Math.max(1, Math.round(L / (near ? pitch : pitch * 3)));
    const at = (t, y, d = 0) => { const p = lerp(a, b, t / L); return [p[0] + n[0] * d, y, p[1] + n[2] * d]; }, yTop = (t) => top(...lerp(a, b, t / L));
    for (let i = 0; i < count; i++) { const t0 = i * L / count, t1 = (i + 1) * L / count; k.quad(mat, at(t0, y0), at(t1, y0), at(t1, yTop(t1)), at(t0, yTop(t0)), n); }
    for (let i = 0; i <= count; i++) { const t = i * L / count; if (yTop(t) - y0 < .8) continue; const p = at(t, y0, .12), q = at(Math.min(L, Math.max(0, t + lean)), yTop(Math.min(L, Math.max(0, t + lean))) - .06, .12); k.bar(frame, p, q, near ? .2 : .5, near ? .2 : .5); }
    for (const y of near ? bands : bands.slice(0, 1)) for (let i = 0; i < count; i++) { const t0 = i * L / count, t1 = (i + 1) * L / count; if (Math.min(yTop(t0), yTop(t1)) < y + .5) continue; k.quad(frame, at(t0, y, .1), at(t1, y, .1), at(t1, y + .35, .1), at(t0, y + .35, .1), n); }
  }
  /** A roof slab over a ring with a height function: top, soffit and fascia. */
  function slab(ring, top, t = .7, mat = 'roof', edge = 'mullion') {
    const tri = (m, y, hint) => { for (let i = 1; i + 1 < ring.length; i++) k.poly(m, [ring[0], ring[i], ring[i + 1]].map(([x, z]) => [x, y(x, z), z]), hint); };
    tri(mat, top, [0, 1, 0]); tri('soffit', (x, z) => top(x, z) - t, [0, -1, 0]);
    const cx = ring.reduce((s, p) => s + p[0], 0) / ring.length, cz = ring.reduce((s, p) => s + p[1], 0) / ring.length;
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; let h = [b[1] - a[1], 0, a[0] - b[0]]; if (h[0] * ((a[0] + b[0]) / 2 - cx) + h[2] * ((a[1] + b[1]) / 2 - cz) < 0) h = h.map((v) => -v); k.quad(edge, [a[0], top(...a) - t, a[1]], [b[0], top(...b) - t, b[1]], [b[0], top(...b), b[1]], [a[0], top(...a), a[1]], h); });
  }

  // ------------------------------------------------ apron-side hall under the tilted roof
  const S = [[-70, -27], [88, -63], [90, -90], [-63, -78]];
  slab(S, plane, .9);
  const under = (x, z) => plane(x, z) - .88;
  const W = [[-64, -33], [83.5, -66.5], [85.5, -89.6], [-58.5, -78.4]];
  glazed(W[1], W[0], under, { pitch: 3.6, bands: [4.4, 8.6] });
  glazed(W[2], W[1], under, { pitch: 4.5 });
  glazed(W[0], W[3], under, { pitch: 4.5, lean: 3 });
  // leaning steel legs that carry the apron eave
  for (let i = 0; i <= (near ? 9 : 4); i++) { const t = i / (near ? 9 : 4), p = lerp([-66, -30], [86, -64], t); for (const d of [-3, 3]) k.bar('steel', [p[0], 0, p[1] - 1.2], [p[0] + d, plane(p[0] + d, p[1]) - .9, p[1] + .3], .4, .4); }

  // the valley between the two roofs, and the west wall that closes it
  slab([[-72.5, -84.6], [90.8, -95.7], [90, -89.9], [-63, -77.9]], () => 9.6, .5, 'soffit', 'mullion');
  glazed([-58.5, -78.4], [-68, -85], () => 9.1, { pitch: 3 });

  // the round rooflight
  const drum = circle(12.8, near ? 32 : 14, -4.2, -71.5);
  k.walls('mullion', drum, 11.6, 15.3, null, {}); k.flat('white', drum, 15.3);

  // ------------------------------------------------ land side: lower roof, podium, canopy
  const north = (x, z) => 11.4 - .05 * (z + 90);
  slab([[-73, -85], [-64, -104.5], [83, -107], [91, -96]], north, .6);
  // wall below the northern roof: concrete lower storeys, glazed departures floor
  glazed([-60, -103], [80, -105.2], (x, z) => north(x, z) - .58, { y0: 6.4, pitch: 3.4, bands: [9] });
  const openings = []; for (let u = 5; u < 136; u += 7) openings.push({ u, w: 4.6, y0: .5, y1: 4.8, depth: .5, glass: 'glass' });
  k.wall('concrete', [-60, -103], [80, -105.2], 0, 6.4, openings);
  glazed([-68, -85], [-60, -103], (x, z) => north(x, z) - .58, { pitch: 4, bands: [6.4] });
  glazed([80, -105.2], [86, -96], (x, z) => north(x, z) - .58, { pitch: 4 });
  k.quad('concrete', [-60, 6.4, -103], [80, 6.4, -105.2], [80, 6.4, -106.2], [-60, 6.4, -104], [0, 1, 0]);
  // departures canopy: a thin white blade on raking struts (the road below stays open to the map)
  slab([[-67, -104.6], [-69, -111.4], [81, -113.4], [84, -106.8]], () => 12.1, .45, 'roof', 'white');
  // braced bays in the concrete storey below the departures floor
  for (const x of near ? [-44, -16, 12, 40] : [-16, 40]) { const z = -103 - (x + 60) * .0157; for (const s of [1, -1]) k.bar('steel', [x - 3 * s, .3, z - .5], [x + 3 * s, 6.2, z - .5], .4, .3); k.bar('steel', [x - 3.2, 6.3, z - .5], [x + 3.2, 6.3, z - .5], .35, .3); }
  for (let x = -60; x <= 78; x += near ? 9.5 : 19) { const z = -104 - (x + 60) * .016; k.bar('steel', [x, 6.4, z - 1], [x, 11.66, z - 6], .35, .35); k.bar('steel', [x, 6.4, z - 1], [x, 11.66, z - 2], .25, .25); }

  // ------------------------------------------------ the blade that splits the two roofs, rising to the west
  const blade = (x) => 18.6 - (x + 70) * .034, bz = (x) => -82 - (x + 70) * .09;
  const xs = near ? [-70, -45, -20, 5, 30, 55, 80] : [-70, 5, 80];
  for (let i = 0; i + 1 < xs.length; i++) {
    const a = xs[i], b = xs[i + 1];
    for (const [off, hint] of [[.6, [0, 0, 1]], [-.6, [0, 0, -1]]]) k.quad('mullion', [a, 9.5, bz(a) + off], [b, 9.5, bz(b) + off], [b, blade(b), bz(b) + off], [a, blade(a), bz(a) + off], hint);
    k.quad('white', [a, blade(a), bz(a) - .6], [b, blade(b), bz(b) - .6], [b, blade(b), bz(b) + .6], [a, blade(a), bz(a) + .6], [0, 1, 0]);
  }
  for (const [x, s] of [[-70, -1], [80, 1]]) k.quad('mullion', [x, 9.5, bz(x) - .6], [x, 9.5, bz(x) + .6], [x, blade(x), bz(x) + .6], [x, blade(x), bz(x) - .6], [s, 0, 0]);
  // the pointed wing of the west end: a raked sheet flying out from the blade
  const tip = [-84, 19.2, -88], a0 = [-58, 13.2, -83.6], a1 = [-61, 12.2, -104], a2 = [-70, 18.4, -82.5];
  for (const [dy, hint] of [[0, 1], [-.5, -1]]) for (const tri of [[tip, a1, a0], [tip, a0, a2]]) k.poly('roof', tri.map(([x, y, z]) => [x, y + dy, z]), [0, hint, 0]);
  for (const [p, q] of [[tip, a1], [a1, a0], [a0, a2], [a2, tip]]) k.quad('mullion', [p[0], p[1] - .5, p[2]], [q[0], q[1] - .5, q[2]], q, p, [p[0] + q[0] + 140, 0, p[2] + q[2] + 186]);
  k.bar('steel', [-64, 0, -96], [-76, 16.5, -90], .5, .5);

  // ------------------------------------------------ the raked east wing with its louvred glass
  const E = [[78.3, -107.1], [135.9, -108.7], [146.5, -97.8], [66, -89.2]];
  const eTop = (x) => (x > 141 ? rake(141) - (x - 141) * .45 : rake(x));
  const sides = [[E[0], E[1]], [E[1], E[2]], [E[2], E[3]], [E[3], E[0]]];
  for (const [a, b] of sides) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / L, 0, -(b[0] - a[0]) / L], count = Math.max(1, Math.round(L / (near ? 6 : 16)));
    for (let i = 0; i < count; i++) {
      const p = lerp(a, b, i / count), q = lerp(a, b, (i + 1) / count), yp = eTop(p[0]) - .1, yq = eTop(q[0]) - .1;
      k.quad('glass', [p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], yq, q[1]], [p[0], yp, p[1]], n);
      // The far model runs each stripe on to the sloping roof line instead of ending it at a bay.
      if (!near) for (let y = 2.6; y < Math.max(yp, yq) - .5; y += 3.1) { const cut = Math.abs(yq - yp) < .01 ? 0 : (y + .5 - yp) / (yq - yp), u = lerp(p, q, yp - .5 < y ? cut : 0), v = lerp(p, q, yq - .5 < y ? cut : 1), o = (r, h) => [r[0] + n[0] * .18, h, r[1] + n[2] * .18]; k.quad('white', o(u, y), o(v, y), o(v, y + .45), o(u, y + .45), n); }
      if (near) for (let y = 2.6; y < Math.min(yp, yq) - .5; y += 2.15) k.quad('white', [p[0] + n[0] * .18, y, p[1] + n[2] * .18], [q[0] + n[0] * .18, y, q[1] + n[2] * .18], [q[0] + n[0] * .18, y + .45, q[1] + n[2] * .18], [p[0] + n[0] * .18, y + .45, p[1] + n[2] * .18], n);
      if (near || i) k.bar('mullion', [p[0] + n[0] * .14, 0, p[1] + n[2] * .14], [p[0] + n[0] * .14, yp, p[1] + n[2] * .14], near ? .16 : .4, near ? .16 : .4);
    }
  }
  const cuts = [66, 73, 78.3, 100, 120, 135.9, 141, 146.5];
  const zN = (x) => (x < 78.3 ? -89.2 - (x - 66) * 1.455 : x < 135.9 ? -107.1 - (x - 78.3) * .028 : -108.7 + (x - 135.9) * 1.028);
  const zS = (x) => -89.2 - (x - 66) * .107;
  for (let i = 0; i + 1 < cuts.length; i++) { const a = cuts[i], b = cuts[i + 1]; k.quad('roof', [a, eTop(a), zN(a) - .5], [b, eTop(b), zN(b) - .5], [b, eTop(b), zS(b) + .5], [a, eTop(a), zS(a) + .5], [0, 1, 0]); for (const [z, s] of [[(x) => zN(x) - .5, -1], [(x) => zS(x) + .5, 1]]) k.quad('mullion', [a, eTop(a) - .6, z(a)], [b, eTop(b) - .6, z(b)], [b, eTop(b), z(b)], [a, eTop(a), z(a)], [0, 0, s]); k.quad('soffit', [a, eTop(a) - .6, zN(a) - .5], [b, eTop(b) - .6, zN(b) - .5], [b, eTop(b) - .6, zN(b)], [a, eTop(a) - .6, zN(a)], [0, -1, 0]); k.quad('soffit', [a, eTop(a) - .6, zS(a)], [b, eTop(b) - .6, zS(b)], [b, eTop(b) - .6, zS(b) + .5], [a, eTop(a) - .6, zS(a) + .5], [0, -1, 0]); }
  for (const x of [66, 146.5]) k.quad('mullion', [x, eTop(x) - .6, zN(x) - .5], [x, eTop(x) - .6, zS(x) + .5], [x, eTop(x), zS(x) + .5], [x, eTop(x), zN(x) - .5], [x < 100 ? -1 : 1, 0, 0]);
  // small raked fins that step along the roof of the wing
  if (near) for (const x of [96, 112, 128]) k.poly('mullion', [[x, eTop(x) + .05, -100], [x + 5, eTop(x + 5) + 2, -100], [x + 5, eTop(x + 5) + .05, -100]], [0, 0, 1]), k.poly('mullion', [[x, eTop(x) + .05, -100.3], [x + 5, eTop(x + 5) + 2, -100.3], [x + 5, eTop(x + 5) + .05, -100.3]], [0, 0, -1]);

  // ------------------------------------------------ boarding walkways on the apron (no aircraft)
  const jet = (p, q) => {
    const a = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    k.within({ x: p[0], z: p[1], r: a }, () => {
      k.block('white', [L / 2, 4.9, 0], [L, 2.6, 2.6], { skip: '' });
      if (near) for (const s of [-1, 1]) for (let u = 1.5; u < L - 2.2; u += 2.6) k.quad('glass', [u, 4.7, s * 1.56], [u + 1.6, 4.7, s * 1.56], [u + 1.6, 5.7, s * 1.56], [u, 5.7, s * 1.56], [0, 0, s]);
      for (const u of [L * .25, L - 1.5]) for (const s of [-1, 1]) k.block('steel', [u, 1.8, s * .9], [.45, 3.6, .45], { skip: 'tb' });
      k.block('steel', [L - 1.5, .5, 0], [2.2, .8, 3], { skip: 'b' });
    });
  };
  for (const [p, q] of [[[-24, -30], [-6, -13]], [[-31, -19], [-41, -2]], [[63, -40], [57, -14]], [[72.5, -45], [88, -37]]]) jet(p, q);
  for (const ring of [[[-30.5, -47], [-22, -49], [-19, -24], [-27.5, -22]], [[57, -67], [65, -69], [70, -42], [62, -40]]]) {
    slab(ring, () => 7.4, 3.4, 'roof', 'white');
    for (const [x, z] of ring) k.block('steel', [x, 2, z], [.5, 4, .5], { skip: 'tb' });
  }
  return k.finish();
}
