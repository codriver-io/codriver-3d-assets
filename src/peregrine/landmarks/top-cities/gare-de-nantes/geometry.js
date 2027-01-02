// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from './gare-de-nantes-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u towards east-north-east along the two buildings, v towards the south along the mezzanine.
const M0 = -71.4, M1 = 89, W = -26.4, E = -2.5, MID = -14.45;
// Mapped column positions (two per bay).
const COLS = [-62.5, -40.4, -20.7, -0.3, 16, 29.2, 47.1, 61.6, 81.4];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { shop: 'glass', orange: 'moss' } }), { near } = k;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((x) => x / l); };
  /** Tapered round limb between two points. */
  const limb = (mat, a, b, r0, r1, n = 5) => { const d = unit(sub(b, a)), s = unit(cross(d, Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), t = cross(d, s), at = (p, r, i) => { const q = i / n * Math.PI * 2; return p.map((x, j) => x + (s[j] * Math.cos(q) + t[j] * Math.sin(q)) * r); }; for (let i = 0; i < n; i++) { const m = (i + .5) / n * Math.PI * 2; k.quad(mat, at(a, r0, i), at(a, r0, i + 1), at(b, r1, i + 1), at(b, r1, i), s.map((x, j) => x * Math.cos(m) + t[j] * Math.sin(m))); } };
  /** Faces just proud of a wall running a to b (outside on the left hand); u along it. */
  const panel = (mat, a, b, u0, u1, y0, y1, by) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[0] - a[0]) / L, z = (b[1] - a[1]) / L, n = [z, 0, -x], at = (u, y) => [a[0] + x * u + z * by, y, a[1] + z * u - x * by]; k.quad(mat, at(u0, y0), at(u1, y0), at(u1, y1), at(u0, y1), n); };
  const fins = (mat, a, b, y0, y1, step, width, by) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / step); for (let i = 0; i <= n; i++) { const u = Math.min(L - width, Math.max(0, i * L / n - width / 2)); panel(mat, a, b, u, u + width, y0, y1, by); } };

  k.within({ x: -5.4, z: -.3, r: -16.3 * Math.PI / 180 }, () => {
    // ---- White trees: a trunk under the deck forking to the soffit, and branches up the glazed flanks to the roof edge.
    for (const v of COLS) for (const [u, out] of [[-23, -1], [-6.25, 1]]) {
      const foot = v < -38.4 ? 9.6 : v > 63.4 ? 6.6 : 0, fork = foot > 8 ? 9.9 : foot > 6 ? 8.3 : 7.2;
      limb('white', [u, foot, v], [u, fork, v], .62, .5, near ? 8 : 4);
      for (const [du, dv] of near ? [[out * 2.6, -2.8], [out * 2.6, 2.8], [-out * 2.6, -2.8], [-out * 2.6, 2.8]] : [[out * 2.6, -2.8], [out * 2.6, 2.8]]) limb('white', [u, fork - .2, v], [u + du * (foot > 8 ? .6 : 1), 10.95, v + dv * (foot > 8 ? .6 : 1)], .42, .24, near ? 5 : 3);
      const x = out < 0 ? W - .55 : E + .55, top = [x + out * .15, 17.5];
      limb('white', [x, 12, v], [x, 13.9, v], .46, .36, near ? 6 : 4);
      for (const dv of [-4.6, -1.7, 1.7, 4.6]) { const mid = [x + out * .1, 15.8, v + dv * .5]; if (near) { limb('white', [x, 13.7, v], mid, .3, .2); limb('white', mid, [top[0], top[1], v + dv], .2, .12, 4); limb('white', mid, [top[0], top[1], v + dv * .35], .14, .09, 3); } else if (Math.abs(dv) > 2) limb('white', [x, 13.7, v], [top[0], top[1], v + dv], .36, .2, 3); }
    }
    // ---- Lift shafts from the platforms into the deck.
    for (const v of [-21, -.6, 15.7, 29]) { box('glass', -19, -16.5, v - 1.3, v + 1.3, 0, 10.8, 'bt'); if (near) for (const [u, z] of [[-19, -1.3], [-16.5, -1.3], [-19, 1.3], [-16.5, 1.3]]) box('metal', u - .25, u + .25, v + z - .25, v + z + .25, 0, 10.8, 'bt'); }

    // ---- Mezzanine: deck slab with a ledge, glazed flanks and ends.
    const deck = rect(E - W + 2.4, M1 - M0, MID, (M0 + M1) / 2);
    k.walls('concrete', deck, 10.8, 12); k.flat('concrete', deck, 10.8, false); k.flat('concrete', deck, 12);
    const faces = [[[W, M1], [W, M0]], [[E, M0], [E, M1]], [[W, M0 + .6], [E, M0 + .6]], [[E, M1 - .6], [W, M1 - .6]]];
    faces.forEach(([a, b], i) => { k.wall('glass', a, b, 12, 17.3); fins(i < 2 ? 'metal' : 'white', a, b, 12, 17.3, near ? (i < 2 ? 2.7 : 1.85) : (i < 2 ? 10.8 : 4.8), near ? .16 : .32, near ? .14 : .55); if (near) panel('metal', a, b, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), 14.55, 14.75, .24); });
    // Plinths that carry the deck on both roofs.
    box('concrete', -26, -2.9, -64.4, -39.6, 9.6, 10.8, 'bt'); k.walls('glass', rect(19, 15, MID, 73), 6.6, 10.8); if (near) for (let u = -24; u <= -5; u += 3.8) for (const [z, f] of [[65.5, -1], [80.5, 1]]) box('white', u - .15, u + .15, z + f * .2 - .15, z + f * .2 + .15, 6.6, 10.8, 'bt');

    // ---- Roof: fascia, cambered membrane.
    const R0 = M0 - .8, R1 = M1 + .6, sec = [[-27.6, 17.9], [-23.5, 18.9], [-19, 19.65], [MID, 20], [-10, 19.65], [-5.4, 18.9], [-1.3, 17.9]];
    for (let i = 0; i < sec.length - 1; i++) { const [a, ya] = sec[i], [b, yb] = sec[i + 1]; k.quad(a >= MID ? 'metal' : 'skin', [a, ya, R0], [b, yb, R0], [b, yb, R1], [a, ya, R1], [ya - yb, b - a, 0]); }
    for (let v = R0 + 5; v < R1 - 2; v += near ? 8 : 16) for (let i = 0; i < sec.length - 1; i++) { const [a, ya] = sec[i], [b, yb] = sec[i + 1], h = near ? .14 : .5, e = near ? .16 : .4; k.quad('concrete', [a, ya + h, v - e], [b, yb + h, v - e], [b, yb + h, v + e], [a, ya + h, v + e], [ya - yb, b - a, 0]); }
    // Plant and vents along the crown.
    for (let v = R0 + 9; v < R1 - 6; v += near ? 9 : 18) box('white', MID - 2.6, MID - .9, v, v + (near ? 2.6 : 5), 19.5, 20.55);
    for (const [v, f] of [[R0, -1], [R1, 1]]) k.poly('skin', sec.map(([u, y]) => [u, y, v]), [0, 0, f]);
    const eave = rect(26.3, R1 - R0, MID, (R0 + R1) / 2); k.walls('white', eave, 17.3, 17.9); k.flat('white', eave, 17.3, false); k.flat('white', eave, 17.9);
    // Perforated foliage edge: leaves and twigs reaching out from the eaves, seen from above and below.
    const leaf = (pts) => { k.poly('white', pts.map(([u, v]) => [u, 17.75, v]), [0, 1, 0]); k.poly('white', pts.map(([u, v]) => [u, 17.45, v]), [0, -1, 0]); };
    const rnd = (i) => { const s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
    /** One bay of lattice: origin on the eave, o outward, t along it. */
    const spray = (p, o, t, w, reach, i) => { const at = (a, b) => [p[0] + o[0] * a + t[0] * b, p[1] + o[1] * a + t[1] * b]; const tw = (a, b, c, d, h) => leaf([at(a, b - h), at(c, d - h * .5), at(c, d + h * .5), at(a, b + h)]);
      if (!near) { leaf([at(0, 0), at(reach * (.7 + .3 * rnd(i)), w * .5), at(0, w * .8)]); return; }
      const j = .5 + .3 * rnd(i); tw(0, w * .1, reach, w * j, .14); tw(0, w * .9, reach * .8, w * .25 * rnd(i + 1), .12); tw(reach * .45, w * .08, reach * .45, w * .95, .09); tw(reach * .82, 0, reach * .82, w, .1); tw(0, w * .55, reach * .9, w * .8, .1);
      leaf([at(.1, w * .2), at(reach * (.35 + .25 * rnd(i + 2)), w * .5), at(.1, w * .8)]); leaf([at(reach * .55, w * .55), at(reach * (.9 + .15 * rnd(i + 3)), w * (.65 + .3 * rnd(i + 4))), at(reach * .6, w)]); leaf([at(reach * .65, 0), at(reach, w * .15), at(reach * .7, w * .35)]); };
    const bay = near ? 3.2 : 8;
    for (const [x, o] of [[-27.6, -1], [-1.3, 1]]) { const n = Math.floor((R1 - R0) / bay), w = (R1 - R0) / n; for (let i = 0; i < n; i++) spray([x, R0 + i * w], [o, 0], [0, 1], w, o < 0 ? 4.8 : 3.8, i + (o > 0 ? 71 : 0)); }
    for (const [v, o] of [[R0, -1], [R1, 1]]) { const n = near ? 8 : 3, w = 26.3 / n; for (let i = 0; i < n; i++) spray([-27.6 + i * w, v], [0, o], [1, 0], w, 2.4, i + 150 + o); }

    // ---- North building (1968): shops under a long glass canopy, spandrel, one storey of tall glazing, thin fascia.
    const N = -65, B = -38.6, U0 = -34, U1 = 79.4;
    const front = (a, b, shops) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 4.7));
      k.wall('concrete', a, b, 0, 4.2, Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w: L / n - (near ? .32 : .6), y0: 0, y1: 3.8, glass: 'shop', depth: shops ? .6 : .4, mull: near ? 1 : 0, bar: .06, keepDepth: shops })));
      k.wall('metal', a, b, 4.2, 6.1); k.wall('concrete', a, b, 6.1, 9.3, [{ u: L / 2, w: L - .5, y0: 6.3, y1: 9.1, depth: .35 }]);
      fins('white', a, b, 6.3, 9.1, near ? 2.35 : 7, near ? .18 : .35, near ? .14 : .55); if (near) fins('concrete', a, b, 4.3, 6, 2.35, .08, .1); };
    front([U0, N], [U1, N], true); front([U1, B], [U0, B], false); front([U0, B], [U0, N], false);
    k.wall('concrete', [U1, -41.4], [U1, B], 0, 9.3);
    const slab = rect(U1 - U0, B - N, (U0 + U1) / 2, (N + B) / 2); k.band('white', slab, 9.3, 10, .55, { lid: false }); k.flat('roof', slab, 9.8);
    for (const [x, z, w, d, h] of [[12, -52, 9, 6, 11.2], [30, -50, 12, 8, 10.8], [47, -55, 7, 5, 11.4], [62, -49, 10, 7, 10.9], [6, -45, 5, 4, 10.9]]) box('metal', x - w / 2, x + w / 2, z - d / 2, z + d / 2, 9.8, h);
    // Canopy with its hangers.
    box('metal', U0 - .4, U1, N - 4.6, N, 4.25, 4.5, 's');
    if (near) for (let u = U0 + 1; u < U1; u += 4.7) { limb('roof', [u, 4.45, N - 4.3], [u, 6, N - .02], .07, .07, 3); box('roof', u - .08, u + .08, N - 4.5, N, 3.95, 4.25, 't'); }

    // ---- Office tower: glazed floors, mosaic north end.
    const T0 = 79.4, T1 = 94.4, TN = -85.3, TS = -41.4, H = 31.5, FH = (H - .6 - 5) / 7;
    const glazed = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.wall('concrete', a, b, 0, 5, Array.from({ length: Math.round(L / 5) }, (_, i) => ({ u: (i + .5) * L / Math.round(L / 5), w: L / Math.round(L / 5) - .8, y0: 0, y1: 4.5, glass: 'shop', depth: .8 })));
      k.wall('metal', a, b, 5, H, Array.from({ length: 7 }, (_, i) => ({ u: L / 2, w: L - .5, y0: 5.45 + i * FH, y1: 5 + (i + 1) * FH, depth: .2 })));
      fins('metal', a, b, 5.45, H - .6, near ? 2.5 : 7.5, near ? .12 : .25, near ? .14 : .55); };
    glazed([T0, TS], [T0, TN]); glazed([T1, TN], [T1, TS]); glazed([T1, TS], [T0, TS]);
    const na = [T0, TN], nb = [T1, TN];
    k.wall('concrete', na, nb, 0, 5, [{ u: 7.5, w: 13.4, y0: 0, y1: 4.5, glass: 'shop', depth: 1, mull: 3, keepDepth: true }]);
    k.wall('mosaic', na, nb, 5, H);
    // Mosaic: a climbing patch of dark green, with pale and orange flecks (stepped runs, u from the west corner).
    const rows = near ? 26 : 9, rh = (H - 6.4) / rows;
    for (let i = 0; i < rows; i++) { const y = 5.6 + i * rh, t = i / rows, c = 7.6 + 1.6 * Math.sin(t * 9.5), half = (3.2 + 2.6 * rnd(i + 300) * (1 - t * .3)) * (t > .94 ? .55 : 1); panel('moss', na, nb, c - half, c + half * (.6 + .5 * rnd(i + 340)), y, y + rh, near ? .24 : .55); }
    for (let i = 0; i < (near ? 90 : 14); i++) { const t = (i + .5) / (near ? 90 : 14), y = 5.8 + t * (H - 10), c = 7.6 + 1.6 * Math.sin((y - 5.6) / (H - 6.4) * 9.5) + (rnd(i + 400) - .5) * 6, pale = i % 3 === 0, w = pale ? (near ? 1.7 : 2.6) : (near ? .55 : 1.4); panel(pale ? 'white' : 'orange', na, nb, c, c + w, y, y + (near ? (pale ? .4 : .55) : 1), near ? .48 : 1.1); }
    const cap = rect(T1 - T0, TS - TN, (T0 + T1) / 2, (TN + TS) / 2); k.band('concrete', cap, H, H + .5, .2); k.flat('roof', cap, H + .1);
    box('roof', 83.5, 91, -68, -53, H + .1, 34.5); box('metal', 84, 90, -80, -73, H + .1, 33);
    if (near) for (let v = -81; v < -45; v += 5) box('white', 81.5, 83, v, v + 2.6, H + .1, H + .9);

    // ---- South building (1989): a long low glazed hall with concrete posts, a deep eave and white roof ribs.
    const P0 = -71.4, P1 = 61.4, F = 82.6, K = 63.4;
    const ring = [[P0, K], [P1, K], [P1, F], [P0 + 5, F], [P0 + 1.8, F - 1.6], [P0, F - 5]];
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / (near ? 7 : 14)));
      k.wall('concrete', a, b, 0, 6, Array.from({ length: n }, (_, j) => ({ u: (j + .5) * L / n, w: L / n - (near ? .7 : 1.2), y0: .35, y1: 5.6, depth: .45, mull: near ? 2 : 0 })));
      if (near) panel('white', a, b, .5, L - .5, 3.5, 3.7, .08); });
    k.band('white', ring, 6, 6.7, 1.1); k.flat('roof', ring, 6.6);
    for (let u = P0 + 4; u < P1 - 1; u += near ? 6 : 12) { if (u > -26 && u < -3.5) continue; box('skin', u, u + (near ? 3 : 6), K + 1.5, F - 1.5, 6.6, 7.4); }
  });
  return k.finish();
}
