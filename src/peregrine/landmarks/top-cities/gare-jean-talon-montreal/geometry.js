// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// The former Canadian Pacific Park Avenue station. Set-out frame: +X north along the front (the viewer's right),
// +Z out of the front towards the square (compass 113°), x = 0 on the axis of the colonnade.
import { masonry, rect, outward, bays } from './gare-jean-talon-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

const BEARING = 113;
/** World position of the set-out frame's origin, and its turn (+X towards +Z). */
export const FRAME = (() => { const r = -(180 - BEARING) * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return { x: 5 - 8.3 * c, z: -8.3 * s, r }; })();

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail);
  const near = k.near, D = .45;
  k.within(FRAME, () => {
    // A wall walked from its right end to its left, openings given by x (or z) of the axis of each bay.
    const front = (x0, x1, z, y0, y1, ops) => k.wall('stone', [x1, z], [x0, z], y0, y1, (ops || []).map((o) => ({ ...o, u: o.x - x0 })), { left: true, depth: D });
    const back = (x0, x1, z, y0, y1, ops) => k.wall('stone', [x0, z], [x1, z], y0, y1, (ops || []).map((o) => ({ ...o, u: o.x - x0 })), { depth: D });
    const east = (x, z0, z1, y0, y1, ops) => k.wall('stone', [x, z0], [x, z1], y0, y1, (ops || []).map((o) => ({ ...o, u: o.z - z0 })), { depth: D }); // faces +X
    const west = (x, z0, z1, y0, y1, ops) => k.wall('stone', [x, z1], [x, z0], y0, y1, (ops || []).map((o) => ({ ...o, u: z1 - o.z })), { depth: D }); // faces -X
    // Mullions and transoms of a glazed bay on a wall facing +Z: thin bronze bars in the reveal.
    const glazing = (x, z, w, y0, y1, nu, ys) => { if (!near) return; const zz = z - D + .1; for (let i = 1; i < nu; i++) { const u = x - w / 2 + i * w / nu; k.quad('bronze', [u - .05, y0, zz], [u + .05, y0, zz], [u + .05, y1, zz], [u - .05, y1, zz], [0, 0, 1]); } for (const y of ys) k.quad('bronze', [x - w / 2, y - .05, zz + .02], [x + w / 2, y - .05, zz + .02], [x + w / 2, y + .05, zz + .02], [x - w / 2, y + .05, zz + .02], [0, 0, 1]); };
    const spandrel = (x, z, w, y0, y1) => k.quad('bronze', [x - w / 2, y0, z - D + .28], [x + w / 2, y0, z - D + .28], [x + w / 2, y1, z - D + .28], [x - w / 2, y1, z - D + .28], [0, 0, 1]);

    // Recessed wall behind the colonnade: five tall glazed bays over pairs of small windows, the door in the north bay.
    const axes = [-9.8, -4.9, 0, 4.9, 9.8], ZR = 12.9;
    front(-12, 12, ZR, 0, 9.8, [
      ...axes.map((x) => ({ x, w: 2.7, y0: 4.0, y1: 9.4 })),
      ...axes.slice(0, 4).flatMap((x) => [-.75, .75].map((d) => ({ x: x + d, w: 1.05, y0: 1.3, y1: 3.3 }))),
      { x: 9.8, w: 2.6, y0: 0, y1: 3.4, glass: 'bronze' },
    ]);
    for (const x of axes) { spandrel(x, ZR, 2.7, 6.0, 6.9); glazing(x, ZR, 2.7, 4.0, 6.0, 4, [5]); glazing(x, ZR, 2.7, 6.9, 9.4, 4, [7.7, 8.55]); }
    // Antae closing the colonnade.
    for (const s of [-1, 1]) {
      k.block('stone', [s * 12.9, 4.9, 14.15], [1.8, 9.8, 2.7], { skip: 'bt' });
      k.block('trim', [s * 12.9, .45, 14.2], [2.1, .9, 2.85], { skip: 'b' });
      k.block('trim', [s * 12.9, 9.55, 14.2], [2.1, .5, 2.85], { skip: 't' });
      // Torchère standing before each anta.
      k.block('trim', [s * 12.9, .65, 16.15], [1.1, 1.3, 1.1]);
      k.lathe('bronze', s * 12.9, 16.15, [[.3, 1.3], [.18, 2.1], [.24, 3.4], [.48, 4.1]], near ? 8 : 4);
      k.lathe('lamp', s * 12.9, 16.15, [[.34, 4.08], [.26, 4.5], [0, 4.72]], near ? 8 : 4);
    }
    // Four fluted columns.
    const flute = (x, r, n) => Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, q = near && i % 2 ? r * .89 : r; return [x + Math.cos(t) * q, 14.55 + Math.sin(t) * q]; });
    for (const x of [-7.35, -2.45, 2.45, 7.35]) {
      const n = near ? 24 : 8;
      k.block('trim', [x, .35, 14.55], [1.75, .7, 1.75]);
      k.loft('stone', flute(x, .68, n), .7, flute(x, .56, n), 9.1);
      k.block('trim', [x, 9.28, 14.55], [1.3, .36, 1.3], { skip: '' });
      k.block('trim', [x, 9.63, 14.55], [1.65, .34, 1.65], { skip: 't' });
    }

    // End pavilions: a tall window over a side door on each front.
    for (const s of [-1, 1]) {
      const x = s * 16.7;
      front(s > 0 ? 13.8 : -19.7, s > 0 ? 19.7 : -13.8, 13.8, 0, 9.8, [{ x, w: 1.9, y0: 3.9, y1: 9.3 }, { x, w: 1.6, y0: 0, y1: 3.0, glass: 'bronze' }]);
      spandrel(x, 13.8, 1.9, 6.1, 7.0); glazing(x, 13.8, 1.9, 3.9, 6.1, 3, [5]); glazing(x, 13.8, 1.9, 7.0, 9.3, 3, [7.75, 8.5]);
    }
    // Flanks of the main block (above the low wings) and the rear.
    const flank = [-13, -9, -4.5, 0, 4.5, 10.4].flatMap((z) => [{ z, w: 1.6, y0: 6.6, y1: 9.3 }]);
    east(19.7, -15.8, 13.8, 0, 9.8, flank); west(-19.7, -15.8, 13.8, 0, 9.8, flank);
    back(-19.7, 19.7, -15.8, 0, 9.8, [-16.7, -10.5, -5.25, 0, 5.25, 10.5, 16.7].flatMap((x) => [{ x, w: 2, y0: 4.2, y1: 8.9 }, { x, w: 1.6, y0: 1, y1: 3.1 }]));

    // Entablature, bracketed cornice and the flat roof behind it.
    const main = outward([[-19.7, -15.8], [19.7, -15.8], [19.7, 13.8], [13.8, 13.8], [13.8, 15.5], [-13.8, 15.5], [-13.8, 13.8], [-19.7, 13.8]]);
    k.prism('stone', main, 9.8, 11.3, { top: false, bottom: true });
    k.band('trim', main, 9.8, 10.15, .12, { under: true });
    k.band('trim', main, 11.3, 11.6, .3, { under: true });
    k.band('trim', main, 11.6, 12.1, .7, { under: true });
    k.flat('roof', main, 12.1);
    if (near) {
      for (let x = -13.3; x <= 13.31; x += .95) k.block('trim', [x, 11.14, 15.78], [.34, .32, .56], { skip: 'n' });
      for (const s of [-1, 1]) for (let x = 14.5; x <= 19.4; x += .95) k.block('trim', [s * x, 11.14, 14.08], [.34, .32, .56], { skip: 'n' });
      // Grooved frieze blocks above the antae and pavilion corners (no lettering).
      for (const s of [-1, 1]) for (const [x, z] of [[12.9, 15.5], [14.6, 13.8], [19, 13.8]]) for (const d of [-.34, 0, .34]) k.quad('trim', [s * x + d - .09, 10.25, z + .11], [s * x + d + .09, 10.25, z + .11], [s * x + d + .09, 11.2, z + .11], [s * x + d - .09, 11.2, z + .11], [0, 0, 1]);
    }
    // Attic parapet along the portico, the back and the flanks, between the corner pavilions.
    const rail = (x, z, w, d) => { k.block('stone', [x, 12.6, z], [w, 1, d], { skip: 'b' }); k.block('trim', [x, 13.18, z], [w + .12, .18, d + .12], { skip: '' }); };
    rail(0, 15.15, 26.2, .4); rail(0, -15.55, 27.4, .4); for (const s of [-1, 1]) rail(s * 19.45, -1.25, .4, 16.3);
    for (const x of [-12.9, -7.35, 0, 7.35, 12.9]) k.block('trim', [x, 12.75, 15.28], [1.2, 1.3, .6]);

    // Four corner pavilions, each with three slit windows outward.
    for (const s of [-1, 1]) for (const [z0, z1, face] of [[7, 13.8, 1], [-15.8, -9.4, -1]]) {
      const x0 = s > 0 ? 13.7 : -19.8, x1 = x0 + 6.1, cx = (x0 + x1) / 2, slits = [-.9, 0, .9].map((d) => ({ w: .46, y0: 12.95, y1: 14.0, x: cx + d, depth: .25 })), ring = rect(6.1, z1 - z0, cx, (z0 + z1) / 2);
      if (face > 0) { front(x0, x1, z1, 12.1, 14.4, slits); back(x0, x1, z0, 12.1, 14.4); } else { back(x0, x1, z0, 12.1, 14.4, slits); front(x0, x1, z1, 12.1, 14.4); }
      east(x1, z0, z1, 12.1, 14.4); west(x0, z0, z1, 12.1, 14.4);
      k.band('trim', ring, 14.1, 14.4, .22, { under: true });
      k.band('trim', ring, 14.4, 14.65, .06); k.flat('roof', ring, 14.65);
    }

    // The set-back attic: three segmental-arched windows to the square (and the same, guessed, to the rear).
    const arches = [-4.6, 0, 4.6].map((x) => ({ x, w: 2.9, y0: 13.3, y1: 15.75, arch: .95 }));
    front(-12.8, 12.8, 8, 12.1, 17.2, arches); back(-12.8, 12.8, -9, 12.1, 17.2, arches);
    const sides = [-6.5, -2.5, 1.5, 5.5].map((z) => ({ z, w: 1.5, y0: 13.6, y1: 15.6 }));
    east(12.8, -9, 8, 12.1, 17.2, sides); west(-12.8, -9, 8, 12.1, 17.2, sides);
    for (const a of arches) {
      glazing(a.x, 8, 2.9, 13.3, 14.8, 4, [14.1]);
      k.archivolt('trim', [12.8, 8], [-12.8, 8], 12.8 - a.x, 14.8, 1.45, .28, .14, { rise: .95, steps: near ? 8 : 4 });
      k.block('trim', [a.x, 16.2, 8.16], [.6, .95, .32], { skip: 'n' }); // carved head, suggested
    }
    const disc = (x, y, z, r, turn = 1) => { const n = near ? 12 : 6; k.poly('trim', Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * Math.PI * 2) * r, y + Math.sin(i / n * Math.PI * 2) * r, z + .14 * turn]), [0, 0, turn]); };
    for (const s of [-1, 1]) disc(s * 9.4, 14.9, 8, .8);
    const hall = rect(25.6, 17, 0, -.5);
    k.band('trim', hall, 16.55, 17.05, .45, { under: true });
    k.band('stone', hall, 17.2, 17.8, .03); k.flat('roof', hall, 17.8);
    if (near) for (const [x, z, w, d] of [[0, 7.85, 25.6, .35], [0, -8.85, 25.6, .35], [12.65, -.5, .35, 16.3], [-12.65, -.5, .35, 16.3]]) k.block('trim', [x, 17.83, z], [w, .14, d], { skip: '' });
    for (const [z, d] of [[7.3, 1.3], [-8.3, 1.3]]) { k.block('stone', [0, 17.95, z], [15, 1.5, d], { skip: 'b' }); k.block('trim', [0, 18.72, z], [15.3, .16, d + .24], { skip: '' }); }

    // Low wings: the south wing, the north wing and the rear annex.
    const wing = (x0, x1, z0, z1, h, faces) => {
      const ring = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), bay = (n, a, c, key) => Array.from({ length: n }, (_, i) => ({ [key]: a + (i + .5) * (c - a) / n, w: 1.7, y0: 1.2, y1: 3.4 }));
      const nx = Math.round((x1 - x0) / 3.4), nz = Math.round((z1 - z0) / 4.2);
      if (faces.includes('s')) front(x0, x1, z1, 0, h, bay(nx, x0, x1, 'x')); if (faces.includes('n')) back(x0, x1, z0, 0, h, bay(nx, x0, x1, 'x'));
      if (faces.includes('e')) east(x1, z0, z1, 0, h, bay(nz, z0, z1, 'z')); if (faces.includes('w')) west(x0, z0, z1, 0, h, bay(nz, z0, z1, 'z'));
      k.band('trim', ring, h - 1.25, h - .95, .2, { under: true });
      k.band('trim', ring, h, h + .3, .06); k.flat('roof', ring, h + .3);
    };
    wing(-29.4, -19.7, -16.2, 13, 5.6, 'snw');
    wing(19.7, 29.5, -15.2, 12.6, 5.2, 'sn');
    wing(29.5, 41.8, -21.4, -2.8, 4.4, 'sne');
    // Where the annex meets the north wing only the parts that show are built.
    east(29.5, -2.8, 12.6, 0, 5.2, [1, 5.5, 9.5].map((z) => ({ z, w: 1.7, y0: 1.2, y1: 3.4 })));
    east(29.5, -15.2, -2.8, 4.4, 5.2);
    west(29.5, -21.4, -15.2, 0, 4.4, [{ z: -18.3, w: 1.7, y0: 1.2, y1: 3.4 }]);
  });
  return k.finish();
}
