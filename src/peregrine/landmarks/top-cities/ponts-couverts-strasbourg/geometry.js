// The three towers of the Ponts Couverts: tall square brick towers of the medieval wall,
// each with a row of small openings under a steep tiled roof. The bridges themselves stay
// with the base map.
import { masonry, rect } from './ponts-couverts-strasbourg-parts.js';
import { SPEC, PALETTES } from './config.js';

// Centre, turn in degrees, plan size, roof ridge length, openings per side, dormer side.
const TOWERS = [
  { x: 0, z: 0, r: -26.6, w: 8.7, d: 8.6, top: 20.8, peak: 27, ridge: .5, n: [5, 3, 5, 3], dormer: 0, mat: 'brick' },
  { x: -23.75, z: -52.2, r: -24.5, w: 8.7, d: 8.6, top: 20.4, peak: 26.6, ridge: 2.6, n: [4, 4, 4, 4], dormer: 1, mat: 'ochre' },
  { x: 22.75, z: 46.45, r: -24.5, w: 8.7, d: 8.7, top: 20.6, peak: 26.8, ridge: .5, n: [4, 4, 4, 4], dormer: 2, mat: 'brick' },
];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'stone' } }), { near } = k;
  TOWERS.forEach((t, index) => k.within({ x: t.x, z: t.z, r: t.r * Math.PI / 180 }, () => {
    const { w, d, top } = t, ring = rect(w, d);
    // Battered sandstone foot, down to the quay, then the plain shaft.
    k.loft('stone', rect(w + .7, d + .7), -.8, rect(w + .3, d + .3), 2.2); k.loft('stone', rect(w + .3, d + .3), 2.2, ring, 2.7);
    for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => {
      const L = q % 2 ? d : w, D = q % 2 ? w : d; k.within({ x: -L / 2, z: -D / 2 }, () => {
        const n = t.n[q], list = Array.from({ length: n }, (_, i) => ({ u: L * (i + .8) / (n + .6), w: .72, y0: top - 2.3, y1: top - .75, arch: true, depth: .7, glass: 'void' }));
        // Small square lights and slits lower down, placed unevenly as on the real walls.
        [[.3, 6.4], [.68, 6.6], [.72, 10.2], [.34, 13.6]].forEach(([u, y], i) => { if ((i + q + index) % 3) list.push({ u: u * L, w: .5, y0: y, y1: y + .75, depth: .4, glass: 'void' }); });
        if (q === (index + 1) % 4) list.push({ u: L * .5, w: 1.1, y0: 3, y1: 5.1, arch: true, depth: .5, glass: 'wood' });
        k.wall(t.mat, [0, 0], [L, 0], 2.7, top, list);
        k.block('stone', [L / 2, 12, -.1], [L + .2, .28, .2], { skip: 's' }); k.block('stone', [L / 2, top - 2.75, -.1], [L + .2, .25, .2], { skip: 's' });
        if (near) {
          k.surround('stone', [0, 0], [L, 0], list, .16, .1);
          // Dressed corner stones, long and short in turn, and a few rows of coping joints.
          for (let i = 0; i < 19; i++) { const y = 3.1 + i * .9, l = i % 2 ? .95 : .55; if (y > top - .4) break; for (const s of [0, 1]) k.block('joint', [s ? L - l / 2 + .05 : l / 2 - .05, y, -.02], [l, .62, .04], { skip: 's' }); }
          for (let i = 0; i < 24; i++) { const y = 3.6 + i * .7; if (y > top - 3.2) break; k.quad('joint', [1, y, -.03], [L - 1, y, -.03], [L - 1, y + .07, -.03], [1, y + .07, -.03], [0, 0, -1]); }
          for (let i = 0; i < 10; i++) k.block('wood', [.45 + i * (L - .9) / 9, top - .2, -.3], [.16, .24, .6], { skip: 's' });
        }
      });
    });
    // Steep roof, kicked out at the eaves, with a ridge or a point and one small dormer.
    const e = rect(w + 1.1, d + 1.1), m = rect(w - .5, d - .5); k.flat('wood', e, top - .02, false); k.block('tile', [0, top + .06, 0], [w + 1.1, .16, d + 1.1], { skip: 'bt' }); k.loft('tile', e, top + .14, m, top + 1.15);
    k.roof('tile', w - .5, d - .5, top + 1.15, t.peak - top - 1.15, { hip: (w - .5 - t.ridge) / 2 });
    k.within({ r: t.dormer * Math.PI / 2 }, () => { const y = top + 2.1, z = -(d / 2 - .25) + .75; k.block('wood', [0, y + .4, z + .5], [.9, .9, 1.4], { skip: 'bs' }); if (near) k.quad('void', [-.28, y + .15, z - .23], [.28, y + .15, z - .23], [.28, y + .7, z - .23], [-.28, y + .7, z - .23], [0, 0, -1]); for (const s of [-1, 1]) k.quad('tile', [s * .65, y + .8, z - .4], [0, y + 1.35, z - .4], [0, y + 1.35, z + 1.6], [s * .65, y + .8, z + 1.3], [s, 1, 0]); k.poly('wood', [[-.45, y + .85, z - .2], [.45, y + .85, z - .2], [0, y + 1.25, z - .2]], [0, 0, -1]); });
    if (near) { const f = (w - .5 - t.ridge) / 2, X = (w - .5) / 2, Z = (d - .5) / 2; for (const a of [-1, 1]) for (const b of [-1, 1]) k.bar('tile', [a * X, top + 1.2, b * Z], [a * (X - f), t.peak + .05, 0], .22, .16); }
    for (const a of t.ridge > 1 ? [-1, 1] : [0]) k.lathe('wood', a * t.ridge / 2, 0, [[.16, t.peak - .1], [.22, t.peak + .25], [.04, t.peak + .9]], near ? 6 : 3);
  }));
  return k.finish();
}
