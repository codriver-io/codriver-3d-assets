// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the tower; four equal glass sides with narrow cut corners.
export const HALF = 11.6, CUT = 1.15, BASE = 10.6, FLOORS = 24, TOP = 85;
/** Same scatter on every build: 0..1 for one pane, with no rows or diagonals. */
const chance = (i, f, side) => { const v = Math.sin(i * 12.9898 + f * 78.233 + side * 37.719) * 43758.5453; return v - Math.floor(v); };
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { plant: 'frame', fin: 'frame', corner: 'glass' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const W = 2 * (HALF - CUT), H = (TOP - BASE) / FLOORS, N = 14, w = W / N;
    const pane = (mat, x0, x1, y0, y1, z) => k.quad(mat, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [0, 0, -1]);
    k.sides(2 * HALF, 2 * HALF, (name) => {
      const side = 'nesw'.indexOf(name);
      // Glass hall at the foot, taller panes between strong posts.
      pane('glass', -W / 2, W / 2, 0, BASE - .7, 0); pane('frame', -W / 2, W / 2, BASE - .7, BASE, 0);
      if (near) { for (const x of [...Array(8)].map((_, i) => -W / 2 + i * W / 7)) k.block('frame', [x, (BASE - .7) / 2, -.12], [.34, BASE - .7, .36], { skip: 'sb' }); for (const y of [3.4, 6.7]) k.block('frame', [0, y, -.06], [W, .16, .24], { skip: 's' }); k.block('frame', [0, BASE - .35, -.12], [W + .5, .7, .34], { skip: 's' }); }
      for (let f = 0; f < FLOORS; f++) {
        const y = BASE + f * H;
        if (near) for (let i = 0; i < N; i++) pane(chance(i, f, side) < .09 ? 'lit' : chance(i, f, side) > .95 ? 'pale' : 'glass', -W / 2 + i * w, -W / 2 + (i + 1) * w, y, y + H, 0);
        else { for (let i = 0; i < 7; i++) pane(chance(i, f, side) < .12 ? 'lit' : 'glass', -W / 2 + i * W / 7, -W / 2 + (i + 1) * W / 7, y, y + H * .82, 0); pane('frame', -W / 2, W / 2, y + H * .82, y + H, 0); }
        if (near) k.block('frame', [0, y + H * .9, -.12], [W + .5, H * .2, .24], { skip: 's' });
      }
      if (near) for (let i = 0; i <= N; i++) k.block('fin', [-W / 2 + i * w, (BASE + TOP + 1.2) / 2, -.26], [i % 7 === 0 ? .36 : .27, TOP + 1.2 - BASE, .52], { skip: 's' }); else for (let i = 0; i <= 7; i++) k.block('fin', [-W / 2 + i * W / 7, (BASE + TOP) / 2, -.28], [.42, TOP - BASE, .56], { skip: 'stb' });
      pane('frame', -W / 2, W / 2, TOP, TOP + 1.2, near ? -.06 : 0); k.quad('frame', [-W / 2, TOP, .3], [W / 2, TOP, .3], [W / 2, TOP + 1.2, .3], [-W / 2, TOP + 1.2, .3], [0, 0, 1]); k.quad('frame', [-W / 2, TOP + 1.2, near ? -.06 : 0], [W / 2, TOP + 1.2, near ? -.06 : 0], [W / 2, TOP + 1.2, .3], [-W / 2, TOP + 1.2, .3], [0, 1, 0]);
      // Cut corner on the right hand of this side.
      const A = [W / 2, 0], B = [HALF, CUT], c = (mat, y0, y1, o = 0) => k.quad(mat, [A[0] + o, y0, A[1] - o], [B[0] + o, y0, B[1] - o], [B[0] + o, y1, B[1] - o], [A[0] + o, y1, A[1] - o], [1, 0, -1]);
      c('corner', 0, TOP + 1.2); if (near) for (let f = 0; f < FLOORS; f++) c('frame', BASE + (f + .72) * H, BASE + (f + 1) * H, .18);
    });
    k.flat('roof', [[-HALF, -HALF + CUT], [-HALF + CUT, -HALF], [HALF - CUT, -HALF], [HALF, -HALF + CUT], [HALF, HALF - CUT], [HALF - CUT, HALF], [-HALF + CUT, HALF], [-HALF, HALF - CUT]], TOP);
    k.prism('plant', rect(12, 10, 0, 0), TOP, TOP + 2.4, {}); if (near) { k.railing('fin', 19.4, 19.4, TOP + .8, {}); k.block('fin', [3, TOP + 3.4, 2], [.16, 2, .16], { skip: 'b' }); }
  });
  return k.finish();
}
