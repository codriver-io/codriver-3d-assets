// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Grand Théâtre de Québec: square concrete box with glazed corners, a steel and glass screen in front of it, stage tower above.
import { masonry, rect } from './grand-theatre-de-quebec-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Set-out frame turned -38.8° about (27, -32); y = 0 is the forecourt. */
export const BOX = { x0: -23.8, x1: 37, z0: -21.6, z1: 33.4 }, ROOF = 17.7, HEAD = 18.4, OUT = 3.1, CORNER = 6, BAY = 6.1;
const F = -.8;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { fin: 'concrete', cladding: 'concrete' } }), { near } = k;
  const q = (mat, a, b, c, d, hint) => k.quad(mat, a, b, c, d, hint);
  const { x0, x1, z0, z1 } = BOX;

  /** One side in its own frame: X along the wall from 0 to L, -Z outward. */
  const side = (L) => {
    const a = CORNER, b = L - CORNER, W = b - a, n = Math.round(W / BAY), w = W / n;
    // Concrete panels: recessed ground floor, plain wall, flared head.
    const face = (mat, y0, y1, d0, d1 = d0, u0 = a, u1 = b) => q(mat, [u0, y0, -d0], [u1, y0, -d0], [u1, y1, -d1], [u0, y1, -d1], [0, d1 > d0 ? -.6 : 0, -1]);
    face('glass', F, 3, -1); k.quad('concrete', [a, 3, 1], [b, 3, 1], [b, 3, 0], [a, 3, 0], [0, -1, 0]); face('concrete', 3, 13.2, 0); face('concrete', 13.2, 14.6, 0, 1.3); face('concrete', 14.6, HEAD, 1.3); q('concrete', [a, HEAD, -1.3], [b, HEAD, -1.3], [b, HEAD, .4], [a, HEAD, .4], [0, 1, 0]); q('concrete', [a, ROOF, .4], [b, ROOF, .4], [b, HEAD, .4], [a, HEAD, .4], [0, 0, 1]);
    for (let i = 0; i <= n; i++) { const u = a + i * w, e = i % n ? .3 : .55, d = 1.62; k.poly('fin', [[u - e, F, 1], [u - e, F, -.8], [u - e, 11.5, -.8], [u - e, 14.6, -d], [u - e, HEAD + .2, -d], [u - e, HEAD + .2, 1]], [-1, 0, 0], [[0, 1, 2], [0, 2, 5], [2, 3, 5], [3, 4, 5]]); k.poly('fin', [[u + e, F, 1], [u + e, F, -.8], [u + e, 11.5, -.8], [u + e, 14.6, -d], [u + e, HEAD + .2, -d], [u + e, HEAD + .2, 1]], [1, 0, 0], [[0, 1, 2], [0, 2, 5], [2, 3, 5], [3, 4, 5]]); for (const [y, y2, p, r] of [[F, 11.5, .8, .8], [11.5, 14.6, .8, d], [14.6, HEAD + .2, d, d]]) q('fin', [u - e, y, -p], [u + e, y, -p], [u + e, y2, -r], [u - e, y2, -r], [0, 0, -1]); q('fin', [u - e, HEAD + .2, -d], [u + e, HEAD + .2, -d], [u + e, HEAD + .2, 1], [u - e, HEAD + .2, 1], [0, 1, 0]); }
    if (near) for (let i = 0; i < n; i++) for (const f of [1 / 3, 2 / 3]) k.block('fin', [a + (i + f) * w, 1.1, .95], [.14, 3.8, .12], { skip: 'stb' });
    // Glazed corners: stair hall between a concrete head and the dark entrance floor.
    for (const [u0, u1] of [[0, a - .55], [b + .55, L]]) { face('dark', F, 3.1, -.6, -.6, u0 + (u0 ? 0 : .6), u1 - (u0 ? .6 : 0)); face('glass', 3.1, 15.6, 0, 0, u0, u1); face('concrete', 15.6, HEAD, .01, .01, u0, u1); if (near) { for (const y of [6.2, 9.3, 12.4]) k.block('steel', [(u0 + u1) / 2, y, -.08], [u1 - u0, .22, .16], { skip: 's' }); for (let i = 1; i < 4; i++) k.block('steel', [u0 + (u1 - u0) * i / 4, 9.35, -.05], [.1, 12.5, .1], { skip: 'stb' }); } k.block('steel', [(u0 + u1) / 2, 3.2, -.55], [u1 - u0 + .2, .45, 1.1], { skip: 's' }); }
    // Screen of 2019: posts and rails clear of the wall, glass strip closing the gap at the top, ledge above the ground floor.
    const s0 = a - .6, s1 = b + .6, m = near ? n * 2 : n, top = 19.1, y = near ? [3.3, 6.4, 9.5, 12.6, 15.7, 18.9] : [3.3, 8.5, 13.7, 18.9], t = near ? .09 : .13;
    for (let i = 0; i <= m; i++) { const u = s0 + (s1 - s0) * i / m; k.block('steel', [u, (top + F) / 2, -OUT], [t, top - F, t], { skip: 'b' }); if (near) k.block('steel', [u, top - .1, -(OUT + 1.6) / 2], [.12, .2, OUT - 1.6], { skip: 'ns' }); if (near && i % 2 === 0) for (const h of [6.4, 12.6]) k.block('steel', [u, h, -(OUT + .8) / 2], [.1, .1, OUT - .8], { skip: 'nsb' }); }
    for (const h of y) k.block('steel', [(s0 + s1) / 2, h, -OUT - (h === 3.3 ? .1 : 0)], [s1 - s0, h === 3.3 ? .28 : t, h === 3.3 ? .5 : t], { skip: near ? '' : 'e' });
    q('strip', [s0, top + .06, -OUT], [s1, top + .06, -OUT], [s1, top + .06, -1.45], [s0, top + .06, -1.45], [0, 1, 0]); if (near) q('strip', [s0, top + .05, -OUT], [s1, top + .05, -OUT], [s1, top + .05, -1.45], [s0, top + .05, -1.45], [0, -1, 0]);
  };

  k.within({ x: 27, z: -32, r: -38.8 * Math.PI / 180 }, () => {
    const W = x1 - x0, D = z1 - z0;
    for (const [x, z, r, L] of [[x0, z0, 0, W], [x1, z0, Math.PI / 2, D], [x1, z1, Math.PI, W], [x0, z1, -Math.PI / 2, D]]) k.within({ x, z, r }, () => side(L));
    k.flat('flat', rect(W, D, (x0 + x1) / 2, (z0 + z1) / 2), ROOF);
    // Corner pavilion roofs stand a little higher than the main roof.
    for (const x of [x0, x1]) for (const z of [z0, z1]) { const s = x === x0 ? 1 : -1, t = z === z0 ? 1 : -1, c = [x + s * CORNER / 2, z + t * CORNER / 2], r = rect(CORNER, CORNER, ...c); k.flat('flat', r, HEAD); q('concrete', [x + s * CORNER, ROOF, z], [x + s * CORNER, ROOF, z + t * CORNER], [x + s * CORNER, HEAD, z + t * CORNER], [x + s * CORNER, HEAD, z], [s, 0, 0]); q('concrete', [x, ROOF, z + t * CORNER], [x + s * CORNER, ROOF, z + t * CORNER], [x + s * CORNER, HEAD, z + t * CORNER], [x, HEAD, z + t * CORNER], [0, 0, t]); k.block('dark', [x + s * .55, 1.1, z + t * .55], [.5, 3.9, .5], { skip: 'tb' }); }
    if (near) { for (let i = 0; i < 8; i++) for (const z of [z0 + 2.1, z1 - 2.1]) k.block('pale', [x0 + CORNER + (i + .5) * BAY, ROOF + .55, z], [4.4, 1.1, 1.6]); for (let i = 0; i < 7; i++) for (const x of [x0 + 2.1, x1 - 2.1]) k.block('pale', [x, ROOF + .55, z0 + CORNER + (i + .5) * BAY], [1.6, 1.1, 4.4]); for (const [x, z, w, h, d] of [[14, 28.4, 7, 2.4, 2.6], [3, 28.2, 2, 1.6, 2], [-12, 28.2, 1.2, 2, 3]]) k.block('steel', [x, ROOF + h / 2, z], [w, h, d]); }
    // ---- Auditorium with its falling roof, stage house and stage tower.
    const [a0, am, a1, b0, b1] = [-19, 1.6, 32.4, -13.2, 25.5], hi = 27.4, lo = 23.7;
    k.wall('concrete', [am, b0], [a1, b0], ROOF, hi, [], { top: [[a1 - am, lo], [0, hi]] }); k.wall('concrete', [a1, b1], [am, b1], ROOF, hi, [], { top: [[a1 - am, hi], [0, lo]] }); k.wall('concrete', [a1, b0], [a1, b1], ROOF, lo); q('roof', [am, hi, b0], [a1, lo, b0], [a1, lo, b1], [am, hi, b1], [0, 1, 0]);
    k.wall('concrete', [a0, b0], [am, b0], ROOF, hi); k.wall('concrete', [am, b1], [a0, b1], ROOF, hi); k.wall('concrete', [a0, b1], [a0, b0], ROOF, hi); k.flat('flat', rect(am - a0, b1 - b0, (a0 + am) / 2, (b0 + b1) / 2), hi);
    const t = rect(19.8, 32, -8.4, 6.3); k.prism('cladding', t, hi, 35.6, { cap: 'flat' });
    if (near) { for (let i = 0; i < 12; i++) k.block('concrete', [am + 1 + i * 2.6, hi - (1 + i * 2.6) * (hi - lo) / (a1 - am) + .06, (b0 + b1) / 2], [.14, .16, b1 - b0 - .4], { skip: 'bns' }); k.band('concrete', t, 35.1, 35.75, .12, { under: true }); for (const z of [b0, b1]) for (const x of [-12, -3, 8, 18]) k.block('dark', [x, 21, z], [3.4, 1.3, .3]); for (const z of [2.6, 9.8]) k.block('dark', [-8, 36.1, z], [3.6, 1, 4]); for (let i = 0; i < 26; i++) for (const s of [-1, 1]) k.block('concrete', [-8.4 + s * 9.96, 31.3, -8.9 + i * 1.22], [.12, 7.4, .2], { skip: (s < 0 ? 'e' : 'w') + 'tb' }); for (let i = 0; i < 16; i++) for (const s of [-1, 1]) k.block('concrete', [-17.7 + i * 1.24, 31.3, 6.3 + s * 16.06], [.2, 7.4, .12], { skip: (s < 0 ? 's' : 'n') + 'tb' }); }
  });
  return k.finish();
}
