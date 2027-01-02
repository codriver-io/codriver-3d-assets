// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// The three towers of the Île Verte: a stepped lens in plan, every bay a stack of two-storey concrete boxes, each bay half a step off its neighbour.
import { masonry, rect } from './tours-ile-verte-grenoble-parts.js';
import { PALETTES, SPEC } from './config.js';

// Tower centres (x, z) and the level of the ground at their foot: Vercors, Mont-Blanc, Belledonne.
export const TOWERS = [[-119.6, -170, .3], [-16.1, -18.4, .9], [68.8, 104.6, .3]];
const END = 19.9, BAYS = 12, PITCH = (2 * END) / BAYS, OUT = [13.3, 11.9, 10.4, 9, 7.4, 6], REACH = 1.2;
const STEP = 6.36, FOOT = 4.2, ROOF = 86.9, RIM = 90.7;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { red: 'glass', white: 'concrete' } }), { near } = k;
  // One bay seen from outside, in a frame with the wall on z = 0, the outside towards -Z, x along the wall.
  const bay = (w, odd, flip) => {
    const s = flip ? -1 : 1, pw = w * .6, sw = w - pw, px = s * (w - pw) / 2, sx = -s * (w - sw) / 2, y0 = FOOT + (odd ? STEP / 2 : 0);
    const front = (mat, x, d, ww, a, b) => k.quad(mat, [x - ww / 2, a, -d], [x + ww / 2, a, -d], [x + ww / 2, b, -d], [x - ww / 2, b, -d], [0, 0, -1]);
    for (let y = y0 - (odd ? STEP : 0), i = 0; y < RIM - 1; y += STEP, i++) {
      const a = Math.max(FOOT, y), b = Math.min(y + STEP - (near ? .35 : 0), i === 13 || y + STEP > RIM - 2 ? RIM : 999); if (b - a < .8) continue;
      const top = y + STEP > RIM - 2, mat = top ? 'white' : 'concrete';
      if (!near) { front('concrete', px, .75, pw, a, b); if (!top) front('concrete', sx, .75, sw, a, Math.min(b, a + 2.7)); continue; }
      k.block(mat, [px, (a + b) / 2, -.55], [pw - .12, b - a, 1.1], { skip: 's' });
      if (top && !odd) { k.block(mat, [sx, a + .9, -.6], [sw, 1.8, 1.2], { skip: 's' }); continue; }
      // Tray of the balcony, glass behind it and a red panel over the window.
      k.block(mat, [sx, a + .55, -.6], [sw, 1.1, 1.2], { skip: 's' }); front('red', sx, .24, sw - .1, b - 1, b); if (b - a > 4.5) k.block(mat, [sx, a + 3.35, -.4], [sw, .8, .8], { skip: 's' }); // floor between the two storeys of a box
    }
  };
  for (const [cx, cz, g] of TOWERS) k.within({ x: cx, z: cz, y: g }, () => {
    const side = []; for (let i = 0; i < BAYS; i++) { const x = OUT[Math.abs(i - 5.5) - .5] - REACH; side.push([x, -END + i * PITCH], [x, -END + (i + 1) * PITCH]); }
    const ring = [...side, ...[...side].reverse().map(([x, z]) => [-x, z])];
    // Core walls are the dark glass of the slots; the boxes in front make the concrete.
    k.walls('glass', ring, FOOT, ROOF); k.flat('roof', ring, ROOF); k.flat('shade', ring, FOOT, false);
    k.walls('shade', ring, ROOF, RIM - .9, null, { keep: false }); if (near) k.flat('shade', ring, RIM - .9, true, [[...ring.map(([x, z]) => [x * .9, z * .93])]]);
    if (near) k.walls('shade', ring.map(([x, z]) => [x * .9, z * .93]).reverse(), ROOF, RIM - .9, null, { keep: true });
    for (let i = 0; i < BAYS; i++) { const x = OUT[Math.abs(i - 5.5) - .5] - REACH, z = -END + (i + .5) * PITCH;
      k.within({ x, z, r: Math.PI / 2 }, () => bay(PITCH, i % 2, i < 6)); k.within({ x: -x, z, r: -Math.PI / 2 }, () => bay(PITCH, i % 2, i >= 6)); }
    const ew = 2 * (OUT[5] - REACH), n = 3; for (let i = 0; i < n; i++) for (const s of [-1, 1]) k.within({ x: -ew / 2 + ((i + .5) * ew) / n, z: s * END, r: s < 0 ? 0 : Math.PI }, () => bay(ew / n, (i + 1) % 2, s < 0));
    // Ground floor: glazed hall set back between flat piers.
    k.prism('glass', ring.map(([x, z]) => [x * .8, z * .86]), -2.4, FOOT, { top: false });
    for (let i = 0; i < BAYS; i += near ? 1 : 3) { const x = OUT[Math.abs(i - 5.5) - .5] - REACH - .7, z = -END + (i + .5) * PITCH; for (const s of [-1, 1]) k.block('shade', [s * x, .9, z], [1.4, 6.6, .5], { skip: 'tb' }); }
    // Lift house, water tanks and aerial.
    k.prism('concrete', rect(11.4, 11.6), ROOF, 93.8, { cap: 'roof' }); if (near) { k.band('white', rect(11.4, 11.6), 93, 94.1, .25); for (const z of [-9, 9]) k.block('shade', [0, ROOF + 1.4, z], [4, 2.8, 4.6]); }
    k.lathe('white', 1.5, 0, [[.16, 93.8], [.06, 98], [0, 98]], near ? 5 : 3);
  });
  return k.finish();
}
