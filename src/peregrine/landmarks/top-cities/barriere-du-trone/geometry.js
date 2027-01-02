import { masonry, rect, outward } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: the middle of the avenue between the two columns; X runs along it (+X to Vincennes), -Z is the north side.
export const COLUMNS = [[.3, -21], [.3, 19.6]], HOUSES = [[19.1, -52.7, 13.5, 16.1, 2.3, Math.PI], [19.3, 51, 14, 16.8, 3, 0]];
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { carving: 'trim' }, far: { carving: 'stone', trim: 'stone', iron: 'copper', shade: 'glass', bars: 'glass' } }), { near } = k;
  const column = () => {
    // Cross-shaped guard house: four short arms, each with a pediment, a door or small windows.
    const A = 5.55, B = 2.75, H = 5.1, cross = outward([[-B, -A], [B, -A], [B, -B], [A, -B], [A, B], [B, B], [B, A], [-B, A], [-B, B], [-A, B], [-A, -B], [-B, -B]]);
    k.walls('stone', cross, .45, H, (i, L) => (L > 5 ? [{ u: L / 2, w: 1.5, y0: .45, y1: 3.4, depth: .35, glass: 'shade' }] : [{ u: L / 2, w: .8, y0: 1.9, y1: 2.9, depth: .25, glass: 'shade' }]));
    k.band('trim', cross, 0, .45, .3); k.band('trim', cross, H, H + .5, .4, { lid: true, under: true });
    for (let s = 0; s < 4; s++) k.within({ r: s * Math.PI / 2 }, () => {
      k.within({ z: -A }, () => { k.pediment('stone', 0, 2 * B + .8, H + .5, 1.15, .4, A - 1.7, { rim: .28, field: 'trim', set: .25, roof: 'zinc' }); if (near) { k.surround('trim', [-B, 0], [B, 0], [{ u: B, w: 1.5, y0: .45, y1: 3.4 }], .3, .16, { jambs: true, nosill: true }); k.boss('carving', 0, H + .55, -.42, .6, .85, .28, .4 + s, 8); } });
    });
    // Stepped socle with trophies at the corners, then the shaft with its carved lower drum.
    k.block('stone', [0, H + 1.55, 0], [4.9, 2.1, 4.9]); k.block('trim', [0, H + 2.8, 0], [4.3, .4, 4.3]); const Y = H + 3;
    for (const x of [-1, 1]) for (const z of [-1, 1]) { k.lathe('carving', x * 2.05, z * 2.05, [[.5, H + 2.6], [.55, H + 3.3], [.3, H + 4], [0, H + 4.5]], near ? 7 : 4); if (near) k.lathe('carving', x * 2.35, z * 1.6, [[.3, H + 2.6], [.34, H + 3.1], [0, H + 3.7]], 6); }
    k.lathe('trim', 0, 0, [[1.95, Y], [2.05, Y + .25], [1.9, Y + .5], [1.72, Y + .65]], near ? 24 : 10);
    k.lathe('stone', 0, 0, [[1.7, Y + .65], [1.66, 13.4]], near ? 24 : 10); k.lathe('trim', 0, 0, [[1.66, 13.4], [1.85, 13.5], [1.85, 13.8], [1.62, 13.9]], near ? 24 : 10, { crisp: true });
    // Fluted shaft: hollows between narrow ridges.
    if (near) { const n = 20, y0 = 13.9, y1 = 25, at = (r, i, y) => { const t = i / n * Math.PI * 2; return [r * Math.cos(t), y, r * Math.sin(t)]; }; for (let i = 0; i < n; i++) for (const [e, f, p, q] of [[0, .3, 1, .94], [.3, .7, .94, .94], [.7, 1, .94, 1]]) { const m = (i + (e + f) / 2) / n * Math.PI * 2; k.quad('stone', at(1.62 * p, i + e, y0), at(1.62 * q, i + f, y0), at(1.4 * q, i + f, y1), at(1.4 * p, i + e, y1), [Math.cos(m), 0, Math.sin(m)]); } } else k.lathe('stone', 0, 0, [[1.6, 13.9], [1.38, 25]], 10);
    // Two winged figures with garlands on the faces along the avenue.
    for (const r of [-Math.PI / 2, Math.PI / 2]) k.within({ r }, () => k.within({ z: -1.6 }, () => {
      k.figure('carving', 0, 8.9, -.35, 3.5, 0, { arm: 0 }); for (const s of [-1, 1]) { k.limb('carving', [s * .35, 11.6, -.35], [s * 1.25, 12.7, .1], .2, .16); if (near) { k.boss('carving', s * .95, 11.2, .1, .45, .95, .45, s, 7); for (let i = 0; i < 4; i++) k.boss('carving', s * (.4 + i * .35), 13 - .25 * Math.sin(i * 1.05), .05 + i * i * .06, .3, .34, .42, i, 6); } }
      if (near) { k.boss('carving', 0, 13.2, -.05, .45, .5, .5, 0, 8); k.boss('carving', 0, 8.6, -.1, .75, .5, .5, 1, 8); }
    }));
    if (near) for (const r of [0, Math.PI]) k.within({ r }, () => k.within({ z: -1.6 }, () => { for (let i = 0; i < 5; i++) k.boss('carving', -.8 + i * .4, 12.9 - .4 * Math.sin(i * Math.PI / 4), .22 - .22 * Math.sin(i * Math.PI / 4), .28, .3, .35, i, 6); }));
    // Spreading capital under a square balcony, iron rail, domed drum and the bronze king.
    k.lathe('trim', 0, 0, [[1.42, 25], [1.58, 25.15], [1.44, 25.35], [1.5, 25.6], [2.05, 26.2]], near ? 20 : 8); k.block('stone', [0, 26.45, 0], [4.5, .5, 4.5], { skip: '' }); k.block('trim', [0, 26.82, 0], [4.9, .24, 4.9], { skip: '' });
    const y = 26.94, e = 2.3; if (near) { k.sides(4.6, 4.6, () => { for (const [h, t] of [[.12, .05], [.95, .07]]) k.block('iron', [0, y + h, 0], [4.6, t, t], { skip: '' }); for (let i = 0; i <= 12; i++) k.block('iron', [-e + i * e / 6, y + .5, 0], [.05, 1, .05], { skip: 'bt' }); for (let i = 0; i < 6; i++) k.limb('iron', [-e + i * e / 3, y + .15, 0], [-e + (i + 1) * e / 3, y + .9, 0], .03, .03, 3); }); } else k.sides(4.6, 4.6, () => k.block('iron', [0, y + .9, 0], [4.6, .18, .12], { skip: '' })); if (!near) for (const x of [-e, 0, e]) for (const z of [-e, 0, e]) if (x || z) k.block('iron', [x, y + .45, z], [.16, .9, .16], { skip: 'bt' });
    k.lathe('stone', 0, 0, [[1.35, y], [1.35, 28.2]], near ? 16 : 8); k.lathe('trim', 0, 0, [[1.35, 28.2], [1.5, 28.25], [1.5, 28.45], [1.35, 28.5]], near ? 16 : 8, { crisp: true }); k.dome('copper', 0, 0, 1.35, 28.5, 1.15, near ? 16 : 8, near ? 5 : 2, { to: .8 }); k.lathe('copper', 0, 0, [[.55, 29.5], [.55, 29.85], [0, 29.86]], near ? 10 : 5, { crisp: true });
    k.within({ y: 29.85, r: -Math.PI / 2 }, () => { k.figure('copper', 0, 0, 0, 3.75, 0, { arm: .55, lift: .1 }); k.limb('copper', [.92, 2.9, -.25], [1.05, 4.1, -.3], .06, .04); if (near) { k.lathe('copper', .1, .22, [[.62, .1], [.55, 1.6], [.5, 2.7], [.2, 3.1]], 7); for (let i = 0; i < 5; i++) { const t = i / 5 * Math.PI * 2; k.limb('copper', [.2 * Math.cos(t), 3.6, .2 * Math.sin(t)], [.26 * Math.cos(t), 3.9, .26 * Math.sin(t)], .05, .02, 3); } } });
  };
  const house = (D, E, rise) => {
    // Cubic toll house: coffered niche to the avenue (-Z), three rows of windows on the other sides, a pediment on all four.
    const W = 17.2, S = 4.9, C = E - 1.75;
    const rows = [{ w: 1.15, y0: 1.3, y1: 4, glass: 'bars' }, { w: 1.2, y0: 6.1, y1: 8.7 }, { w: 1.15, y0: 10.6, y1: 12.1 }];
    k.sides(W, D, (s, L) => {
      if (s === 'n') {
        k.wall('stone', [-L / 2, 0], [L / 2, 0], 0, C, [{ u: L / 2, w: 5.4, y0: 0, y1: 9.4, arch: true, depth: 2.4, glass: 'niche', keepDepth: true, steps: near ? 12 : 6 }]);
        if (near) { const n = 13; for (let i = 0; i < n; i++) { const t = (i + .5) / n * Math.PI, h = i % 2 ? 1.5 : 1; k.poly('trim', [[2.75, t - .1], [2.75 + h, t - .095], [2.75 + h, t + .095], [2.75, t + .1]].map(([r, a]) => [r * Math.cos(a), 6.7 + r * Math.sin(a), -.22]), [0, 0, -1]); }
          for (let j = 0; j < 4; j++) for (const s2 of [-1, 1]) k.block('trim', [s2 * (3.2 + (j % 2) * .25), 1.2 + j * 1.6, -.11], [j % 2 ? 1.5 : 1, .85, .22], { skip: 's' }); k.block('shade', [0, 1.7, 2.3], [2.2, 3.4, .2], { skip: 'sb' }); for (let i = 1; i < 5; i++) k.archivolt('trim', [-L / 2, 2.4 - i * .01], [L / 2, 2.4 - i * .01], L / 2, 6.7, .3 + i * .5, .12, .12, { steps: 8 }); }
      } else k.facade('stone', L, 0, C, s === 's' ? 6 : 3, rows, { edge: 1.1, trim: 'trim', lit: 5, seed: s === 'e' ? 1 : 2 });
      // Cornice carried on deep brackets, with a low pediment of the full width.
      if (near) { k.course('trim', 0, L + .4, S - .25, S + .3, .22); k.course('trim', 0, L + .3, 0, .7, .15); const n = Math.round(L / 1.15); for (let i = 0; i < n; i++) k.block('trim', [-L / 2 + (i + .5) * L / n, C + .6, -.55], [.42, 1, 1.1], { skip: 's' }); if (s !== 'n') for (let i = 0; i < (s === 's' ? 6 : 3); i++) { const m = s === 's' ? 6 : 3, x = -L / 2 + 1.1 + (i + .5) * (L - 2.2) / m; k.block('trim', [x, 9.15, -.2], [2, .28, .4], { skip: 's' }); } }
    });
    k.walls('stone', rect(W, D), C, E - .55); k.band('trim', rect(W, D), E - .55, E, 1.3, { under: true, solid: true, lid: true });
    // Four gables of equal height meeting in the middle.
    const X = W / 2 + 1.3, Z = D / 2 + 1.3, q = E + rise; for (const [a, b] of [[[-X, -Z], [X, -Z]], [[X, -Z], [X, Z]], [[X, Z], [-X, Z]], [[-X, Z], [-X, -Z]]]) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], h = [m[0], 0, m[1]]; k.poly('trim', [[a[0], E, a[1]], [b[0], E, b[1]], [m[0], q, m[1]]], h); for (const c of [a, b]) k.poly('zinc', [[c[0], E, c[1]], [m[0], q, m[1]], [0, q, 0]], [c[0] - m[0], 6, c[1] - m[1]]); }
    if (near) k.sides(2 * X, 2 * Z, (s, L) => { const e = rise * .3, w = L / 2 * .7; k.poly('stone', [[-w, E + .3, -.22], [w, E + .3, -.22], [0, E + .3 + rise * .62, -.22]], [0, 0, -1]); for (const g of [-1, 1]) k.quad('trim', [g * L / 2, E, -.44], [g * (L / 2 - 1.6), E + e * .3, -.44], [0, q - e * .8, -.44], [0, q, -.44], [0, 0, -1]); });
    k.block('zinc', [0, q + .3, 0], [5.6, .9, 4.6]); k.block('glass', [0, q + .85, 0], [3, .2, 2.4]); for (const x of [-4.6, 4.6]) { k.block('stone', [x, q + .2, .9], [.9, 2.2, 1.6]); if (near) for (const z of [.5, 1.3]) k.lathe('carving', x, z, [[.16, q + 1.3], [.13, q + 1.8]], 6); }
  };
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => { for (const [x, z] of COLUMNS) k.within({ x, z }, column); for (const [x, z, D, E, h, r] of HOUSES) k.within({ x, z, r }, () => house(D, E, h)); });
  return k.finish();
}
