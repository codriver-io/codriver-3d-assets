import { masonry, rect } from './porte-saint-denis-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x along the arch, -z towards the faubourg. Both long faces are alike and drawn on the -z side.
const X = 11.9, Z = 2.5, ARCH = 4, TOP = 15.35;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  k.within({ r: 20 * Math.PI / 180 }, () => {
    const arch = { u: X, w: 2 * ARCH, y0: 0, y1: TOP, arch: true, glass: null, depth: Z, steps: near ? 16 : 8 }, posterns = [-8, 8].map((x) => ({ u: X + x, w: 1.75, y0: 0, y1: 3.4, glass: 'plaster', depth: .3 }));
    for (const r of [0, Math.PI]) k.within({ r }, () => {
      const f = -Z; k.wall('stone', [-X, f], [X, f], 0, 21.2, [arch], { side: 'shade' });
      // Pedestals carrying the two tall trophies, with a walled-up doorway in each.
      for (const s of [-1, 1]) {
        const c = s * 8, h = 2.55, zf = f - .85; k.wall('stone', [c - h, zf], [c + h, zf], .7, 6, [{ u: h, w: 1.7, y0: .7, y1: 3.3, glass: 'plaster', depth: .25 }]); for (const e of [-1, 1]) k.quad('stone', [c + e * h, .7, zf], [c + e * h, .7, f], [c + e * h, 6, f], [c + e * h, 6, zf], [e, 0, 0]);
        box('trim', c - h - .15, c + h + .15, zf - .15, f, 0, .7, 'bs'); box('trim', c - h - .1, c + h + .1, zf - .1, f, 6, 6.25, 's'); box('trim', c - h - .35, c + h + .35, zf - .35, f, 6.25, 6.7, 's');
        if (near) k.block('trim', [c, 4.7, zf - .05], [2.6, .95, .1], { skip: 's' });
        // Flat obelisk hung with arms and shields, a seated figure at its foot and a crowned globe on top.
        const y0 = 6.7, y1 = 19.4, w0 = 1.75, w1 = .42, d = .55; k.quad('shade', [c - w0, y0, f - d], [c + w0, y0, f - d], [c + w1, y1, f - d * .6], [c - w1, y1, f - d * .6], [0, 0, -1]); for (const e of [-1, 1]) k.quad('shade', [c + e * w0, y0, f - d], [c + e * w0, y0, f], [c + e * w1, y1, f], [c + e * w1, y1, f - d * .6], [e, .1, 0]); box('trim', c - .6, c + .6, f - .6, f, 19.4, 19.75, 's');
        // The dark heaps of arms, armour and palms that cover most of each obelisk, over a carved base.
        const face = (y) => f - d * (1 - .4 * (y - y0) / (y1 - y0)); box('relief', c - 1.95, c + 1.95, zf + .12, f, 6.7, 7.75, 's');
        for (const [y, rx, ry, by, t] of [[9.1, 1.25, 1.5, .5, .3], [11.7, 1.1, 1.45, .42, 1.1], [14.2, .85, 1.25, .36, .6], [16.4, .6, 1.05, .32, 1.7], [18.2, .36, .8, .26, .2]]) k.boss('relief', c, y, face(y), rx, ry, by, t, near ? 9 : 6);
        k.lathe('trim', c, f - .34, near ? [[0, 19.75], [.3, 19.95], [.4, 20.2], [.28, 20.5], [.1, 20.62], [0, 20.9]] : [[.2, 19.75], [.45, 20.2], [0, 20.8]], near ? 8 : 5);
        if (near) {
          // Arms, shields and helmets heaped up the obelisk, thinning towards the top.
          for (let j = 0; j < 23; j++) { const y = 7.6 + j * .5, w = w0 + (w1 - w0) * (y - y0) / (y1 - y0) - .2, n = w > 1.1 ? 3 : w > .6 ? 2 : 1, zz = f - d * (1 - .4 * (y - y0) / (y1 - y0)); for (let i = 0; i < n; i++) k.boss(j % 4 === 1 ? 'shade' : 'relief', c + (n > 1 ? -w * .72 + 1.44 * w * i / (n - 1) : 0) + .12 * Math.sin(j * 2.1 + i), y, zz, .44 + .1 * Math.sin(j + i * 2), .46, .3 + .07 * Math.cos(j * 1.3 + i), j * .9 + i, 6); }
          for (const e of [-1, 1]) for (const [y, L] of [[16, 1], [13.2, 1.3]]) { const zz = f - .5; k.quad('relief', [c + e * .2, y - .5, zz], [c + e * .3, y - .62, zz], [c + e * L, y + .7, zz], [c + e * (L - .12), y + .82, zz], [0, 0, -1]); }
          k.lathe('relief', c, zf + .5, [[.75, 6.7], [.7, 7.4], [.42, 8.1], [.4, 8.7], [.14, 9.05]], 8); k.lathe('relief', c, zf + .45, [[.12, 9], [.24, 9.3], [0, 9.62]], 7); for (const e of [-1, 1]) { k.boss('relief', c + e * 1.35, 7.25, zf + .35, .62, .5, .3, e, 7); k.block('relief', [c + e * .55, 8.1, zf + .3], [.7, .22, .24], { r: e * .4, skip: '' }); } }
        // Impost moulding between arch and corner.
        box('trim', s > 0 ? ARCH : -5.45, s > 0 ? 5.45 : -ARCH, f - .22, f, 11, 11.45, 's'); if (near) box('trim', s > 0 ? 10.55 : -X, s > 0 ? X : -10.55, f - .22, f, 11, 11.45, 's');
      }
      // Archivolt with its lion mask, reclining figures and the long battle relief.
      k.archivolt('trim', [-X, f], [X, f], X, TOP - ARCH, ARCH, .95, .22, { steps: near ? 16 : 8 }); if (!near) { for (const s of [-1, 1]) k.poly('relief', [[s * 5.2, 13, f - .2], [s * 5.2, 16.4, f - .2], [s * 1.7, 16.4, f - .2], [s * 3.6, 15.1, f - .2]], [0, 0, -1]); k.block('relief', [0, 16.2, f - .3], [1.1, 1.3, .6], { skip: 's' }); } if (near) { for (const s of [-1, 1]) k.poly('relief', [[s * 5.2, 13, f - .14], [s * 5.2, 16.4, f - .14], [s * 1.7, 16.4, f - .14], [s * 3.6, 15.1, f - .14]], [0, 0, -1]); k.block('trim', [0, 16.12, f - .28], [1, 1.4, .56], { skip: 's' }); k.boss('relief', 0, 16.15, f - .56, .46, .58, .22, .4, 8); for (const s of [-1, 1]) { [[4.2, 15.5, .5, .36], [3.7, 15.95, .5, .3], [3, 16.35, .5, .24], [4.6, 15.0, .32, .42], [4.75, 14.2, .24, .5], [4.7, 15.9, .3, .3], [2.3, 16.5, .4, .18]].forEach(([x, y, rx, ry], i) => k.boss('relief', s * x, y, f, rx, ry, .18, i + s, 7)); } }
      const rl = [-5, 5, 17.1, 20.1]; if (near) k.wall('relief', [rl[0], f - .04], [rl[1], f - .04], rl[2], rl[3], []); else { box('relief', rl[0], rl[1], f - .55, f, rl[2], rl[3], 's'); [[-4.3, 1.1, 2], [-2.6, .9, 2.4], [-1.1, .8, 1.7], [.6, 1.2, 2.5], [2.4, .8, 1.8], [3.9, 1, 2.3]].forEach(([x, w, h]) => box('shade', x - w / 2, x + w / 2, f - 1.1, f - .55, rl[2] + .1, rl[2] + .1 + h, 's')); } if (near) for (const [x0, x1, y0, y1] of [[-5.3, 5.3, 20.1, 20.4], [-5.3, 5.3, 16.85, 17.1], [-5.3, -5, 17.1, 20.1], [5, 5.3, 17.1, 20.1]]) box('trim', x0, x1, f - .2, f, y0, y1, 's');
      if (near) for (let i = 0; i < 6; i++) { const x = -4.1 + i * 1.62, e = i < 3 ? 1 : -1; k.boss('trim', x, 18.05, f - .04, .62, .36, .2, i, 8); k.boss('trim', x + e * .6, 18.6, f - .04, .22, .3, .2, i + 2, 6); k.boss('trim', x - e * .05, 18.85, f - .04, .24, .46, .22, i + 1, 7); k.boss('trim', x - e * .02, 19.5, f - .04, .15, .18, .24, i, 6); for (const l of [-.4, .4]) k.quad('trim', [x + l - .07, 17.15, f - .16], [x + l + .07, 17.15, f - .16], [x + l + .1, 17.9, f - .16], [x + l - .1, 17.9, f - .16], [0, 0, -1]); }
    });
    for (const s of [-1, 1]) { const e = s * X; k.wall('stone', [e, -Z * s], [e, Z * s], 0, 21.2, []); if (near) k.block('trim', [e + s * .11, 11.22, 0], [.22, .45, 5], { skip: s > 0 ? 'w' : 'e' }); box('trim', s > 0 ? e : e - .25, s > 0 ? e + .25 : e, -Z, Z, 0, .7, s > 0 ? 'bw' : 'be'); }
    // Architrave, frieze and the deep bracketed cornice.
    k.band('trim', rect(2 * X, 2 * Z), 20.75, 21.2, .25, { lid: true, under: true }); k.prism('stone', rect(2 * X, 2 * Z), 21.2, 23.1, { top: false }); k.band('trim', rect(2 * X, 2 * Z), 23.1, 23.5, .3, { lid: true, under: true }); k.band('trim', rect(2 * X, 2 * Z), 23.85, 24.3, 1.35, { solid: false, under: true, lid: false }); k.band('trim', rect(2 * X, 2 * Z), 24.3, 24.65, 1.6, { under: true }); k.prism('stone', rect(2 * X, 2 * Z), 23.5, 23.85, { top: false });
    const nb = near ? 25 : 11; for (const r of [0, Math.PI]) k.within({ r }, () => { for (let i = 0; i < nb; i++) k.block(near ? 'stone' : 'shade', [-12.3 + i * 24.6 / (nb - 1), 23.66, -Z - .75], [near ? .42 : .95, .4, .9], { skip: 't' }); }); if (near) for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k.block('stone', [s * (X + .75), 23.66, -2 + i], [.9, .4, .42], { skip: 't' });
    k.prism('trim', rect(2 * X, 2 * Z), 24.65, 25.05, { cap: 'lead' });
  });
  return k.finish();
}
