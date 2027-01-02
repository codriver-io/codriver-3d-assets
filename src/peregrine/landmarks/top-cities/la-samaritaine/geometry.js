// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, bays, offset, outward } from './la-samaritaine-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: the block turned 16° to its street grid. u runs east along the river front, v south towards the Seine.
// Three bodies: the 1928 riverside front (Sauvage), the 1910 iron store (Jourdain) behind it, and across the narrow
// rue Baillet the 2021 rippled glass block on rue de Rivoli (SANAA).

// Riverside block outline (outside on the left hand), and the simpler one its set-back storeys follow.
const RIVER = [[36, 25], [33, 40], [32, 44.5], [29.5, 47.5], [26, 49.2], [-11, 47], [-14, 46.3], [-16.8, 44.5], [-18.6, 42], [-19.6, 39], [-20, 19]];
const UPPER = [[36, 25], [32.5, 43], [26, 49.2], [-11, 47], [-18, 42], [-19.8, 34], [-20, 19]];
const STORE = [[-21, -67.8], [47, -67.8], [36, 25], [-20, 19]];
const COURT = [[30, -54], [4, -54], [4, -33], [28, -29]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', iron: 'glass', steel: 'zinc', roof: 'zinc', wave2: 'wave', skylight: 'wave' } }), { near } = k;
  /** Frame of the wall a→b: local x runs along it from a, local -z points outward. */
  const edge = (a, b, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => fn(Math.hypot(b[0] - a[0], b[1] - a[1])));
  const box = (mat, x0, x1, y0, y1, z0, z1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  const pole = (x, z, y0, y1) => { k.lathe('steel', x, z, [[near ? .1 : .18, y0], [near ? .07 : .14, y1]], near ? 5 : 3); if (near) for (const s of [-1, 1]) k.quad('trim', [x, y1 - 1.6, z], [x + 2.2, y1 - 1.8, z + .3], [x + 2.2, y1 - .3, z + .3], [x, y1 - .1, z], [0, 0, s]); };
  /** Horizontal ribbon of depth `out` along an open path: front, top and underside. */
  const strip = (mat, under, inner, outer, y0, y1) => { for (let i = 0; i + 1 < inner.length; i++) { const [a, b, c, d] = [inner[i], inner[i + 1], outer[i + 1], outer[i]], n = [b[1] - a[1], 0, a[0] - b[0]]; k.quad(mat, [d[0], y0, d[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], n); k.quad(mat, [a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], [0, 1, 0]); if (near) k.quad(under, [a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0, c[1]], [d[0], y0, d[1]], [0, -1, 0]); } };

  k.within({ x: -24.17, z: 30.06, r: 16 * Math.PI / 180 }, () => {
    // ============ 1. The riverside front, 1928: cream stone, tall glazed bays between piers, stepped crown. ============
    /** Cream wall with ground-floor shops, a low mezzanine and the four-storey glazed bays above. `list` = [centre, width, arched]. */
    const cream = (a, b, list) => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), shops = near ? list : list.filter((_, i) => i % 2 === 0);
      const giant = list.map(([u, w, arch]) => ({ u, w, y0: 11.1, y1: 25.3, depth: .55, keepDepth: true, ...(arch ? { arch: true, steps: near ? 14 : 6 } : {}) }));
      k.wall('stone', a, b, 0, 26, [...shops.map(([u, w]) => ({ u, w, y0: .4, y1: 4.9, depth: .5, side: 'trim' })), ...shops.map(([u, w]) => ({ u, w: w * .92, y0: 7.6, y1: 10, depth: .3 })), ...giant]);
      edge(a, b, () => { for (const [u, w, arch] of list) { const top = arch ? 25.3 - w / 2 : 25.3; if (near) { for (const y of [14.6, 18.2, 21.8]) if (y < top + 1) box('iron', u - w / 2, u + w / 2, y - .25, y + .25, .3, .55, 'sb'); for (const s of w > 3 ? [-1, 1] : [0]) box('iron', u + s * w / 6 - .09, u + s * w / 6 + .09, 11.1, top, .3, .55, 'sbt'); } else box('stone', u - w / 2, u + w / 2, 17.9, 18.5, -.02, .1, 'sb'); } });
    };
    const pier = (x, w, y1, by) => { box('stone', x - w / 2, x + w / 2, 10.9, y1, -by, 0, 'sb'); box('trim', x - w / 2 - .15, x + w / 2 + .15, y1, y1 + .7, -by - .15, .3, ''); if (near) { box('trim', x - w / 4, x + w / 4, y1 + .7, y1 + 1.3, -by, .1, 'b'); box('trim', x - .08, x + .08, 11.6, y1 - .6, -by - .1, -by, 'sbt'); } };
    // River front: narrow bay, five broad bays, narrow bay.
    const A = [26, 49.2], B = [-11, 47], L = Math.hypot(B[0] - A[0], B[1] - A[1]), mids = [0, 1, 2, 3, 4].map((i) => 8.2 + i * (L - 16.4) / 4);
    cream(A, B, [[3.1, 2.7], ...mids.map((u) => [u, 3.9]), [L - 3.1, 2.7]]);
    edge(A, B, () => {
      for (let i = 0; i <= 5; i++) pier(5.6 + i * (L - 11.2) / 5, 1.05, 26.6, .35);
      for (const x of [.8, L - .8]) pier(x, 1.5, 28.6, .55);
      // The wrought-iron garland that carried the shop's name, left blank.
      if (near) { box('iron', L / 2 - 8.5, L / 2 + 8.5, 16.3, 16.75, -.62, -.3, ''); box('iron', L / 2 - 9.6, L / 2 + 9.6, 15.75, 17.25, -.42, .1, 's'); for (let i = 0; i < 15; i++) { const x = L / 2 - 8 + i * 16 / 14, r = i % 2 ? .55 : .85; k.poly('iron', Array.from({ length: 8 }, (_, j) => [x + r * Math.cos(j * Math.PI / 4), 16.5 + r * .75 * Math.sin(j * Math.PI / 4), -.66]), [0, 0, -1]); k.poly('mosaic', Array.from({ length: 6 }, (_, j) => [x + r * .4 * Math.cos(j * Math.PI / 3), 16.5 + r * .3 * Math.sin(j * Math.PI / 3), -.78]), [0, 0, -1]); } }
      else box('iron', L / 2 - 8.5, L / 2 + 8.5, 15.9, 17.1, -.62, .1, 'sb');
    });
    // Rounded corner pavilions: bow windows all round the curve.
    for (const i of [1, 2, 3, 5, 6, 7, 8]) { const a = RIVER[i], b = RIVER[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); cream(a, b, [[l / 2, l - .8]]); edge(a, b, () => { if (i !== 5) pier(0, .7, 27, .25); }); }
    // East face: the great arched window between stone piers. West face: three bays on rue de l'Arbre-Sec.
    const eastL = Math.hypot(3, 15);
    cream(RIVER[0], RIVER[1], [[eastL / 2, 7.4, true]]); edge(RIVER[0], RIVER[1], () => { for (const x of [eastL / 2 - 5, eastL / 2 + 5]) pier(x, 1.3, 28.4, .5); });
    k.archivolt('trim', RIVER[0], RIVER[1], eastL / 2, 21.6, 3.7, .7, .3, { steps: near ? 14 : 6 });
    const west = [RIVER[9], RIVER[10]]; cream(...west, bays(3, .6, 19.4, {}).map((o) => [o.u, 4])); edge(...west, () => { for (const i of [0, 1, 2, 3]) pier(.6 + i * 18.8 / 3, 1.1, 26.6, .35); });
    k.wall('stone', [-20, 19], [36, 25], 21, 26);
    // Marquise along the three street faces, then the string course and main cornice.
    const ring = outward(RIVER), path = (by) => offset(RIVER, by);
    strip('iron', 'iron', path(-.1), path(2.3), 5.7, 6.2); if (near) strip('skylight', 'iron', path(.2), path(1.9), 6.2, 6.48);
    strip('trim', 'trim', path(-.1), path(.45), 10.45, 11.05);
    strip('stone', 'stone', path(-.1), path(.75), 25.7, 26.5);
    k.flat('roof', ring, 26.02);
    // Three set-back storeys of terraces.
    const stage = (by, y0, y1, pitch) => { const r = offset(UPPER, -by); r[0] = [r[0][0], 24]; r[r.length - 1] = [r[r.length - 1][0], 19]; k.walls('stone', r, y0, y1, (i, l) => { if (i === r.length - 1) return []; const n = Math.max(1, Math.round(l / pitch)); return bays(n, 0, l, { w: Math.min(3.4, l / n - 1.2), y0: y0 + .5, y1: y1 - .55, depth: .35, arch: y0 > 32 ? false : .7 }); }, { keep: true }); k.flat('roof', r, y1); strip('stone', 'stone', r, offset(r, .35), y1 - .35, y1 + .15); if (near) { const rail = offset(r, .2); for (let i = 0; i < r.length - 1; i++) edge(rail[i], rail[i + 1], (l) => { box('iron', 0, l, y1 + .95, y1 + 1.05, -.05, .05, ''); for (let x = .3; x < l; x += 1.6) box('iron', x - .04, x + .04, y1 + .15, y1 + .95, -.04, .04, 'bt'); }); } };
    stage(1.5, 26, 29.6, 4.9); stage(3.2, 29.6, 32.6, 4.9); stage(5.3, 32.6, 35.6, 4.4);
    // Rounded balconies bulging from each storey above the broad bays.
    const balcony = (xc, rx, back, out, y) => { const n = near ? 9 : 4, pts = [[xc + rx, back + .15], ...Array.from({ length: n + 1 }, (_, i) => { const t = i / n * Math.PI; return [xc + rx * Math.cos(t), back - out * Math.sin(t)]; }), [xc - rx, back + .15]]; k.prism('stone', pts, y - .25, y + .8); };
    edge(A, B, () => { for (const u of mids) { balcony(u, 2.3, 1.5, 2.15, 26.6); balcony(u, 2, 3.2, 1.8, 29.85); if (near) balcony(u, 1.6, 5.3, 1.45, 32.85); } });
    // Corner pavilions climb above the terraces and end in a curved crown.
    for (const pts of [[[-11, 46], [-14, 45.4], [-16.3, 43.9], [-18, 41.5], [-18.9, 39], [-18.9, 34], [-11, 34]], [[33, 34], [32.2, 40], [31.3, 43.8], [29, 46.6], [26, 48], [23, 47.8], [23, 34]]]) {
      const r = outward(pts), tower = (ring2, y0, y1, win) => { k.walls('stone', ring2, y0, y1, (i, l) => win && l > 2 ? [{ u: l / 2, w: Math.min(3, l - .8), y0: y0 + .6, y1: y1 - .6, depth: .35, arch: .5 }] : []); k.flat('roof', ring2, y1); k.band('stone', ring2, y1 - .4, y1 + .2, .4); };
      tower(r, 26.02, 29.1, true); tower(offset(r, -.5), 29.1, 32.2, true); tower(offset(r, -1.3), 32.2, 35.1, true);
      if (near) k.band('iron', offset(r, -.1), 30.3, 30.45, .3);
    }
    for (const [x, z] of [[-14.5, 39.6], [28.5, 41.8]]) k.lathe('trim', x, z, [[3, 35.2], [3, 36.2], [3.35, 36.3], [3.35, 36.7], [2.4, 36.9], [0, 37.1]], near ? 20 : 8, { crisp: true });
    // Roof: the raised top with its round belvedere, and the flags.
    k.prism('zinc', [[-2, 20], [21, 20], [21, 29], [-2, 29]].reverse(), 35.6, 38.1, { cap: 'roof' });
    k.lathe('trim', 11, 24, [[3.5, 38.1], [3.5, 39], [3.1, 39.2], [0, 39.5]], near ? 24 : 10, { crisp: true });
    if (near) for (let x = -1; x < 20; x += 2.6) k.block('glass', [x + .9, 36.9, 29.1], [1.8, 1.5, .24], { skip: 'bn' });
    pole(-14.5, 40, 36.9, 45); pole(28.5, 42, 36.9, 45);

    // ============ 2. The iron-and-glass store, 1910: grey steel frame, big windows, yellow mosaic, mansard. ============
    const floors = [[6.2, 9.4], [10.6, 13.6], [14.8, 17.8], [19, 22]], bands = [9.65, 13.85, 18.05, 22.25];
    const iron = (a, b, n, centre = [], banded = true) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = l / n, mids2 = Array.from({ length: n }, (_, i) => (i + .5) * w);
      const list = mids2.flatMap((u) => [{ u, w: w - 1.3, y0: .3, y1: 4.4, depth: .5 }, ...(near ? floors.map(([y0, y1]) => ({ u, w: w - 1.2, y0, y1, depth: .48, mull: 2, bar: .07 })) : floors.map(([y0, y1]) => ({ u, w: w - 1.2, y0, y1, depth: .25, keepDepth: true })))]);
      k.wall('steel', a, b, 0, 23.2, list);
      edge(a, b, () => {
        box('trim', 0, l, 4.95, 5.6, near ? -.55 : -.9, 0, 'sw');
        for (let i = 0; i <= n; i++) { const thin = centre.includes(i - 1) && centre.includes(i), h = thin ? .18 : .34; box(thin ? 'trim' : 'mosaic', i ? i * w - (i === n ? .38 : h) : .08, i < n ? i * w + (i ? h : .38) : l - .08, 5.6, 23.2, near ? -.34 : -.75, 0, 'sbt'); }
        if (banded) for (const u of mids2) for (const y of bands) box('mosaic', u - w / 2 + .38, u + w / 2 - .38, y, y + .7, near ? -.26 : -.6, 0, 'swe');
        box('trim', 0, l, 23.2, 23.75, -.55, .3, 'b');
        // Zinc mansard with one arched dormer a bay.
        k.quad('zinc', [0, 23.7, .1], [l, 23.7, .1], [l - 1.2, 28.2, 2.1], [1.2, 28.2, 2.1], [0, .4, -1]);
        mids2.forEach((x, i) => { if (centre.includes(i) || i === 0 || i === n - 1) return; const d = 1.15;
          k.wall('trim', [x - d, .15], [x + d, .15], 23.75, 26.3, [{ u: d, w: 1.5, y0: 24.2, y1: 26.3, arch: true, depth: .25 }], { top: [[2 * d, 26.3], [d * 1.5, 27], [d * .5, 27], [0, 26.3]] });
          for (const s of [-1, 1]) { k.poly('zinc', [[x + s * d, 23.75, .15], [x + s * d, 26.3, .15], [x + s * d, 26.3, 1.25]], [s, 0, 0]); k.quad('zinc', [x + s * d, 26.3, .15], [x + s * d / 2, 27, .15], [x + s * d / 2, 27, 1.55], [x + s * d, 26.3, 1.25], [s, 1, 0]); }
          k.quad('zinc', [x - d / 2, 27, .15], [x + d / 2, 27, .15], [x + d / 2, 27, 1.55], [x - d / 2, 27, 1.55], [0, 1, 0]); });
        if (near) { box('iron', 1.3, l - 1.3, 29.1, 29.22, 2.25, 2.37, ''); for (let x = 1.6; x < l - 1.3; x += 2.4) box('iron', x - .05, x + .05, 28.2, 29.1, 2.26, 2.36, 'bt'); }
        if (centre.length) {
          const x0 = centre[0] * w, x1 = (centre.at(-1) + 1) * w;
          k.wall('steel', [x0, -.06], [x1, -.06], 23.75, 28.4, bays(9, .3, x1 - x0 - .3, { w: (x1 - x0) / 9 - .55, y0: 26.55, y1: 28, depth: .25, arch: .5 }));
          for (const [x, s] of [[x0, -1], [x1, 1]]) k.poly('steel', [[x, 23.75, -.06], [x, 28.4, -.06], [x, 28.4, 2.3], [x, 23.75, 2.3]], [s, 0, 0]);
          k.wall('steel', [x1, 2.3], [x0, 2.3], 23.75, 28.4); box('trim', x0 - .3, x1 + .3, 28.4, 28.95, -.55, 2.5, '');
          box('mosaic', x0 + .9, x1 - .9, 23.95, 26.15, -.3, -.06, 'sb'); box('trim', x0 + .6, x1 - .6, 26.15, 26.45, -.45, -.06, 's');
          for (const x of [x0, x1]) { box('trim', x - .5, x + .5, 23.75, 29.5, -.6, .4, 'b'); k.lathe('zinc', x, -.1, [[.62, 29.5], [.35, 30.2], [0, 31]], near ? 8 : 4); pole(x, -.1, 30.6, 38); }
        }
      });
    };
    iron([47, -67.8], [36, 25], 16, [6, 7, 8]); iron([-20, 19], [-21, -67.8], 14); iron([-21, -67.8], [47, -67.8], 11, [], false);
    // Roof deck round the courtyard, the courtyard walls and its low glass floor.
    const deck = offset(outward(STORE), -2.1);
    k.flat('zinc', deck, 28.2, true, [COURT]);
    // Low zinc ridges on the wings round the courtyard.
    const ridge = (x0, x1, z0, z1, h) => { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, along = x1 - x0 > z1 - z0; k.within({ x: cx, z: cz, r: along ? 0 : Math.PI / 2 }, () => { const w = along ? x1 - x0 : z1 - z0, d = along ? z1 - z0 : x1 - x0; k.roof('zinc', w, d, 28.3, h, { hip: d * .45 }); }); };
    ridge(-17, 1.5, -63, -17, 1.8); ridge(32, 42, -63, -17, 2.4); ridge(2, 31.5, -65, -56, 1.5); ridge(-17, 32, -25, -14, 1.3);
    k.walls('steel', COURT, 9, 28.2, (i, l) => bays(Math.round(l / (near ? 4 : 7)), 0, l, { w: near ? 2.8 : 5, y0: 10, y1: 27, depth: .25 }), { keep: true });
    if (near) for (let i = 0; i < 4; i++) edge(COURT[i], COURT[(i + 1) % 4], (l) => { for (const y of [13, 16.5, 20, 23.5]) box('trim', 0, l, y, y + .5, -.12, .25, 's'); });
    k.flat('skylight', COURT, 9.05); k.band('trim', offset(outward(COURT), -.05), 28.2, 29, .3);
    // The hipped glass roof over the great hall.
    { const x0 = -3, x1 = 34, z0 = -13, z1 = 9, r0 = 8, r1 = 23, zr = -2, y0 = 29.1, y1 = 34;
      k.prism('steel', [[x0, z0], [x0, z1], [x1, z1], [x1, z0]], 28.2, y0, { top: false });
      const faces = [[[x0, y0, z0], [x1, y0, z0], [r1, y1, zr], [r0, y1, zr]], [[x1, y0, z1], [x0, y0, z1], [r0, y1, zr], [r1, y1, zr]], [[x0, y0, z1], [x0, y0, z0], [r0, y1, zr]], [[x1, y0, z0], [x1, y0, z1], [r1, y1, zr]]];
      for (const f of faces) k.poly('skylight', f, [0, 1, 0]);
      const lift = near ? .26 : .6, rib = (a, b, t = .18) => { const d = [b[0] - a[0], b[2] - a[2]], l = Math.hypot(...d) || 1, s = [-d[1] / l * t, d[0] / l * t]; k.quad('iron', [a[0] - s[0], a[1] + lift, a[2] - s[1]], [a[0] + s[0], a[1] + lift, a[2] + s[1]], [b[0] + s[0], b[1] + lift, b[2] + s[1]], [b[0] - s[0], b[1] + lift, b[2] - s[1]], [0, 1, 0]); };
      rib([r0, y1, zr], [r1, y1, zr], .4); for (const [a, r] of [[[x0, y0, z0], r0], [[x0, y0, z1], r0], [[x1, y0, z0], r1], [[x1, y0, z1], r1]]) rib(a, [r, y1, zr], .3);
      if (near) for (let x = x0 + 2.5; x < x1 - 1; x += 2.5) for (const z of [z0, z1]) { const t = x < r0 ? (x - x0) / (r0 - x0) : x > r1 ? (x1 - x) / (x1 - r1) : 1; rib([x, y0, z], [x, y0 + (y1 - y0) * t, z + (zr - z) * t], .08); }
    }
    for (const [x, z, w, d, h] of [[-13, -48, 5, 14, 1.4], [39, -45, 4, 18, 2.2], [14, -62, 18, 3, 1.6], [-12, -12, 6, 10, 1.8], [-12, 10, 8, 6, 1.2], [36, -20, 3, 9, 1.4]]) k.block('zinc', [x, 28.2 + h / 2, z], [w, h, d]);

    // ============ 3. Rue de Rivoli, 2021: a curtain of rippled glass over thin white floor lines. ============
    const PATH = [[-21, -116.3], [-17, -119.2], [-12, -118.5], [22, -112.4], [47, -108.6], [50, -105.5], [51.2, -102], [50.8, -86], [49.6, -75.5]];
    const step = near ? 1.05 : 2.6, wave = []; let run = 0;
    for (let i = 0; i + 1 < PATH.length; i++) { const a = PATH[i], b = PATH[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / step)), nx = (b[1] - a[1]) / l, nz = (a[0] - b[0]) / l;
      for (let j = i ? 1 : 0; j <= n; j++) { const t = j / n, s = run + l * t, fade = Math.min(1, s / 3), amp = .8 * fade * Math.sin(s * Math.PI * 2 / 7.2); wave.push({ p: [a[0] + (b[0] - a[0]) * t + nx * amp, a[1] + (b[1] - a[1]) * t + nz * amp], n: [nx, nz], s }); }
      run += l; }
    const levels = [5.2, 9.3, 13.4, 17.5, 21.6, 25.7], pts = wave.map((q) => q.p), lip = wave.map((q) => [q.p[0] + q.n[0] * (near ? .28 : .65), q.p[1] + q.n[1] * (near ? .28 : .65)]);
    for (let i = 0; i + 1 < wave.length; i++) { const a = pts[i], b = pts[i + 1], n = [b[1] - a[1], 0, a[0] - b[0]], mat = Math.floor((wave[i].s + .1) / 2.4) % 2 ? 'wave2' : 'wave';
      k.quad('glass', [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 5.2, b[1]], [a[0], 5.2, a[1]], n);
      k.quad(mat, [a[0], 5.2, a[1]], [b[0], 5.2, b[1]], [b[0], 26.6, b[1]], [a[0], 26.6, a[1]], n);
      k.quad(mat, [a[0], 26.6, a[1]], [b[0], 26.6, b[1]], [b[0], 26.6, b[1] + .01], [a[0], 26.6, a[1] + .01], [0, 1, 0]);
      k.quad('steel', [a[0], 25.7, a[1]], [b[0], 25.7, b[1]], [b[0], 26.6, b[1]], [a[0], 26.6, a[1]], [-n[0], 0, -n[2]]); }
    for (const y of near ? levels : [5.2, 13.4, 21.6, 25.7]) strip('trim', 'trim', pts, lip, y, y + (near ? .24 : .4));
    if (near) for (let i = 0; i < wave.length; i += 3) { const q = wave[i], t = [-q.n[1] * .09, q.n[0] * .09], o = [q.p[0] + q.n[0] * .16, q.p[1] + q.n[1] * .16]; k.quad('trim', [o[0] - t[0], 0, o[1] - t[1]], [o[0] + t[0], 0, o[1] + t[1]], [o[0] + t[0], 5.2, o[1] + t[1]], [o[0] - t[0], 5.2, o[1] - t[1]], [q.n[0], 0, q.n[1]]); }
    const back = [[50, -75], [35, -74], [5, -73], [5, -79], [-3, -79], [-7, -103], [-21, -103]], HOLE = [[34, -99], [0, -104], [0, -84], [33, -85]];
    k.flat('roof', [...pts.filter((_, i) => i % 2 === 0 || i === pts.length - 1), ...back], 25.7, true, [HOLE]);
    const sides = [wave.at(-1).p, ...back, wave[0].p];
    for (let i = 0; i + 1 < sides.length; i++) { const a = sides[i], b = sides[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(0, Math.floor(l / (near ? 3.4 : 6.8)));
      k.wall('stone', a, b, 0, 25.7, (near ? levels.slice(0, -1) : [5.2, 13.4]).flatMap((y) => n ? bays(n, 0, l, { w: near ? 2.1 : 3.6, y0: y + .9, y1: y + (near ? 3.3 : 6), depth: .3 }) : [])); }
    k.walls('wave', HOLE, 5.6, 25.7, (i, l) => bays(Math.round(l / (near ? 3 : 8)), 0, l, { w: near ? 2.5 : 6, y0: 6.4, y1: 25, depth: .2 }), { keep: true });
    if (near) for (let i = 0; i < 4; i++) edge(HOLE[i], HOLE[(i + 1) % 4], (l) => { for (const y of levels.slice(1, -1)) box('trim', 0, l, y, y + .24, -.26, .25, 's'); });
    k.flat('skylight', HOLE, 5.65);
    // Set-back top storey and roof plant.
    for (const [r, top] of [[[[-14, -114.5], [44, -105.5], [43, -101], [-14, -108]], 29], [[[37, -101], [47.5, -101], [46, -78], [37, -78]], 29], [[[8, -81], [35, -81], [35, -76], [8, -76]], 28.4], [[[-17, -107], [-4, -107], [-3, -90], [-15, -90]], 28.6]]) {
      k.walls('stone', r, 25.7, top, (i, l) => bays(Math.max(1, Math.round(l / (near ? 4 : 9))), 0, l, { w: near ? 2.8 : 6, y0: 26.3, y1: top - .5, depth: .25 })); k.flat('zinc', outward(r), top); }
    for (const [x, z, w, d] of [[-8, -111, 4, 3], [2, -109.5, 4, 3], [12, -108, 4, 3], [22, -106.5, 4, 3], [43, -90, 4, 9]]) k.block('zinc', [x, 30, z], [w, 2, d]);
  });
  return k.finish();
}
