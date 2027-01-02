// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './la-station-ile-des-soeurs-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: X along the roof from its north-west end, +Z towards the boulevard (south-west).
export const FRAME = { x: -5.8, z: -23.7, r: 45.9 * Math.PI / 180 };
const LEN = 50.2, WIDTH = 22.4, SOFFIT = 3.85, TOP = 4.6;
export const COLUMN_U = [13, 25, 37], COLUMN_W = [4.2, 18.2];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k;
  const box = (mat, x0, x1, y0, y1, z0, z1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  /** A wall from a to c (outside on the left of the walk, -Z inside fn). */
  const face = (a, c, fn) => { const dx = c[0] - a[0], dz = c[1] - a[1]; k.within({ x: a[0], z: a[1], r: Math.atan2(dz, dx) }, () => fn(Math.hypot(dx, dz))); };
  /** Floor-to-ceiling glass in slender black steel: pane, mullions, sill and head. */
  const curtain = (a, c, pitch = 1.7, doors = []) => face(a, c, (L) => {
    const n = Math.max(1, Math.round(L / pitch));
    k.wall('glass', [0, 0], [L, 0], 0, SOFFIT);
    const step = near ? 1 : 2, t = near ? .1 : .18, d = near ? .14 : .3;
    for (let i = 0; i <= n; i += step) { const u = Math.min(L - t / 2, Math.max(t / 2, i * L / n)); box('steel', u - t / 2, u + t / 2, 0, SOFFIT, -d, 0, 'bts'); }
    box('steel', 0, L, 0, .16, -d, 0, 'bs'); box('steel', 0, L, SOFFIT - .22, SOFFIT, -d, 0, 'bts');
    box('steel', 0, L, 2.55, 2.66, -d * .8, 0, 's');
    for (const u of doors) { for (const s of [-1, 1]) box('steel', u + s * .95 - .08, u + s * .95 + .08, 0, 2.6, -d - .05, 0, 'bs'); box('steel', u - .06, u + .06, 0, 2.6, -d - .05, 0, 'bs'); }
  });

  k.within(FRAME, () => {
    // ---- The roof: a thin black steel tray, its deep fascia and a soffit with beams.
    const roof = [[0, 0], [LEN, 0], [LEN, WIDTH], [0, WIDTH]];
    k.walls('steel', roof, SOFFIT, TOP);
    k.flat('roof', roof, TOP);
    k.flat('steel', roof, SOFFIT, false);
    // Coping and flange lines along the fascia.
    k.band('steel', roof, TOP - .12, TOP, .08, { under: true });
    k.band('steel', roof, SOFFIT - .06, SOFFIT + .06, .1, { under: true });
    // Rooftop plant seen on the aerial.
    for (const [u, w, x, z, h] of [[3, 5, 1.4, 1.4, .5], [8, 9, 2.2, 1.6, .8], [15, 17, .8, .8, .35], [44, 12, 1.1, 1.1, .4]]) box('white', u - x / 2, u + x / 2, TOP - .14, TOP + h, w - z / 2, w + z / 2);

    // ---- Black steel columns, an H section with base plates.
    for (const u of COLUMN_U) for (const w of COLUMN_W) {
      if (near) { for (const s of [-1, 1]) box('steel', u - .17, u + .17, 0, SOFFIT, w + s * .13 - .035, w + s * .13 + .035, 'bt'); box('steel', u - .045, u + .045, 0, SOFFIT, w - .1, w + .1, 'btns'); box('steel', u - .28, u + .28, 0, .06, w - .28, w + .28); }
      else box('steel', u - .18, u + .18, 0, SOFFIT, w - .18, w + .18, 'bt');
    }
    // Ceiling beams across the court and the fluorescent rows below the soffit.
    for (const u of [13, 17, 21, 25, 29, 33, 37]) if (near || COLUMN_U.includes(u)) box('steel', u - .12, u + .12, SOFFIT - .22, SOFFIT, .2, WIDTH - .2, 't');
    for (const w of [5.6, 9.2, 13.2, 16.8]) for (const [a, b] of [[13.5, 18.5], [19.5, 24.5], [25.5, 30.5], [31.5, 36.5]]) box('lamp', a, b, SOFFIT - .3, SOFFIT - .22, w - (near ? .14 : .2), w + (near ? .14 : .2), '');

    // ---- North-west pavilion: buff brick round the service rooms, a glazed front to the court.
    const N0 = .7, N1 = 11, S0 = .8, S1 = WIDTH - .9;
    k.wall('brick', [N0, S0], [N1, S0], 0, SOFFIT, [{ u: 7.6, w: 1.1, y0: 0, y1: 2.6, glass: 'steel', depth: .12 }]);
    k.wall('brick', [N1, S1], [N0, S1], 0, SOFFIT);
    k.wall('brick', [N0, S1], [N0, S0], 0, SOFFIT, [{ u: 2.2, w: 1.5, y0: 0, y1: 3.5, glass: 'steel', depth: 1.1 }, { u: 9, w: 1.1, y0: 0, y1: 2.6, glass: 'steel', depth: .15 }, { u: 14, w: 1.3, y0: 1.2, y1: 2.8, glass: 'glass', depth: .15 }]);
    curtain([N1, S0 + 2], [N1, S1 - 2], 1.75, [9]);
    for (const [a, b] of [[S0, S0 + 2], [S1 - 2, S1]]) k.wall('brick', [N1, a], [N1, b], 0, SOFFIT);
    // Its low concrete apron.
    k.prism('paving', [[.2, .2], [N1 + .9, .2], [N1 + .9, WIDTH - .2], [.2, WIDTH - .2]], 0, .12);

    // ---- South-east pavilion: all glass in black steel.
    const G0 = 39.2, G1 = 49.6, H0 = 3.9, H1 = 17.3;
    curtain([G0, H0], [G1, H0]); curtain([G1, H0], [G1, H1]); curtain([G1, H1], [G0, H1]); curtain([G0, H1], [G0, H0], 1.7, [6.7]);
    k.prism('paving', [[G0 - .9, H0 - .9], [G1 + .9, H0 - .9], [G1 + .9, H1 + .9], [G0 - .9, H1 + .9]], 0, .12);

    // ---- The pump court: two islands with the white geothermal shafts that took the pumps' places.
    for (const u of [19, 31]) {
      k.prism('paving', [[u - .7, 5.4], [u + .7, 5.4], [u + .7, 17], [u - .7, 17]], 0, .18);
      for (const w of [7.6, 11.2, 14.8]) {
        const s = near ? 10 : 6;
        k.lathe('white', u, w, [[.3, .18], [.3, 2.15]], s, { crisp: true });
        k.lathe('white', u, w, [[.42, 2.15], [.42, 2.45], [0, 2.52]], s, { crisp: true });
        if (near) { k.lathe('steel', u, w, [[.31, 1.82], [.31, 2.06]], s, { crisp: true }); }
      }
    }
    // The attendant's glazed booth with its own thin roof.
    const b0 = 22.9, b1 = 27.1, c0 = 12.6, c1 = 15.4;
    for (const [a, c] of [[[b0, c0], [b1, c0]], [[b1, c0], [b1, c1]], [[b1, c1], [b0, c1]], [[b0, c1], [b0, c0]]]) face(a, c, (L) => {
      k.wall('glass', [0, 0], [L, 0], .18, 2.6);
      const n = L > 3 ? 3 : 2, d = near ? .1 : .27;
      for (let i = 0; i <= n; i++) { const u = Math.min(L - .06, Math.max(.06, i * L / n)); box('steel', u - .06, u + .06, .18, 2.6, -d, 0, 'bts'); }
      box('steel', 0, L, .18, .9, -d, 0, 's');
    });
    k.prism('white', [[b0 - .35, c0 - .35], [b1 + .35, c0 - .35], [b1 + .35, c1 + .35], [b0 - .35, c1 + .35]], 2.6, 2.82, { cap: 'roof', bottom: true });
    k.prism('paving', [[b0 - .6, c0 - .6], [b1 + .6, c0 - .6], [b1 + .6, c1 + .6], [b0 - .6, c1 + .6]], 0, .18);
  });
  return k.finish();
}
