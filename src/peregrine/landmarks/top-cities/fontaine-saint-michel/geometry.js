import { masonry, rect, bays, circle } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the façade at the foot of the wall, the fountain faces -Z.
export const W = 16;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', shade: 'relief', glass: 'zinc', lit: 'zinc' } }), { near } = k, X = W / 2, n = near ? 14 : 8;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const a = [-X, 0], c = [X, 0], NICHE = { u: X, w: 5.4, y0: 4.6, y1: 14.2, arch: true, glass: null, depth: 0, steps: n };
    // Great niche: a half drum with a quarter dome, banded like the wall.
    k.wall('stone', a, c, 0, 15.6, [NICHE]);
    const r = 2.7, prof = [[r, 4.6], [r, 11.5], ...Array.from({ length: near ? 5 : 3 }, (_, i, q) => { const t = (i + 1) / (near ? 5 : 3) * Math.PI / 2; return [Math.max(.01, r * Math.cos(t)), 11.5 + r * Math.sin(t)]; })];
    for (let s = 0; s < n; s++) { const t0 = s / n * Math.PI, t1 = (s + 1) / n * Math.PI; for (let i = 0; i < prof.length - 1; i++) { const [r0, y0] = prof[i], [r1, y1] = prof[i + 1], q = (R, y, t) => [R * Math.cos(t), y, R * Math.sin(t)], m = [-Math.cos(t0), -.3, -Math.sin(t0)], m1 = [-Math.cos(t1), -.3, -Math.sin(t1)]; k.smooth('shade', [q(r0, y0, t0), q(r0, y0, t1), q(r1, y1, t1), q(r1, y1, t0)], [m, m1, m1, m]); } }
    k.flat('stone', [[-r, 0], [r, 0], ...Array.from({ length: n - 1 }, (_, i) => [r * Math.cos((i + 1) / n * Math.PI), r * Math.sin((i + 1) / n * Math.PI)])], 4.6);
    k.archivolt('trim', a, c, X, 11.5, r, 1, .3, { steps: n });
    if (near) k.courses('relief', a, c, 5, 13, [{ ...NICHE, w: 7.4, y1: 15.2 }], { pitch: 1.35, h: .5, by: .22, rim: .1 });
    k.block('trim', [0, 15, -.35], [1.6, 1.7, .7], { skip: 's' });
    // Pedestals, red marble columns and the broken entablature that carries four statues.
    const COLS = [-6.9, -4, 4, 6.9];
    for (const s of [-1, 1]) k.block('stone', [s * 5.45, 2.4, -.35], [5.1, 4.8, .7], { skip: 'bs' });
    for (const x of COLS) {
      k.block('stone', [x, 2.35, -.95], [1.75, 4.7, 1.9], { skip: 'bs' }); k.block('trim', [x, 4.85, -1], [2, .35, 2], { skip: 's' });
      k.lathe('marble', x, -1.05, [[.58, 5.4], [.56, 8], [.48, 11.6]], near ? 12 : 6);
      k.block('trim', [x, 5.2, -1.05], [1.5, .42, 1.5], { skip: 'b' }); k.lathe('trim', x, -1.05, [[.48, 11.6], [.6, 12.1], [.88, 12.7]], near ? 8 : 5); k.block('trim', [x, 12.82, -1.05], [1.65, .25, 1.65], { skip: '' });
      k.block('stone', [x, 13.75, -.95], [1.75, 1.6, 1.9], { skip: 's' }); k.block('trim', [x, 14.9, -1.1], [2.3, .7, 2.2], { skip: 's' });
      k.block('stone', [x, 15.5, -.95], [1.3, .5, 1.3], { skip: 'b' }); k.figure('bronze', x, 15.75, -.95, 3.1, x * .03, { arm: x < 0 ? .5 : -.5 });
    }
    k.course('trim', 0, W + .5, 14.7, 15.6, .55);
    const disc = (mat, x, y, r, z) => { const c = circle(r, 14, x, y); k.poly(mat, c.map(([p, q]) => [p, q, z]), [0, 0, -1]); c.forEach((p, i) => { const q = c[(i + 1) % 14]; k.quad(mat, [p[0], p[1], z], [q[0], q[1], z], [q[0], q[1], 0], [p[0], p[1], 0], [p[0] - x, p[1] - y, 0]); }); };
    // Attic: relief frieze and two arms, then the inscription under a curved pediment.
    k.wall('stone', a, c, 15.6, 18.9); k.course('trim', 0, W + .7, 18.4, 19.1, .75);
    k.block('relief', [0, 17, -.12], [6.2, 1.9, .24], { skip: 's' }); for (const s of [-1, 1]) k.block('relief', [s * 5.45, 17, -.12], [1.7, 2, .24], { skip: 's' });
    if (near) for (const s of [-1, 1]) { for (const x of [.75, 2.1]) k.boss('relief', s * x, 17, -.24, .62, .5, .1, 0, 9); k.boss('relief', s * 5.45, 17, -.24, .6, .75, .14, 0, 9); }
    for (const s of [-1, 1]) if (near) { disc('trim', s * 5.45, 10.4, 1.02, -.24); disc('bronze', s * 5.45, 10.4, .76, -.46); } else k.block('bronze', [s * 5.45, 10.4, -.27], [1.1, 1.1, .54], { skip: 's' });
    k.wall('stone', [-4.2, -.05], [4.2, -.05], 19.1, 23.4); for (const s of [-1, 1]) { k.quad('stone', [s * 4.2, 19.1, -.05], [s * 4.2, 23.4, -.05], [s * 4.2, 23.4, 1.2], [s * 4.2, 19.1, 1.2], [s, 0, 0]); k.block('trim', [s * 3.7, 21.2, -.3], [.75, 4, .5], { skip: 's' }); }
    k.block('plaque', [0, 21.3, -.17], [6, 2.7, .24], { skip: 's' }); k.course('trim', 0, 9.2, 23.2, 23.8, .7, -.05);
    k.segment('trim', 0, 9.2, 23.8, 2.1, .75, 1.6, { field: 'relief', rim: near ? 'trim' : undefined }); if (near) { k.block('trim', [0, 24.9, -.8], [1.5, 1.9, .7], { skip: '' }); k.boss('trim', 0, 24.9, -1.15, 1.05, 1.1, .35, 0, 10); for (const s of [-1, 1]) { k.boss('trim', s * 1.9, 24.35, -.72, 1, .5, .35, 0, 8); k.limb('trim', [s * 1.6, 24.4, -1], [s * 1.15, 25.4, -.95], .28, .2); } } else k.block('trim', [0, 25, -.9], [2.1, 2.1, 1.2], { skip: '' }); for (const s of [-1, 1]) k.urn('bronze', s * 4.55, 23.8, -.2, 1.9);
    // Scrolls that lean on the inscription block.
    for (const s of [-1, 1]) { const pts = [[4.2, 19.1], [7, 19.1], [6.9, 19.9], [6.2, 20.6], [5.2, 20.8], [4.2, 21.5]].map(([x, y]) => [s * x, y]); k.poly('trim', pts.map(([x, y]) => [x, y, -.05]), [0, 0, -1]); for (let i = 1; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1]; k.quad('trim', [p[0], p[1], -.05], [q[0], q[1], -.05], [q[0], q[1], .6], [p[0], p[1], .6], [s * .7, .7, 0]); } }
    // Quarter-round slate roof of the house behind, and the house itself as far as the model goes.
    const D = 5.7, m = near ? 8 : 5, arc = (s) => Array.from({ length: m + 1 }, (_, i) => { const t = i / m * Math.PI / 2; return [s * (X - .1 - 4.6 * (1 - Math.cos(t))), 19.1 + 5.3 * Math.sin(t)]; });
    for (const s of [-1, 1]) { const q = arc(s); for (let i = 0; i < m; i++) { const [p, e] = [q[i], q[i + 1]], t = (i + .5) / m * Math.PI / 2; k.quad('zinc', [p[0], p[1], .4], [e[0], e[1], .4], [e[0], e[1], D], [p[0], p[1], D], [s * Math.cos(t), Math.sin(t), 0]); } }
    const ends = [...arc(-1), ...arc(1).reverse()]; k.poly('zinc', ends.map(([x, y]) => [x, y, .4]), [0, 0, -1]); k.poly('stone', ends.map(([x, y]) => [x, y, D]), [0, 0, 1]); k.flat('zinc', [[-3.5, .4], [3.5, .4], [3.5, D], [-3.5, D]], 24.4);
    for (const s of [-1, 1]) {
      const A = s > 0 ? [X, 0] : [-X, D], C = s > 0 ? [X, D] : [-X, 0], list = [];
      for (const [y, h] of [[1, 3.2], [5.6, 2.5], [9, 2.4], [12.2, 2.2], [15.9, 1.9]]) list.push(...bays(2, .7, D - .3, { w: 1.1, y0: y, y1: y + h, depth: .28, glass: y === 9 ? 'lit' : 'glass' }));
      k.wall('stone', A, C, 0, 19.1, near ? list : list.map((o) => ({ ...o, keepDepth: true })));
      k.within({ x: s * X, z: D / 2, r: s * Math.PI / 2 }, () => { for (const y of [4.9, 15.1, 18.6]) k.course('trim', 0, D, y, y + .4, .4); });
    }
    k.wall('stone', [X, D], [-X, D], 0, 19.1);
    k.flat('trim', [[-X, 0], [X, 0], [X, .4], [-X, .4]], 19.1);
    if (near) for (const s of [-1, 1]) k.block('stone', [s * 4.6, 25.1, 4.6], [2.2, 2.6, .8], { skip: 'b' });
    // Rock, saint and defeated demon.
    k.lathe('rock', 0, .1, near ? [[2.35, 4.6], [2.1, 5.3], [1.5, 6.2], [1.35, 7], [.7, 7.9]] : [[2.2, 4.6], [1.4, 6.4], [.7, 7.9]], near ? 7 : 5, { facet: true }); k.flat('rock', [[-.6, -.5], [.6, -.5], [.6, .6], [-.6, .6]], 7.9);
    // The demon lies back across the rock, one arm raised, one knee drawn up.
    const D3 = [[[-.75, 6.7, -1.15], [.35, 7.65, -1.1], .4, .5], [[.35, 7.7, -1.1], [.95, 7.95, -1.35], .3, .22], [[-.75, 6.7, -1.15], [-1.75, 7.15, -1.35], .32, .22], [[-1.75, 7.15, -1.35], [-1.7, 5.9, -1.3], .22, .13]];
    if (near) D3.push([[-.6, 6.6, -1.2], [-.5, 5.6, -1.75], .3, .2], [[-.5, 5.6, -1.75], [-1.2, 4.8, -1.8], .2, .12], [[.5, 7.7, -1.2], [1.5, 7, -1.5], .2, .15], [[1.5, 7, -1.5], [1.45, 6, -1.35], .15, .1], [[.1, 7.7, -1.25], [-.55, 8.3, -1.55], .18, .13], [[-.55, 8.3, -1.55], [-.35, 9, -1.4], .13, .08]);
    for (const [p, q, a1, b1] of D3) k.limb('bronze', p, q, a1, b1); if (near) for (const f of [-1, 1]) k.poly('bronze', [[.5, 7.6], [1.6, 8.5], [2.1, 7.5], [1.75, 6.5], [1.2, 6.8]].map(([x, y]) => [x, y, -.9 + f * .05]), [0, 0, f]);
    k.figure('bronze', 0, 8.1, -.2, 3.7, 0, { arm: .9, lift: 1.5 }); k.limb('bronze', [1, 12.1, -.5], [1.9, 13.3, -.7], .09, .05);
    for (const s of [-1, 1]) for (const f of [-1, 1]) k.poly('bronze', [[.25, 11.2], [1, 12.6], [1.9, 13.1], [2.3, 12], [2.1, 10.2], [1.5, 9.2], [.7, 9.8]].map(([x, y]) => [s * x, y, .25 + x * .12 + f * .06]), [0, 0, f]);
    // Falling basins, broad shallow steps of water and the two winged dragons.
    const half = (R, y0, y1, z, w) => { const m2 = near ? 10 : 6, q = Array.from({ length: m2 + 1 }, (_, i) => [w * Math.cos(Math.PI + i / m2 * Math.PI), z + R * Math.sin(Math.PI + i / m2 * Math.PI)]); for (let i = 0; i < m2; i++) k.quad('stone', [q[i][0], y0, q[i][1]], [q[i + 1][0], y0, q[i + 1][1]], [q[i + 1][0], y1, q[i + 1][1]], [q[i][0], y1, q[i][1]], [(q[i][0] + q[i + 1][0]) / 2 / w, 0, -1]); k.flat('water', q, y1 - .02); };
    half(1.9, 3.7, 4.6, -.02, 2.75);
    [[2.75, 1.5, 6.1], [1.95, 2.6, 6.5], [1.2, 3.7, 6.9]].forEach(([y, d, w]) => { k.block('stone', [0, y / 2, -d / 2], [w, y, d], { skip: 'bst' }); k.flat('water', [[-w / 2, -d], [w / 2, -d], [w / 2, 0], [-w / 2, 0]], y); });
    k.block('stone', [0, .3, -4.9], [13.4, .6, 2.6], { skip: 'bt' }); k.block('stone', [0, .3, -1.8], [15.6, .6, 3.6], { skip: 'bnst' }); k.flat('water', [[-6.4, -5.9], [6.4, -5.9], [6.4, -3.7], [-6.4, -3.7]], .6); k.block('trim', [0, .62, -6.1], [13.6, .3, .4], { skip: 'b' });
    for (const s of [-1, 1]) {
      k.block('stone', [s * 5.6, 1, -3.4], [2.2, 2, 3], { skip: 'b' }); k.block('trim', [s * 5.6, 2.1, -3.4], [2.5, .22, 3.3], { skip: '' });
      k.within({ x: s * 5.6, y: 2.2, z: -3.4, r: -s * .5 }, () => { k.limb('bronze', [0, .55, 1.1], [0, 1.5, -.7], .55, .42); k.limb('bronze', [0, 1.35, -.6], [0, 2.1, -1.2], .4, .3); k.limb('bronze', [0, 2.05, -1.2], [0, 2.95, -1.05], .3, .22); k.limb('bronze', [0, 2.9, -.85], [0, 2.7, -1.8], .3, .16); if (near) [[0, .7, 1.1], [.35, .5, 1.75], [.2, 1.1, 2.15], [-.1, 1.75, 1.85], [.15, 2.2, 2.15]].forEach((p, i, a) => { if (i) k.limb('bronze', a[i - 1], p, .3 - i * .045, .255 - i * .045); }); for (const e of [-1, 1]) { k.limb('bronze', [e * .3, 1.2, -.7], [e * .35, 0, -1.1], .18, .16); k.limb('bronze', [e * .4, .5, .9], [e * .5, 0, .2], .3, .16); k.poly('bronze', [[e * .35, 1.2, -.1], [e * .9, 2.9, .3], [e * .8, 2.3, 1.5], [e * .4, .9, 1.2]], [e, .1, 0]); k.poly('bronze', [[e * .3, 1.2, -.1], [e * .85, 2.9, .3], [e * .75, 2.3, 1.5], [e * .35, .9, 1.2]], [-e, -.1, 0]); } });
    }
  });
  return k.finish();
}
