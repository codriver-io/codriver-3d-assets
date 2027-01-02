import { masonry, rect, bays, outward } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X along the palace, Z towards the place du Palais-Royal. Ranges follow the LiDAR eaves and ridges.
export const COURT = [-36.2, 36], GALLERY = 4.4;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { shade: 'void', door: 'void', brick: 'trim', skylight: 'zinc' } }), { near } = k, H = Math.PI / 2;

  /** Doric colonnade: two rows of columns, flat terrace, balustrade on both edges. Runs along X, centred. */
  function portico(L, d, opt = {}) {
    const n = Math.round(L / 3.05), xs = k.spread(n, L - 1);
    for (const z of opt.wall ? [-d / 2 + .55] : [-d / 2 + .55, d / 2 - .55]) k.colonnade('stone', xs, z, .42, .3, 5.5, { seg: 8, base: .28, cap: .42, keep: true });
    k.block('paving', [0, .15, 0], [L, .3, d], { skip: opt.wall ? 'bs' : 'b' });
    k.flat('shade', outward([[-L / 2, -d / 2], [L / 2, -d / 2], [L / 2, d / 2], [-L / 2, d / 2]]), 5.5, false);
    for (const r of opt.wall ? [0] : [0, Math.PI]) k.within({ r }, () => { k.wall('stone', [-L / 2, -d / 2], [L / 2, -d / 2], 5.5, 6.25); k.course('trim', 0, L, 6.25, 6.55, .35, -d / 2); k.block('trim', [0, 7, -d / 2 + .25], [L, .9, .3], { skip: 'b' }); if (near) for (const x of k.spread(Math.round(L / 6.1), L)) k.block('trim', [x, 7.08, -d / 2 + .25], [.6, 1.1, .46], { skip: 'b' }); });
    if (!opt.wall) for (const s of [-1, 1]) k.within({ x: s * L / 2, r: s * H }, () => k.wall('stone', [-d / 2, 0], [d / 2, 0], 5.5, 6.55));
    k.flat('paving', outward([[-L / 2, -d / 2], [L / 2, -d / 2], [L / 2, d / 2], [-L / 2, d / 2]]), 6.55);
  }
  /** Steep slate slope with a row of round-headed dormers, on a -Z front. */
  function dormers(L, n, y, seed = 0) { for (const [i, x] of k.spread(n, L - 2).entries()) if (near || (i + seed) % 2 === 0) k.dormer('trim', 'slate', x, y, .5, 1.7, 1.75, 1.5, { arch: true, round: true, rise: .45, glass: (i + seed) % 5 === 1 ? 'lit' : 'glass', frame: .17 }); }
  const GROUND = { w: 2, y0: 0, y1: 4.6, arch: true, depth: .3 }, NOBLE = { w: 1.45, y0: 7.7, y1: 10.8, mull: 1, bar: .06 }, ATTIC = { w: 1.35, y0: 12.3, y1: 14.5, mull: 1, bar: .06 };
  /** Three-storey range front with cornice. */
  function front(L, n, opt = {}) {
    k.facade('stone', L, 0, 6.3, n, [GROUND], { lit: 4, seed: opt.seed, omit: opt.omit });
    k.facade('stone', L, 6.3, 15.5, n, [NOBLE, ATTIC], { lit: 6, seed: opt.seed, trim: opt.plain ? undefined : 'trim', omit: opt.omit });
    k.course('trim', 0, L, 6.3, 6.65, .25); if (near) k.course('trim', 0, L, 11.6, 11.85, .18); k.course('trim', 0, L, 15.5, 16.4, .55);
  }

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Side ranges of the court of honour, with the raised slate roofs and porticoes of the garden court.
    const wing = (x0, x1, z0, z1, inner, ridge, seed) => k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: inner * H }, () => {
      const L = z1 - z0, W = x1 - x0, n = Math.round(L / 3.6);
      k.within({ z: -W / 2 }, () => { front(L, n, { seed }); dormers(L, n, 16.4, seed); });
      k.within({ z: W / 2, r: Math.PI }, () => { front(L, n, { seed: seed + 1, plain: true }); if (near) dormers(L, n, 16.4, seed + 1); });
      for (const s of [-1, 1]) k.within({ x: s * L / 2, r: s * H }, () => front(W, Math.round(W / 4), { seed, plain: true }));
      k.mansard('slate', L, W, 16.4, 3.6, 3.4, { top: ridge - 20, cap: 'zinc' });
    });
    wing(-59, -36.2, -55.4, -2.2, 1, 22.6, 0); wing(36, 58.2, -55.4, 24, -1, 20.9, 2);
    k.within({ x: -39.2, z: 11.8, r: H }, () => { k.within({ z: -3 }, () => { front(28, 8, { seed: 4 }); dormers(28, 8, 16.4); }); k.within({ x: 0, z: 3, r: Math.PI }, () => front(28, 8, { seed: 5, plain: true })); k.mansard('slate', 28, 6, 16.4, 3.4, 2.6, { cap: 'zinc' }); });
    k.within({ x: COURT[0] + GALLERY / 2, z: -5.9, r: H }, () => portico(49.2, GALLERY, { wall: true }));
    k.within({ x: COURT[1] - GALLERY / 2, z: -5.9, r: -H }, () => portico(49.2, GALLERY, { wall: true }));
    // Galerie d'Orléans: two open colonnades across the court since its glass roof came down.
    for (const z of [-57.6, -33.2]) k.within({ z }, () => portico(COURT[1] - COURT[0], GALLERY + .2));

    // Main building between the two courts: higher middle block, lower links.
    const M = [-26, 25.6], w = M[1] - M[0], mid = (M[0] + M[1]) / 2;
    k.within({ x: mid, z: 19.8 }, () => {
      k.facade('stone', w, 0, 6.3, 15, [{ ...GROUND, w: 2.2 }], { lit: 3 });
      k.facade('stone', w, 6.3, 12.7, 15, [{ w: 1.7, y0: 7.5, y1: 11.7, arch: true, mull: 1, bar: .07 }], { lit: 5, trim: 'trim' });
      k.facade('stone', w, 12.7, 19.6, 15, [{ w: 1.4, y0: 14.2, y1: 17.2, mull: 1, bar: .06 }], { lit: 6, trim: 'trim' });
      const step = w / 15, xs = Array.from({ length: 16 }, (_, i) => -w / 2 + i * step).map((x, i) => (i ? i === 15 ? x - .4 : x : x + .4));
      k.pilasters('trim', near ? xs : xs.filter((_, i) => i % 3 === 0), .7, 6.8, 18.4, .22);
      k.course('trim', 0, w, 6.3, 6.8, .4); if (near) k.course('trim', 0, w, 12.7, 13, .3); k.course('trim', 0, w, 18.5, 19.6, .65);
      k.balustrade('trim', -w / 2, w / 2, 19.6, .3, { h: 1.15, t: .35, pitch: 3.44, gap: .8 });
      if (near) k.balustrade('trim', -w / 2, w / 2, 13, -.16, { h: .85, t: .28, pitch: 3.44, gap: .86 });
      // Statues over the middle seven bays of the garden front.
      if (near) for (let i = 0; i < 8; i++) k.figure('trim', (i - 3.5) * step, 13.2, -.5, 3, 0, { arm: i % 2 ? .5 : 0 });
    });
    k.within({ x: mid, z: 39, r: Math.PI }, () => front(w, 15, { seed: 3, omit: (i) => i > 8 }));
    for (const s of [-1, 1]) k.within({ x: mid + s * w / 2, z: 29.4, r: s * H }, () => k.wall('stone', [-9.6, 0], [9.6, 0], 0, 19.6));
    k.within({ x: mid, z: 24.6 }, () => k.roof('slate', w - 1.2, 9, 19.6, 4.4, { hip: 5 }));
    k.within({ x: mid, z: 34 }, () => k.roof('slate', w - 1, 10, 16.4, 4.8, { hip: 5 })); k.wall('stone', [M[1], 29.1], [M[0], 29.1], 16, 19.6);
    k.flat('zinc', outward([[M[0], 19.8], [M[1], 19.8], [M[1], 39], [M[0], 39]]), 16.4);
    for (const [x0, x1] of [[-42.2, M[0]], [M[1], 43]]) k.within({ x: (x0 + x1) / 2, z: 31 }, () => { const L = x1 - x0, n = Math.max(2, Math.round(L / 3.4)); k.within({ z: -5.6 }, () => front(L, n, { seed: 1 })); k.within({ z: 5.8, r: Math.PI }, () => front(L, n, { seed: 2 })); k.within({ z: .1 }, () => k.roof('slate', L, 11.4, 16.4, 4, {})); });

    // South court: centre pavilion under a curved pediment, two wings with pedimented ends, arcaded screen.
    k.within({ x: 16.2, z: 40.2, r: Math.PI }, () => {
      const W = 18.4; k.facade('stone', W, 0, 6.3, 5, [{ ...GROUND, w: 2.3 }], { lit: 2 }); k.facade('stone', W, 6.3, 19, 5, [{ w: 1.75, y0: 7.4, y1: 11.6, arch: true, mull: 1, bar: .07 }, { w: 1.5, y0: 13, y1: 15.6, mull: 1, bar: .06 }], { lit: 4, trim: 'trim' });
      k.colonnade('trim', [-8.7, -5.5, -1.85, 1.85, 5.5, 8.7], -.62, .48, 6.8, 16.6, { seg: 8, keep: true }); k.course('trim', 0, W + .6, 6.3, 6.8, 1.25); k.block('stone', [0, 17.1, -.6], [W + .4, 1, 1.2], { skip: 's' }); k.course('trim', 0, W + .8, 17.6, 18.2, 1.7);
      k.segment('stone', 0, 12, 18.2, 2.9, 1.5, .5, { rim: 'trim', roof: 'zinc', closed: true }); if (near) { k.block('trim', [0, 18.75, -1.65], [8.4, .3, .4], { skip: 's' }); for (const [x, h] of [[0, 1.6], [-1.3, 1.35], [1.3, 1.35], [-2.5, 1], [2.5, 1], [-3.6, .7], [3.6, .7]]) k.figure('trim', x, 18.9, -1.72, h, -x * .1, { arm: h > 1.2 ? .5 : undefined }); }
      for (const s of [-1, 1]) k.within({ x: s * W / 2, z: 5, r: s * H }, () => k.wall('stone', [-5, 0], [5, 0], 0, 19));
      k.mansard('slate', W, 11, 19, 5.4, 3.2, { cap: 'zinc' });
    });
    const arm = (x0, x1, z1, seed) => { const W = x1 - x0, z0 = 37, L = z1 - z0; k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2 }, () => {
      for (const s of [-1, 1]) k.within({ x: s * W / 2, r: s * H }, () => front(L, 8, { seed: seed + s }));
      k.within({ z: L / 2, r: Math.PI }, () => {
        front(W, 7, { seed }); const c = W * .62; k.within({ z: -.62 }, () => { k.colonnade('trim', [-.46, -.2, .2, .46].map((t) => t * c), 0, .5, 6.8, 15.4, { seg: 8, keep: true }); k.block('stone', [0, 6.5, .2], [c + 1.4, .56, 1.1], { skip: 's' }); k.block('stone', [0, 15.9, .1], [c + 1, 1, 1.2], { skip: 's' }); k.pediment('trim', 0, c + 2, 16.4, 2.9, .75, 3.6, { field: 'stone', roof: 'zinc', closed: true }); });
        if (near) { k.block('trim', [0, 17.05, -.95], [c * .62, .24, .34], { skip: 's' }); for (const [x, h] of [[0, 1.5], [-1.1, 1.15], [1.1, 1.15], [-2.1, .85], [2.1, .85]]) k.figure('trim', x, 17.17, -.95, h, -x * .1, { arm: x ? undefined : .6 }); }
      });
      k.within({ r: H }, () => k.roof('slate', L, W, 16.4, 4.9, { hip: 6 }));
    }); };
    arm(-25.6, -3.2, 68.4, 0); arm(35.4, 57.8, 70.6, 1);
    k.within({ x: 16.1, z: 69.9, r: Math.PI }, () => {
      const L = 38.6, D = 1.6, list = [...bays(5, 0, 11.4, { w: 1.45, y0: 0, y1: 4.1 }), ...bays(3, 13, 25.6, { w: 2.7, y0: 0, y1: 5.4 }), ...bays(5, 27.2, L, { w: 1.45, y0: 0, y1: 4.1 })].map((o) => ({ ...o, arch: true, glass: near ? null : 'void', depth: D }));
      k.wall('stone', [-L / 2, 0], [L / 2, 0], 0, 5.8, list); k.wall('stone', [L / 2, D], [-L / 2, D], 0, 5.8, list.map((o) => ({ ...o, u: L - o.u, depth: near ? 0 : D })));
      k.band('trim', rect(L, D, 0, D / 2), 5.8, 6.2, .3, { lid: true, under: true });
      k.block('stone', [0, 6.75, D / 2], [14, 1.1, D], { skip: 'b' }); k.block('trim', [0, 7.45, D / 2], [14.5, .3, D + .5], { skip: '' });
      k.colonnade('trim', [-6.5, -2.15, 2.15, 6.5], -.45, .36, 0, 5.8, { seg: 8, keep: true }); for (const s of [-1, 1]) { k.balustrade('trim', s > 0 ? 7.1 : -L / 2, s > 0 ? L / 2 : -7.1, 6.2, D / 2, { h: .95, t: .35, pitch: 3, gap: .7 }); k.figure('trim', s * 5.6, 7.6, D / 2, 2.1, 0, { arm: s }); }
    });
    // Oval glazed staircase dome on the rue de Valois side.
    k.within({ x: 50.2, z: 34 }, () => { const drum = (s) => Array.from({ length: near ? 20 : 12 }, (_, i, a) => { const t = i / (near ? 20 : 12) * Math.PI * 2; return [6.6 * s * Math.cos(t), 8.2 * s * Math.sin(t)]; }); k.prism('stone', rect(15.2, 12.8, 0, -3.5), 0, 17.6, { cap: 'zinc' }); k.prism('zinc', drum(1), 16.6, 21.2, { top: false }); let y = 21.2, s = 1; for (const [s1, y1] of [[.86, 23.2], [.6, 24.7], [.25, 25.5]]) { k.loft('slate', drum(s), y, drum(s1), y1); s = s1; y = y1; } k.flat('skylight', drum(.25), 25.5); });
    for (const [x, z, y] of [[-48, -40, 22], [-48, -20, 22], [47, -44, 21], [47, -20, 21], [47, 4, 21], [-15, 24.6, 23], [6, 24.6, 23], [-14, 55, 20.4], [46.6, 56, 20.4]]) k.block('trim', [x, y + .6, z], [1, 2.8, 2.6], { skip: 'b', cap: 'brick' });
  });
  return k.finish();
}
