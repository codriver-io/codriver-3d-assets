// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Estacade du pont Champlain: 74 wall piers with pointed upstream noses under a straight 2 km service deck.
// Drawn along X (west to east), upstream towards +Z, then turned once onto the mapped axis.
import { masonry } from './estacade-champlain-parts.js';
import { SPEC, PALETTES } from './config.js';

export const LENGTH = 2069, AXIS = 6.548 * Math.PI / 180, DECK = 11.5;
const WIDE = [528, 581, 634.2, 687.5]; // the four 5 m piers of the three 53 m spans
/** Pier stations from the west end, read on the aerial. */
export const PIERS = [
  ...Array.from({ length: 19 }, (_, i) => 14.5 + i * 27.03), ...WIDE,
  ...Array.from({ length: 51 }, (_, i) => 687.5 + (i + 1) * 26.8),
].filter((s) => s < LENGTH - 8);
const RAMP = 78;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k, H = LENGTH / 2, a = -H, z = H;
  /** A bar of the deck's section: top, bottom and both sides along the whole length. */
  const slab = (mat, z0, z1, y0, y1, { from = a, to = z, under = true, ends = false } = {}) => {
    k.quad(mat, [from, y1, z0], [to, y1, z0], [to, y1, z1], [from, y1, z1], [0, 1, 0]);
    if (under) k.quad(mat, [from, y0, z0], [to, y0, z0], [to, y0, z1], [from, y0, z1], [0, -1, 0]);
    k.quad(mat, [from, y0, z0], [to, y0, z0], [to, y1, z0], [from, y1, z0], [0, 0, -1]);
    k.quad(mat, [from, y0, z1], [to, y0, z1], [to, y1, z1], [from, y1, z1], [0, 0, 1]);
    if (ends) for (const x of [from, to]) k.quad(mat, [x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0], [Math.sign(x), 0, 0]);
  };
  k.within({ r: AXIS }, () => {
    slab('concrete', -6.3, 6.2, 11.05, DECK, { ends: true });
    slab('steel', -5.7, -4.5, 9.9, 11.05); slab('steel', 1.3, 2.4, 9.9, 11.05); slab('steel', 5.1, 5.9, 9.9, 11.05); if (near) slab('steel', -2.1, -1.1, 9.9, 11.05);
    // the old two-lane service road, and the darker cycle path upstream of it
    k.quad('road', [a, DECK + .12, -5.6], [z, DECK + .12, -5.6], [z, DECK + .12, 1.9], [a, DECK + .12, 1.9], [0, 1, 0]);
    k.quad('path', [a, DECK + .12, 2.9], [z, DECK + .12, 2.9], [z, DECK + .12, 5.7], [a, DECK + .12, 5.7], [0, 1, 0]);
    k.quad('line', [a, DECK + (near ? .22 : .4), -2], [z, DECK + (near ? .22 : .4), -2], [z, DECK + (near ? .22 : .4), -1.78], [a, DECK + (near ? .22 : .4), -1.78], [0, 1, 0]);
    for (const s of PIERS) {
      const x = s - H, w = WIDE.includes(s) ? 2.5 : 1.85, foot = -9.1;
      // wall pier: battered downstream end, plain flanks, a flat seat under the girders
      for (const e of [-1, 1]) k.poly('pier', [[x + e * w, 0, foot], [x + e * w, 0, 7], [x + e * w, 9.9, 7], [x + e * w, 9.9, -6.4]], [e, 0, 0]);
      k.quad('pier', [x - w, 0, foot], [x + w, 0, foot], [x + w, 9.9, -6.4], [x - w, 9.9, -6.4], [0, .2, -1]);
      k.quad('pier', [x - w, 9.9, -6.4], [x + w, 9.9, -6.4], [x + w, 9.9, 6.5], [x - w, 9.9, 6.5], [0, 1, 0]);
      // pointed nose: rises past the path with a chamfered cap
      const y1 = 11.2, y2 = 12.1, nose = 10.6;
      k.quad('pier', [x - w, 0, 7], [x, 0, nose], [x, y1, nose], [x - w, y1, 7], [-1, 0, .7]);
      k.quad('pier', [x + w, 0, 7], [x, 0, nose], [x, y1, nose], [x + w, y1, 7], [1, 0, .7]);
      k.quad('pier', [x - w, 9.9, 6.5], [x + w, 9.9, 6.5], [x + w, y1, 6.5], [x - w, y1, 6.5], [0, 0, -1]);
      for (const e of [-1, 1]) k.quad('pier', [x + e * w, 9.9, 6.5], [x + e * w, 9.9, 7], [x + e * w, y1, 7], [x + e * w, y1, 6.5], [e, 0, 0]);
      const tip = [x, y2, 7.7]; for (const [p, q, h] of [[[x - w, y1, 6.5], [x + w, y1, 6.5], [0, .5, -1]], [[x - w, y1, 7], [x, y1, nose], [-1, .8, .6]], [[x + w, y1, 7], [x, y1, nose], [1, .8, .6]], [[x - w, y1, 6.5], [x - w, y1, 7], [-1, .8, 0]], [[x + w, y1, 6.5], [x + w, y1, 7], [1, .8, 0]]]) k.poly('pier', [p, q, tip], h);
      if (near) {
        for (const e of [-1, 1]) k.quad('slot', [x + e * (w + .12), .6, 5.2], [x + e * (w + .12), .6, 6], [x + e * (w + .12), 9.6, 6], [x + e * (w + .12), 9.6, 5.2], [e, 0, 0]);
        k.quad('rail', [x - .6, DECK + .34, -5.6], [x + .6, DECK + .34, -5.6], [x + .6, DECK + .34, 1.9], [x - .6, DECK + .34, 1.9], [0, 1, 0]);
      }
    }
    // pipe rails: downstream kerb, between road and path, and the river side of the path
    for (const [d, bars] of [[-6.05, [.45, .85, 1.3]], [2.35, [.45, .85, 1.3]], [6, [.2, .75, 1.35]]]) {
      for (const h of near ? bars : [bars[0] + .15, bars[2]]) k.beam('rail', [a, DECK + h, d], [z, DECK + h, d], near ? .13 : .22, near ? .13 : .26, { caps: true });
      const step = near ? 4.5 : 27; for (let x = a + .1; x < z; x += step) k.block('rail', [x, DECK + .65, d], [near ? .16 : .3, 1.3, near ? .16 : .3], { skip: near ? 'bt' : 'bt' });
    }
    // lamp posts on every pier nose, outside the river rail, their arms reaching in over the path
    for (const s of PIERS) {
      const x = s - H; k.beam('rail', [x, 11.1, 6.7], [x, DECK + 7.8, 6.7], near ? .18 : .32); k.beam('rail', [x, DECK + 7.7, 6.7], [x, DECK + 7.7, 3.9], near ? .12 : .24);
      k.block('lamp', [x, DECK + 7.62, 4.2], [.35, .16, 1], { skip: '' });
    }
    // banks: the real shores rise to the deck; on a flat map a grass embankment carries the path down
    for (const e of [-1, 1]) k.within({ x: e * H, r: e < 0 ? Math.PI : 0 }, () => {
      const T = 6.3, F = 17, y = DECK, L = RAMP, mid = e < 0 ? -4.3 : 4.3;
      k.quad('grass', [0, y, -T], [0, y, T], [L, .1, 4], [L, .1, -4], [0, 1, 0]);
      for (const c of [-1, 1]) { k.poly('grass', [[0, y, c * T], [L, .1, c * 4], [0, 0, c * F]], [.2, .7, c]); }
      k.poly('concrete', [[0, 0, -F], [0, 0, F], [0, y - .3, T], [0, y - .3, -T]], [-1, 0, 0]);
      const by = near ? .14 : .3, path = (m, w0, w1, up) => k.quad(m, [0, y + up, mid - w0], [0, y + up, mid + w0], [L, .1 + up, w1], [L, .1 + up, -w1], [.1, 1, 0]);
      path('path', 1.5, 1.5, by);
    });
  });
  return k.finish();
}
