// Mons belfry: a square Baroque tower in three storeys with strong cornices, clocks on every
// side, four corner bulbs and a tall slate bulb with an open lantern on top.
import { masonry, rect, circle } from './beffroi-de-mons-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { dark: 'glass' }, far: { trim: 'stone', dark: 'glass', lead: 'slate' } }), { near } = k, N = (a, b) => (near ? a : b), S = [-1, 1];
  k.within({ r: -2.6 * Math.PI / 180 }, () => {
    const A = 7.1, B = 6.75, C = 6.2, Y1 = 33.7, Y2 = 50.6, Y3 = 61.5;
    k.band('trim', rect(2 * A, 2 * A), 0, 15.2, .5, {}); if (near) k.band('trim', rect(2 * A, 2 * A), 15.2, 15.9, .25, {});
    // Foot of the tower: a plinth, corner stones and, near, its courses.
    k.band('trim', rect(2 * A + 1, 2 * A + 1), 0, 1.6, .35, { lid: true }); k.band('trim', rect(2 * A + 1, 2 * A + 1), 14.2, 15.2, .25, { under: true, lid: true });
    for (const s of S) for (const t of S) for (let i = 0; i < 6; i++) { const w = i % 2 ? 1.5 : 2.3; k.block('stone', [s * (A + .62 - w / 2), 2.65 + i * 2, t * (A + .62 - w / 2)], [w, 1.5, w], { skip: 'bt' }); }
    if (near) for (let y = 3.6; y < 14; y += 2) k.band('stone', rect(2 * A + 1, 2 * A + 1), y, y + .1, .03, {});
    for (const [w, y] of [[A, Y1], [B, Y2], [C, Y3]]) { k.band('trim', rect(2 * w, 2 * w), y - 1, y, 1.15, { under: true }); if (near) { k.band('trim', rect(2 * w, 2 * w), y - 1.6, y - 1, .75, { under: true }); k.band('trim', rect(2 * w, 2 * w), y - 3.3, y - 2.9, .3, { under: true }); } }
    k.flat('trim', rect(2 * A + .2, 2 * A + .2), Y1); k.flat('trim', rect(2 * B + .2, 2 * B + .2), Y2); k.flat('slate', rect(2 * C + 2.2, 2 * C + 2.2), Y3 + .02);
    for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => {
      // ---- lower storey: two arched windows, the upper one in a scrolled frame with arms
      const low = [{ u: A, w: 1.9, y0: 17.4, y1: 20.6, arch: true, depth: .5, mull: 1, sill: true }, { u: A, w: 2.2, y0: 23.6, y1: 28, arch: true, depth: .5, mull: 1, sill: true }];
      k.wall('stone', [-A, -A], [A, -A], 0, Y1, low); if (near) k.surround('trim', [-A, -A], [A, -A], low, .5, .22);
      for (const s of S) { k.block('trim', [s * (A - 1.45), 23.8, -A - .28], [2.9, 17.2, .56], { skip: 'sbt' }); if (near) { k.block('trim', [s * (A - 1.1), 23.8, -A - .62], [1.9, 17.2, .24], { skip: 'sbt' }); k.block('trim', [s * (A - 1.45), 30.6, -A - .5], [3.4, .7, 1.1], { skip: 's' }); k.block('trim', [s * (A - 1.45), 16.5, -A - .5], [3.4, 1.2, 1.1], { skip: 's' }); for (const [y, z] of [[29.6, .75], [28.4, .5]]) k.boss('trim', s * (y === 29.6 ? 1.0 : 1.75), y, -A, .62, .62, z * .6); } }
      if (near) { k.boss('trim', 0, 30.4, -A, 1.05, 1.25, .5); k.boss('gold', 0, 30.4, -A - .32, .5, .62, .3); k.block('trim', [0, 23, -A - .2], [3.4, 1.1, .4], { skip: 's' }); }
      for (const x of N([-3.1, -1.1, 1.1, 3.1], [])) k.block('trim', [x, Y1 - 2.2, -A - .4], [.75, 1.4, .8], { skip: 's' });
      // ---- clock storey: paired columns on pedestals, window under a small pediment, clock
      const mid = [{ u: B, w: 2, y0: 36.4, y1: 40.6, arch: true, depth: .5, mull: 1 }];
      k.wall('stone', [-B, -B], [B, -B], Y1, Y2, mid); if (near) k.surround('trim', [-B, -B], [B, -B], mid, .5, .22);
      for (const s of S) {
        k.block('trim', [s * (B - 1.5), Y1 + 1.5, -B - .35], [3.3, 3, .9], { skip: 'sb' }); for (const t of N([.75, 2.35], [1.5])) { k.lathe('trim', s * (B - t), -B - .3, N([[.66, 36.7], [.55, 37.2], [.56, 41], [.47, 46.4], [.62, 46.8], [.74, 47.5]], [[.85, 36.7], [.8, 47.5]]), N(10, 6), {}); }
        k.block('trim', [s * (B - 1.5), 48.3, -B - .4], [3.3, 1.5, 1], { skip: 's' }); if (near) { k.bar('trim', [s * 1.75, 41.4, -B - .3], [0, 42.7, -B - .3], .32, .5); k.block('trim', [0, 41.35, -B - .25], [3.6, .3, .5], { skip: 's' }); }
      }
      if (near) { k.balustrade('trim', [-3.4, -B - .55], [3.4, -B - .55], Y1, 1.35, { pitch: .55, t: .3 }); k.block('trim', [0, 47.9, -B - .3], [.75, 1.4, .6], { skip: 's' }); }
      k.poly('dark', circle(N(2.1, 2.1), N(24, 12), 0, 45).map(([x, y]) => [x, y, -B - .16]), [0, 0, -1]); k.poly('dial', circle(1.05, N(16, 8), 0, 45).map(([x, y]) => [x, y, -B - .27]), [0, 0, -1]);
      if (near) { const o = circle(2.22, 24, 0, 45), n = circle(2.05, 24, 0, 45); for (let i = 0; i < 24; i++) { const j = (i + 1) % 24; k.quad('gold', [...o[i], -B - .24], [...o[j], -B - .24], [...n[j], -B - .24], [...n[i], -B - .24], [0, 0, -1]); }
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a); k.bar('gold', [c * 1.25, 45 + s * 1.25, -B - .22], [c * 1.85, 45 + s * 1.85, -B - .22], .17, .08); } k.bar('gold', [0, 45, -B - .34], [.75, 45.75, -B - .34], .16, .06); k.bar('gold', [0, 45, -B - .34], [-.3, 46.6, -B - .34], .13, .06); }
      // ---- bell storey: one wide louvred arch between pilasters
      const top = [{ u: C, w: 4.2, y0: 52.4, y1: 57.6, arch: .9, depth: .9, glass: 'dark' }];
      k.wall('stone', [-C, -C], [C, -C], Y2, Y3, top); if (near) { k.surround('trim', [-C, -C], [C, -C], top, .55, .2); for (let i = 0; i < 6; i++) k.block('lead', [0, 53 + i * .75, -C + .45], [4.1, .14, .7], { skip: 'ew' }); }
      for (const s of S) { k.block('trim', [s * (C - 1.3), 55.4, -C - .25], [1.9, 9.6, .5], { skip: 'sbt' }); if (near) { k.block('trim', [s * (C - 1.3), 59.6, -C - .4], [2.3, .6, .8], { skip: 's' }); k.boss('trim', s * (C + .1), 52, -C - .5, .7, .9, .6); } }
      if (near) { k.balustrade('trim', [-4.2, -C - .75], [4.2, -C - .75], Y2, 1.25, { pitch: .55, t: .28 }); k.block('trim', [0, Y2 + .8, -C - .75], [.7, 1.6, .5], {}); k.boss('trim', 0, Y2 + 1.9, -C - .5, .35, .45, .5); }
      for (const x of N([-3.2, -1.1, 1.1, 3.2], [])) k.block('trim', [x, Y3 - 1.9, -C - .35], [.7, .9, .7], { skip: 's' });
      // ---- stone attic window in front of the great bulb
      k.within({ z: -4.7 }, () => { k.wall('trim', [-2, 0], [2, 0], Y3, 65.6, [{ u: 2, w: 1.9, y0: 62.4, y1: 64.8, depth: .4, glass: 'dark' }]); k.block('trim', [0, 65.8, 1], [4.5, .45, 3], {}); for (const s of S) k.poly('slate', [[s * 2, Y3, 0], [s * 2, 65.6, 0], [s * 2, 65.6, 2.4], [s * 2, Y3, 3]], [s, 0, 0]); k.poly('trim', [[-2.1, 66, -.4], [2.1, 66, -.4], [0, 67.4, -.4]], [0, 0, -1]); for (const s of S) k.quad('slate', [s * 2.1, 66, -.4], [0, 67.4, -.4], [0, 67.4, 2.4], [s * 2.1, 66, 2.4], [s, 1, 0]); if (near) k.boss('trim', 0, 67.6, -.1, .35, .5, .4); });
      // ---- corner bulb with gilded finial
      k.within({ x: -4.95, z: -4.95 }, () => { k.lathe('slate', 0, 0, N([[1.05, Y3], [1, 62.3], [1.7, 63.1], [1.95, 64.2], [1.7, 65.3], [.95, 66], [.3, 66.4], [.22, 67]], [[1, Y3], [1.75, 63.1], [1.95, 64.3], [1.5, 65.6], [.3, 66.5]]), 8, {}); k.lathe('gold', 0, 0, N([[.2, 66.9], [.42, 67.4], [.2, 67.9], [.1, 68.2], [.09, 70.2]], [[.3, 66.4], [.12, 70]]), N(6, 4), {}); if (near) { k.block('gold', [.35, 69.4, 0], [1.1, .5, .1], { skip: '' }); for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) k.lathe('gold', x * 1.3, z * 1.3, [[.12, 65], [.2, 65.6], [.06, 66.6]], 5, {}); } });
    });
    // ================= great bulb, open lantern and vane =================
    k.lathe('lead', 0, 0, N([[5.4, Y3], [4.4, 62.6], [3.5, 64.2], [2.9, 66.2]], [[5.4, Y3], [2.9, 66.2]]), 8, { from: Math.PI / 8 });
    k.lathe('slate', 0, 0, N([[2.9, 66.1], [3.7, 66.9], [4.1, 68.2], [4, 69.6], [3.4, 71], [2.5, 71.9], [2.1, 72.6], [2, 74]], [[2.9, 66.1], [4, 67.6], [4, 69.6], [2.9, 71.5], [2.1, 72.8], [2, 74]]), 8, { from: Math.PI / 8 });
    k.lathe('slate', 0, 0, [[2, 73.9], [2.5, 74.1], [2.4, 74.5]], 8, { from: Math.PI / 8 }); k.flat('slate', circle(2.4, 8, 0, 0, Math.PI / 8), 74.5); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; k.block('slate', [2.05 * Math.cos(a), 76.1, 2.05 * Math.sin(a)], [N(.45, .6), 3.2, N(.45, .6)], { skip: 'bt' }); }
    k.lathe('slate', 0, 0, N([[2.3, 77.6], [2.85, 78], [2.85, 78.3], [2.3, 79.2], [1.3, 80.1], [.4, 80.7], [.25, 81.6]], [[2.7, 77.8], [1.7, 79.8], [.25, 81.6]]), 8, { from: Math.PI / 8 }); k.flat('slate', circle(2.3, 8, 0, 0, Math.PI / 8), 77.6, false);
    k.lathe('gold', 0, 0, N([[.25, 81.5], [.55, 82.1], [.25, 82.7], [.12, 83], [.1, 87]], [[.4, 81.5], [.12, 87]]), N(6, 4), {}); if (near) { k.block('gold', [.5, 85.4, 0], [1.7, .8, .12], { skip: '' }); for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; k.lathe('gold', 2.7 * Math.cos(a), 2.7 * Math.sin(a), [[.14, 78.2], [.24, 78.8], [.06, 80]], 5, {}); k.block('dark', [3.95 * Math.cos(a + Math.PI / 4), 69.2, 3.95 * Math.sin(a + Math.PI / 4)], [.9, .9, .9], { r: 0, skip: '' }); } }
  });
  return k.finish();
}
