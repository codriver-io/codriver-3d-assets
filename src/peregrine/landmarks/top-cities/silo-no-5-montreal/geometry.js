// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, outward } from './silo-no-5-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

// Everything stands on one long axis, turned 4.7 degrees from north: lx across (west to east), lz along (north to south).
const TURN = .0813;

/** A run of round bins along x = `x`, from z0 to z1; `side` is the way they bulge. */
function lobes(x, z0, z1, n, bulge, side, seg) {
  const out = [], step = (z1 - z0) / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const t = j / seg; out.push([x + side * bulge * Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)), z0 + (i + (1 - Math.cos(t * Math.PI)) / 2) * step]); }
  out.push([x, z1]);
  return out;
}
/** A fixed, uneven number in 0..1 for the rust pattern. */
const rnd = (i, j) => { const v = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return v - Math.floor(v); };
const box = (x0, x1, z0, z1) => outward([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { brown: 'rust', pale: 'concrete' } }), { near } = k;
  const solid = (mat, x0, x1, y0, y1, z0, z1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  const west = (mat, x, z0, z1, y0, y1, nu, nv, o) => k.grid(mat, [x, z1], [x, z0], y0, y1, nu, nv, o);
  const east = (mat, x, z0, z1, y0, y1, nu, nv, o) => k.grid(mat, [x, z0], [x, z1], y0, y1, nu, nv, o);
  const north = (mat, z, x0, x1, y0, y1, nu, nv, o) => k.grid(mat, [x0, z], [x1, z], y0, y1, nu, nv, o);
  const south = (mat, z, x0, x1, y0, y1, nu, nv, o) => k.grid(mat, [x1, z], [x0, z], y0, y1, nu, nv, o);
  const by = near ? .15 : .35;
  /** Rust running down a sheeted wall, one streak or none per bay; `face` is west, east or south, `p` its plane. */
  const streaks = (face, p, a0, a1, y0, y1, n, share, key, mats = ['rust', 'brown'], thin = 1) => { const w = (a1 - a0) / n; for (let i = 0; i < n; i++) { const v = rnd(i + 1, key); if (v > share) continue; const h = (y1 - y0) * (.25 + .7 * rnd(i + 3, key + 1)), t = y1 - (y1 - y0 - h) * rnd(i + 5, key + 2), l = a0 + i * w + w * .06, f = w * (.35 + .53 * rnd(i + 7, key + 3)) * thin; face(mats[rnd(i, key + 4) > .7 ? 1 : 0], p, l, l + f, t - h, t, 1, 1, { fu: 1, fv: 1, by: near ? .22 : .65 }); } };

  /** Dust collector: a rusty cone on legs, with its bent duct. */
  function cyclone(x, y, z, duct = 0) {
    k.lathe('rust', x, z, [[.2, y], [1.15, y + 2.6], [1.15, y + 3.9], [.55, y + 4.5], [0, y + 4.5]], near ? 8 : 4, { crisp: true });
    if (!near) return;
    for (const s of [-1, 1]) k.beam('steel', [x + s * .9, y - .1, z], [x + s * .9, y + 3, z], .16);
    if (duct) { k.beam('rust', [x, y + 4.4, z], [x, y + 4.9, z + duct * 1.6], .55); k.beam('rust', [x, y + 4.9, z + duct * 1.6], [x, y + .1, z + duct * 5.4], .55); }
  }
  /** Trestle across a gallery: two posts, a head beam and crossed bracing. */
  function trestle(x0, x1, z, y, tiers = 1) {
    for (const x of [x0, x1]) k.beam('steel', [x, 0, z], [x, y, z], near ? .45 : .7);
    if (near) for (let i = 0; i < tiers; i++) { const a = y * i / tiers + .4, c = y * (i + 1) / tiers - .3; k.beam('steel', [x0, a, z], [x1, c, z], .2); k.beam('steel', [x1, a, z - .25], [x0, c, z - .25], .2); k.beam('steel', [x0, c, z], [x1, c, z], .3); }
  }

  k.within({ r: TURN }, () => {
    // --- concrete elevator of 1958: fluted bins under a two-storey conveyor gallery ---------------------------------
    const W = 11.65, E = 26.2, N = -223.6, S = -63, top = 41, sill = 34.9, seg = near ? 5 : 3, n = 41, plain = S - 16, R = 3.4;
    const arc = near ? 5 : 2, nose = Array.from({ length: arc + 1 }, (_, i) => Math.PI / 2 * i / arc);
    const westNose = nose.map((t) => [W + R - R * Math.cos(t), N + R - R * Math.sin(t)]), eastNose = [...nose].reverse().map((t) => [E - R + R * Math.cos(t), N + R - R * Math.sin(t)]);
    const bins = outward([[W + .1, S], [W + .1, plain], ...lobes(W + 1.25, N + 9, plain, n, 1.15, -1, seg).reverse(), [W + .1, N + 9], ...westNose.map(([x, z]) => [x + .1, z + .1]), ...eastNose.map(([x, z]) => [x - .1, z + .1]), [E - .1, N + 9], ...lobes(E - 1.25, N + 9, plain, n, 1.15, 1, seg), [E - .1, plain], [E - .1, S]]);
    k.walls('concrete', bins, 0, sill, null);
    const hall = outward([...westNose, ...eastNose, [E, S], [W, S]]);
    k.prism('pale', hall, sill, top, { cap: 'roof', bottom: true });
    if (near) k.band('concrete', hall, 40.4, top, .18);
    for (const [y0, y1] of [[35.6, 37.3], [38.4, 40.1]]) { const c = near ? 42 : 14; west('glass', W, N + 6, S - 1, y0, y1, c, 1, { fu: .84, fv: 1, by }); east('glass', E, N + 6, S - 1, y0, y1, c, 1, { fu: .84, fv: 1, by }); }
    for (const z of [-187, -157, -121, -79]) for (const x of [W + .25, E - .25]) solid('concrete', x - .4, x + .4, 0, sill, z - .8, z + .8, 'bt');
    for (const [z, d] of [[-206, -1], [-203, 1], [-141, 1], [-138.4, 1], [-91, 1], [-88.4, 1]]) cyclone(19, top, z, d);
    for (let i = 0; i < 5; i++) cyclone(15.4, top + .1, -77 + i * 2.7);
    k.lathe('sheet', 28.8, -218.6, [[2.05, 6.5], [2.05, 27], [1.2, 28.2], [0, 28.2]], near ? 14 : 6, { crisp: true }); k.flat('sheet', box(27, 30.6, -220.4, -216.8), 6.5, false);
    if (near) {
      for (const y of [11, 15.5, 20, 24.5]) k.lathe('steel', 28.8, -218.6, [[2.05, y], [2.2, y], [2.2, y + .35], [2.05, y + .35]], 14, { crisp: true });
      for (const x of [27.3, 30.3]) for (const z of [-220.1, -217.1]) k.beam('steel', [x, 0, z], [x, 6.5, z], .35);
      // the zigzag stair hung on the rounded north end
      for (let i = 0; i < 8; i++) { const y = 4 + i * 4.4, a = i % 2 ? 21 : 16.4, c = i % 2 ? 16.4 : 21; solid('steel', Math.min(a, c) - 1, Math.max(a, c) + 1, y, y + .18, N - 1.5, N, 's'); if (i < 7) k.beam('steel', [a, y + .1, N - .8], [c, y + 4.4, N - .8], .22); }
      for (const x of [15.4, 22]) k.beam('steel', [x, 0, N - 1.45], [x, 35.6, N - 1.45], .22);
      north('glass', N, 16, 22, 37.6, 39.6, 2, 1, { fu: .8, fv: 1, by });
    }

    // head house
    const HW = W, HE = 28.6, HN = -63, HS = -39.6, H = 66;
    k.walls('concrete', box(HW, HE, HN, HS), 0, H, null); k.flat('roof', box(HW, HE, HN, HS), H - .8); k.walls('concrete', [...box(HW + .4, HE - .4, HN + .4, HS - .4)].reverse(), H - .8, H, null, { keep: true }); k.flat('concrete', box(HW, HE, HN, HS), H, true, [[...box(HW + .4, HE - .4, HN + .4, HS - .4)].reverse()]);
    solid('concrete', 22.6, 28, H - .8, 70, HS - 6.4, HS - .6); if (near) { south('glass', HS - .6, 22.6, 28, 67, 69, 2, 1, { fu: .5, fv: 1, by }); west('glass', 22.6, HS - 6.4, HS - .6, 67, 69, 2, 1, { fu: .5, fv: 1, by }); }
    for (const [y0, y1, m] of [[36.6, 39.2, 4], [43.4, 46.6, 4], [50.6, 53.8, 4], [57, 59, 4], [63, 64.6, 5]]) {
      west('glass', HW, HN + .8, HS - 5, y0, y1, near ? m : 2, 1, { fu: .84, fv: 1, by }); east('glass', HE, HN + .8, HS - 1.5, y0, y1, near ? 5 : 2, 1, { fu: .8, fv: 1, by });
      if (y0 > 42) north('glass', HN, HW + 1, HE - 1, y0, y1, 3, 1, { fu: .72, fv: 1, by });
    }
    west('glass', HW, HS - 3.6, HS - .8, 13, 65, 1, near ? 13 : 7, { fu: .7, fv: .5, by }); south('glass', HS, HW + 1.2, HE - 5, 13, 65, 3, near ? 13 : 6, { fu: .5, fv: .5, by });
    if (near) { for (const z of [HN + 2, HN + 9, HN + 16]) k.beam('rust', [HW + 1.6, H - .8, z], [HW + 1.6, H + 1.6, z], .3); k.beam('rust', [HW + 1.6, H + 1.6, HN + 1.4], [HW + 1.6, H + 1.6, HN + 16.6], .4); k.beam('rust', [HW + 1.6, H + 1.6, HN + 2], [HE - 2, H + 1.6, HN + 2], .4); }

    // --- between the two: white cabin on legs, high gallery and lift frame --------------------------------------------
    solid('sheet', 11.6, 23.4, 12.6, 23.8, -36.6, -28.4, ''); west('glass', 11.6, -36.6, -28.4, 14, 23, 3, 2, { fu: .3, fv: .4, by }); north('glass', -36.6, 11.6, 23.4, 14, 23, 4, 2, { fu: .3, fv: .4, by });
    for (const x of [12.2, 17.5, 22.8]) for (const z of [-36, -29]) k.beam('steel', [x, 0, z], [x, 12.6, z], near ? .4 : .6);
    solid('sheet', 22.4, 26.1, 36.4, 40.6, HS, -27, 'ns');
    for (const x of [27.2, 30.6]) for (const z of [-38.2, -34.2]) k.beam('steel', [x, 0, z], [x, 58, z], near ? .3 : .6);
    if (near) for (let i = 0; i < 13; i++) { const y = i * 4.4 + .6, a = i % 2 ? 27.2 : 30.6, c = i % 2 ? 30.6 : 27.2; for (const z of [-38.2, -34.2]) { k.beam('steel', [a, y, z], [c, y + 4.4, z], .16); k.beam('steel', [27.2, y + 4.4, z], [30.6, y + 4.4, z], .16); } solid('steel', 27.2, 30.6, y + 4.1, y + 4.25, -38.2, -34.2, ''); }

    // --- steel elevator of 1906 ---------------------------------------------------------------------------------------
    const bw = 13.1, be = 40.3, bn = -27, bs = 47.2, deck = 37.8;
    k.walls('concrete', box(bw, be, bn, bs), 0, 4.8, null); west('glass', bw, bn + 1, bs - 1, .6, 4.2, near ? 14 : 6, 1, { fu: .5, fv: .8, by });
    k.wall('sheet', [bw, bs], [bw, bn], 4.8, 30); k.wall('pale', [bw, bs], [bw, bn], 30, 38.6);
    k.wall('brown', [bw, bn], [be, bn], 4.8, deck); k.wall('brown', [be, bn], [be, bs], 4.8, deck); k.wall('rust', [be, bs], [bw, bs], 4.8, deck);
    k.flat('roof', box(bw, be, bn, bs), deck); k.wall('pale', [bw + .3, bn], [bw + .3, bs], deck, 38.6); k.flat('pale', box(bw, bw + .3, bn, bs), 38.6);
    for (const [z0, z1] of [[-25, -10], [-1, 9], [14, 33]]) west('glass', bw, z0, z1, 32, 36, Math.round((z1 - z0) / 4.6), 1, { fu: .72, fv: 1, by });
    if (near) {
      for (let i = 0; i < 34; i++) { const z = bn + 1.1 + i * 2.18; k.block('pale', [bw - .12, 17.4, z], [.24, 25.2, .16], { skip: 'ebt' }); }
      for (let j = 0; j < 9; j++) k.block('steel', [bw - .17, 6.4 + j * 2.75, (bn + bs) / 2], [.34, .18, bs - bn], { skip: 'e' });
      // rust running down the sheeting between the ribs: thick by the pipes and in the middle, thin at the north end
      for (let i = 0; i < 33; i++) { const z = bn + 1.25 + i * 2.18; [.75, .5].forEach((share, j) => streaks(west, bw, z, z + 1.88, 5, 29.6, 2, i < 7 ? share * .25 : share * .9, i * 2 + j, ['brown', 'steel'], .7)); }
      streaks(south, bs, bw + 1, be - 1, 6, 37, 14, .97, 70, ['sheet', 'brown']);
      for (let i = 0; i < 9; i++) east('sheet', be, bn + 4 + i * 8, bn + 8 + i * 8, 7 + (i * 5) % 11, 15 + (i * 7) % 17, 1, 1, { fu: .8, fv: .8, by });
    } else streaks(west, bw, bn + 14, bs - 1, 5, 29.6, 18, .8, 3, ['brown', 'steel'], .6);
    // upper house, rust red, with ledges, small windows and roof ventilators
    const ue = 34.6, uw = 21.2, us = 36.4;
    k.wall('sheet', [uw, us], [uw, bn], deck, 55.4); { const rows = near ? [38, 41.6, 45.2, 48.8, 52.4, 55.2] : [38, 45, 50, 55.2]; // rust lies in bands: every course is grey under its ledge and rusted along its foot
      const n = near ? 12 : 5, w = (us - bn) / n; for (let j = 0; j + 1 < rows.length; j++) for (let i = 0; i < n; i++) { if (rnd(i + 1, 90 + j) > .92) continue; const h = (rows[j + 1] - rows[j]) * (.26 + .34 * rnd(i + 2, 95 + j)); west(rnd(i, 99 + j) > .6 ? 'brown' : 'rust', uw, bn + i * w, bn + (i + 1) * w, rows[j] + .35, rows[j] + .35 + h, 1, 1, { fu: 1, fv: 1, by: near ? .22 : .65 }); } }
    k.wall('brown', [uw, bn], [ue, bn], deck, 55.4, [], { top: [[ue - uw, 55.4], [(ue - uw) / 2, 57], [0, 55.4]] }); k.wall('brown', [ue, bn], [ue, bs], deck, 55.4); k.wall('brown', [ue, bs], [29, bs], deck, 55.4);
    k.wall('brown', [29, us], [29, bs], 55.4, 57.8);
    k.quad('roof', [uw, 55.4, bn], [(uw + ue) / 2, 57, bn], [(uw + ue) / 2, 57, us], [uw, 55.4, us], [-1, 3, 0]); k.quad('roof', [ue, 55.4, bn], [(uw + ue) / 2, 57, bn], [(uw + ue) / 2, 57, us], [ue, 55.4, us], [1, 3, 0]); k.flat('roof', box(29, ue, us, bs), 55.4); k.poly('brown', [[(uw + ue) / 2, 57, us], [ue, 55.4, us], [29, 55.4, us]], [0, 0, 1]);
    for (const y of near ? [41.6, 45.2, 48.8, 52.4] : [45, 50]) { solid(near ? 'brown' : 'roof', uw - .45, uw, y, y + .3, bn, us, 'es'); solid(near ? 'rust' : 'roof', ue, ue + .3, y, y + .3, bn, bs, 'w'); }
    west('glass', uw, bn + 1, us, 38.6, 54.6, near ? 14 : 5, near ? 4 : 2, { fu: .2, fv: .34, by: near ? .42 : 1, skip: (i, j) => (i + j) % 3 === 1 }); east('glass', ue, bn + 1, bs - 1, 39, 54.6, near ? 12 : 5, near ? 4 : 2, { fu: .24, fv: .34, by });
    for (let i = 0; i < 10; i++) { const z = bn + 3.6 + i * 6, x = (uw + ue) / 2 + (i % 2 ? 2.6 : -2.6); solid('steel', x - .8, x + .8, 56, 58.2, z - .8, z + .8); k.spire('brown', box(x - 1.15, x + 1.15, z - 1.15, z + 1.15), 58.2, 59.1); k.flat('brown', box(x - 1.15, x + 1.15, z - 1.15, z + 1.15), 58.2, false); }
    // white stair tower at the south end
    k.wall('sheet', [bw, bs], [bw, us], 38.6, 57.8); k.wall('sheet', [bw, us], [29, us], deck, 57.8); k.wall('rust', [29, bs], [bw, bs], deck, 57.8); k.flat('roof', box(bw, 29, us, bs), 57.8);
    west('glass', bw, us + .6, bs - .6, 32, 56.8, 2, near ? 8 : 4, { fu: .28, fv: .5, by }); south('glass', bs, bw + 2, 27, 40, 56.8, 3, near ? 5 : 3, { fu: .24, fv: .42, by: near ? .42 : 1.3 }); streaks(south, bs, bw + .6, 28.6, 38.4, 57.2, near ? 9 : 5, .95, 240, ['sheet', 'brown']); west('rust', bw, us + 1, us + 6, 49.6, 51.4, 1, 1, { by: near ? .3 : .75 });
    for (const [x, z] of [[17, 39.4], [25, 44]]) { solid('steel', x - 1, x + 1, 57.8, 59.2, z - 1, z + 1); k.spire('brown', box(x - 1.4, x + 1.4, z - 1.4, z + 1.4), 59.2, 60.2); k.flat('brown', box(x - 1.4, x + 1.4, z - 1.4, z + 1.4), 59.2, false); }
    // dust collectors, sheds and downpipes on the west ledge
    for (const z of [-24, -17.6, -15, -12.4, -9.8, 18.2, 20.9, 23.6, 26.3, 29]) { cyclone(17.4, 40.6, z); if (near) solid('steel', 15.8, 19, 40.3, 40.6, z - 1.3, z + 1.3, ''); }
    solid('sheet', 14.4, 20.4, 40.4, 45.6, -6, 6, ''); west('glass', 14.4, -6, 6, 41.4, 44.6, 4, 1, { fu: .6, fv: 1, by }); solid('brown', 15, 21.2, deck, 43.4, 8.4, 13.6, 'be'); if (near) for (const z of [-5.5, 5.5]) for (const x of [15, 19.8]) k.beam('steel', [x, deck, z], [x, 40.4, z], .3);
    for (const [z, bend] of [[-15.6, 0], [-13.4, 0], [18.5, 3], [22, 3.4], [25.4, 4], [28, 4.6], [30.6, 5]]) { const x = bw - .62, low = z < -14 ? 'rust' : 'sheet'; k.beam('rust', [x, 30, z], [x, 40.4, z], .62, .62, { caps: true }); k.beam(low, [x, 8.8, z], [x, 30, z], .62, .62, { caps: true }); k.beam(low, [x, 9.05, z], [x, 2.4, z - bend], .6, .6, { caps: true }); }
    if (near) { solid('roof', 9.4, bw, 4.3, 4.6, -3, 15, ''); for (let i = 0; i < 4; i++) k.beam('steel', [9.7, 0, -2.6 + i * 5.7], [9.7, 4.3, -2.6 + i * 5.7], .25); }
    solid('brown', be, 45.6, 0, 7, -22, 14, 'bw'); solid('brown', be, 43.6, 7, 11.4, -22, -4, 'bw');

    // --- gallery to the annex, low block and annex of 1913–1914 --------------------------------------------------------
    solid('rust', 13.7, 20.5, 28.4, 33, bs, 82, 'ns'); west('glass', 13.7, bs, 82, 30, 32, near ? 9 : 4, 1, { fu: .3, fv: 1, by }); trestle(14.4, 19.8, 62, 28.4, 3); trestle(14.4, 19.8, 72, 28.4, 3);
    solid('concrete', -11.6, 13.4, 0, 10.4, 61.6, 81); west('glass', -11.6, 61.6, 81, 2, 9, 4, 2, { fu: .5, fv: .5, by }); north('glass', 61.6, -11.6, 13.4, 2, 9, 5, 2, { fu: .5, fv: .5, by });
    // its south end, towards rue Mill: four more bins, with the tower standing beside them on an open trestle
    const s2 = near ? 8 : 4, aw = -9.6, a0 = 82, a1 = 169.6, ac = 167.2, lobesX = (x0, x1, z, n2, bulge, sg) => lobes(z, x0, x1, n2, bulge, 1, sg).slice(0, -1).map(([p, q]) => [q, p]), annex = outward([...lobes(aw, a0, a1, 11, 2.4, -1, s2).reverse(), ...lobes(24.8, a0, 98.6, 2, 2.2, 1, s2), ...lobes(31.6, 98.6, 153.6, 7, 2.6, 1, s2), [31.6, 156.7], [18, 156.7], [18, ac], ...lobesX(18, aw + .8, ac, 4, 2.4, s2), [aw + .8, ac]]);
    k.walls('concrete', annex, 0, 29.4, null); k.flat('roof', annex, 29.4);
    const loft = outward([[aw, a0 + .3], [24.8, a0 + .3], [24.8, 98.9], [31.6, 98.9], [31.6, 156.7], [18, 156.7], [18, ac - .3], [aw, ac - .3]]);
    k.prism('pale', loft, 29.4, 32.6, { top: false }); k.band('roof', loft, 32.6, 33.1, .7, { lid: true, under: true });
    west('glass', aw, a0 + 1, a1 - 1, 30.1, 32.1, near ? 33 : 11, 1, { fu: .78, fv: 1, by }); east('glass', 31.6, 99.5, 153, 30.1, 32.1, near ? 20 : 7, 1, { fu: .78, fv: 1, by }); south('glass', ac - .3, aw + 1, 17, 30.1, 32.1, near ? 9 : 4, 1, { fu: .7, fv: 1, by }); north('glass', a0 + .3, aw + 1, 13, 30.1, 32.1, near ? 7 : 3, 1, { fu: .7, fv: 1, by });
    solid('pale', 14.6, 21.6, 33.1, 37.3, 79.6, 111.4); west('glass', 14.6, 80, 111, 34.2, 36.2, near ? 9 : 4, 1, { fu: .7, fv: 1, by }); k.wall('pale', [14.6, 81.9], [14.6, 79.6], 28.4, 33.1); k.wall('pale', [14.6, 79.6], [21.6, 79.6], 28.4, 33.1); k.wall('pale', [21.6, 79.6], [21.6, 81.9], 28.4, 33.1);
    solid('sheet', -8, -3.4, 33.1, 36, 86, 92);
    for (const [z, d] of [[95, -1], [98, 0], [124, 1], [127, 0]]) cyclone(24, 33.1, z, d); for (let i = 0; i < 8; i++) cyclone(21.6, 34.2, 134 + i * 2.6);
    const tw = 18.3, te = 35.4, tn = 157, ts = a1, tf = 15.6; k.walls('rust', box(tw, te, tn, ts), tf, 48.6, null); k.flat('steel', box(tw, te, tn, ts), tf, false);
    for (const x of [tw + .5, (tw + te) / 2, te - .5]) for (const z of [tn + .5, ts - .5]) k.beam('steel', [x, 0, z], [x, tf, z], near ? .5 : .8);
    if (near) for (const z of [tn + .5, ts - .5]) for (const [x, q] of [[tw + .5, (tw + te) / 2], [(tw + te) / 2, te - .5]]) for (const y of [0, tf / 2]) { k.beam('steel', [x, y + .2, z], [q, y + tf / 2, z], .2); k.beam('steel', [q, y + .2, z - .3], [x, y + tf / 2, z - .3], .2); k.beam('steel', [x, y + tf / 2, z], [q, y + tf / 2, z], .28); }
    streaks(south, ts, tw + .3, te - .3, tf + .5, 48.2, near ? 14 : 7, .97, 40, ['sheet', 'brown']); streaks(west, tw, tn + .3, ts - .3, 33.4, 48.2, near ? 9 : 5, .85, 50, ['pale', 'sheet']); streaks(east, te, tn + .3, ts - .3, tf + .5, 48.2, near ? 9 : 5, .95, 60, ['sheet', 'brown']); k.flat('roof', box(tw, te, tn, ts), 48.6);
    west('glass', tw, tn + .4, ts - .4, 34.6, 47.6, 3, 3, { fu: .36, fv: .5, by: near ? .42 : 1.3 }); south('glass', ts, tw, te, 17, 47.6, 4, 6, { fu: .4, fv: .34, by: near ? .42 : 1.3 }); north('glass', tn, tw, te, 34.6, 47.6, 4, 3, { fu: .3, fv: .45, by }); east('glass', te, tn, ts, 22, 47.6, 3, 5, { fu: .34, fv: .36, by: near ? .42 : 1.3 });
    for (const x of [21, 24, 27]) cyclone(x, 48.6, 160);

    // --- conveyor galleries and marine towers on the quay ----------------------------------------------------------------
    const slope = (x) => 19.6 + (x - 27.5) * .152, zc0 = -36, zc1 = -30, xq = 76; // sloping gallery, head house side to quay
    k.quad('sheet', [HE + .85, slope(HE + .85) - 4.4, zc0], [xq, slope(xq) - 4.4, zc0], [xq, slope(xq), zc0], [HE + .85, slope(HE + .85), zc0], [0, 0, -1]); k.quad('sheet', [HE + .85, slope(HE + .85) - 4.4, zc1], [xq, slope(xq) - 4.4, zc1], [xq, slope(xq), zc1], [HE + .85, slope(HE + .85), zc1], [0, 0, 1]);
    k.quad('roof', [HE + .85, slope(HE + .85), zc0], [xq, slope(xq), zc0], [xq, slope(xq), zc1], [HE + .85, slope(HE + .85), zc1], [0, 1, 0]); k.quad('steel', [HE + .85, slope(HE + .85) - 4.4, zc0], [xq, slope(xq) - 4.4, zc0], [xq, slope(xq) - 4.4, zc1], [HE + .85, slope(HE + .85) - 4.4, zc1], [0, -1, 0]); k.quad('sheet', [xq, slope(xq) - 4.4, zc0], [xq, slope(xq), zc0], [xq, slope(xq), zc1], [xq, slope(xq) - 4.4, zc1], [1, 0, 0]); k.quad('sheet', [HE + .85, slope(HE + .85) - 4.4, zc0], [HE + .85, slope(HE + .85), zc0], [HE + .85, slope(HE + .85), zc1], [HE + .85, slope(HE + .85) - 4.4, zc1], [-1, 0, 0]);
    for (const x of [42, 55, 68]) for (const z of [zc0 + .5, zc1 - .5]) k.beam('steel', [x, 0, z], [x, slope(x) - 4.4, z], near ? .45 : .7);
    const q0 = 69.2, q1 = 75.8, qs = 186; solid('sheet', q0, q1, 18.2, 22.8, zc1, qs, ''); for (const [x, s] of [[q0 - .3, -1], [q1 + .3, 1]]) for (const e of [1, -1]) k.quad('roof', [x, 22.8, zc1], [(q0 + q1) / 2, 24, zc1], [(q0 + q1) / 2, 24, qs], [x, 22.8, qs], [s * e, 2 * e, 0]); k.poly('sheet', [[q0, 22.8, qs], [q1, 22.8, qs], [(q0 + q1) / 2, 24, qs]], [0, 0, 1]);
    west('glass', q0, zc1 + 2, qs - 2, 20, 21.6, near ? 42 : 14, 1, { fu: .26, fv: 1, by }); east('glass', q1, zc1 + 2, qs - 2, 20, 21.6, near ? 42 : 14, 1, { fu: .26, fv: 1, by });
    for (let z = -22; z < qs; z += near ? 13.6 : 27.2) trestle(q0 + .5, q1 - .5, z, 18.2, 2);
    solid('sheet', te, q0, 16.6, 21.4, 165.4, 169.2, 'ew'); north('glass', 165.4, te + 1, q0 - 1, 18.4, 20.2, near ? 10 : 5, 1, { fu: .3, fv: 1, by }); south('glass', 169.2, te + 1, q0 - 1, 18.4, 20.2, near ? 10 : 5, 1, { fu: .3, fv: 1, by }); for (const x of [46, 58]) for (const z of [165.9, 168.7]) k.beam('steel', [x, 0, z], [x, 16.6, z], near ? .4 : .7);
    // the long shed north of them, gabled, on its own trestles
    const c0 = 54, c1 = 62.4, cn = -215.4, cs = -58.6, cm = (c0 + c1) / 2; solid('sheet', c0, c1, 6.4, 11, cn, cs, 'n'); k.wall('sheet', [c0, cn], [c1, cn], 6.4, 11, [], { top: [[c1 - c0, 11], [(c1 - c0) / 2, 12.6], [0, 11]] }); k.poly('sheet', [[c0, 11, cs], [c1, 11, cs], [cm, 12.6, cs]], [0, 0, 1]);
    for (const [x, s] of [[c0 - .3, -1], [c1 + .3, 1]]) for (const e of [1, -1]) k.quad('roof', [x, 11, cn - .3], [cm, 12.7, cn - .3], [cm, 12.7, cs + .3], [x, 11, cs + .3], [s * e, 3 * e, 0]); // both faces: the eaves show from the quay
    west('glass', c0, cn + 2, cs - 2, 8.6, 10, near ? 26 : 9, 1, { fu: .3, fv: 1, by }); east('glass', c1, cn + 2, cs - 2, 8.6, 10, near ? 26 : 9, 1, { fu: .3, fv: 1, by }); for (let z = cn + 1; z < cs; z += near ? 11.1 : 22.2) trestle(c0 + .5, c1 - .5, z, 6.4);
    if (near) solid('sheet', cm - .9, cm + .9, 12, 13.6, cn + 1, cn + 4); solid('sheet', HE, c0 + .1, 5.4, 9.4, -57.4, -53.6, 'ew'); north('glass', -57.4, HE + 1, c0 - 1, 7, 8.6, 7, 1, { fu: .3, fv: 1, by }); south('glass', -53.6, HE + 1, c0 - 1, 7, 8.6, 7, 1, { fu: .3, fv: 1, by }); for (const x of [38, 46]) for (const z of [-57, -54]) k.beam('steel', [x, 0, z], [x, 5.4, z], .4);
    for (const z of [-94.6, -70]) {
      solid('sheet', 63.4, 75.4, 42.4, 48.6, z - 5.6, z + 5.4, ''); west('glass', 63.4, z - 5.6, z + 5.4, 44.4, 47, 2, 1, { fu: .3, fv: 1, by }); north('glass', z - 5.6, 63.4, 75.4, 44.4, 47, 2, 1, { fu: .2, fv: 1, by }); east('glass', 75.4, z - 5.6, z + 5.4, 44.4, 47, 2, 1, { fu: .3, fv: 1, by });
      solid('sheet', 64, 68.4, 14, 42.4, z - 5, z - .4, 't'); solid('rust', 70, 73.6, 19, 27, z - 2.6, z + 2.4, ''); for (const x of [64, 74.8]) for (const s of [-5, 4.8]) k.beam('steel', [x, 0, z + s], [x, 42.4, z + s], near ? .5 : .8);
      for (let i = 0; i < (near ? 5 : 0); i++) { const a = i * 8.4 + .4, c = a + 8.2; for (const s of [-5, 4.8]) { k.beam('steel', [64, a, z + s], [74.8, c, z + s], .22); k.beam('steel', [74.8, a, z + s + .3], [64, c, z + s + .3], .22); k.beam('steel', [64, c, z + s], [74.8, c, z + s], .28); } for (const x of [64, 74.8]) { k.beam('steel', [x, a, z - 5], [x, c, z + 4.8], .22); k.beam('steel', [x, c, z - 5], [x, c, z + 4.8], .28); } if (i % 2) solid('steel', 68.4, 74.8, c - .2, c, z - 5, z + 4.8, ''); }
    }
  });
  return k.finish();
}
