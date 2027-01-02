import { masonry } from './porte-d-auguste-nimes-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +Z is the outer face on the boulevard, +X north. y = 0 is the pavement.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', cap: 'worn' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const H = 10.7, Z = .9, TOP = 6.3, L = 2 * H, S = [[2.5, 1.95, 2.5], [7.4, 3.95, 4.9], [13.1, 3.95, 4.9], [18, 1.95, 2.5]]; // positions from the south end: middle, width, crown
    // Four real passages through a wall 1.8 m thick, two for carts and two for people.
    k.wall('stone', [H, Z], [-H, Z], 0, TOP, [...S.map(([u, w, y1]) => ({ u: L - u, w, y0: 0, y1, arch: true, steps: 8, glass: null, depth: 2 * Z, keepDepth: true })), ...[2.5, 18].map((u) => ({ u: L - u, w: 1.5, y0: 3.25, y1: 5.1, depth: .4, glass: 'niche', keepDepth: true }))]); k.wall('worn', [-H, -Z], [H, -Z], 0, TOP, S.map(([u, w, y1]) => ({ u, w, y0: 0, y1, arch: true, steps: 8, glass: null, depth: 0, keepDepth: true })));
    k.wall('worn', [H, -Z], [H, Z], 0, TOP); k.wall('worn', [-H, Z], [-H, -Z], 0, TOP);
    k.face([H, Z], [-H, Z], () => {
      for (const [u, w, y1] of S) k.archivolt('trim', [0, 0], [L, 0], L - u, y1 - w / 2, w / 2, w > 3 ? .75 : .3, .14, { steps: 8 });
      for (const u of [.6, 4.4, 16.05, 19.9]) { k.slab('trim', L - u - .42, L - u + .42, 0, 5.3, .22); k.slab('trim', L - u - .55, L - u + .55, 5.3, TOP, .36); }
      for (const u of [2.5, 18]) { k.slab('trim', L - u - 1.15, L - u + 1.15, 2.95, 3.2, .26); for (const s of [-1, 1]) k.slab('trim', L - u + s * .92 - .16, L - u + s * .92 + .16, 3.2, 5.2, .24); k.slab('trim', L - u - 1.15, L - u + 1.15, 5.2, 5.5, .3); }
      // Colonnette on a bracket between the cart arches, and the bull heads over their crowns.
      k.boss('trim', L - 10.25, 2.7, -.1, .3, .4, .35, 1, 6); k.lathe('trim', L - 10.25, -.3, [[.22, 3], [.2, 5.4]], near ? 8 : 5); k.block('trim', [L - 10.25, 5.6, -.25], [.6, .4, .6]); for (const u of [7.4, 13.1]) k.boss('trim', L - u, 5.45, -.05, .3, .45, .4, u, 6);
    });
    // Weathered cornice, block by block.
    const n = near ? 20 : 6; for (let i = 0; i < n; i++) { const w = L / n, h = .74 + .15 * Math.sin(i * 2.3) + .08 * Math.sin(i * 5.1); k.block('cap', [-H + (i + .5) * w, TOP + h / 2, 0], [w - (near ? .06 : 0), h, 2 * Z + .55 + .25 * Math.cos(i * 1.7)], { skip: near ? '' : 'b' }); }
    // Stepped stump of the north tower against the next house.
    for (let i = 0; i < 5; i++) k.block('worn', [H + .45 + i * .5 - .2, (5.9 - i * 1.15) / 2, -.35 + .1 * (i % 2)], [.5, 5.9 - i * 1.15, 2.6 - i * .22], { skip: 'b' });
    // Court behind: floor, inner arcade along the guard room, low walls, the round basin and the figure of the emperor.
    k.flat('pave', [[-H + .3, -Z - .01], [-8.2, -12], [-5.3, -23.3], [3, -19], [9, -13], [H - .6, -Z - .01]], .4); const wallBlock = (x0, z0, x1, z1, h, t = .8) => { const l = Math.hypot(x1 - x0, z1 - z0); k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: Math.atan2(z1 - z0, x1 - x0) }, () => k.block('worn', [0, h / 2, 0], [l, h, t], { skip: 'b' })); };
    wallBlock(-H + .2, -1.6, -8.4, -12, 1.9); wallBlock(-8.4, -12, -5.6, -23.4, 1.7); wallBlock(-5.6, -23.4, 3, -19.2, 1.2); wallBlock(-1.2, -1, -1.6, -7.5, 1.5); wallBlock(4.4, -1, 4.4, -2.6, 3.4, 1.1);
    k.wall('worn', [H - 3.4, -1], [H - 3.4, -9.6], 0, 4.3, [2, 4.3, 6.6].map((u) => ({ u, w: 1.2, y0: 1, y1: 3.4, arch: true, depth: .5, glass: 'dark' }))); k.prism('worn', [[H - 3.4, -1], [H - 3.4, -9.6], [H - 1.8, -9.6], [H - 1.8, -1]], 0, 4.3, { skip: [3] });
    k.lathe('stone', 2.2, -9.4, [[1.15, .1], [1.15, .95], [.85, .95], [.85, .5]], near ? 16 : 8, { crisp: true });
    k.block('stone', [-3.8, .8, -9.2], [1.3, 1.6, 1.3], { skip: 'b' }); augustus(-3.8, 1.6, -9.2);
    if (near) for (let x = -H; x < H; x += .32) k.block('iron', [x, .6, Z + 1.2], [.05, 1.15, .05], { skip: 'b' }); if (near) k.block('iron', [0, 1.18, Z + 1.2], [L, .06, .07]);
  });
  return k.finish();
  /** The standing Augustus: bare legs, cuirass and skirt, cloak over the left arm, right arm raised. */
  function augustus(x, y, z) {
    const limb = (a, c, r) => { const at = (p, s, t) => [x + p[0] + s * r, y + p[1] + Math.abs(t) * 0, z + p[2] + t * r], q = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; q.forEach(([s, t], i) => { const [u, v] = q[(i + 1) % 4]; k.quad('bronze', at(a, s, t), at(a, u, v), at(c, u, v), at(c, s, t), [(s + u) / 2, .1, (t + v) / 2]); }); k.poly('bronze', q.map(([s, t]) => at(c, s, t)), [0, 1, 0]); };
    /** One bone of an arm: a square bar of half width r along any direction. */
    const bone = (a, c, r) => { const d = c.map((v, i) => v - a[i]), l = Math.hypot(...d), u = d.map((v) => v / l), h = Math.hypot(u[0], u[2]), s = [u[2] / h, 0, -u[0] / h], t = [s[1] * u[2] - s[2] * u[1], s[2] * u[0] - s[0] * u[2], s[0] * u[1] - s[1] * u[0]], at = (p, i, j) => [x + p[0] + (s[0] * i + t[0] * j) * r, y + p[1] + (s[1] * i + t[1] * j) * r, z + p[2] + (s[2] * i + t[2] * j) * r], q = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; q.forEach(([i, j], e) => { const [v, w] = q[(e + 1) % 4], f = (i + v) / 2, b = (j + w) / 2; k.quad('bronze', at(a, i, j), at(a, v, w), at(c, v, w), at(c, i, j), s.map((o, n) => o * f + t[n] * b)); }); k.poly('bronze', q.map(([i, j]) => at(c, i, j)), u); };
    const n = near ? 8 : 5; k.block('bronze', [x, y + .04, z], [.8, .08, .7], { skip: 'b' }); limb([-.14, .05, .02], [-.12, .95, 0], .1); limb([.17, .05, -.12], [.12, .95, 0], .1);
    k.lathe('bronze', x, z, [[.27, y + .72], [.2, y + 1.08], [.25, y + 1.42], [.24, y + 1.58], [.09, y + 1.68]], n); k.lathe('bronze', x, z, [[.08, y + 1.64], [.125, y + 1.78], [.115, y + 1.92], [0, y + 2.02]], n);
    bone([-.18, 1.5, 0], [-.47, 1.46, .2], .075); bone([-.44, 1.43, .17], [-.66, 1.86, .5], .065); bone([-.65, 1.83, .48], [-.69, 1.98, .56], .045); limb([.26, 1.18, .02], [.27, 1.56, 0], .085); limb([.3, 1.1, .3], [.29, 1.2, .02], .08); limb([.36, .3, .06], [.33, 1.12, .1], .1);
  }
}
