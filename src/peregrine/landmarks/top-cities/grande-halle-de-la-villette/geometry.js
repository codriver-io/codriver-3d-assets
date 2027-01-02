// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, outward, bays, offset } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the hall at grade; the main gable on place de la Fontaine-aux-Lions faces -Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { hand: 'iron' }, far: { post: 'iron', truss: 'iron', hand: 'iron', skylight: 'glass' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const X = 44.2, Z = 121.3, E = 5.4, IN = 15.2, YI = 10.9, YE = 14.4, RID = 17.8, step = near ? 8.034 : 24.1;
    const low = (x) => E + (X - Math.abs(x)) * (YI - E) / (X - IN), high = (x) => RID - Math.abs(x) * (RID - YE) / (IN + 1.6);
    // Roofs: long low slopes either side, a raised nave with its own glazed sides, and a narrow ridge light.
    for (const s of [-1, 1]) { k.quad('zinc', [s * (X + 1), E - .2, -Z], [s * (X + 1), E - .2, Z], [s * IN, YI, Z], [s * IN, YI, -Z], [s * .2, 1, 0]); k.quad('iron', [s * (X + 1), E - .5, -Z], [s * (X + 1), E - .5, Z], [s * IN, YI - .3, Z], [s * IN, YI - .3, -Z], [0, -1, 0]); k.quad('trim', [s * (X + 1), E - .75, -Z], [s * (X + 1), E - .75, Z], [s * (X + 1), E - .2, Z], [s * (X + 1), E - .2, -Z], [s, 0, 0]);
      k.quad('zinc', [s * (IN + 1.6), YE, -Z], [s * (IN + 1.6), YE, Z], [0, RID, Z], [0, RID, -Z], [s * .2, 1, 0]); k.quad('trim', [s * (IN + 1.6), YE - .4, -Z], [s * (IN + 1.6), YE - .4, Z], [s * (IN + 1.6), YE, Z], [s * (IN + 1.6), YE, -Z], [s, 0, 0]); k.quad('iron', [s * (IN + 1.6), YE - .4, -Z], [s * (IN + 1.6), YE - .4, Z], [s * IN, YE - .1, Z], [s * IN, YE - .1, -Z], [0, -1, 0]);
      k.quad('glass', [s * IN, YI, -Z], [s * IN, YI, Z], [s * IN, YE - .1, Z], [s * IN, YE - .1, -Z], [s, 0, 0]); if (near) for (let z = -Z + step / 2; z < Z; z += step) k.block('iron', [s * (IN + .1), (YI + YE) / 2, z], [.3, YE - YI, .3], { skip: 'tb' });
      // Side walls set back under the eaves: glass above, open bays below, one iron post per bay.
      k.quad('shade', [s * (X - 3.5), 0, -Z + 5], [s * (X - 3.5), 0, Z - 5], [s * (X - 3.5), E + .3, Z - 5], [s * (X - 3.5), E + .3, -Z + 5], [s, 0, 0]);
      for (let i = 0; i <= Math.round(2 * Z / step); i++) { const z = Math.min(Z - .3, Math.max(-Z + .3, -Z + i * step)); k.lathe('post', s * X, z, [[.24, 0], [.17, E - .5]], near ? 6 : 4); if (near) for (const q of [-1, 1]) if (Math.abs(z + q * 1.6) < Z) k.limb('post', [s * X, 2.8, z], [s * X, E - .5, z + q * 1.6], .08, .08, 4); }
    }
    // Lantern roof lights in a row on each slope: glazed walls under a level metal roof.
    const teeth = near ? 28 : 14, tp = 2 * (Z - 9) / teeth; for (const s of [-1, 1]) for (let i = 0; i < teeth; i++) {
      const z = -Z + 9 + (i + .5) * tp, q = tp * .32, x0 = 26.4, x1 = 37, y = low(x0) + 2; for (const e of [-1, 1]) k.poly('skylight', [[s * x0, low(x0), z + e * q], [s * x1, low(x1), z + e * q], [s * x1, y, z + e * q], [s * x0, y, z + e * q]], [0, 0, e]);
      for (const [x, e] of [[x0, -1], [x1, 1]]) k.quad('skylight', [s * x, low(x), z - q], [s * x, low(x), z + q], [s * x, y, z + q], [s * x, y, z - q], [s * e, 0, 0]); k.block('zinc', [s * (x0 + x1) / 2, y + .15, z], [x1 - x0 + .9, .3, 2 * q + .7], { skip: '' });
    }
    k.within({ r: Math.PI / 2 }, () => { k.walls('trim', rect(2 * Z - 16, 12.6), RID - 1.6, RID + .3); k.roof('zinc', 2 * Z - 15.4, 13.6, RID + .3, 1.2, { gable: 'trim' }); });
    // Gable fronts: iron arcade at the foot, lattice glazing up to the three-step roof line.
    for (const r of [0, Math.PI]) k.within({ r }, () => {
      const z = -Z + 1.4, xs = near ? [-1, 1].flatMap((s) => [0, 1, 2, 3, 4, 5].map((i) => s * (4.35 + i * 7.7))) : [-1, 1].flatMap((s) => [4.35, 19.8, 35.2].map((x) => s * x));
      for (const x of xs) { k.lathe('post', x, z - .9, [[.32, 0], [.24, E]], near ? 8 : 4); if (near) { k.block('post', [x, .25, z - .9], [.9, .5, .9], {}); for (const q of [-1, 1]) for (const [p1, p2] of [[2.5, 1.9], [3.2, 1]]) k.limb('post', [x, p1, z - .9], [x + q * p2, E, z - .9], .09, .09, 4); } }
      k.block('trim', [0, E + .3, z - .5], [2 * X, .7, 1], { skip: '' }); k.quad('shade', [-X + 3.5, 0, z + 3.5], [X - 3.5, 0, z + 3.5], [X - 3.5, E, z + 3.5], [-X + 3.5, E, z + 3.5], [0, 0, -1]);
      k.poly('gable', [[-X + 1, E + .6, z], [X - 1, E + .6, z], [IN, YI - .2, z], [-IN, YI - .2, z]], [0, 0, -1]); k.poly('gable', [[-IN, YI + .3, z], [IN, YI + .3, z], [IN, YE - .1, z], [0, RID - .3, z], [-IN, YE - .1, z]], [0, 0, -1]);
      k.block('trim', [0, YI + .05, z - .3], [2 * IN + 3, .6, 1], { skip: '' });
      if (near) { const bar = (x0, y0, x1, y1, w = .16) => { const l = Math.hypot(x1 - x0, y1 - y0), n = [-(y1 - y0) / l * w / 2, (x1 - x0) / l * w / 2]; k.quad('truss', [x0 + n[0], y0 + n[1], z - .3], [x1 + n[0], y1 + n[1], z - .3], [x1 - n[0], y1 - n[1], z - .3], [x0 - n[0], y0 - n[1], z - .3], [0, 0, -1]); };
        for (let i = -21; i <= 21; i++) { const x = i * 1.93, big = Math.abs(i) % 4 === 2; bar(x, E + .6, x, Math.min(low(x), YI) - .1, big ? .34 : .13); if (Math.abs(x) < IN) bar(x, YI + .3, x, high(x) - .3, big ? .34 : .13); }
        for (const y of [7, 8.5, 9.8]) { const w = X - (y - E) * (X - IN) / (YI - E) - .4; bar(-w, y, w, y); } for (const y of [12.1, 13.3]) bar(-IN, y, IN, y); for (const y of [15, 16.3]) { const w = (RID - y) * (IN + 1.6) / (RID - YE) - .4; bar(-w, y, w, y); }
        for (const s of [-1, 1]) { bar(s * (X - .6), E + .7, s * IN, YI - .5, .3); bar(s * IN, YE - .4, 0, RID - .5, .3); }
      }
      // Clock hung in the middle of the upper gable.
      const o = circle(near ? 1.15 : 1.4, near ? 20 : 10, 0, 14.6); k.block('trim', [0, 14.3, z - .5], [2.9, 3.4, .8], { skip: 's' }); k.poly('dial', o.map(([x, y]) => [x, y, z - (near ? 1 : .96)]), [0, 0, -1]); if (near) { k.block('hand', [0, 14.95, z - 1.03], [.12, .8, .06], { skip: 's' }); k.block('hand', [.25, 14.6, z - 1.03], [.55, .12, .06], { skip: 's' }); }
      for (const s of [-1, 1]) { const f = (x0, y0, x1, y1) => k.quad('trim', [s * x0, y0, z - 1.4], [s * x1, y1, z - 1.4], [s * x1, y1 - .55, z - 1.4], [s * x0, y0 - .55, z - 1.4], [0, 0, -1]); f(X + 1, E - .2, IN, YI); f(IN + 1.6, YE, 0, RID); }
    });
  });
  return k.finish();
}
