// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays, offset } from './gare-montpellier-saint-roch-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X along the tracks (north-east), the 1844 front faces -Z (place Auguste-Gibert).
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
// Cross-section of the glazed hall, from deck to crown to deck.
const ARCH = [[-9.5, 6.6], [-9, 10.4], [-7.9, 13], [-6.3, 15.4], [-4.5, 17.2], [-2.9, 18.3], [-1.75, 18.9], [-.6, 18.3], [1, 17.1], [2.7, 15.3], [4.3, 13], [5.5, 10.4], [6, 6.6]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rib: 'metal', deck: 'concrete' } }), { near } = k;
  const DECK = 6.6, PAR = 7.6, F = -36;

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    /** Wall with a proud-free parapet: outer face, coping and the inner face above the deck. */
    const edge = (mat, a, c, top, open = []) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall(mat, a, c, 0, top, open); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { k.quad(mat, [0, top, 0], [L, top, 0], [L, top, .4], [0, top, .4], [0, 1, 0]); if (top > DECK) k.quad(mat, [0, DECK, .4], [L, DECK, .4], [L, top, .4], [0, top, .4], [0, 0, 1]); }); };
    const slots = (u0, u1, w, pitch, y1) => bays(Math.max(1, Math.round((u1 - u0) / pitch)), u0, u1, { w, y0: 0, y1, depth: .7, glass: 'void' });

    // Station deck over the tracks, with the open wells between the pavilions.
    const wells = [[-76, -68], [-28.5, -22], [27, 32.5], [67, 72.5]].map(([a, b]) => box(a, b, -19.3, -11.6)).concat([[-76, -68.5], [-28.5, -22.5], [35.5, 41.5], [62, 67.5]].map(([a, b]) => box(a, b, 8.4, 19)));
    const D = [[-112, -26.3], [-26, -26.3], [-26, -33], [7.3, -33], [7.3, F], [96, F], [96, -24.3], [112, -24.3], [112, 8.3], [101, 8.3], [101, 20.8], [-112, 20.8]];
    k.flat('deck', D, DECK, true, wells.map((r) => [...r].reverse())); for (const w of wells) { k.flat('void', offset(w, .5), .3); w.forEach((p, i) => k.wall('concrete', w[(i + 1) % 4], p, 4.9, DECK)); }
    // Concrete base: closely set piers on the square side, broad track openings at both ends.
    edge('concrete', [-112, -26.3], [-71, -26.3], PAR, slots(12, 40, 1.3, 2.6, 5.5)); edge('concrete', [-59, -26.3], [-38, -26.3], PAR, slots(1, 20, 1.3, 2.6, 5.5));
    edge('concrete', [-26, -26.3], [-26, -33], PAR); edge('concrete', [-26, -33], [7.3, -33], PAR, slots(2, 32, 1.5, 3, 5.5)); edge('concrete', [7.3, -33], [7.3, F], 8);
    edge('concrete', [96, -24.3], [112, -24.3], PAR); edge('concrete', [112, -24.3], [112, 8.3], PAR, bays(4, 1, 31.6, { w: 6, y0: 0, y1: 5.4, depth: 1.2, glass: 'void' })); edge('concrete', [112, 8.3], [101, 8.3], PAR); edge('concrete', [101, 8.3], [101, 20.8], PAR);
    edge('concrete', [101, 20.8], [-112, 20.8], PAR, slots(4, 209, 3.4, 6.8, 5.2)); edge('concrete', [-112, 20.8], [-112, -26.3], PAR, bays(5, 1, 46, { w: 7, y0: 0, y1: 5.4, depth: 1.2, glass: 'void' }));
    k.wall('concrete', [-38, -26.3], [-26, -26.3], 0, PAR);
    // Projecting stair block with its glass lift, then the public stair up to the deck.
    edge('concrete', [-71, -26.3], [-71, -29.8], PAR); edge('concrete', [-71, -29.8], [-59, -29.8], PAR, bays(3, .5, 11.5, { w: 2.7, y0: 0, y1: 6, depth: 1.6, glass: 'void' })); edge('concrete', [-59, -29.8], [-59, -26.3], PAR); k.flat('deck', box(-71, -59, -29.8, -26.3), DECK);
    k.walls('glass', box(-67, -63.6, -29.4, -26.4), DECK, 10.3); k.prism('white', box(-67.3, -63.3, -29.7, -26.1), 10.3, 10.6, { bottom: true });
    const steps = near ? 20 : 5; for (let i = 0; i < steps; i++) { const x0 = -38 + 12 * i / steps, h = DECK * (i + 1) / steps; k.block('deck', [x0 + 6 / steps, h / 2, -29.2], [12 / steps, h, 5.4], { skip: 'eb' }); }
    for (const z of [-32.6, -26.4]) for (const s of [-1, 1]) k.poly('concrete', [[-38, 0, z + s * .2], [-26, 0, z + s * .2], [-26, PAR, z + s * .2], [-38, 1.1, z + s * .2]], [0, 0, s]);
    for (const z of [-32.6, -26.4]) { k.quad('concrete', [-38, 1.1, z - .2], [-26, PAR, z - .2], [-26, PAR, z + .2], [-38, 1.1, z + .2], [-.5, 1, 0]); k.quad('concrete', [-38, 0, z - .2], [-38, 1.1, z - .2], [-38, 1.1, z + .2], [-38, 0, z + .2], [-1, 0, 0]); }

    // The 1844 front: long wall, shop wings, and the Doric portico in the middle.
    const M = 51, col = 3.2, arches = Array.from({ length: 9 }, (_, i) => ({ u: M + (i - 4) * col - 7.3, w: 1.9, y0: 0, y1: 4.2, arch: true, depth: .6, glass: 'glass', side: 'stone', steps: near ? 8 : 4 }));
    edge('stone', [7.3, F], [96, F], 8, arches); k.block('trim', [51.65, 7.7, F - .3], [88.9, .6, .6], { skip: 's' }); if (near) k.block('trim', [51.65, 6.15, F - .12], [88.9, .35, .24], { skip: 's' });
    if (near) for (const o of arches) k.archivolt('trim', [7.3, F], [96, F], o.u, 4.2 - .95, .97, .32, .14, { steps: 8 });
    for (const [x0, x1] of [[7.3, 36.6], [65, 94.5]]) {
      const n = 9, L = x1 - x0, z = -39.4, doors = bays(n, .4, L - .4, { w: 1.9, y0: 0, y1: 3.8, depth: .5, glass: 'glass', side: 'trim' });
      k.wall('stone', [x0, F], [x0, z], 0, 4.9); k.wall('stone', [x0, z], [x1, z], 0, 4.9, doors); k.wall('stone', [x1, z], [x1, F], 0, 4.9); k.flat('deck', box(x0, x1, z, F), near ? 4.9 : 4.4);
      k.block('trim', [(x0 + x1) / 2, 4.75, z - .1], [L + .5, .4, .7], {}); if (near) { k.block('trim', [(x0 + x1) / 2, 4.05, z - .07], [L + .1, .22, .14], { skip: 's' }); for (let i = 0; i <= n; i++) for (const s of i === 0 ? [.45] : i === n ? [-.45] : [-.42, .42]) k.block('trim', [x0 + .4 + i * (L - .8) / n + s, 1.95, z - .08], [.5, 3.9, .18], { skip: 'sbt' }); }
    }
    for (let i = 0; i < 8; i++) k.column('trim', M + (i - 3.5) * col, -38.75, .42, 0, 5.4, { seg: 10, keep: true });
    k.block('stone', [M, 6.2, -37.75], [24, 1.6, 3.5], { skip: 's' }); k.flat('trim', box(M - 12, M + 12, -39.5, F), 5.39, false); k.block('trim', [M, 7.12, -37.9], [24.9, .4, 4.2], { skip: 's' });
    k.block('stone', [M, 7.75, -37.5], [23.4, .9, 3], { skip: 'b' });
    if (near) { k.block('trim', [M, 6.1, -39.56], [24.1, .2, .16], { skip: 's' }); for (let i = 0; i < 38; i++) k.block('trim', [M - 11.6 + i * 23.2 / 37, 6.55, -39.56], [.3, .6, .14], { skip: 'sbt' }); }
    // Clock group on the attic: stepped plinth, round-headed housing, scrolls and swags.
    k.block('trim', [M, 8.55, -37.9], [10.4, .7, 1.3], { skip: 'b' }); k.block('trim', [M, 9.15, -37.9], [4.6, .5, 1.1], { skip: 'b' });
    const head = (r, y, n) => [[-r, 9.3], ...Array.from({ length: n + 1 }, (_, i) => [-r * Math.cos(i * Math.PI / n), y + r * Math.sin(i * Math.PI / n)]), [r, 9.3]], H = head(1.15, 10.2, near ? 10 : 5);
    for (const [z, s] of [[-38.4, -1], [-37.4, 1]]) k.poly('trim', H.map(([u, y]) => [M + u, y, z]), [0, 0, s]); for (let i = 0; i < H.length - 1; i++) { const [a, b] = [H[i], H[i + 1]]; k.quad('trim', [M + a[0], a[1], -38.4], [M + b[0], b[1], -38.4], [M + b[0], b[1], -37.4], [M + a[0], a[1], -37.4], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 9.6, 0]); }
    const dial = (mat, r, z, n) => k.poly(mat, Array.from({ length: n }, (_, i) => [M + r * Math.cos(i * 2 * Math.PI / n), 10.2 + r * Math.sin(i * 2 * Math.PI / n), z]), [0, 0, -1]);
    dial('rib', .95, -38.5, near ? 20 : 10); dial('white', .76, -38.62, near ? 20 : 10); if (!near) { for (const [q, n] of [[[[-.06, -.08], [.06, -.08], [.06, .6], [-.06, .6]], 0], [[[0, -.06], [.46, -.06], [.46, .06], [0, .06]], 1]]) k.poly('void', q.map(([u, y]) => [M + u, 10.2 + y, -38.74]), [0, 0, -1]); for (const s of [-1, 1]) k.poly('trim', [[M + s * 1.1, 9.35, -38.45], [M + s * 2.9, 9.35, -38.45], [M + s * 2.1, 9.95, -38.45], [M + s * 1.1, 10.15, -38.45]], [0, 0, -1]); } if (near) { k.block('void', [M, 10.45, -38.72], [.09, .55, .06], { skip: 's' }); k.block('void', [M + .2, 10.2, -38.72], [.42, .09, .06], { skip: 's' }); }
    k.lathe('trim', M, -37.9, [[.3, 11.25], [.55, 11.6], [.4, 12], [0, 12.3]], near ? 8 : 4); if (near) for (const s of [-1, 1]) { for (const [u, y, r] of [[1.6, 9.75, .42], [2.3, 9.35, .4], [4.6, 9.25, .5], [5, 8.95, .4]]) k.lathe('trim', M + s * u, -37.95, [[0, y + r], [r * .8, y + r * .5], [r, y], [r * .8, y - r * .6], [r * .6, y - r]], 7); for (let i = 0; i < 6; i++) k.block('trim', [M + s * (1.9 + i * .5), 8.45 - .28 * Math.sin((i + .5) / 6 * Math.PI), -38.62], [.5, .24, .2], { skip: 's' }); }

    // Glazed gallery added above the front in the renovation, and the service wing to the north-east.
    const g = box(10, 96.5, -32.5, -20.5); k.walls('glass', g, DECK, 10.7); k.prism('white', box(9.2, 97, -33.3, -25), 10.7, 11, { bottom: true }); k.prism('white', box(5, 97.4, -25, -20), 11.4, 11.8, { bottom: true }); k.walls('glass', box(10, 96.5, -24.6, -20.5), 10.9, 11.4);
    for (let x = 10; x < 97; x += near ? 2.88 : 5.76) k.block('white', [x, 8.65, -32.6], [near ? .12 : .2, 4.1, .3], { skip: near ? 'sbt' : 'sbtew' }); if (near) for (const y of [7.8, 9.6]) k.block('white', [53.25, y, -32.58], [86.5, .1, .24], { skip: 's' });
    k.wall('stone', [96, F], [96, -35], 0, 8); const S = box(96, 161.5, -35, -24.3); k.walls('stone', S, 0, 7.4, (i, L) => L > 20 ? bays(18, 1, L - 1, { w: 1.9, y0: 0, y1: 3.9, depth: .5, glass: 'glass' }) : bays(2, 1, L - 1, { w: 1.8, y0: 0, y1: 3.6, depth: .5, glass: 'glass' })); k.flat('deck', S, 7.1); k.band('trim', S, 7, 7.5, .3, {}); if (near) k.band('trim', S, 4.6, 4.95, .22, {}); k.prism('white', box(114, 122, -33.4, -30), 7.1, 10.2);

    // Low pavilions with planted roofs on both sides of the hall.
    const rows = [...[[-101, -76], [-68, -28.5], [-22, 5], [5, 27], [32.5, 67], [72.5, 97]].map((r) => [...r, -19.6, -8.6]), ...[[-101, -76], [-68.5, -28.5], [-22.5, 13], [18, 35.5], [41.5, 62], [67.5, 98]].map((r) => [...r, 5.4, 19.8])];
    for (const [x0, x1, z0, z1] of rows) { const r = box(x0, x1, z0, z1), W = x1 - x0; k.walls('glass', offset(r, -.7), DECK, 10, null); k.prism('white', r, 10, 10.55, { bottom: true });
      const beds = Math.max(1, Math.round(W / 14)); for (let i = 0; i < beds; i++) { const b = W / beds, a = x0 + i * b; k.prism('garden', box(a + .9, a + b - .9, z0 + 1, z1 - 1.2), 10.55, 10.75); if (near) for (const t of [.3, .7]) k.block('white', [a + b * t, 10.85, (z0 + z1) / 2], [.9, .3, .9]); }
      if (near) for (let i = 0; i <= Math.round(W / 3.4); i++) { const x = Math.min(x1 - .75, x0 + .75 + i * 3.4); for (const [z, s] of [[z0 + .66, 'sbt'], [z1 - .66, 'nbt']]) k.block('white', [x, 8.3, z], [.14, 3.4, .14], { skip: s }); } }
    // Planted steel pergola along the square side.
    const pitch = near ? 4.5 : 15; for (let x = -92; x <= -2; x += pitch) { k.block('white', [x, 9.95, -23], [near ? .16 : .35, .22, 5.4], {}); if (near) for (const z of [-25.4, -20.6]) k.block('white', [x, 8.2, z], [.16, 3.3, .16], { skip: 'bt' }); }
    for (const z of near ? [-25.4, -23.8, -22.2, -20.6] : [-25.4, -20.6]) k.block('white', [-47, 10.1, z], [90, .14, near ? .12 : .3]); if (near) for (let x = -89.7; x < -3; x += 9) { k.block('concrete', [x, 7, -23], [2.6, .8, 1.4]); k.block('plant', [x, 7.9, -23], [2.3, 1.1, 1.2]); k.block('plant', [x + 1.2, 10.3, -23.4], [2.8, .35, 2.2]); }

    // The long hall: pointed arched roof in blue-grey metal with a glazed ridge, open glass ends.
    const X0 = -102.5, X1 = 98.5, A = near ? ARCH : ARCH.filter((_, i) => i % 2 === 0);
    for (let i = 0; i < A.length - 1; i++) { const [z, y] = A[i], [w, h] = A[i + 1], m = [0, Math.max(.02, Math.abs(w - z)), 0]; const s = (z + w) / 2 < -1.75 ? -1 : 1; m[2] = s * Math.abs(h - y); k.quad('metal', [X0, y, z], [X1, y, z], [X1, h, w], [X0, h, w], m); }
    k.block('white', [(X0 + X1) / 2, 18.95, -1.75], [X1 - X0 - 1, .5, 1.5], { skip: 'b' }); if (near) for (let x = X0 + 4; x < X1 - 2; x += 4) k.block('glass', [x, 19.25, -1.75], [2.6, .14, 1.1], { skip: 'b' });
    const out = ([z, y], i, by) => { const p = ARCH[Math.max(0, i - 1)], q = ARCH[Math.min(ARCH.length - 1, i + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [z - (q[1] - p[1]) / l * by, y + (q[0] - p[0]) / l * by]; };
    const rib = (mat, x, w, by, from) => { for (let i = from; i < ARCH.length - 1 - from; i++) { const a = out(ARCH[i], i, by), b = out(ARCH[i + 1], i + 1, by), c = ARCH[i], d = ARCH[i + 1], n = [0, b[0] - a[0], -(b[1] - a[1])]; k.quad(mat, [x - w, a[1], a[0]], [x + w, a[1], a[0]], [x + w, b[1], b[0]], [x - w, b[1], b[0]], n); for (const s of [-1, 1]) k.quad(mat, [x + s * w, c[1], c[0]], [x + s * w, a[1], a[0]], [x + s * w, b[1], b[0]], [x + s * w, d[1], d[0]], [s, 0, 0]); } };
    for (let x = X0 + (near ? 4 : 20); x < X1 - 2; x += near ? 4 : 20) rib('rib', x, near ? .09 : .16, .14, 1);
    for (const [x, s] of [[X0, -1], [X1, 1]]) {
      rib('white', x, .35, .3, 0); const xi = x - s * 1.2; k.poly('glass', A.map(([z, y]) => [xi, y, z]), [s, 0, 0]);
      const yAt = (z) => { for (let i = 0; i < ARCH.length - 1; i++) if (z >= ARCH[i][0] && z <= ARCH[i + 1][0]) { const t = (z - ARCH[i][0]) / (ARCH[i + 1][0] - ARCH[i][0]); return ARCH[i][1] + t * (ARCH[i + 1][1] - ARCH[i][1]); } return DECK; };
      const m = near ? 8 : 4; for (let i = 1; i < m; i++) { const z = -9.2 + i * 15 / m, y = yAt(z); k.block('white', [xi, (DECK + y) / 2, z], [.5, y - DECK, near ? .12 : .2], { skip: 'bt' }); }
      for (const y of near ? [9.6, 13.2, 16.4] : [9.8]) { const zs = [-1, 1].map((d) => { let z = -1.75; while (yAt(z) > y && z > -9.4 && z < 5.9) z += d * .05; return z; }); k.block('white', [xi, y, (zs[0] + zs[1]) / 2], [.54, .16, zs[1] - zs[0]], { skip: 'ns' }); }
      if (near) for (const z of [-3.9, .4]) k.quad('void', [xi + s * .2, DECK, z - 1.6], [xi + s * .2, DECK, z + 1.6], [xi + s * .2, 9.2, z + 1.6], [xi + s * .2, 9.2, z - 1.6], [s, 0, 0]);
      for (const z of [-9.4, 5.9]) k.quad('metal', [x, DECK, z], [xi, DECK, z], [xi, 10, z], [x, 10, z], [0, 0, z < 0 ? 1 : -1]);
    }
  });
  return k.finish();
}
