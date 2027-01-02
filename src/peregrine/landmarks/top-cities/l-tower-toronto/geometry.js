// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// L Tower, Toronto: a 58-storey glass blade whose north face curves back to a point over a slanted south wall, with a faceted glass foyer at its foot.
import { masonry, rect, rib, skin } from './l-tower-toronto-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Section of the north face: [z, height] from the pavement to the peak, measured along the middle of the tower. */
const CURVE = [[7, 0], [7, 90], [7.6, 110], [8.7, 126], [10.6, 141], [12.4, 152], [14.5, 161], [16.7, 168], [19.2, 174], [22, 179], [25.4, 184], [29, 188.5], [33, 193], [37.3, 197], [42, 200.7], [48.3, 205]];
const X0 = -15.9, X1 = 17.5, south = (x) => 48.3 - (x - X0) * .239, FLOOR = 3.36, FIRST = 6.5;
const mix = (a, b, t) => a + (b - a) * t;
/** Height of the curve over z, and the z where a storey line meets it. */
const heightAt = (z) => { for (let i = 1; i < CURVE.length; i++) if (z <= CURVE[i][0] && CURVE[i][0] > CURVE[i - 1][0]) return mix(CURVE[i - 1][1], CURVE[i][1], (z - CURVE[i - 1][0]) / (CURVE[i][0] - CURVE[i - 1][0])); return CURVE.at(-1)[1]; };
const edgeAt = (y) => { for (let i = 1; i < CURVE.length; i++) if (y <= CURVE[i][1]) return mix(CURVE[i - 1][0], CURVE[i][0], (y - CURVE[i - 1][1]) / (CURVE[i][1] - CURVE[i - 1][1])); return CURVE.at(-1)[0]; };
/** Balcony slots: columns of dark recesses that jump sideways every dozen storeys. Fractions of the wall from the north edge of the shaft. */
const slots = (j) => [[.2, .52, .78], [.12, .44, .7], [.27, .5, .83], [.16, .42, .66], [.3, .56, .8]][Math.floor(j / 11.5) % 5];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { edge: 'band', pale: 'band' } }), { near } = k;
  k.within({ r: -16.4 * Math.PI / 180 }, () => {
    const storeys = 58, side = (s) => (s < 0 ? X0 : X1);
    // ---- East and west walls: glass under the curve, floor lines, balcony slots and pale blinds.
    for (const s of [-1, 1]) {
      const x = side(s), Z = south(x), h = [s, 0, 0], patch = (mat, y0, y1, a0, a1, b0, b1, d = 0) => k.quad(mat, [x + s * d, y0, a0], [x + s * d, y0, b0], [x + s * d, y1, b1], [x + s * d, y1, a1], h);
      const end = heightAt(Z);
      if (near) {
        k.poly('glass', [[x, 0, Z], [x, 0, 7], ...CURVE.slice(1).filter(([z]) => z < Z - .01).map(([z, y]) => [x, y, z]), [x, end, Z]], h);
        for (let j = 0; j < storeys; j++) {
          const y = FIRST + j * FLOOR; if (y > end - 1) break; const a = edgeAt(y + .3) + .25, w = Z - a; if (w < 1.2) break;
          k.block('band', [x + s * .11, y, (a + Z) / 2], [.22, .5, w], { skip: s > 0 ? 'w' : 'e' });
          const y1 = Math.min(y + FLOOR - .3, end); if (j < 2 || edgeAt(y1) > Z - 4) continue;
          slots(j).forEach((f, i) => { const z = 7 + f * (Z - 7), zz = edgeAt(y1) + 1.5; if (z - 1.4 < zz || y > 183) return; patch('slot', y + .35, y1, z - 1.4, z - 1.4, z + 1.4, z + 1.4, .11); if ((j + i) % 2) patch('pale', y + .3, y + 1.35, z - 1.4, z - 1.4, z + 1.4, z + 1.4, .24); });
          for (const f of [.07, .34, .61, .9]) { const z = 7 + ((f * 41 + (j % 3) * 1.3 + (j % 7) * .9) % 40) / 41 * (Z - 8.2) + .5; if (z > edgeAt(y1) + .8 && slots(j).every((q) => Math.abs(7 + q * (Z - 7) - z) > 2.1)) patch('pale', y + .35, y1, z - .32, z - .32, z + .32, z + .32, .11); }
        }
        // Metal edge that follows the curve and the foot of the shaft.
        rib(k, 'edge', CURVE.filter(([z]) => z < Z).concat([[Z, end]]).map(([z, y]) => [x + s * .16, y, z + .1]), .55, .5, { side: [1, 0, 0] });
      } else {
        const rows = 32, H = 190 / rows; for (let j = 0; j < rows; j++) { const y0 = j * H, y1 = y0 + H - 1, y2 = y0 + H, e = [edgeAt(y0), edgeAt(y1), edgeAt(y2)]; const f = slots(j * 58 / rows).filter((_, i) => (j + i) % 3).map((q) => 7 + q * (Z - 7)).filter((z) => z - 1.5 > e[1] + .5); let p0 = e[0], p1 = e[1]; for (const z of f) { patch('glass', y0, y1, p0, p1, z - 1.2, z - 1.2); patch('slot', y0, y1, z - 1.2, z - 1.2, z + 1.2, z + 1.2); p0 = p1 = z + 1.2; } patch('glass', y0, y1, p0, p1, Z, Z); patch('band', y1, y2, e[1], e[2], Z, Z); }
        k.poly('glass', [[x, 190, Z], [x, 190, edgeAt(190)], ...CURVE.filter(([z, y]) => y > 190 && z < Z - .01).map(([z, y]) => [x, y, z]), [x, end, Z]], h);
      }
    }
    // ---- North face: vertical below, then the curve; the last rows run out to the slanted south wall.
    const cols = near ? [0, .25, .5, .75, 1] : [0, 1], xs = cols.map((t) => mix(X0, X1, t)), low = CURVE.filter(([z]) => z < 38), rows = low.map(([z, y]) => xs.map((x) => [x, y, z]));
    for (const t of near ? [.35, .7, 1] : [1]) rows.push(xs.map((x) => { const z = mix(37.3, south(x), t); return [x, heightAt(z), z]; }));
    const hint = (p) => (p[1] < 100 ? [0, 0, -1] : [0, 1, -1]);
    if (near) skin(k, 'glass', rows, hint);
    else { // the same storey lines as the side walls, so the edges meet; above them the glass runs out to the slanted wall
      const H = 190 / 32, at = (x, y) => [x, y, edgeAt(y)], strip = (mat, y0, y1) => k.quad(mat, at(X0, y0), at(X1, y0), at(X1, y1), at(X0, y1), hint([0, y0]));
      for (let j = 0; j < 32; j++) { strip('glass', j * H, (j + 1) * H - 1); strip('band', (j + 1) * H - 1, (j + 1) * H); }
      const tip = [[at(X0, 190), at(X1, 190)], ...CURVE.filter(([z, y]) => y > 190 && z < 38).map(([z, y]) => [[X0, y, z], [X1, y, z]]), ...[(42 - 37.3) / 11, 1].map((t) => [X0, X1].map((x) => { const z = mix(37.3, south(x), t); return [x, heightAt(z), z]; }))];
      for (let i = 1; i < tip.length; i++) k.quad('glass', tip[i - 1][0], tip[i - 1][1], tip[i][1], tip[i][0], [0, 1, -1]);
    }
    if (near) {
      for (let j = 0; j < storeys; j++) { const y = FIRST + j * FLOOR; if (y > 196) break; const z = edgeAt(y), t = edgeAt(y + .5), l = Math.hypot(.5, t - z), dy = .16 * (t - z) / l, dz = .16 * .5 / l; k.quad('band', [X0 + .4, y + dy, z - dz], [X1 - .4, y + dy, z - dz], [X1 - .4, y + .5 + dy, t - dz], [X0 + .4, y + .5 + dy, t - dz], [0, .2, -1]); }
      // Mullions run up the curve; a few are wide light strips, as seen from above.
      for (let i = 1; i < 11; i++) { const x = mix(X0, X1, i / 11), wide = [2, 4, 6, 7, 9].includes(i); rib(k, wide ? 'pale' : 'band', CURVE.filter(([z]) => z < 34).map(([z, y]) => [x, y, z - .05]), wide ? .8 : .16, .3, { side: [1, 0, 0], ends: false, skip: 'b' }); }
    }
    // ---- South wall, slanted in plan, with the same storey lines.
    const a = [X1, south(X1)], c = [X0, south(X0)], L = Math.hypot(a[0] - c[0], a[1] - c[1]), yE = heightAt(a[1]);
    k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => {
      const q = (mat, u0, u1, y0, y1, d = 0) => k.quad(mat, [u0, y0, -d], [u1, y0, -d], [u1, y1, -d], [u0, y1, -d], [0, 0, -1]);
      const topEdge = [[L, 205], [L * .66, heightAt(mix(a[1], c[1], .66))], [L * .33, heightAt(mix(a[1], c[1], .33))], [0, yE]];
      if (near) {
        k.poly('glass', [[0, 0, 0], [L, 0, 0], ...topEdge.map(([u, y]) => [u, y, 0])], [0, 0, -1]);
        for (let j = 0; j < storeys; j++) { const y = FIRST + j * FLOOR; if (y > yE - 1) break; k.block('band', [L / 2, y, -.11], [L - .5, .5, .22], { skip: 's' }); if (j < 2 || y > 183) continue; slots(j + 20).forEach((f, i) => { q('slot', f * L - 1.4, f * L + 1.4, y + .35, y + 3, .11); if ((j + i) % 2 === 0) q('pale', f * L - 1.4, f * L + 1.4, y + .3, y + 1.35, .24); }); for (const f of [.06, .34, .62, .9]) { const u = 1 + ((f * 34 + (j % 5) * 1.1) % 33) / 34 * (L - 2); if (slots(j + 20).every((g) => Math.abs(g * L - u) > 2.1)) q('pale', u - .32, u + .32, y + .35, y + 3, .11); } }
        for (const [p, r] of [[[.1, 0, 0], [.1, yE, 0]], [[L - .1, 0, 0], [L - .1, 205, 0]]]) k.block('edge', [p[0], (p[1] + r[1]) / 2, -.12], [.55, r[1], .3], { skip: 'sb' });
      } else { const rows = 32, H = yE / rows; for (let j = 0; j < rows; j++) { const y0 = j * H, y1 = y0 + H - 1; let u = 0; for (const f of slots(j * 58 / rows + 20).filter((_, i) => (j + i) % 3)) { q('glass', u, f * L - 1.2, y0, y1); q('slot', f * L - 1.2, f * L + 1.2, y0, y1); u = f * L + 1.2; } q('glass', u, L, y0, y1); q('band', 0, L, y1, y0 + H); } k.poly('glass', [[0, yE, 0], [L, yE, 0], ...topEdge.slice(0, 3).map(([u, y]) => [u, y, 0])], [0, 0, -1]); }
    });
    // ---- Foyer on Yonge Street: a tilted glass prism against the north wall.
    const A = [-18.3, -8.2], B = [3, -4], C = [3, 7], E = [-18.3, 7], hy = [6.3, 10.6, 14.6, 10.4], P = ([x, z], y) => [x, y, z], ring = [A, B, C, E];
    ring.forEach((p, i) => { const n = (i + 1) % 4, r = ring[n]; if (i === 2) return; const hint = [r[1] - p[1], 0, p[0] - r[0]]; k.poly('glass', [P(p, 0), P(r, 0), P(r, hy[n]), P(p, hy[i])], hint); });
    k.wall('glass', [X0, 7.02], [A[0], 7.02], 0, 9.9); k.poly('pale', [P(A, hy[0]), P(B, hy[1]), P(C, hy[2])], [0, 1, 0]); k.poly('glass', [P(A, hy[0]), P(C, hy[2]), P(E, hy[3])], [0, 1, 0]);
    if (near) { const line = (p, q, w = .22) => rib(k, 'edge', [p, q], w, w, {}); ring.forEach((p, i) => { const n = (i + 1) % 4; if (i !== 2) line(P(p, hy[i]), P(ring[n], hy[n]), .35); }); line(P(A, hy[0]), P(C, hy[2]), .35); for (let i = 1; i < 8; i++) { const t = i / 8, x = mix(A[0], B[0], t), z = mix(A[1], B[1], t); k.block('edge', [x, mix(hy[0], hy[1], t) / 2, z - .1], [.16, mix(hy[0], hy[1], t), .2], { skip: 'b' }); } for (let i = 1; i < 6; i++) { const t = i / 6; k.block('edge', [A[0] - .1, mix(hy[0], hy[3], t) / 2, mix(A[1], E[1], t)], [.2, mix(hy[0], hy[3], t), .16], { skip: 'b' }); } }
  });
  return k.finish();
}
