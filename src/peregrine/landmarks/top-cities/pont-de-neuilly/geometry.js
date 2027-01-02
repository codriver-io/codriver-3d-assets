// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, rect } from './pont-de-neuilly-parts.js';
import { SPEC, PALETTES } from './config.js';
import { toStreet } from './pont-de-neuilly-profile.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { lamp: 'steel', rail: 'steel' } }), { near } = k, q = classic(k, { wall: 'stone', trim: 'stone' });
  // X runs from the Courbevoie bank to Neuilly. Quays are y = 0, the road is 7.8 m higher and the river 4.7 m lower.
  k.within({ x: 23.6, z: 13.8, r: 25.55 * Math.PI / 180 }, () => {
    const ROAD = 7.8, HW = 23, FOOT = -6.4;
    // Two steel arches: a set of slim curved ribs with white posts up to the deck.
    const span = (x0, x1) => { const L = x1 - x0, mid = (x0 + x1) / 2, n = near ? 24 : 12, foot = -3.4, crown = 5.2, y = (x) => crown - (crown - foot) * ((x - mid) / (L / 2)) ** 2, m = near ? 9 : 4, Z = Array.from({ length: m }, (_, i) => -20.6 + 41.2 * i / (m - 1));
      Z.forEach((z, r) => { const edge = r === 0 || r === m - 1, w = near ? .35 : .8, d = edge ? 1.8 : near ? 1.2 : 1.7; for (let i = 0; i < n; i++) { const a = x0 + L * i / n, b = x0 + L * (i + 1) / n, [ya, yb] = [y(a), y(b)]; for (const s of [-1, 1]) k.quad('steel', [a, ya - d / 2, z + s * w], [b, yb - d / 2, z + s * w], [b, yb + d / 2, z + s * w], [a, ya + d / 2, z + s * w], [0, 0, s]); k.quad('steel', [a, ya - d / 2, z - w], [b, yb - d / 2, z - w], [b, yb - d / 2, z + w], [a, ya - d / 2, z + w], [0, -1, 0]); if (edge) k.quad('steel', [a, ya + d / 2, z - w], [b, yb + d / 2, z - w], [b, yb + d / 2, z + w], [a, ya + d / 2, z + w], [0, 1, 0]); }
        const step = near ? 4.35 : 10; for (let x = x0 + step * .7; x < x1 - 1; x += step) { const b = y(x) + d / 2 - .1; if (6 - b < .5) continue; if (edge || near && r % 2 === 0) k.block('post', [x, (b + 6) / 2, z], [near ? .5 : 1.2, 6 - b, near ? .7 : 1.6], { skip: 'bt' }); } });
      if (near) for (let i = 2; i < n - 1; i += 2) { const x = x0 + L * i / n; k.block('steel', [x, y(x), 0], [.3, .5, 41], { skip: 'ns' }); } };
    span(-97, -14.6); span(47.4, 110.6);
    // Deck: dark steel fascia over a pale cantilevered slab, carriageways either side of the metro.
    const deck = rect(211.5, 2 * HW, 6.6, 0); k.walls('steel', deck, 6.9, ROAD + .1); k.walls('concrete', rect(211.5, 2 * HW - .8, 6.6, 0), 6.1, 6.9); k.flat('concrete', deck, 6.9, false, [rect(211.5, 2 * HW - .8, 6.6, 0)]); k.flat('concrete', rect(211.5, 2 * HW - .8, 6.6, 0), 6.1, false);
    const lane = (mat, z0, z1, y) => k.quad(mat, [-99.15, y, z0], [112.35, y, z0], [112.35, y, z1], [-99.15, y, z1], [0, 1, 0]);
    lane('concrete', -HW, -17.2, ROAD + .25); lane('asphalt', -17.2, -4.6, ROAD); lane('ballast', -4.6, 2.4, ROAD + .05); lane('asphalt', 2.4, 17.2, ROAD); lane('concrete', 17.2, HW, ROAD + .25);
    for (const [z, s] of [[-17.2, 1], [17.2, -1]]) k.quad('concrete', [-99.15, ROAD, z], [112.35, ROAD, z], [112.35, ROAD + .25, z], [-99.15, ROAD + .25, z], [0, 0, s]);
    for (const z of [-HW, HW]) k.quad('steel', [-99.15, ROAD + .1, z], [112.35, ROAD + .1, z], [112.35, ROAD + .25, z], [-99.15, ROAD + .25, z], [0, 0, Math.sign(z)]);
    for (const x of [-99.15, 112.35]) for (const s of [-1, 1]) k.quad('concrete', [x, ROAD, s * 17.2], [x, ROAD, s * HW], [x, ROAD + .25, s * HW], [x, ROAD + .25, s * 17.2], [Math.sign(x), 0, 0]);
    // Metro line 1 between tall screens.
    for (const z of [-4.6, 2.4]) { k.block('coping', [6.6, ROAD + .45, z], [211.5, .8, .6]); k.block('rail', [6.6, ROAD + 1.9, z], [211.5, 2.2, near ? .14 : .4], { skip: 'b' }); if (near) for (let x = -98; x < 112; x += 6) k.block('rail', [x, ROAD + 1.95, z], [.24, 2.3, .4], { skip: 'b' }); }
    if (near) for (const c of [-2.9, .7]) for (const g of [-.75, .75]) k.quad('steel', [-99.15, ROAD + .2, c + g - .1], [112.35, ROAD + .2, c + g - .1], [112.35, ROAD + .2, c + g + .1], [-99.15, ROAD + .2, c + g + .1], [0, 1, 0]);
    // Railings and tall lamp standards.
    for (const s of [-1, 1]) { const z = s * (HW - .25); for (const [a, b] of [[-95, -17], [50, 108]]) { const L = b - a; k.block('steel', [(a + b) / 2, ROAD + 1.3, z], [L, near ? .14 : .4, near ? .18 : .5], { skip: '' }); if (near) { for (const y of [.55, .8, 1.05]) k.block('steel', [(a + b) / 2, ROAD + y, z], [L, .07, .08], { skip: 'ew' }); } for (let x = a; x <= b + .1; x += near ? 3.25 : 13) k.block('steel', [x, ROAD + .78, z], [near ? .2 : .5, 1.05, near ? .25 : .5], { skip: 'b' }); }
      for (let x = -84; x < 108; x += near ? 27 : 54) { k.block('steel', [x, ROAD + 5.9, s * 18.2], [near ? .22 : .6, 11.4, near ? .22 : .6], { skip: 'b' }); k.block('lamp', [x, ROAD + 11.7, s * 17.8], [.7, .45, 1.6], { skip: '' }); } }
    // Dressed-stone abutments on the banks and either side of the island, with a coping and rounded shoulders.
    for (const x of [-99.6, -11.9, 44.7, 113]) { k.block('stone', [x, (FOOT + 6.1) / 2, 0], [5, 6.1 - FOOT, 45.2], { skip: 'b' }); for (const s of [-1, 1]) { k.block('stone', [x, (FOOT + 7.6) / 2, s * 24.6], [6.6, 7.6 - FOOT, 4.4], { skip: 'b' }); k.block('coping', [x, 8.2, s * 24.8], [7.6, 1.6, 5], { skip: '' }); k.block('stone', [x, 9.5, s * 24.8], [6.4, 1.1, 4], { skip: 'b' }); k.lathe('stone', x, s * 26.6, [[2.7, FOOT], [2.7, 5.4], [3.3, 6.4], [3.3, 7.4]], near ? 14 : 8); k.block('coping', [x, 1.2, s * 24.7], [7, .6, 4.9], { skip: '' }); } }
    // Island: solid walls under the road and a monumental stair on each side.
    for (const s of [-1, 1]) { const z = s * 22.6; k.wall('stone', s < 0 ? [-9.4, z] : [42.2, z], s < 0 ? [42.2, z] : [-9.4, z], FOOT, 6.1); k.block('coping', [16.4, ROAD + .85, s * 23.3], [50, 1.1, .8], { skip: '' });
      k.block('stone', [16.4, (FOOT + 7.4) / 2, s * 27], [13, 7.4 - FOOT, 8], { skip: 'b' }); k.wall('coping', s < 0 ? [9.9, -31.02] : [22.9, 31.02], s < 0 ? [22.9, -31.02] : [9.9, 31.02], 7.4, 8.4);
      for (const e of [-1, 1]) { const n = near ? 14 : 5, run = 13; for (let i = 0; i < n; i++) { const h = 7.2 * (1 - (i + .5) / n); k.block('stone', [16.4 + e * (6.5 + (i + .5) * run / n), (FOOT + h) / 2, s * 28], [run / n, h - FOOT, 5], { skip: 'b' }); } for (const d of [-1, 1]) q.beam('coping', [16.4 + e * 6.5, 8.4, s * 28 + d * 2.7], [16.4 + e * 19.5, 1.2, s * 28 + d * 2.7], .5, 1.6); } }
  });
  return toStreet(k.finish());
}
