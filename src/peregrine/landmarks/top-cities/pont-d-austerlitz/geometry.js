import { masonry } from '../paris-monuments-kit.js';
import { roadBridge } from '../paris-monuments-bridges.js';
import { SPEC, PALETTES } from './config.js';
import { DECK, toStreet } from './pont-d-austerlitz-profile.js';

// Local frame: middle of the bridge; -X is the left bank (Jardin des plantes), +X the right bank. y = 0 is the low quay.
export const PIERS = [-54, -18.4, 17.1, 52.6], T = 1.75;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', ring: 'stone', walk: 'asphalt', lampIron: 'shade' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const [zn, zs] = [-15.3, 15.5], b = roadBridge(k, { x0: -90, x1: 89, sides: [zn, zs], road: [-9.6, 11], deck: DECK }), s = -.9, st = [-87.4, ...PIERS.flatMap((x) => [x - T, x + T]), 86];
    b.surface(); b.edges({ h: 1.05, t: .5, by: .55, cornice: .6 });
    // Five equal flat arches with tall pale voussoirs.
    for (let i = 0; i < 5; i++) { const [a, c] = [st[2 * i], st[2 * i + 1]]; b.vault({ a, b: c, spring: s, crown: Math.min(DECK(a), DECK(c)) - 1.75, power: .95, ring: 1.5, proud: .22 }); }
    for (const x of PIERS) {
      b.pier(x - T, x + T, { lo: s, nose: 2.1, round: true, top: -.3, rise: .7 });
      // Dark carved trophy on every pier, under a block that breaks the parapet.
      for (const [z, r] of [[zn, 0], [zs, Math.PI]]) k.within({ x, z, r }, () => {
        const y = DECK(x), mid = (y + .6) / 2; k.block('stone', [0, y + .62, -.42], [3.4, 1.7, 1], { skip: '' }); const d = near ? .24 : .5, half = [[1.4, 1.2], [2.3, 3], [4.4, 4.9], [6, 5.7], [6, y - .85]], o = [...half, ...half.map(([u, v]) => [-u, v]).reverse()]; k.poly('carving', o.map(([u, v]) => [u, v, -d]), [0, 0, -1]); if (near) o.forEach((p, i) => { const q = o[(i + 1) % o.length]; k.quad('carving', [p[0], p[1], -d], [q[0], q[1], -d], [q[0], q[1], 0], [p[0], p[1], 0], [p[0] + q[0], (p[1] + q[1]) / 2 - 4.6, 0]); });
        if (near) { k.block('trim', [0, y + 1.56, -.42], [3.7, .22, 1.24], {}); k.block('trim', [0, .75, -.4], [3.3, .4, .8], { skip: 's' }); for (const [bx, by, w, h] of [[0, mid + 1.4, 1, .95], [-.7, mid, .65, 1.2], [.7, mid, .65, 1.2], [0, mid - 1.5, .85, .85], [-2.4, 5.6, .9, .7], [2.4, 5.6, .9, .7], [-4.3, 6.2, .9, .5], [4.3, 6.2, .9, .5], [-1.8, 4.1, .5, .7], [1.8, 4.1, .5, .7]]) k.boss('carving', bx, by, -d, w, h, .35, bx < 0 ? -1 : 1, 8); }
      });
    }
    b.pier(-90, st[0], { lo: s, west: false }); b.pier(86, 89, { lo: s, hi: s, east: false }); b.end(-90, -1, -2.95); b.end(89, 1, -2.95);
    for (let i = 0; i < 6; i++) for (const z of [-10.4, 11.8]) b.lamp(-80 + i * 31.5, z, 7.5);
  });
  return toStreet(k.finish());
}
