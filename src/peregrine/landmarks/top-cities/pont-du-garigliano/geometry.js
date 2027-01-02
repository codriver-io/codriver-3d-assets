// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from '../paris-monuments-kit.js';
import { roadBridge } from '../paris-monuments-bridges.js';
import { SPEC, PALETTES } from './config.js';
import { DECK, toStreet } from './pont-du-garigliano-profile.js';

// Local frame: middle of the bridge; +X is the 15th arrondissement, -X the 16th. y = 0 is the low quay.
export const PIERS = [-49, 45], ENDS = [-107, 103];
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', walk: 'asphalt', lampIron: 'steel', rib: 'steel' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const [zn, zs] = [-12.6, 12.6], b = roadBridge(k, { x0: ENDS[0] - 3, x1: ENDS[1] + 3, sides: [zn, zs], road: [-9.4, 9.4], deck: DECK }); b.surface();
    // Green steel girders, deep over the piers and slender in the middle of the spans, under a wide overhanging deck.
    const st = [ENDS[0], ...PIERS, ENDS[1]], depth = (x) => { let d = 1e9; for (const p of PIERS) d = Math.min(d, Math.abs(x - p) / 46); return 2 + 2.5 * Math.max(0, 1 - d) ** 2; }, n = near ? 36 : 14, xs = [...Array(n + 1)].map((_, i) => st[0] + 210 * i / n), half = 8.6;
    for (let i = 0; i < n; i++) { const [a, c] = [xs[i], xs[i + 1]], [ta, tc] = [DECK(a), DECK(c)]; for (const s of [-1, 1]) { k.quad('steel', [a, ta - depth(a), s * half], [c, tc - depth(c), s * half], [c, tc - .75, s * half], [a, ta - .75, s * half], [0, 0, s]); k.quad('shade', [a, ta - .75, s * half], [c, tc - .75, s * half], [c, tc - .75, s * 12.6], [a, ta - .75, s * 12.6], [0, -1, 0]);
      k.quad('steel', [a, ta - .75, s * 12.6], [c, tc - .75, s * 12.6], [c, tc + 1.15, s * 12.6], [a, ta + 1.15, s * 12.6], [0, 0, s]); k.quad('steel', [a, ta + .16, s * 12.4], [c, tc + .16, s * 12.4], [c, tc + 1.15, s * 12.4], [a, ta + 1.15, s * 12.4], [0, 0, -s]); k.quad('steel', [a, ta + 1.15, s * 12.4], [c, tc + 1.15, s * 12.4], [c, tc + 1.15, s * 12.6], [a, ta + 1.15, s * 12.6], [0, 1, 0]); }
      k.quad('shade', [a, ta - depth(a), -half], [c, tc - depth(c), -half], [c, tc - depth(c), half], [a, ta - depth(a), half], [0, -1, 0]); }
    if (near) for (let i = 0; i <= 105; i++) { const x = st[0] + 2 * i, y = DECK(x); for (const s of [-1, 1]) k.block('rib', [x, y + .2, s * 12.72], [.18, 1.8, .24], { skip: 'bt' }); }
    // Two splayed white piers on each line, widening upwards to the girders.
    const leg = (x, s, y0, wide) => { const R = (w, d, z) => [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x - w / 2, z + d / 2]], top = DECK(x) - depth(x) - .3; k.loft('stone', R(4.4 * wide, 4.6, s * 4.3), y0, R(6.6 * wide, 5.4, s * 7.1), top); k.flat('stone', R(6.6 * wide, 5.4, s * 7.1), top); };
    for (const x of PIERS) for (const s of [-1, 1]) { leg(x, s, -3, 1); if (near) k.block('trim', [x, DECK(x) - depth(x) - .15, s * 7.1], [1.6, .3, 2.4], { skip: '' }); else k.block('stone', [x, DECK(x) - depth(x) - .15, s * 7.1], [3, .3, 3], { skip: 'bt' }); }
    for (const [x, s] of [[ENDS[0], -1], [ENDS[1], 1]]) { k.block('stone', [x + s * 1.5, (DECK(x) - .3 - 3) / 2, 0], [3, DECK(x) + 2.7, 25.2], { skip: 'bt' }); k.block('trim', [x + s * 1.5, DECK(x) + .7, -12.3], [3, 1.1, .6], {}); k.block('trim', [x + s * 1.5, DECK(x) + .7, 12.3], [3, 1.1, .6], {}); }
    // Tall lamp masts bending over the road.
    for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const x = -88 + i * 29, y = DECK(x) + .16, z = s * 11.6; k.limb('lampIron', [x, y, z], [x, y + 6, z], .14, .11, near ? 6 : 3); const c = near ? [[0, 6], [.35, 7.6], [1.1, 8.9], [2.3, 9.7], [3.8, 9.9]] : [[0, 6], [1.3, 9], [3.8, 9.9]]; for (let j = 1; j < c.length; j++) k.limb('lampIron', [x, y + c[j - 1][1], z - s * c[j - 1][0]], [x, y + c[j][1], z - s * c[j][0]], .1, .08, near ? 5 : 3); if (near) k.block('lamp', [x, y + 9.95, z - s * 4.4], [.35, .16, 1.3], { skip: '' }); else k.block('lamp', [x, y + 9.95, z - s * 4.3], [.5, .3, 1.3], { skip: '' }); }
  });
  return toStreet(k.finish());
}
