// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, outward, offset, rect, bays } from './gare-de-lyon-part-dieu-parts.js';
import { SPEC, PALETTES } from './config.js';

// New west hall on place Béraudier, stations south from its north end: [z, roof west edge, roof east edge, glass line, roof top].
const HALL = [[-58, -44, -8, -35, 17.8], [-30, -45.5, -9, -36, 17.2], [0, -44.5, -10.6, -35.5, 16.4], [30, -40.5, -11.8, -33, 15.6], [60, -35.5, -13.2, -30.5, 14.8], [100, -30, -14.6, -27, 13.8], [130, -27, -15.2, -24.8, 13.1], [158, -23.8, -15.6, -23, 12.6]];
const at = (z, i) => { if (z <= HALL[0][0]) return HALL[0][i]; for (let k = 1; k < HALL.length; k++) if (z <= HALL[k][0]) { const a = HALL[k - 1], b = HALL[k], f = (z - a[0]) / (b[0] - a[0]); return a[i] + (b[i] - a[i]) * f; } return HALL.at(-1)[i]; };
const DECK = 6.4;
// Platform roofs (mapped ways 1434858632-7), west and east sides as [z, x].
const CANOPIES = [
  { w: [[-143, 6.1], [-89, 1], [-5, -1.9], [67, -4.5], [103, -5.5], [147, -9.4], [207, -6.4], [253, -0.7]], e: [[-143, 12], [-89, 7], [-5, 3], [67, 2], [154, -2.6], [233, 2.8], [253, 5.1]] },
  { w: [[-142, 21.9], [-87, 17.6], [-11, 14.1], [83, 9.1], [172, 9.3], [253, 15.3]], e: [[-142, 28.1], [-71, 22.6], [-12, 20], [72, 16.1], [154, 16.5], [253, 22.2]] },
  { w: [[-141, 38.6], [-88, 34.9], [-8, 31.1], [102, 26.7], [182, 27.3], [254, 32]], e: [[-141, 44.5], [-87, 41.3], [-19, 37], [104, 33], [190, 33.6], [254, 37.6]] },
  { w: [[-141, 54.9], [-77, 51.3], [-33, 49], [39, 46.4], [117, 43.4], [181, 44.1], [255, 47]], e: [[-141, 61.4], [-83, 58.5], [-5, 55.1], [77, 51.2], [180, 51.2], [255, 53.3]] },
  { w: [[-141, 71], [-80, 68.5], [-25, 65.8], [106, 61.3], [227, 62.6], [256, 63.8]], e: [[-141, 78.8], [-39, 73.8], [36, 70.2], [134, 68.5], [256, 68.1]] },
  { w: [[-140, 89], [-84, 87], [15, 82.2], [130, 78.6], [258, 78.6]], e: [[-140, 97.4], [-37, 92], [107, 87.1], [258, 86.5]] },
];
const lerp = (line, z) => { if (z <= line[0][0]) return line[0][1]; for (let k = 1; k < line.length; k++) if (z <= line[k][0]) { const a = line[k - 1], b = line[k]; return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]); } return line.at(-1)[1]; };
// East side, mapped outlines.
const VILLETTE = [[96.4, -.4], [96.2, 6.7], [93.7, 126.4], [92.6, 128.1], [92.5, 147.4], [107, 145.9], [107.7, 128.7], [116.2, 128.9], [118.1, 86], [119.7, 48.6], [111.3, 48.3], [111.8, 35.1], [120.1, 35.5], [121.3, 6.5], [126.8, 6.8], [128, -5.4], [128.2, -11.3], [106.6, -.6]];
const HALL1 = [[96.3, -72.5], [101.7, -77.5], [122.5, -76.6], [121.3, -49.6], [133, -49], [133, -11], [128.2, -11.3], [106.6, -.6], [96.4, -.4]];

export function create({ detail = 'near' } = {}) {
  const fold = { far: { timber2: 'timber', ballast: 'concrete', metal: 'white', lamp: 'white', mullion: 'ballast' } };
  const k = masonry(SPEC, PALETTES.light, detail, fold), { near } = k;

  // ——— The west hall: one white roof ribbon over a tall glass front.
  const zs = near ? [-58, -44, -30, -15, 0, 15, 30, 45, 60, 80, 100, 115, 130, 144, 158] : [-58, -30, 0, 30, 60, 100, 130, 158];
  const T = .75;
  for (let i = 0; i + 1 < zs.length; i++) {
    const a = zs[i], b = zs[i + 1], xw = (z) => at(z, 1), xe = (z) => at(z, 2), xg = (z) => at(z, 3), y = (z) => at(z, 4), so = (z) => y(z) - T;
    k.quad('roof', [xw(a), y(a), a], [xe(a), y(a), a], [xe(b), y(b), b], [xw(b), y(b), b], [0, 1, 0]);
    k.quad('white', [xw(a), so(a), a], [xw(b), so(b), b], [xw(b), y(b), b], [xw(a), y(a), a], [-1, 0, 0]);
    k.quad('white', [xe(a), so(a), a], [xe(b), so(b), b], [xe(b), y(b), b], [xe(a), y(a), a], [1, 0, 0]);
    // Timber slats of the soffit, in bands running the length of the hall.
    const bands = near ? 9 : 1;
    for (let j = 0; j < bands; j++) {
      const x = (z, f) => xw(z) + (xg(z) - xw(z)) * f;
      k.quad(j % 2 ? 'timber2' : 'timber', [x(a, j / bands), so(a), a], [x(a, (j + 1) / bands), so(a), a], [x(b, (j + 1) / bands), so(b), b], [x(b, j / bands), so(b), b], [0, -1, 0]);
    }
    k.quad('timber', [xg(a), so(a), a], [xe(a), so(a), a], [xe(b), so(b), b], [xg(b), so(b), b], [0, -1, 0]);
    k.quad('glass', [xg(a), 0, a], [xg(b), 0, b], [xg(b), so(b), b], [xg(a), so(a), a], [-1, 0, 0]);
    k.quad('glass', [xe(a) - .1, DECK, a], [xe(b) - .1, DECK, b], [xe(b) - .1, so(b), b], [xe(a) - .1, so(a), a], [1, 0, 0]);
  }
  for (const [z, s] of [[-58, -1], [158, 1]]) {
    const xg = at(z, 3), xe = at(z, 2), so = at(z, 4) - T;
    k.quad('glass', [xg, 0, z], [xe - .1, 0, z], [xe - .1, so, z], [xg, so, z], [0, 0, s]);
    k.quad('white', [at(z, 1), so, z], [xe, so, z], [xe, so + T, z], [at(z, 1), so + T, z], [0, 0, s]);
    for (let x = xg + (near ? 3 : 8); x < xe - 1; x += near ? 3.4 : 9) k.block('mullion', [x, so / 2, z + s * (near ? .34 : .5)], [near ? .18 : .45, so, near ? .16 : .02], { skip: s < 0 ? 'sbt' : 'nbt' });
  }
  // Slim dark mullions, two transoms, and the white rafters running out to the roof edge.
  for (let z = -55; z < 157; z += near ? 3.2 : 10.6) {
    const x = at(z, 3), so = at(z, 4) - T;
    if (near) k.block('mullion', [x - .13, so / 2, z], [.2, so, .16], { skip: 'ebt' });
    else k.quad('mullion', [x - .5, 0, z - .14], [x - .5, 0, z + .14], [x - .5, so, z + .14], [x - .5, so, z - .14], [-1, 0, 0]);
  }
  if (near) for (const yy of [8.6, 11.8]) for (let i = 0; i + 1 < zs.length; i++) {
    const a = zs[i], b = zs[i + 1]; if (yy > at(b, 4) - 1.6) continue;
    k.quad('mullion', [at(a, 3) - .28, yy, a], [at(b, 3) - .28, yy, b], [at(b, 3) - .28, yy + .22, b], [at(a, 3) - .28, yy + .22, a], [-1, 0, 0]);
  }
  for (let z = -50; z < 156; z += 14.5) {
    const xg = at(z, 3), xw = at(z, 1), so = at(z, 4) - T, x = xg - 1.5;
    k.column('white', x, z, .38, 0, so, { keep: false, base: .12, cap: .12, seg: 8 });
    if (near && xg - xw > 3) k.quad('white', [xw + .1, so - .14, z - .28], [xg, so - .14, z - .28], [xg, so - .14, z + .28], [xw + .1, so - .14, z + .28], [0, -1, 0]);
  }
  // Warm downlights set in the soffit.
  if (near) for (let z = -52; z < 150; z += 7.25) for (const f of [.3, .7]) {
    const xw = at(z, 1), xg = at(z, 3), x = xw + (xg - xw) * f, yy = at(z, 4) - T - .14; if (xg - xw < 3) continue;
    k.quad('lamp', [x - .2, yy, z - .2], [x + .2, yy, z - .2], [x + .2, yy, z + .2], [x - .2, yy, z + .2], [0, -1, 0]);
  }
  // Low dark canopy over the doors, and the doors under it.
  for (let z = -52; z < 46; z += 14) {
    const b = Math.min(z + 14, 46), xa = at(z, 3), xb = at(b, 3);
    for (const [yy, s] of [[4.7, 1], [4.2, -1]]) k.quad('mullion', [xa - 2.4, yy, z], [xa - .05, yy, z], [xb - .05, yy, b], [xb - 2.4, yy, b], [0, s, 0]);
    k.quad('mullion', [xa - 2.4, 4.2, z], [xb - 2.4, 4.2, b], [xb - 2.4, 4.7, b], [xa - 2.4, 4.7, z], [-1, 0, 0]);
    if (z === -52) k.quad('mullion', [xa - 2.4, 4.2, z], [xa, 4.2, z], [xa, 4.7, z], [xa - 2.4, 4.7, z], [0, 0, -1]);
    if (b === 46) k.quad('mullion', [xb - 2.4, 4.2, b], [xb, 4.2, b], [xb, 4.7, b], [xb - 2.4, 4.7, b], [0, 0, 1]);
    if (near) for (const d of [3, 9]) { const zz = z + d, x = at(zz, 3) - .16; if (zz + 3 < 46) k.quad('mullion', [x, 0, zz], [x, 0, zz + 2.6], [x - .04, 3.3, zz + 2.6], [x - .04, 3.3, zz], [-1, 0, 0]); }
  }
  // The big round clock on the glass: a white ring, twelve marks and two hands.
  {
    const cz = -6, cy = 10.6, R = 2.3, cx = at(cz, 3) - .5, n = near ? 32 : 12, p = (r, t, d = 0) => [cx - d, cy + r * Math.sin(t), cz + r * Math.cos(t)];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2; k.quad('lamp', p(R - (near ? .22 : .5), a), p(R, a), p(R, b), p(R - (near ? .22 : .5), b), [-1, 0, 0]); }
    const bar = (t, r0, r1, w, d) => { const s = [0, Math.cos(t) * w, -Math.sin(t) * w], a = p(r0, t, d), b = p(r1, t, d); k.quad('lamp', [a[0], a[1] - s[1], a[2] - s[2]], [a[0], a[1] + s[1], a[2] + s[2]], [b[0], b[1] + s[1], b[2] + s[2]], [b[0], b[1] - s[1], b[2] - s[2]], [-1, 0, 0]); };
    for (let i = 0; i < 12; i += near ? 1 : 3) bar(i / 12 * Math.PI * 2, R * .62, R * .84, near ? .1 : .2, .02);
    bar(Math.PI * .83, 0, R * .55, .16, .14); bar(Math.PI * .17, 0, R * .8, .11, .28);
    for (const s of [-1, 1]) k.block('white', [cx + .27, cy + s * R * .95, cz], [.54, .14, .14], { skip: 'w' });
  }

  // ——— Oval polished canopy north of the hall, on thin columns.
  {
    const C = [-59, -47], rx = 13.5, rz = 19, n = near ? 40 : 16, ring = (f) => outward(Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2; return [C[0] + rx * f * Math.cos(t), C[1] + rz * f * Math.sin(t)]; }));
    const lo = ring(.72), rim = ring(1);
    k.flat('white', lo, 9.4, false);
    if (near) for (let i = 0; i < 24; i++) { const t = (i + .5) / 24 * Math.PI * 2, x = C[0] + rx * .52 * Math.cos(t), z = C[1] + rz * .52 * Math.sin(t); k.quad('lamp', [x - .25, 9.15, z - .25], [x + .25, 9.15, z - .25], [x + .25, 9.15, z + .25], [x - .25, 9.15, z + .25], [0, -1, 0]); }
    k.loft('metal', lo, 9.4, rim, 10.5);
    k.walls('white', rim, 10.5, 11, null, { keep: true });
    k.flat('roof', rim, 11);
    for (let i = 0; i < (near ? 10 : 6); i++) { const t = (i + .25) / (near ? 10 : 6) * Math.PI * 2; k.column('white', C[0] + rx * .66 * Math.cos(t), C[1] + rz * .66 * Math.sin(t), .2, 0, 9.4, { keep: false, base: .08, cap: .08, seg: 6 }); }
  }
  // The opening of the cycle ramp: a balustrade round the oval, nothing below ground.
  {
    const n = near ? 48 : 20, ring = (rx, rz) => Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2; return [-82 + rx * Math.cos(t), -18 + rz * Math.sin(t)]; });
    for (const [rx, rz, h, mat] of [[15, 17.5, 1.15, 'metal'], [9.5, 11.5, .55, 'concrete']]) {
      const o = outward(ring(rx, rz)), i = outward(ring(rx - .45, rz - .45));
      k.walls(mat, o, 0, h, null, { keep: true }); k.walls(mat, [...i].reverse(), 0, h, null, { keep: true }); k.flat('white', o, h, true, [[...i].reverse()]);
    }
  }

  // ——— The viaduct: deck, rail beds, platforms and their long roofs.
  const deckW = (z) => z < -58 ? -7 : z > 158 ? -11 : at(z, 2);
  const cuts = [-150, -110, -58.01, -58, -30, 0, 30, 60, 100, 130, 158, 158.01, 172, 215, 260];
  for (let i = 0; i + 1 < cuts.length; i++) {
    const a = cuts[i], b = cuts[i + 1], E = 98;
    if (b - a < .5) continue;
    k.quad('concrete', [deckW(a), DECK, a], [E, DECK, a], [E, DECK, b], [deckW(b), DECK, b], [0, 1, 0]);
    k.quad('concrete', [deckW(a), 5.1, a], [E, 5.1, a], [E, 5.1, b], [deckW(b), 5.1, b], [0, -1, 0]);
    for (const [x, s] of [[deckW, -1], [() => E, 1]]) k.quad('concrete', [x(a), 5.1, a], [x(b), 5.1, b], [x(b), DECK + .5, b], [x(a), DECK + .5, a], [s, 0, 0]);
  }
  for (const [z, s] of [[-150, -1], [260, 1]]) k.quad('concrete', [deckW(z), 5.1, z], [98, 5.1, z], [98, DECK + .5, z], [deckW(z), DECK + .5, z], [0, 0, s]);
  // Piers and retaining walls under it; the street passes under south of the hall.
  const pier = near ? 12 : 30;
  for (let z = -146; z < 256; z += pier) {
    if (z > 150 && z < 174) continue;
    for (const [x, s] of [[97.5, 1], [deckW(z) + .9, -1]]) {
      if (s < 0 && z > -60 && z < 160) continue; // behind the new hall
      k.block('concrete', [x, 2.55, z + pier * .28], [1, 5.1, near ? pier * .55 : pier * .6], { skip: 'bt' });
    }
    k.block('concrete', [46, 2.55, z + 1], [1.6, 5.1, 1.6], { skip: 'bt' });
  }
  for (const x of [8.5, 24, 41.5, 57.5, 74, 93]) for (const s of near ? [-1.7, 1.7] : [0]) {
    const lean = (z) => x + s + 3.2 * Math.max(0, (-z) / 140) * 1.6 - 1.2;
    const run = [-148, -90, -30, 40, 150, 258];
    for (let i = 0; i + 1 < run.length; i++) { const a = run[i], b = run[i + 1], w = near ? .85 : 2.4; k.quad('ballast', [lean(a) - w, DECK + (near ? .26 : .56), a], [lean(a) + w, DECK + (near ? .26 : .56), a], [lean(b) + w, DECK + (near ? .26 : .56), b], [lean(b) - w, DECK + (near ? .26 : .56), b], [0, 1, 0]); }
  }
  CANOPIES.forEach((c, n) => {
    const z0 = c.w[0][0], z1 = c.w.at(-1)[0], step = (z1 - z0) / (near ? 16 : 5), y = 10.3 + (n === 5 ? .3 : 0);
    const xw = (z) => lerp(c.w, z), xe = (z) => lerp(c.e, z), mid = (z) => (xw(z) + xe(z)) / 2;
    for (let i = 0; i < (near ? 16 : 5); i++) {
      const a = z0 + i * step, b = a + step, q = (mat, f, yy, hint) => k.quad(mat, f(a, 0, yy), f(a, 1, yy), f(b, 1, yy), f(b, 0, yy), hint);
      // Platform.
      const pf = (z, side, yy) => [side ? xe(z) + .8 : xw(z) - .8, yy, z];
      q('concrete', pf, 7.25, [0, 1, 0]);
      for (const side of [0, 1]) k.quad('concrete', pf(a, side, DECK), pf(b, side, DECK), pf(b, side, 7.25), pf(a, side, 7.25), [side ? 1 : -1, 0, 0]);
      // Roof: thin white slab, a raised spine of rooflights.
      const rf = (z, side, yy) => [side ? xe(z) : xw(z), yy, z];
      q('roof', rf, y + .4, [0, 1, 0]); q('white', rf, y, [0, -1, 0]);
      for (const side of [0, 1]) k.quad('white', rf(a, side, y), rf(b, side, y), rf(b, side, y + .4), rf(a, side, y + .4), [side ? 1 : -1, 0, 0]);
      const sp = (z, side, yy) => [mid(z) + (side ? 1.1 : -1.1), yy, z];
      q(near ? 'white' : 'white', sp, y + (near ? .75 : .9), [0, 1, 0]);
      for (const side of [0, 1]) k.quad('metal', sp(a, side, y + .4), sp(b, side, y + .4), sp(b, side, y + (near ? .75 : .9)), sp(a, side, y + (near ? .75 : .9)), [side ? 1 : -1, 0, 0]);
    }
    for (const [z, s] of [[z0, -1], [z1, 1]]) {
      k.quad('white', [xw(z), y, z], [xe(z), y, z], [xe(z), y + .4, z], [xw(z), y + .4, z], [0, 0, s]);
      k.quad('concrete', [xw(z) - .8, DECK, z], [xe(z) + .8, DECK, z], [xe(z) + .8, 7.25, z], [xw(z) - .8, 7.25, z], [0, 0, s]);
      k.quad('metal', [mid(z) - 1.1, y + .4, z], [mid(z) + 1.1, y + .4, z], [mid(z) + 1.1, y + (near ? .75 : .9), z], [mid(z) - 1.1, y + (near ? .75 : .9), z], [0, 0, s]);
    }
    for (let z = z0 + 4; z < z1 - 2; z += near ? 13 : 44) k.block('metal', [mid(z), (7.25 + y) / 2, z], [near ? .35 : .9, y - 7.25, near ? .35 : .9], { skip: 'bt' });
  });

  // ——— Galerie Villette: long low hall with a white roof.
  {
    const ring = outward(VILLETTE);
    k.walls('glass', ring, 0, 3.6, null, { keep: true });
    k.walls('white', ring, 3.6, 4.5, null, { keep: true });
    k.flat('roof', ring, 4.5);
    for (let z = 14; z < 142; z += near ? 9 : 22) k.block('white', [103, 4.8, z], [near ? 9 : 10, .6, near ? 3.4 : 8], { skip: 'b', cap: 'metal' });
    if (near) ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), n = Math.floor(L / 4); for (let j = 1; j < n; j++) k.block('white', [p[0] + dx * j / n + dz / L * .25, 1.8, p[1] + dz * j / n - dx / L * .25], [.2, 3.6, .2], { skip: 'bt', r: Math.atan2(dz, dx) }); });
  }

  // ——— Hall 1 (1983): low base, the square glazed-grid roof, the north block and the east front.
  {
    const base = outward(HALL1);
    k.walls('glass', base, 0, 3.8, null, { keep: true }); k.walls('white', base, 3.8, 5, null, { keep: true }); k.flat('roof', base, 5);
    const sq = rect(27, 38, 117.5, -29.5);
    k.walls('glass', sq, 5, 6.6, null, { keep: true }); k.walls('white', sq, 6.6, 7.4, null, { keep: true }); k.flat('metal', sq, 7.4);
    const nx = near ? 6 : 3, nz = near ? 8 : 4;
    for (let i = 0; i <= nx; i++) k.block('white', [104 + i * 27 / nx + (i === 0 ? .4 : i === nx ? -.4 : 0), 7.7, -29.5], [near ? .55 : 1.2, .6, 38], { skip: 'b' });
    for (let i = 0; i <= nz; i++) for (let j = 0; j < nx; j++) {
      const inset = (near ? .3 : .6), z = -48.5 + i * 38 / nz + (i === 0 ? .4 : i === nz ? -.4 : 0);
      k.block('white', [104 + (j + .5) * 27 / nx, near ? 7.52 : 7.65, z], [27 / nx - inset * 2, near ? .25 : .5, near ? .5 : 1.2], { skip: 'bwe' });
    }
    // Corner masts of the 1983 roof frame.
    for (const x of [103.4, 131.6]) for (const z of [-49.1, -9.9]) k.block('white', [x, 6.9, z], [.8, 3.8, .8], { skip: 'b' });
    const north = rect(20, 24, 111.5, -64);
    k.walls('white', north, 5, 8.8, (i, L) => bays(Math.round(L / (near ? 3.4 : 7)), 0, L, { w: near ? 2.2 : 4.6, y0: 6, y1: 7.8, depth: .25 }), { keep: true });
    k.flat('roof', north, 8.8);
    for (const [x, z, w, d] of [[108, -68, 6, 4], [116, -60, 4, 7], [107, -57, 4, 4]]) k.block('metal', [x, 9.4, z], [w, 1.2, d]);
    const east = rect(14.5, 40, 140.25, -32);
    const rows = (i, L) => [1.2, 4.7, 8.2, 11.7, 15.2].flatMap((y) => bays(Math.max(1, Math.round(L / (near ? 3.3 : 8))), .8, L - .8, { w: near ? 2 : 5, y0: y, y1: y + 2, depth: .25 }));
    k.walls('brick', east, 0, 18.2, rows, { keep: true });
    k.band('white', east, 18.2, 18.9, .15, { lid: true });
    for (const z of [-42, -26]) k.block('metal', [140, 19.4, z], [7, 1, 6]);
  }
  return k.finish();
}
