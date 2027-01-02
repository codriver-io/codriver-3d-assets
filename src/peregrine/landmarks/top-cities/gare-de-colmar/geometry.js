// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, bays } from './gare-de-colmar-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X runs along the facade towards the south-south-west (the viewer's left), -Z faces the Place de la Gare.
// The station of 1907: a tall clock tower beside the gabled hall, a taller buffet pavilion to the north, low wings.
const TX = 16.5, TZ = -10.8, TW = 3.2; // tower centre and half width
const HX0 = -2.4, HX1 = 14.2, HC = (HX0 + HX1) / 2, HZ = -13.4, BZ = 7.9; // hall

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', metal: 'slate', flat: 'slate', door: 'window' } }), { near } = k;
  k.within({ x: SPEC.corner[0], z: SPEC.corner[1], r: SPEC.turnDeg * Math.PI / 180 }, () => {
    /** Wall from a to b with rows of windows [y0, y1, width, arched], spaced about `pitch`. */
    const windows = (L, rows, pitch = 3.4, margin = .7) => rows.flatMap(([y0, y1, w, arch]) => { const n = Math.floor((L - 2 * margin) / (near ? pitch : pitch * 1.6)); return n < 1 ? [] : bays(n, margin, L - margin, { w: near ? w : w * 1.35, y0, y1, arch: arch || false, depth: .3, glass: 'window', mull: 1, bar: .06 }); });
    const front = (mat, x0, x1, z, y0, y1, list, opt) => { k.wall(mat, [x0, z], [x1, z], y0, y1, list, opt); if (near && opt?.frame) k.surround('trim', [x0, z], [x1, z], list, .22, .12, { jambs: true, steps: 5 }); };
    const back = (mat, x0, x1, z, y0, y1, list, opt) => { k.wall(mat, [x1, z], [x0, z], y0, y1, list, opt); if (near && opt?.frame) k.surround('trim', [x1, z], [x0, z], list, .22, .12, { jambs: true, steps: 5 }); };
    const side = (mat, x, z0, z1, y0, y1, list, s) => { const a = [x, s > 0 ? z0 : z1], b = [x, s > 0 ? z1 : z0]; k.wall(mat, a, b, y0, y1, list); if (near && list?.length) k.surround('trim', a, b, list, .2, .11, { jambs: true, steps: 5 }); };
    const cornice = (x0, x1, z0, z1, y, h = .45, by = .3) => k.band('trim', rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), y - h / 2, y + h / 2, near ? by : .55);
    /** A shaped (volute) gable as a slab of thickness `t`, facing -Z (s = -1) or +Z (s = 1). */
    const gable = (cx, z, s, y0, half, pts, openings = [], t = .7) => {
      // pts: right-hand half of the profile as [offset from the axis, y], from the eaves to the top
      const x0 = cx - half, x1 = cx + half, L = 2 * half;
      const top = [...pts.map(([d, y]) => [half + d, y]), ...[...pts].reverse().map(([d, y]) => [half - d, y])];
      const a = [s < 0 ? x0 : x1, z], b = [s < 0 ? x1 : x0, z];
      k.wall('brick', a, b, y0, pts[0][1], openings, { top, depth: .3 });
      if (near && openings.length) k.surround('trim', a, b, openings, .2, .12, { jambs: true, steps: 6 });
      const outline = [[x1, y0], ...pts.map(([d, y]) => [cx + d, y]), ...[...pts].reverse().map(([d, y]) => [cx - d, y]), [x0, y0]];
      const zb = z - s * t;
      for (let i = 0; i + 1 < outline.length; i++) { const [p, q] = [outline[i], outline[i + 1]]; if (Math.hypot(q[0] - p[0], q[1] - p[1]) < .05) continue; const mx = (p[0] + q[0]) / 2 - cx; k.quad('stone', [p[0], p[1], z], [q[0], q[1], z], [q[0], q[1], zb], [p[0], p[1], zb], [mx || (q[1] - p[1] ? 1 : 0), 1, 0]); if (i && i + 2 < outline.length) k.bar('trim', [p[0], p[1], z + s * .18], [q[0], q[1], z + s * .18], near ? .35 : .9, near ? .35 : .9, true); }
      k.poly('brick', outline.map(([x, y]) => [x, y, zb]), [0, 0, -s], null);
    };
    const lantern = (x, z, y0) => { // small octagonal roof turret with a green cupola
      k.lathe('slate', x, z, [[1.05, y0], [1.05, y0 + 1.4]], near ? 8 : 5, { facet: true, crisp: true });
      k.lathe('window', x, z, [[.8, y0 + 1.4], [.8, y0 + 2.4]], near ? 8 : 5, { facet: true, crisp: true });
      if (near) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; k.bar('trim', [x + .86 * Math.cos(a), y0 + 1.4, z + .86 * Math.sin(a)], [x + .86 * Math.cos(a), y0 + 2.4, z + .86 * Math.sin(a)], .14); }
      k.lathe('copper', x, z, [[1.25, y0 + 2.4], [1.15, y0 + 2.7], [.95, y0 + 3.15], [.5, y0 + 3.5], [.12, y0 + 3.75], [0, y0 + 4.3]], near ? 8 : 5);
      k.bar('metal', [x, y0 + 4.1, z], [x, y0 + 5.1, z], near ? .08 : .3);
    };
    const dormer = (x, y, z, w = 1.3, h = 1.1, deep = 1.8) => { // facing -Z
      k.block('trim', [x, y + h / 2, z + deep / 2], [w, h, deep], { skip: 'sb' });
      k.quad('window', [x - w * .36, y + .15, z - .23], [x + w * .36, y + .15, z - .23], [x + w * .36, y + h - .15, z - .23], [x - w * .36, y + h - .15, z - .23], [0, 0, -1]);
      k.within({ x, z: z + deep / 2 - .15, r: Math.PI / 2 }, () => k.roof('slate', deep + .3, w + .35, y + h, w * .55, { gable: 'trim' }));
    };

    // ── Entrance hall ────────────────────────────────────────────────────────
    const doorList = [-3.1, 3.1].map((d) => ({ u: HC - HX0 + d, w: 3.2, y0: 0, y1: 3.8, arch: .9, depth: .7, glass: 'door', mull: 2 }));
    front('stone', HX0, HX1, HZ, 0, 6, doorList, { frame: true });
    const arch = { u: HC - HX0, w: 8.4, y0: 6.2, y1: 12.4, arch: true, depth: .6, glass: 'glow', mull: 0, steps: near ? 14 : 8 };
    const small = [-.95, .95].map((d) => ({ u: HC - HX0 + d, w: 1.05, y0: 14.8, y1: 16.9, arch: true, depth: .3, glass: 'window' }));
    const half = (HX1 - HX0) / 2;
    gable(HC, HZ, -1, 6, half, [[half, 10.8], [half - .8, 11.4], [half - 1.2, 12.7], [half - 2.6, 13.8], [half - 2.8, 15.8], [half - 3.6, 16.2], [half - 4.7, 17.4], [2.7, 17.7], [2.7, 19.8], [1.9, 20.4], [1.3, 21.3], [0, 21.7]], [arch, ...small]);
    // Voussoir ring, the two stone mullions of the great window and the carved work above it.
    k.archivolt('stone', [HX0, HZ], [HX1, HZ], HC - HX0, 8.2, 4.2, 1.1, near ? .22 : .55, { steps: near ? 14 : 7 });
    for (const s of [-1, 1]) { k.bar('stone', [HC + s * 1.7, 6.2, HZ + .05], [HC + s * 1.7, 12, HZ + .05], near ? .38 : .6); k.block('stone', [HC + s * 4.75, 7.2, HZ - .2], [1.1, 2.1, .4], { skip: 's' }); }
    if (near) { k.bar('metal', [HC - 3.9, 8.2, HZ + .2], [HC + 3.9, 8.2, HZ + .2], .14); for (const x of [-3.2, 0, 3.2]) k.bar('metal', [HC + x, 6.3, HZ + .25], [HC + x, x ? 10.7 : 12.3, HZ + .25], .08); }
    k.block('trim', [HC, 13, HZ - .2], [7.6, .5, .5], { skip: 's' });
    k.boss('stone', HC, 13.8, HZ, 1.1, .75, near ? .2 : .5, 0, near ? 14 : 6);
    k.block('trim', [HC, 17.5, HZ - .15], [5.6, .35, .4], { skip: 's' });
    k.boss('stone', HC, 19.2, HZ, 1.1, 1.05, near ? .16 : .5, .4, near ? 16 : 6);
    if (near) for (const s of [-1, 1]) { k.boss('stone', HC + s * 6.3, 11.6, HZ, .5, .7, .16, s, 12); k.boss('stone', HC + s * 4.4, 15.2, HZ, .45, .55, .14, s * 2, 12); }
    // Glazed canopy over the two doors.
    k.block('metal', [HC, 4.45, HZ - 1.15], [11.6, .3, 2.3], { skip: '' });
    k.block('trim', [HC, 4.95, HZ - 2.3], [6.2, .7, .16], { skip: '' });
    if (near) for (const s of [-1, -.34, .34, 1]) k.bar('metal', [HC + s * 5.4, 4.3, HZ - 1.9], [HC + s * 5.4, 3, HZ - .1], .12);
    // Hall body behind: stone base, brick sides, a slate roof with its ridge running back to the platforms.
    side('brick', HX0, HZ + .7, BZ, 0, 11, windows(BZ - HZ - .7, [[6.6, 9.4, 1.7, true]], 4.4), -1);
    side('brick', HX1, HZ + .7, BZ, 0, 11, [], 1);
    k.within({ x: HC, z: (HZ + BZ) / 2, r: Math.PI / 2 }, () => k.roof('slate', BZ - HZ - 1.3, 2 * half + .2, 11, 6.6, {}));
    back('brick', HX0, HX1, BZ, 0, 11, windows(2 * half, [[1, 4.4, 1.8, true], [6, 9, 1.8, true]], 3.6), { frame: true });
    gable(HC, BZ, 1, 11, half, [[half, 11.2], [half - 1.2, 12], [half - 2.6, 13.4], [half - 4.4, 15.3], [2.3, 16.3], [1.7, 18.2], [0, 19]], [], 1.3);
    cornice(HX0, HX0 + .6, HZ + .7, BZ, 11, .5);

    // ── Clock tower ──────────────────────────────────────────────────────────
    const face = (w, y0, y1, mat, list) => { for (let i = 0; i < 4; i++) k.within({ x: TX, z: TZ, r: i * Math.PI / 2 }, () => { k.wall(mat, [-w, -w], [w, -w], y0, y1, list(i)); if (near) k.surround('trim', [-w, -w], [w, -w], list(i), .18, .11, { jambs: true, steps: 4 }); }); };
    const pair = (y0, y1, ww = .85, gap = .62, n = 2, w = TW) => Array.from({ length: n }, (_, i) => ({ u: w + (i - (n - 1) / 2) * gap * 2, w: ww, y0, y1, arch: false, depth: .3, glass: 'window' }));
    face(TW, 0, 6.6, 'stone', () => pair(2.2, 4.6));
    face(TW, 6.6, 22.4, 'brick', () => [...pair(7.6, 10, .8, .6, 2), ...pair(11.3, 13.7, .9, .65, 2), ...pair(16.3, 18.1, .7, .5, 1), ...pair(20.2, 21.9, .6, .42, 3)]);
    // Stone quoins up the four corners, a carved panel on the front.
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let i = 0, n = near ? 13 : 1; i < n; i++) { const y = near ? 6.8 + i * 1.2 : 14.5, h = near ? .62 : 15.8, w = near ? (i % 2 ? .62 : 1) : .9; k.block('stone', [TX + sx * (TW - w / 2 + .12), y + (near ? h / 2 : 0), TZ + sz * (TW - w / 2 + .12)], [w, h, w], { skip: 'bt' }); }
    k.boss('stone', TX, 15, TZ - TW, 1.2, .7, near ? .16 : .5, .2, near ? 14 : 5);
    k.band('trim', rect(2 * TW, 2 * TW, TX, TZ), 6.4, 6.9, near ? .28 : .55);
    k.band('trim', rect(2 * TW, 2 * TW, TX, TZ), 22.1, 22.9, near ? .45 : .7);
    // Clock stage.
    const CW = TW + .12;
    face(CW, 22.9, 28.1, 'stone', () => (near ? pair(23.3, 24.2, .45, .45, 3, CW) : []));
    for (let i = 0; i < 4; i++) k.within({ x: TX, z: TZ, r: i * Math.PI / 2 }, () => {
      const y = 26.1, n = near ? 20 : 10, disc = (R, d, mat) => k.poly(mat, circle(R, n).map(([x, v]) => [x, y + v, -CW - d]), [0, 0, -1]);
      disc(1.55, near ? .12 : .5, 'trim'); disc(1.28, near ? .24 : .62, 'white');
      if (near) { k.bar('metal', [0, y, -CW - .3], [.55, y + .42, -CW - .3], .1); k.bar('metal', [0, y, -CW - .32], [-.12, y + 1.05, -CW - .32], .08); }
    });
    k.band('trim', rect(2 * CW, 2 * CW, TX, TZ), 27.8, 28.45, near ? .35 : .65);
    // Corner turrets with copper cones.
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const x = TX + sx * 3.15, z = TZ + sz * 3.15, seg = near ? 8 : 5;
      k.lathe('stone', x, z, [[.25, 22.2], [.82, 23.4], [.82, 28.3], [1, 28.5], [1, 28.85]], seg, { facet: true, crisp: true });
      k.lathe('copper', x, z, [[1, 28.85], [.62, 30.2], [0, 32.6]], seg, { facet: true, crisp: true });
      k.bar('copper', [x, 32.4, z], [x, 33.4, z], near ? .08 : .3);
    }
    // Steep copper roof ending in a short crested ridge.
    const lo = rect(2 * CW - .2, 2 * CW - .2, TX, TZ), mid = rect(5, 5, TX, TZ), up = rect(1.8, .5, TX, TZ);
    k.loft('copper', lo, 28.45, mid, 29.9); k.loft('copper', mid, 29.9, up, 36); k.flat('copper', up, 36);
    for (let i = 0; i < (near ? 5 : 2); i++) k.bar('metal', [TX - .85 + i * 1.7 / (near ? 4 : 1), 36, TZ], [TX - .85 + i * 1.7 / (near ? 4 : 1), 36.8, TZ], near ? .07 : .25);
    if (near) k.bar('metal', [TX - .9, 36.55, TZ], [TX + .9, 36.55, TZ], .07);
    k.bar('metal', [TX, 36, TZ], [TX, 38.8, TZ], near ? .1 : .35);
    k.block('metal', [TX + .45, 38.3, TZ], [.8, .45, near ? .08 : .3], { skip: '' });
    if (near) dormer(TX, 29.9, TZ - 3.05, 1.2, .9, 1.4);

    // ── South wing (tower side): two storeys under a slate roof, flat-roofed range behind ───
    front('brick', TX + TW, 38, -8.9, 0, 7.2, windows(38 - TX - TW, [[1, 3.6, 2, true], [4.7, 6.5, 1.2]], 3.6), { frame: true });
    cornice(19.7, 38, -8.9, -2, 7.2, .4, .3);
    k.roof('slate', 38 - 19.7, 7.2, 7.3, 4.1, { x: (19.7 + 38) / 2, z: -5.5, gable: 'brick' });
    k.walls('brick', rect(18.3, 9.9, 28.85, 2.95), 0, 9.3, (i, L) => (i === 2 ? windows(L, [[1, 3.8, 1.6, true], [5.6, 7.8, 1.3]], 3.4) : []));
    k.flat('flat', rect(18.3, 9.9, 28.85, 2.95), 9.3); cornice(19.7, 38, -2, 7.9, 9.4, .35, .25);
    k.block('metal', [28.2, 4.25, -10.2], [16.2, .28, 2.6], { skip: '' });
    if (near) for (let x = 21; x <= 35.5; x += 3.6) { k.bar('metal', [x, 0, -11.2], [x, 4.15, -11.2], .16); k.bar('metal', [x, 3.2, -10.9], [x, 4.15, -10], .09); }
    if (near) for (const x of [24, 29, 34]) dormer(x, 8.2, -7.6, 1.2, .9, 1.5);

    // ── South end pavilion ──────────────────────────────────────────────────
    const sRing = [[38, -9.2], [50.2, -9.2], [50.2, -1.9], [52.8, -1.8], [52.8, 4.6], [50.2, 6.2], [50.2, 7.9], [38, 7.9]];
    k.walls('brick', sRing, 0, 8.6, (i, L) => (L < 2.6 ? [] : windows(L, [[.9, 3.6, 1.6, true], [4.9, 7.2, 1.25]], 3.1, .5)));
    k.band('trim', sRing, 4, 4.4, near ? .2 : .5); k.band('trim', sRing, 8.4, 9, near ? .4 : .65);
    k.roof('slate', 12.4, 17.5, 9, 6.3, { x: 44.1, z: -.65, hip: 5.6 });
    k.flat('slate', [[50.2, -1.9], [52.8, -1.8], [52.8, 4.6], [50.2, 6.2]], 9);
    gable(43.4, -9.1, -1, 8.6, 3.5, [[3.5, 9.4], [2.8, 10], [1.9, 11.6], [1.3, 11.9], [1.2, 13.2], [0, 14.2]], [-.8, .8].map((d) => ({ u: 3.5 + d, w: 1, y0: 9.6, y1: 11.4, arch: true, depth: .3, glass: 'window' })), 1.2);
    k.within({ x: 43.4, z: -6.7, r: Math.PI / 2 }, () => k.roof('slate', 4.7, 6.2, 9, 4.3, {}));
    lantern(46.6, .2, 14.1);

    // ── North connector: low range between the hall and the buffet pavilion ───
    front('brick', -17.6, HX0, -12.4, 0, 6.4, [...windows(15.2, [[.9, 4.6, 2.5, true]], 3.8, .5)], { frame: true });
    cornice(-17.6, HX0 - .2, -12.4, -6, 6.5, .45, .3);
    k.roof('slate', 15.1, 6.5, 6.6, 3.9, { x: -10, z: -9.2, gable: 'brick' });
    if (near) for (let i = 0; i < 9; i++) k.block('trim', [HX0 - .9 - i * .55, 7, -12.35], [.28, .9, .25], { skip: 'b' });
    // long roof dormer with its row of little lights
    k.block('trim', [-11.4, 8.05, -11], [9, 1, 1.1], { skip: 'bs' });
    for (let i = 0, n = near ? 9 : 4; i < n; i++) { const x = -15.4 + (i + .5) * 8 / n; k.quad('window', [x - .3, 7.75, -11.8], [x + .3, 7.75, -11.8], [x + .3, 8.4, -11.8], [x - .3, 8.4, -11.8], [0, 0, -1]); }
    k.quad('slate', [-16.1, 8.55, -11.75], [-6.7, 8.55, -11.75], [-6.7, 9.4, -9.9], [-16.1, 9.4, -9.9], [0, 1, -.4]);
    k.walls('brick', rect(15.1, 13.9, -10, .95), 0, 5.4, (i, L) => (i === 2 ? windows(L, [[1, 3.8, 1.6, true]], 3.4) : []), { skip: [1, 3] });
    k.flat('flat', rect(15.1, 13.9, -10, .95), 5.4);
    if (near) k.block('metal', [-9, 5.95, 4], [6, 1.1, 2.2]);

    // ── Buffet pavilion (north): three storeys, a tall hipped slate roof, lanterns ──
    const n0 = -44, n1 = -17.6;
    front('stone', n0, n1, -8.8, 0, 4.4, windows(n1 - n0, [[.2, 3.5, 2.4, true]], 3.7), { frame: true });
    front('brick', n0, n1, -8.8, 4.4, 10.6, windows(n1 - n0, [[5.1, 7.4, 1.35], [8.1, 10, 1.25, true]], 3.1), { frame: true });
    back('brick', n0, n1, 7.8, 0, 10.6, windows(n1 - n0, [[1, 3.8, 1.6, true], [5.1, 7.4, 1.35], [8.1, 10, 1.25]], 3.4), { frame: true });
    side('brick', n0, -8.8, 7.8, 0, 10.6, windows(16.6, [[5.1, 7.4, 1.35], [8.1, 10, 1.25]], 3.3), -1);
    side('brick', n1, -8.8, 7.8, 0, 10.6, windows(16.6, [[6.3, 9, 1.35]], 3.8), 1);
    cornice(n0, n1, -8.8, 7.8, 4.4, .4, .22); cornice(n0, n1, -8.8, 7.8, 10.75, .55, .45);
    k.roof('slate', n1 - n0 + .7, 17.3, 11, 7.2, { x: (n0 + n1) / 2, z: -.5, hip: 5.2 });
    for (const [cx, z, s] of [[-33.6, -9.1, -1], [-33.6, 8.9, 1]]) {
      gable(cx, z, s, 10.6, 4.3, [[4.3, 11.4], [3.4, 12], [2.6, 13.8], [1.9, 14.1], [1.7, 15.6], [.8, 16.4], [0, 16.9]], [-1, 1].map((d) => ({ u: 4.3 + d, w: 1.15, y0: 11.5, y1: 13.6, arch: true, depth: .3, glass: 'window' })), 1.8);
      k.within({ x: cx, z: z - s * 3.8, r: Math.PI / 2 }, () => k.roof('slate', 6.6, 7.6, 11, 4.8, {}));
    }
    lantern(-40.3, -.8, 16.3); lantern(-24, -.8, 16.8);
    for (const x of [-27.6, -23.2, -39.8]) dormer(x, 12.6, -6.9, 1.4, 1.1, 2);
    if (near) for (const x of [-38, -30, -22]) k.block('brick', [x, 18, -.5], [.9, 2.2, .9]);
    // Café awnings on the square.
    for (const x of [-39.5, -31.5, -23.5]) k.quad('metal', [x - 3.4, 3.9, -9.05], [x + 3.4, 3.9, -9.05], [x + 3.4, 3.05, -10.9], [x - 3.4, 3.05, -10.9], [0, 1, -.5]);

    // ── Low north end ────────────────────────────────────────────────────────
    const eRing = [[-51.2, -8], [-44, -8], [-44, 7.8], [-51.2, 7.8], [-51.2, 2.9], [-53, 1.5], [-53, -2.5], [-51.2, -3.9]];
    k.walls('brick', eRing, 0, 6.4, (i, L) => (L < 2.6 || i === 1 ? [] : windows(L, [[1, 3.6, 1.3, true]], 3, .4)));
    k.band('trim', eRing, 6.2, 6.8, near ? .3 : .55);
    k.roof('slate', 7.6, 16.4, 6.8, 4.4, { x: -47.6, z: -.1, hip: 3.4 });
    k.flat('slate', [[-51.2, -3.9], [-53, -2.5], [-53, 1.5], [-51.2, 2.9]], 6.8);

    // ── West pavilion of 2007, across the tracks: brick with a round-arched front ──
    const WZ0 = 70.5, WZ1 = 88.8;
    k.walls('brick', rect(7.4, WZ1 - WZ0, -30.4, (WZ0 + WZ1) / 2), 0, 4.8, (i, L) => (i === 2 ? bays(3, .5, L - .5, { w: 1.6, y0: 0, y1: 3.5, depth: .5, glass: 'door' }) : i === 3 ? windows(L, [[.9, 3.4, 1.6]], 3.6) : []), { skip: [1] });
    k.flat('flat', rect(7.4, WZ1 - WZ0, -30.4, (WZ0 + WZ1) / 2), 4.8); cornice(-34.1, -26.7, WZ0, WZ1, 4.85, .3, .18);
    const gc = -22, gh = 4.8, round = [...Array(near ? 11 : 6)].map((_, i, a) => { const t = i / (a.length - 1) * Math.PI / 2; return [gh * Math.cos(t), 4.8 + 4.4 * Math.sin(t)]; });
    for (const [z, s, list] of [[WZ1, 1, [{ u: gh, w: 5.4, y0: 0, y1: 6, arch: true, depth: .6, glass: 'window', mull: 3, steps: near ? 12 : 6 }]], [WZ0, -1, []]]) {
      const a = [s > 0 ? gc + gh : gc - gh, z], b = [s > 0 ? gc - gh : gc + gh, z], top = [...round.map(([d, y]) => [gh + d, y]), ...[...round].reverse().slice(1).map(([d, y]) => [gh - d, y])];
      k.wall('brick', a, b, 0, 4.8, list, { top });
      // the parapet stands above the barrel roof, so it has a back face too
      k.poly('brick', [[gc + gh, 4.8], ...round.slice(1).map(([d, y]) => [gc + d, y]), ...[...round].reverse().slice(1).map(([d, y]) => [gc - d, y])].map(([x, y]) => [x, y, z - s * (near ? .5 : 1.05)]), [0, 0, -s]);
      for (let i = 0; i + 1 < round.length; i++) for (const e of [-1, 1]) k.quad('trim', [gc + e * round[i][0], round[i][1], z], [gc + e * round[i + 1][0], round[i + 1][1], z], [gc + e * round[i + 1][0], round[i + 1][1], z - s * (near ? .5 : 1.05)], [gc + e * round[i][0], round[i][1], z - s * (near ? .5 : 1.05)], [e * (i + .5) / round.length * -1 + e, .6 + i / round.length, 0]);
      for (let i = 0; i + 1 < round.length; i++) for (const e of [-1, 1]) k.bar('trim', [gc + e * round[i][0], round[i][1], z + s * .12], [gc + e * round[i + 1][0], round[i + 1][1], z + s * .12], near ? .35 : .9, near ? .35 : .9, true);
      if (list.length) k.archivolt('trim', a, b, gh, 3.3, 2.7, .5, near ? .15 : .5, { steps: near ? 12 : 6 });
    }
    k.poly('trim', circle(1.15, near ? 18 : 10).map(([x, y]) => [gc + x, 7.55 + y, WZ1 + (near ? .15 : .5)]), [0, 0, 1]);
    k.poly('white', circle(.9, near ? 18 : 10).map(([x, y]) => [gc + x, 7.55 + y, WZ1 + (near ? .27 : .62)]), [0, 0, 1]);
    if (near) { k.bar('metal', [gc, 7.55, WZ1 + .32], [gc + .4, 7.85, WZ1 + .32], .08); k.bar('metal', [gc, 7.55, WZ1 + .34], [gc, 8.3, WZ1 + .34], .06); }
    k.patch('metal', (u, v) => { const t = u * Math.PI; return [gc + (gh - .25) * Math.cos(t), 4.8 + 3.1 * Math.sin(t), WZ0 + .2 + v * (WZ1 - WZ0 - .4)]; }, near ? 12 : 6, 1, (u) => [Math.cos(u * Math.PI), Math.sin(u * Math.PI), 0]);
    for (const x of [gc - gh, gc + gh]) side('brick', x, WZ0, WZ1, 0, 4.8, x > gc ? windows(WZ1 - WZ0, [[.9, 3.6, 1.8, true]], 3.6) : [], x > gc ? 1 : -1);
  });
  return k.finish();
}
