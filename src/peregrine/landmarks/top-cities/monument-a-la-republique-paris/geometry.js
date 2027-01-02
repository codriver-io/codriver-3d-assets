import { masonry } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the monument; the lion and the face of the Republic look to -Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { relief: 'bronze', carving: 'stone', granite: 'stone' } }), { near } = k;
  /** Cloaked body: an oval with folds that deepen toward the hem. `p` = [half width, half depth, y, lean x, lean z]. */
  const cloth = (mat, rows, n, fold, count = 6) => {
    const at = (p, i, j) => { const t = i / n * Math.PI * 2, f = 1 + fold * (1 - j / rows.length) * Math.cos(t * count + j * .5); return [p[3] + p[0] * f * Math.cos(t), p[2], p[4] + p[1] * f * Math.sin(t)]; };
    const nn = (p, i) => { const t = i / n * Math.PI * 2, v = [Math.cos(t) / p[0], .12, Math.sin(t) / p[1]], l = Math.hypot(...v); return v.map((c) => c / l); };
    for (let j = 0; j + 1 < rows.length; j++) for (let i = 0; i < n; i++) k.smooth(mat, [at(rows[j], i, j), at(rows[j], i + 1, j), at(rows[j + 1], i + 1, j + 1), at(rows[j + 1], i, j + 1)], [nn(rows[j], i), nn(rows[j], i + 1), nn(rows[j + 1], i + 1), nn(rows[j + 1], i)]);
  };
  const head = (mat, x, y, z, r) => k.lathe(mat, x, z, near ? [[r * .45, y - r * 1.5], [r * .55, y - r], [r * .95, y - r * .3], [r, y + r * .3], [r * .65, y + r * .85], [0, y + r * 1.05]] : [[r * .6, y - r * 1.5], [r, y], [0, y + r]], near ? 9 : 5);
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const n = near ? 40 : 20;
    // Granite step round the foot, then the great drum with its twelve bronze scenes.
    k.lathe('granite', 0, 0, [[10, 0], [10, .45]], n, { crisp: true }); k.lathe('granite', 0, 0, [[10, .45], [7, .46]], n, { crisp: true });
    k.lathe('stone', 0, 0, [[7.7, .45], [7.7, 1.15], [7.45, 1.35]], n, { crisp: true }); k.lathe('stone', 0, 0, [[7.45, 1.35], [7.25, 1.9], [6.75, 2.35], [6.6, 2.5]], n); k.lathe('stone', 0, 0, [[6.6, 2.5], [6.6, 4.55]], n); k.lathe('stone', 0, 0, [[6.6, 4.55], [7.15, 4.75], [7.15, 5.1], [6.2, 5.45], [5.5, 5.75], [4.5, 5.8]], n, { crisp: true });
    const m = 12; for (let i = 0; i < m; i++) { const t = (i + .5) / m * Math.PI * 2; k.within({ x: Math.sin(t) * 6.6, z: -Math.cos(t) * 6.6, r: t }, () => { k.block('bronze', [0, 3.52, near ? .02 : -.05], [2.35, 1.55, near ? .5 : .75], { skip: 'sb' }); if (near) { for (let j = 0; j < 4; j++) k.boss('relief', -.72 + j * .48, 3.4 + .16 * Math.cos(j * 2 + i), -.22, .24, .55, .22, i + j, 6); } }); if (near) { const u = t + Math.PI / m; k.within({ x: Math.sin(u) * 6.6, z: -Math.cos(u) * 6.6, r: u }, () => k.block('stone', [0, 3.52, 0], [.5, 2, .4], { skip: 'sb' })); } }
    // Shaft: a stepped foot, a tapering drum with the city arms, a strong cornice.
    k.lathe('stone', 0, 0, [[4.55, 5.7], [4.55, 6.3]], n, { crisp: true }); k.lathe('stone', 0, 0, [[4.55, 6.3], [4.2, 6.7], [3.45, 7.1]], n); k.lathe('stone', 0, 0, [[3.45, 7.1], [3, 9.4], [2.75, 13]], near ? 32 : 14); k.lathe('stone', 0, 0, [[2.75, 13], [3.05, 13.2], [3.35, 13.75], [3.35, 14.15], [2.6, 14.3]], near ? 32 : 14, { crisp: true });
    k.lathe('stone', 0, 0, [[2.45, 14.25], [2.3, 14.9]], near ? 24 : 12); k.lathe('bronze', 0, 0, [[2.3, 14.9], [2.35, 15.05], [1.95, 15.4], [0, 15.42]], near ? 24 : 12); if (near) for (let i = 0; i < 16; i++) { const t = i / 16 * Math.PI * 2; k.within({ x: Math.sin(t) * 2.25, z: -Math.cos(t) * 2.25, r: t }, () => k.boss('bronze', 0, 14.62 + (i % 2) * .12, 0, .48, .26, .3, i, 6)); }
    if (near) { k.within({ z: -2.86 }, () => { k.block('carving', [0, 11.9, .05], [1.9, 1.5, .7], { skip: 's' }); k.block('carving', [0, 10.95, .02], [1.35, .4, .7], { skip: 's' }); k.block('carving', [0, 10.6, 0], [.7, .3, .7], { skip: 's' }); for (const q of [-.65, 0, .65]) k.block('carving', [q, 12.8, .05], [.4, .5, .6], { skip: 's' }); }); for (let i = 0; i < 24; i++) { const t = i / 24 * Math.PI * 2; k.within({ x: Math.sin(t) * 2.95, z: -Math.cos(t) * 2.95, r: t }, () => k.block('stone', [0, 13.36, -.1], [.34, .3, .4], { skip: 's' })); } }
    // Liberty, Equality and Fraternity, seated round the shaft on scrolled blocks.
    [Math.PI / 3.1, -Math.PI / 3.1, Math.PI].forEach((t, i) => k.within({ x: Math.sin(t) * 3.7, z: -Math.cos(t) * 3.7, r: t }, () => {
      k.block('stone', [0, 6.6, -.35], [3.5, 1.9, 2.7], { skip: 'sb' }); k.block('stone', [0, 7.75, .1], [2.7, .5, 1.9], { skip: 'sb' });
      cloth('carving', [[1.3, .95, 7.6, 0, -.55], [1.2, 1.05, 8.5, 0, -.6], [1.05, .95, 9.25, 0, -.4], [.62, .5, 9.7, 0, .15], [.7, .48, 10.7, 0, .2], [.3, .28, 11.25, 0, .15]], near ? 14 : 7, near ? .12 : 0); head('carving', 0, 11.75, .05, .42);
      const s = i ? -1 : 1; k.limb('carving', [s * .65, 10.8, .1], [s * 1.2, i === 2 ? 9.6 : 11.3, -.4], .22, .17); k.limb('carving', [-s * .65, 10.7, .1], [-s * .95, 9.4, -.7], .22, .17);
      if (i === 0) { k.limb('carving', [1.2, 11.3, -.4], [1.35, 12.9, -.4], .13, .2); } else if (i === 1) k.limb('carving', [-1.2, 11.3, -.4], [-1.25, 12.6, -.35], .1, .3);
      if (near) { k.lathe('carving', -s * 1.35, .1, [[.5, 7.9], [.6, 8.5], [.3, 9.3], [.45, 9.7], [0, 10]], 7); k.lathe('carving', s * 1.35, .3, [[.55, 7.9], [.45, 8.8], [.6, 9.4], [.25, 10.4], [0, 10.6]], 7); }
    }));
    // The bronze Republic: long robe, cloak, tablet at one hand and the olive branch raised in the other.
    cloth('bronze', [[1.5, 1.3, 15.4, 0, 0], [1.32, 1.15, 16.2, 0, 0], [1.15, 1, 18, 0, 0], [1.05, .9, 19.4, 0, 0], [.86, .72, 20.3, 0, 0], [1, .72, 21.3, 0, 0], [.95, .6, 22, 0, 0], [.34, .32, 22.5, 0, 0]], near ? 24 : 9, near ? .11 : 0, 8);
    if (near) cloth('bronze', [[1.25, .9, 16.4, -.35, .5], [1.2, .85, 18.6, -.3, .45], [1.05, .7, 20.6, -.2, .35], [.75, .5, 22.1, -.1, .2]], 14, .08);
    head('bronze', 0, 23.05, -.05, .52); if (near) { for (let i = 0; i < 7; i++) { const t = Math.PI * (i + .5) / 7; k.limb('bronze', [.5 * Math.cos(t), 23.35, .1 - .45 * Math.sin(t)], [.62 * Math.cos(t), 23.75, .1 - .55 * Math.sin(t)], .13, .05, 4); } }
    k.limb('bronze', [.85, 21.85, 0], [1.75, 22.6, -.35], .3, .24); k.limb('bronze', [1.75, 22.6, -.35], [2.3, 24, -.5], .24, .16); k.limb('bronze', [2.3, 24, -.5], [2.35, 25, -.5], .07, .05);
    for (let i = 0; i < (near ? 9 : 3); i++) { const t = i * 2.4, y = 24.2 + i * (near ? .085 : .25); k.limb('bronze', [2.33, y, -.5], [2.33 + .45 * Math.cos(t), y + .3, -.5 + .45 * Math.sin(t)], near ? .1 : .16, .03, 3); }
    k.limb('bronze', [-.85, 21.8, 0], [-1.35, 20.3, -.35], .3, .22); k.limb('bronze', [-1.35, 20.3, -.35], [-1.25, 19.6, -.85], .22, .16); k.within({ x: -1.35, z: -.75, r: .35 }, () => k.block('bronze', [0, 19.1, 0], [1, 1.5, .25], { skip: '' })); if (near) k.limb('bronze', [-1.1, 18.6, -.5], [-1.5, 15.8, -.6], .1, .08);
    // Lion walking before the urn of the vote.
    k.within({ z: -8.5 }, () => {
      k.block('granite', [0, 1.1, 0], [6.4, 1.3, 2.9], { skip: 'b' }); k.block('bronze', [0, 1.9, 0], [5.6, .3, 2.1], { skip: 'b' });
      const y = 3.75; for (const [x, s, l] of [[-1.55, -.42, .35], [-1.2, .42, -.35], [1.35, -.42, .45], [1.2, .42, -.2]]) { k.limb('bronze', [x, y - .15, s], [x + l * .4, y - 1, s], .38, .24); k.limb('bronze', [x + l * .4, y - 1, s], [x + l, 2.05, s], .24, .27); }
      const ring = (x, r, yy) => [...Array(near ? 9 : 5)].map((_, i, a) => { const t = i / a.length * Math.PI * 2; return [x, yy + r * 1.12 * Math.sin(t), r * .85 * Math.cos(t)]; }), body = [[-2, .3, y + .1], [-1.7, .68, y + .05], [-.6, .6, y - .02], [.6, .74, y + .05], [1.4, .98, y + .4], [1.85, 1.2, y + .9], [2.3, 1.12, y + 1.4], [2.55, .7, y + 1.5], [2.95, .52, y + 1.35], [3.25, .34, y + 1.15]].map(([x, r, yy]) => ring(x, r, yy));
      for (let j = 0; j + 1 < body.length; j++) body[j].forEach((p, i) => { const e = (i + 1) % body[j].length, q = [p, body[j][e], body[j + 1][e], body[j + 1][i]], c = (y0) => { const a = q[y0]; return [j < 1 ? -.7 : j > 5 ? .5 : 0, a[1] - y - .3, a[2]]; }; k.quad('bronze', ...q, [c(0)[0], (c(0)[1] + c(1)[1]) / 2, (c(0)[2] + c(1)[2]) / 2]); }); k.poly('bronze', body.at(-1), [1, 0, 0]);
      k.limb('bronze', [-1.95, y + .2, 0], [-2.7, y - .4, .1], .12, .1, 4); k.limb('bronze', [-2.7, y - .4, .1], [-2.6, y - 1.3, .2], .1, .2, 4); k.lathe('bronze', 0, 1.15, [[.55, 2], [.4, 2.4], [.75, 3.4], [.85, 4.3], [.6, 4.6], [0, 4.7]], near ? 10 : 6);
    });
  });
  return k.finish();
}
