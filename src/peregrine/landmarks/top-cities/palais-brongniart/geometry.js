import { masonry, rect, outward, offset, circle } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: centre of the cross-shaped plan, X along Brongniart's temple (its fronts look to +X and -X),
// Z along the wings added in 1907.
export const A = [35.6, 25], B = [21.2, 39.7];
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { door: 'glass', zinc: 'roof', copper: 'roof', base: 'stone', trim: 'stone', figure: 'stone' } }), { near } = k;
  const cross = (d) => { const [a, b, c, e] = [A[0] - d, A[1] - d, B[0] - d, B[1] - d]; return outward([[-c, -e], [c, -e], [c, -b], [a, -b], [a, b], [c, b], [c, e], [-c, e], [-c, b], [-a, b], [-a, -b], [-c, -b]]); };
  const PODIUM = 2.7, SPRING = 13.1, TOP = 16.1, ATTIC = 19.3;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    k.walls('base', cross(0), 0, PODIUM); k.band('stone', cross(0), PODIUM - .35, PODIUM, .32, {});
    const floor = cross(0), inner = cross(4.3); k.flat('base', floor, PODIUM, true, [[...inner].reverse()]);
    // Cella: tall round-headed windows below, shorter round-headed ones above.
    k.walls('wall', inner, PODIUM, SPRING, (i, L) => {
      const n = Math.max(1, Math.round((L - 1) / 3.7)), list = [];
      for (let j = 0; j < n; j++) { const u = (j + .5) * L / n; list.push({ u, w: 1.9, y0: PODIUM + .5, y1: 7.7, arch: true, depth: .35, glass: (i + j) % 3 ? 'glass' : 'lit' }); list.push({ u, w: 1.8, y0: 8.9, y1: 12, arch: true, depth: .3, glass: (i + j * 2) % 4 ? 'glass' : 'lit' }); }
      return list;
    });
    // Corinthian colonnade all the way round, one pitch.
    const posts = cross(1), columns = [];
    posts.forEach((p, i) => { const q = posts[(i + 1) % posts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / 3.69); for (let j = 0; j < n; j++) columns.push([p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n]); });
    for (const [x, z] of columns) {
      k.lathe('stone', x, z, near ? [[.62, PODIUM + .3], [.6, 6.5], [.52, SPRING - 1.35]] : [[.66, PODIUM], [.6, SPRING - .8]], near ? 10 : 5);
      if (near) { k.block('stone', [x, PODIUM + .15, z], [1.5, .3, 1.5], { skip: 'b' }); k.lathe('trim', x, z, [[.52, SPRING - 1.35], [.66, SPRING - .9], [.62, SPRING - .75], [.86, SPRING - .2]], 8); k.block('trim', [x, SPRING - .1, z], [1.5, .2, 1.5], { skip: 't' }); } else k.block('trim', [x, SPRING - .45, z], [1.45, .9, 1.45], { skip: 't' });
    }
    const beam = cross(.35); k.flat('wall', beam, SPRING, false, [[...inner].reverse()]);
    k.walls('stone', beam, SPRING, TOP - .8); k.band('trim', beam, SPRING + .95, SPRING + 1.15, .14, {});
    if (near) beam.forEach((p, i) => { const q = beam[(i + 1) % beam.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), r = Math.atan2(q[1] - p[1], q[0] - p[0]), n = Math.round(L / 1.23); k.within({ x: p[0], z: p[1], r }, () => { for (let j = 0; j < n; j++) k.block('trim', [(j + .5) * L / n, TOP - .98, -.26], [.5, .34, .52], { skip: 's' }); }); });
    k.band('trim', beam, TOP - .8, TOP, .9, { under: true, lid: true });
    const attic = cross(1.3); k.walls('stone', attic, TOP, ATTIC - .4); k.band('trim', attic, ATTIC - .4, ATTIC, .3, { lid: true });
    if (near) attic.forEach((p, i) => { const q = attic[(i + 1) % attic.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), r = Math.atan2(q[1] - p[1], q[0] - p[0]), n = Math.round(L / 3.69); k.within({ x: p[0], z: p[1], r }, () => { for (let j = 1; j < n; j++) k.block('trim', [j * L / n, (TOP + ATTIC - .4) / 2, -.08], [.8, ATTIC - TOP - .4, .16], { skip: 'stb' }); }); });
    // Roofs: patinated copper over the great hall, zinc over the wings, three glazed lanterns.
    const w = 2 * A[0] - 9, d = 2 * A[1] - 6;
    k.mansard('copper', w, d, ATTIC, 7.4, 13, { cap: 'copper' });
    k.prism('zinc', rect(28, 17), 24.8, 28.2, { cap: 'zinc' }); k.roof('skylight', 25, 9, 28.2, 2.6, { hip: 3 });
    for (const s of [-1, 1]) k.within({ z: s * 24 }, () => {
      const W = 2 * B[0] - 7, D = 25.5, y = ATTIC;
      k.within({ z: s * .5 }, () => k.mansard('zinc', W, D, y, 5.4, 8.5, { cap: 'zinc' }));
      k.within({ z: -s * 2 }, () => { k.prism('zinc', rect(15.5, 13.5), y + 2, 27.3, {}); k.walls('skylight', rect(11.5, 9.5), 27.3, 28.8); k.roof('skylight', 11.5, 9.5, 28.8, 3, { hip: 3.4 }); });
    });
    // Broad steps between pedestals with seated figures, on both temple fronts.
    for (const s of [-1, 1]) k.within({ x: s * A[0], r: s > 0 ? Math.PI / 2 : -Math.PI / 2 }, () => {
      k.steps('base', 0, s > 0 ? 38 : 30, 0, PODIUM, 13, .39);
      for (const e of [-1, 1]) { const x = e * (s > 0 ? 21.2 : 17.2); k.block('stone', [x, PODIUM / 2 + .1, -2.5], [4, PODIUM + .2, 5], { skip: 'bs' }); if (s > 0) { k.within({ x, y: PODIUM + .2 }, () => { k.block('figure', [0, 1.05, -1.5], [1.7, 2.1, 1.1], { skip: 'b' }); k.block('figure', [0, 1.15, -2.55], [1.35, .6, 1.2], {}); k.block('figure', [0, .55, -3], [1.2, 1.1, .7], { skip: 'b' }); k.limb('figure', [0, 1.3, -2.15], [0, 2.65, -2.05], .62, .5, near ? 7 : 4); k.lathe('figure', 0, -2.1, [[.2, 2.6], [.3, 2.9], [.26, 3.15], [0, 3.35]], near ? 7 : 4); if (near) for (const q of [-1, 1]) { k.limb('figure', [q * .55, 2.5, -2.1], [q * .8, 1.7, -2.4], .2, .16); k.limb('figure', [q * .8, 1.7, -2.4], [q * .6, 1.5, -3], .16, .12); } }); } }
      for (const x of k.spread(3, 11.1)) k.quad('door', [x - 1.25, PODIUM + .05, 4.12], [x + 1.25, PODIUM + .05, 4.12], [x + 1.25, 8, 4.12], [x - 1.25, 8, 4.12], [0, 0, -1]);
      // Clock in the middle window above the doors.
      if (near) { const c = circle(.85, 14, 0, 10.6); k.poly('trim', c.map(([x, y]) => [x, y, 4.05]), [0, 0, -1]); c.forEach((p, i) => { const q = c[(i + 1) % 14]; k.quad('trim', [p[0], p[1], 4.05], [q[0], q[1], 4.05], [q[0], q[1], 4.6], [p[0], p[1], 4.6], [p[0], p[1] - 10.6, 0]); }); k.limb('door', [0, 10.6, 4.02], [.12, 11.2, 4.02], .05, .04); k.limb('door', [0, 10.6, 4.02], [-.42, 10.7, 4.02], .05, .04); }
    });
  });
  return k.finish();
}
