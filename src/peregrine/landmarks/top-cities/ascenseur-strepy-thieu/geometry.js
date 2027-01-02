// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Strépy-Thieu boat lift: a concrete spine 100 m high with a dark glazed machine hall across
// its top, standing on two rows of red-brown columns, and two canal channels that arrive on
// piers from the hill behind. The downstream front faces -Z.
import { masonry, rect, bays } from './ascenseur-strepy-thieu-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rib: 'concrete', frame: 'panel', light: 'roof', pale: 'concrete' } }), { near } = k, N = (a, b) => (near ? a : b);
  const S = [-1, 1];
  // The real structure is centred 88 m in front of the model's origin, so the channels fit behind it.
  k.within({ r: 212.2 * Math.PI / 180 }, () => k.within({ z: -88 }, () => {
    const F = -61.3, B = 70;
    // ================= central concrete spine =================
    const X = 10.8, spine = [[-X, F - 4], [-6, F - 12.6], [6, F - 12.6], [X, F - 4], [X, B - 1], [-X, B - 1]]; k.prism('concrete', spine, 0, 104.4, {}); k.prism('concrete', [[-13.4, F], [-13.4, F - 6], [-X, F - 8], [X, F - 8], [13.4, F - 6], [13.4, F]], 0, 14, {});
    k.within({ z: F - 12.6 }, () => {
      // Upright fins on the prow: long ones below, short ones under the hall and at the crown.
      for (const x of N([-4.6, -2.3, 0, 2.3, 4.6], [-3.4, 0, 3.4])) { const w = .55; for (const [y0, y1, d] of [[14, 38, 1.8], [58, 79, 1.3], [84, 92, 1.2]]) { k.poly('rib', [[x - w, y0, 0], [x - w, y0, -d], [x - w, y1 - 5, -d], [x - w, y1, 0]], [-1, 0, 0]); k.poly('rib', [[x + w, y0, 0], [x + w, y0, -d], [x + w, y1 - 5, -d], [x + w, y1, 0]], [1, 0, 0]); k.quad('rib', [x - w, y0, -d], [x + w, y0, -d], [x + w, y1 - 5, -d], [x - w, y1 - 5, -d], [0, 0, -1]); k.quad('rib', [x - w, y1 - 5, -d], [x + w, y1 - 5, -d], [x + w, y1, 0], [x - w, y1, 0], [0, .4, -1]); k.quad('rib', [x - w, y0, -d], [x + w, y0, -d], [x + w, y0, 0], [x - w, y0, 0], [0, -1, 0]); } }
      if (near) for (let y = 6; y < 102; y += 4) k.block('joint', [0, y, -.04], [11.6, .1, .08], { skip: 's' });
      for (const x of [-3.4, -1.15, 1.15, 3.4]) k.quad('glass', [x - .55, 80.6, -.1], [x + .55, 80.6, -.1], [x + .55, 83.4, -.1], [x - .55, 83.4, -.1], [0, 0, -1]);
    });
    if (near) for (const s of S) for (let i = 0; i < 17; i++) k.block('joint', [s * (X + .04), 40, F + 3 + i * 7.6], [.08, 78, .12], { skip: 'bt' }); // panel joints
    k.block('panel', [0, 79.4, F - 7], [28, 2.6, 13.4], { skip: '' }); k.block('glass', [0, 79.5, F - 7], [28.15, 1, 13.55], { skip: 'bt' });

    // ================= machine hall: dark panels, chamfered above and below =================
    const prof = [[34, 78.6], [41.9, 85.6], [41.9, 97.4], [37.4, 102.2]];
    for (const s of S) for (let i = 0; i < 3; i++) { const [a, y0] = prof[i], [b, y1] = prof[i + 1]; k.quad('panel', [s * a, y0, F], [s * b, y1, F], [s * b, y1, B], [s * a, y0, B], [s * (y1 - y0), a - b, 0]); }
    for (const [z, d] of [[F, -1], [B, 1]]) k.poly('panel', [...prof.map(([x, y]) => [x, y, z]), ...[...prof].reverse().map(([x, y]) => [-x, y, z])], [0, 0, d]);
    k.flat('roof', rect(74.8, B - F, 0, (B + F) / 2), 102.2); k.flat('column', rect(68, B - F, 0, (B + F) / 2), 78.6, false);
    // Panel grid, window strip and gutter along the hall.
    for (const s of S) { k.block('glass', [s * 41.93, 95.6, (B + F) / 2], [.1, 1.5, B - F - 3], { skip: 'bt' }); k.bar('frame', [s * 41.95, 85.6, F], [s * 41.95, 85.6, B], .35); k.bar('frame', [s * 41.95, 97.4, F], [s * 41.95, 97.4, B], .35); if (near) { for (let i = 0; i <= 32; i++) { const z = F + .1 + i * (B - F - .2) / 32; k.bar('frame', [s * 41.95, 85.6, z], [s * 41.95, 97.4, z], .14); k.bar('frame', [s * 34.05, 78.6, z], [s * 41.95, 85.6, z], .14); } for (const y of [88.5, 91.5, 94.4]) k.bar('frame', [s * 41.95, y, F], [s * 41.95, y, B], .12); } }
    if (near) for (const [z, d] of [[F, -1], [B, 1]]) { for (const s of S) for (let i = 0; i <= 9; i++) { const x = 11.6 + i * 3.2, y0 = x > 34 ? 78.6 + (x - 34) * .886 : 78.6, y1 = x > 37.4 ? 102.2 - (x - 37.4) * 1.067 : 102.2; k.bar('frame', [s * x, y0, z + d * .05], [s * x, y1, z + d * .05], .14); } for (const s of S) for (const y of [82, 85.6, 89, 92.6, 96, 99.4]) { const x = y > 97.4 ? 41.9 - (y - 97.4) * .94 : y < 85.6 ? 34 + (y - 78.6) * 1.13 : 41.9; k.bar('frame', [s * 11, y, z + d * .05], [s * x, y, z + d * .05], .12); } }
    k.block('concrete', [0, 103.3, F + 8], [2 * X, 2.2, 18], {}); for (let i = 0; i < 7; i++) for (const s of S) { const z = F + 14 + i * 17.3; k.block('light', [s * 27, 102.9, z], [15, 1.4, 2.4], {}); } k.block('panel', [-3, 103.6, 2], [6, 2.8, 6], {}); if (near) for (const s of S) { k.block('frame', [s * 37, 102.8, (B + F) / 2], [.3, 1.2, B - F - 1], {}); k.block('pale', [s * 14, 102.4, (B + F) / 2], [.6, .4, B - F - 6], {}); }

    // ================= columns, inner frames, cables and the two boat tanks =================
    for (const s of S) for (let i = 0; i < 8; i++) {
      const z = F + 3.2 + i * 17.8; k.block(i % 7 === 0 ? 'rust' : 'column', [s * 33, 39.3, z], [4.2, 78.6, 3], { skip: 'bt' }); if (near) { k.block('column', [s * 35.4, 39.3, z], [.6, 78.6, 1.2], { skip: 'bt' }); k.block('column', [s * 33, 76, z], [6.6, 5.2, 3.6], {}); }
      if (i < 7) { for (const y of N([13, 34, 55, 74], [34, 74])) k.block('column', [s * 33, y, z + 8.9], [2.2, 1.8, 14.8], { skip: 'ns' }); k.block('column', [s * 33, 39.3, z + 8.9], [1.2, 78.6, N(4.6, 6)], { skip: 'bt' }); }
      if (near && i < 7) for (const t of [-5.4, 5.4]) k.bar('cable', [s * 30.4, 7.1, z + 8.9 + t], [s * 30.4, 78.6, z + 8.9 + t], .7, .3);
    }
    for (const [s, y] of [[-1, 6], [1, 38]]) { k.block('pale', [s * 21.4, y + 4.2, 4], [15.6, 8.4, 116], { skip: 't' }); k.flat('water', rect(13.4, 113, s * 21.4, 4), y + 7); for (const t of S) { k.block('pale', [s * 21.4 + t * 7.4, y + 9, 4], [.8, 1.4, 116], {}); k.block('column', [s * 21.4, y + 10.5, 4 + t * 58.2], [17, 4, 1], { skip: '' }); } if (near) for (let i = 0; i < 14; i++) for (const t of S) k.block('column', [s * 21.4 + t * 8, y + 4, -50 + i * 8.3], [.5, 7.6, 1], { skip: 'bt' }); }
    // Dark gate gallery across the downstream front, and low walls at the foot.
    k.block('panel', [0, 18.6, F - 5], [73, 7, 9], { skip: '' }); k.block('glass', [0, 19.8, F - 5], [73.2, 1.6, 9.2], { skip: 'bt' }); if (near) for (let i = 0; i <= 24; i++) k.block('frame', [-36 + i * 3, 18.6, F - 9.55], [.14, 7, .1], { skip: 's' });
    for (const s of S) { k.block('concrete', [s * 33, 3.6, (B + F) / 2], [7, 7.2, B - F], {}); k.block('concrete', [s * 33, 7.6, F - 5], [5, 15.2, 5], { skip: 'bt' }); if (near) for (let i = 0; i < 10; i++) k.block('glass', [s * 36.52, 4.4, F + 10 + i * 12.5], [.1, 2, 5], { skip: '' }); }

    // ================= upstream channels on piers, ending in walls on the hillside =================
    for (const s of S) {
      const c = s * 20.6, w = 10.2, z0 = B, z1 = 241, W = 160, m = (z0 + z1) / 2, L = z1 - z0; k.flat('water', rect(2 * w - 4, L - 1, c, m), 70.6);
      for (const t of S) { k.block('concrete', [c + t * (w - 1), 69.2, m], [2, 7.6, L], { skip: '' }); k.block('rust', [c + t * (w - 1), 73.5, m], [2.6, 1, L], {}); if (near) { for (const y of [74.6, 75.1]) k.bar('frame', [c + t * (w + .1), y, z0], [c + t * (w + .1), y, z1], .1); for (let i = 0; i < 58; i++) k.block('frame', [c + t * (w + .1), 74.5, z0 + 1 + i * 2.95], [.1, 1.2, .1], {}); for (let i = 0; i < 29; i++) k.block('rib', [c + t * (w + .12), 69.6, z0 + 3 + i * 5.9], [.24, 6.4, .5], { skip: t > 0 ? 'w' : 'e' }); } }
      k.block('concrete', [c, 65.9, m], [2 * w - 2, 1.4, L], { skip: '' });
      for (const z of [91, 114, 137]) { k.block('concrete', [c, 32.6, z], [15, 65.2, 4.4], { skip: 'bt' }); k.block('concrete', [c, 63, z], [18.4, 4.4, 5.6], { skip: 't' }); if (near) for (const t of S) k.block('rib', [c + t * 3.4, 31, z - 2.3], [1.4, 60, .3], { skip: 'sbt' }); }
      for (const t of S) k.block('concrete', [c + t * (w - 1.3), 32.7, (W + z1) / 2], [1.6, 65.4, z1 - W], { skip: 'bt' }); k.block('concrete', [c, 32.7, W + .8], [2 * w - 1, 65.4, 1.6], { skip: 'bt' }); k.block('concrete', [c, 35.2, z1 + .4], [2 * w, 70.4, .8], { skip: 'b' });
    }
    // Stair and lift tower with its bridge to the walkways.
    k.block('concrete', [0, 37, B + 4], [9, 74, 8], {}); if (near) for (let i = 0; i < 12; i++) k.block('glass', [0, 6 + i * 5.6, B + 8.05], [3, 1.6, .1], { skip: '' }); k.block('panel', [0, 73, B + 9], [21, .8, 3], { skip: '' });
  }));
  return k.finish();
}
