import { masonry, rect, bays, circle, outward, offset } from './palais-de-la-bourse-lyon-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x along the two fronts, z from the north front (-31) to the south front (+33). y = 0 is the pavement of the place des Cordeliers.
const RING = [[-29, -31.5], [-15, -31.5], [-15, -30.8], [-8, -30.8], [-8, -31.4], [8, -31.4], [8, -30.8], [15, -30.8], [15, -31.4], [29, -31.4], [29, -14.2], [28.2, -14.2], [28.2, 16.2], [29, 16.2], [29, 33.2], [15, 33.2], [15, 32.4], [8, 32.4], [8, 33.4], [-8, 33.4], [-8, 32.4], [-15, 32.4], [-15, 33.2], [-29, 33.2], [-29, 16.2], [-28.2, 16.2], [-28.2, -14.2], [-29, -14.2]];
const FIRST = 8, SECOND = 17, COURT = 16.6;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { grille: 'void' }, far: { trim: 'stone', grille: 'void', lead: 'lead2', court: 'lead2', pink: 'stone' } }), { near } = k;
  // Facade work in the frame of one wall: x runs along it, -Z is outside.
  const edge = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const slab = (mat, x0, x1, y0, y1, by, skip = 's') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, -by / 2], [x1 - x0, y1 - y0, by], { skip });
  const pilaster = (mat, x, w, y0, y1, by = .16) => { slab(mat, x - w / 2, x + w / 2, y0, y1, by, 'sbt'); if (near) { slab(mat, x - w / 2 - .09, x + w / 2 + .09, y0, y0 + .4, by + .1); slab(mat, x - w / 2 - .11, x + w / 2 + .11, y1 - .55, y1, by + .13); } };
  /** Window hood: a cornice, with a triangular or a segmental pediment on it. */
  const hood = (mat, x, w, y, kind = 'flat', by = .34) => {
    slab(mat, x - w / 2, x + w / 2, y, y + .2, by); if (kind === 'flat') return; const h = w * .2, n = kind === 'seg' ? 5 : 2, P = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, s = 2 * t - 1; return [x + s * w / 2, y + .2 + (kind === 'seg' ? h * (1 - s * s) : h * (1 - Math.abs(s)))]; });
    k.poly(mat, P.map(([u, v]) => [u, v, -by]), [0, 0, -1]); P.slice(1).forEach((q, i) => { const p = P[i]; k.quad(mat, [p[0], p[1], -by], [q[0], q[1], -by], [q[0], q[1], 0], [p[0], p[1], 0], [0, 1, 0]); });
  };
  /** Balustrade along x at depth z. */
  const rail = (mat, x0, x1, y, h = 1, z = 0, step = .5) => {
    const c = (x0 + x1) / 2, L = x1 - x0; k.block(mat, [c, y + h - .1, z], [L, .2, .34], { skip: '' }); k.block(mat, [c, y + .1, z], [L, .2, .3]);
    if (near) { const n = Math.max(1, Math.round(L / step)); for (let i = 0; i < n; i++) k.block(mat, [x0 + L * (i + .5) / n, y + h / 2, z], [step * .38, h - .4, .18], { skip: 'bt' }); } else for (const s of [-1, 1]) k.quad(mat, [x0, y + .2, z + s * .08], [x1, y + .2, z + s * .08], [x1, y + h - .2, z + s * .08], [x0, y + h - .2, z + s * .08], [0, 0, s]);
  };
  /** Stone dormer facing -Z: front at z, foot at y, running back into the slope by d. */
  const dormer = (mat, roofMat, x, y, z, w, h, d, kind = 'tri') => {
    k.within({ x, z }, () => { k.block(mat, [0, y + h / 2, d / 2], [w, h, d], { skip: 'bst' }); const g = w * .52, t = y + .35, H = h - .7; k.poly('glass', kind === 'round' ? circle(Math.min(g, H) / 2, near ? 10 : 6, 0, y + h * .5).map(([a, b]) => [a, b, -.04]) : [[-g / 2, t, -.04], [g / 2, t, -.04], [g / 2, t + H, -.04], [-g / 2, t + H, -.04]], [0, 0, -1]);
      k.within({ y: 0 }, () => hood(mat, 0, w + .3, y + h - .02, kind === 'round' ? 'seg' : kind, .2)); const p = w * .22 + .2; for (const s of [-1, 1]) k.quad(roofMat, [s * (w / 2 + .1), y + h, 0], [0, y + h + p, 0], [0, y + h + p, d * 1.5], [s * (w / 2 + .1), y + h, d], [s, 1, 0]); });
  };
  const win = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, depth: .4, side: 'trim', mull: 1, ...o }), arched = (u, w, y0, y1, o = {}) => win(u, w, y0, y1, { arch: true, mull: 2, bar: .07, ...o });
  k.within({ x: -2.5, z: -11.5, r: 1.9 * Math.PI / 180 }, () => {
    // Two main storeys round the whole block.
    const kinds = { 0: 'pavilion', 8: 'pavilion', 9: 'pavilion', 13: 'pavilion', 14: 'pavilion', 22: 'pavilion', 23: 'pavilion', 27: 'pavilion', 11: 'side', 25: 'side', 2: 'recess', 6: 'recess', 16: 'recess', 20: 'recess', 4: 'centre', 18: 'centre' };
    RING.forEach((a, i) => {
      const c = RING[(i + 1) % RING.length], kind = kinds[i];
      edge(a, c, (L) => {
        let list = [], posts = [];
        if (kind === 'pavilion') { list = [...bays(3, 1.7, L - 1.7, win(0, 1.6, 2.2, 5.4)), ...bays(3, 1.7, L - 1.7, win(0, 1.6, 9.7, 13.4))]; const p = (L - 3.4) / 3; posts = [.75, 1.7 + p, 1.7 + 2 * p, L - .75]; }
        if (kind === 'side') { list = [...bays(9, .6, L - .6, arched(0, 2, 1.9, 6.2)), ...bays(9, .6, L - .6, win(0, 1.6, 9.7, 13.4))]; const p = (L - 1.2) / 9; posts = Array.from({ length: 8 }, (_, j) => .6 + p * (j + 1)); }
        if (kind === 'recess') { list = [...bays(2, .3, L - .3, arched(0, 2.5, 1.9, 6.7)), ...bays(2, .3, L - .3, arched(0, 2.5, 9.4, 14.2))]; posts = [L / 2]; }
        if (kind === 'centre') { list = [...bays(3, 1.9, L - 1.9, arched(0, 2.6, 1.9, 6.7, { glass: 'void', mull: 0, depth: .9, keepDepth: true })), ...bays(3, 1.9, L - 1.9, arched(0, 2.6, 9.4, 14.2))]; const p = (L - 3.8) / 3; posts = [.45, 1.35, 1.9 + p, 1.9 + 2 * p, L - 1.35, L - .45]; }
        k.wall('stone', [0, 0], [L, 0], 0, SECOND, list); if (!kind) return;
        if (near) {
          for (const o of list) if (o.arch) k.archivolt('trim', [0, 0], [L, 0], o.u, o.y1 - o.w / 2, o.w / 2 + .02, .28, .14); else { hood('trim', o.u, 2.7, o.y1 + .35, o.y0 < 6 ? 'tri' : Math.abs(o.u - L / 2) < .1 && kind === 'pavilion' ? 'seg' : kind === 'pavilion' ? 'tri' : 'flat', .36); slab('trim', o.u - 1.15, o.u + 1.15, o.y0 - .3, o.y0, .22); }
          for (const o of list.filter((q) => q.y0 > 9 && q.arch)) rail('trim', o.u - 1.2, o.u + 1.2, 8.62, .95, -.1, .42);
        }
        const deep = kind === 'centre' ? .5 : .18; for (const x of posts) { if (kind === 'centre' && near) { for (const [y0, y1] of [[1.9, 7.6], [8.6, 16.2]]) { slab('trim', x - .42, x + .42, y0, y0 + .9, .85); k.lathe('pink', x, -.42, [[.34, y0 + .9], [.29, y1 - .6]], 8); slab('trim', x - .42, x + .42, y1 - .6, y1, .85, 's'); } } else { pilaster('trim', x, .62, 1.7, 7.7, deep); pilaster('trim', x, .62, 8.6, 16.2, deep); } }
        if (kind === 'centre') { slab('trim', -.05, L + .05, 7.6, 8.62, 1); slab('trim', -.05, L + .05, 16.2, SECOND + .3, 1); if (near) for (const o of list.filter((q) => q.y0 < 6)) for (let j = -4; j <= 4; j++) k.block('grille', [o.u + j * .28, 3, .3], [.07, 2.2, .07], { skip: 'bt' }); }
      });
    });
    k.band('stone', RING, 0, 1.66, .16); k.band('trim', RING, 7.7, 8.4, .38, { under: true }); k.band('trim', RING, 16.3, SECOND + .2, .5, { under: true }); if (near) k.band('trim', RING, 14.9, 15.15, .24);
    k.flat('court', outward([[-15.3, -19], [15.3, -19], [15.3, 17.6], [-15.3, 17.6]]), COURT);

    /** Finial and cresting along a short ridge (local x). */
    const crest = (x0, x1, y) => { k.block('lead', [(x0 + x1) / 2, y + .1, 0], [x1 - x0 + .3, .3, .5]); for (const x of [x0, x1]) k.lathe('lead', x, 0, [[.3, y + .2], [.36, y + .9], [.12, y + 1.3], [.05, y + 3], [0, y + 3.1]], near ? 6 : 4); if (near) for (let x = x0 + .5; x < x1; x += .6) k.block('lead', [x, y + .55, 0], [.16, .7, .1]); };
    // Four corner pavilions: a third storey, a parapet and a steep hipped roof.
    for (const sx of [-1, 1]) for (const [z0, z1] of [[-31.45, -14.9], [16.7, 33.2]]) {
      const cx = sx * 22, cz = (z0 + z1) / 2, D = z1 - z0, box = rect(14, D, cx, cz), outer = (i) => i === (sx > 0 ? 1 : 3) || i === (cz < 0 ? 0 : 2);
      const list = (i, L) => outer(i) ? bays(3, 1.7, L - 1.7, win(0, 1.5, 18.8, 22.2, { arch: .28 })) : bays(1, 1, 4, win(0, 1.3, 19, 22));
      k.walls('stone', box, SECOND, 24.2, list, {}); k.band('trim', box, 24.2, 24.95, .6, { lid: true, under: true });
      box.forEach((a, i) => edge(a, box[(i + 1) % 4], (L) => { if (outer(i)) for (const x of [.75, 1.7 + (L - 3.4) / 3, 1.7 + 2 * (L - 3.4) / 3, L - .75]) pilaster('trim', x, .55, SECOND + .8, 24.1, .15); if (near && outer(i)) for (const o of list(i, L)) { hood('trim', o.u, 2.2, o.y1 + .28, 'seg', .28); slab('trim', o.u - 1, o.u + 1, o.y0 - .3, o.y0, .2); }
        k.block('trim', [L / 2, 25.3, .25], [L - .2, .8, .4], { skip: 'b' }); if (near) for (let x = .7; x < L; x += 1.45) k.lathe('trim', x, .25, [[.2, 25.7], [.27, 26], [0, 26.35]], 5); }));
      k.within({ x: cx, z: cz, r: Math.PI / 2 }, () => { k.roof('slate', D - .9, 13, 24.95, 9.9, { hip: 5 }); crest(-D / 2 + 5.6, D / 2 - 5.6, 34.75); for (const s of [-1, 1]) for (const e of [-1, 1]) { const a = [e * (D / 2 - .45), 24.95, s * 6.5], b = [e * (D / 2 - 5.45), 34.85, 0], w = .32; k.poly('trim', [[a[0] - e * w, a[1] + .16, a[2]], [a[0], a[1] + .16, a[2] - s * w], [b[0] + e * .1, b[1] + .16, b[2] - s * .2], [b[0] - e * .1, b[1] + .16, b[2] + s * .1]], [e, 1, s]); } });
      const doors = [[cx, cz < 0 ? z0 : z1, cz < 0 ? 0 : Math.PI, 14, .5], [sx * 29, cz, sx > 0 ? Math.PI / 2 : -Math.PI / 2, D, .66]];
      for (const [x, z, r, L, lean] of doors) k.within({ x, z, r }, () => { dormer('trim', 'slate', 0, 25, .7, 2.2, 3.6, 3.6 * lean + .6, 'seg'); if (near) for (const s of [-1, 1]) dormer('trim', 'slate', s * L * .29, 25, .65, 1.5, 1.7, 1.7 * lean + .6, 'round'); });
      k.block('brick', [cx + sx * 3, 31.3, cz + (cz < 0 ? 4.5 : -4.5)], [1.3, 7.4, .95]); k.block('trim', [cx + sx * 3, 35.2, cz + (cz < 0 ? 4.5 : -4.5)], [1.7, .5, 1.3], { skip: '' });
    }
    // Side wings: third storey and a slate roof with oval dormers.
    for (const s of [-1, 1]) k.within({ x: s * 28.2, z: 1, r: s * Math.PI / 2 }, () => {
      const L = 31.4, X = L / 2, list = bays(9, .9, L - .9, win(0, 1.4, 18.7, 21.4)); k.wall('stone', [-X, 0], [X, 0], SECOND, 22.7, list); k.within({ x: -X }, () => { if (near) for (const o of list) { hood('trim', o.u, 2, o.y1 + .2, 'flat', .26); slab('trim', o.u - .95, o.u + .95, o.y0 - .25, o.y0, .18); } slab('trim', 0, L, 22.7, 23.4, .55, 's'); });
      k.quad('slate', [-X, 23.4, .2], [X, 23.4, .2], [X, 27.4, 6.2], [-X, 27.4, 6.2], [0, 1, -1]); k.quad('slate', [-X, 27.4, 6.2], [X, 27.4, 6.2], [X, 22.9, 12.9], [-X, 22.9, 12.9], [0, 1, 1]); k.wall('stone', [X, 12.9], [-X, 12.9], COURT, 22.9, []); k.quad('trim', [-X, 23.4, -.02], [X, 23.4, -.02], [X, 23.4, .22], [-X, 23.4, .22], [0, 1, 0]);
      for (const x of near ? [-12, -8, -4, 0, 4, 8, 12] : [-9, 0, 9]) dormer('trim', 'slate', x, 23.4, .5, 1.4, 1.6, 2.6, 'round'); k.block('lead', [0, 27.45, 6.2], [L, .22, .4]);
      for (const x of [-7, 7]) { k.block('brick', [x, 27.6, 9], [1.6, 4.6, .9]); }
    });
    // South range behind its terrace, between the pavilions and the clock pavilion.
    for (const s of [-1, 1]) k.within({ x: s * 11.5, z: 30.9, r: Math.PI }, () => {
      const list = [-2.6, -1.1, 1.1, 2.6].map((x) => arched(x + 3.5, 1.15, 18.3, 20.8, { mull: 0 })); k.wall('stone', [-3.5, 0], [3.5, 0], SECOND, 22.2, list); k.within({ x: -3.5 }, () => { slab('trim', 0, 7, 22.2, 22.9, .4); if (near) for (const x of [.15, 3.5, 6.85]) pilaster('trim', x, .3, 17.4, 22.2, .15); }); k.flat('court', rect(7, 1.5, 0, -.75), SECOND + .22); rail('trim', -3.5, 3.5, SECOND + .2, 1.05, -1.65);
      k.quad('slate', [-3.5, 22.9, .1], [3.5, 22.9, .1], [3.5, 28.7, 4.9], [-3.5, 28.7, 4.9], [0, 1, -1]); for (const x of [-1.8, 1.8]) dormer('trim', 'slate', x, 23, .55, 1.3, 1.5, 1.8, 'round');
    });
    k.quad('slate', [-15, 28.7, 26], [15, 28.7, 26], [15, 22.9, 17.6], [-15, 22.9, 17.6], [0, 1, -1]); k.wall('stone', [-15, 17.6], [15, 17.6], COURT, 22.9, []); k.block('lead', [0, 28.75, 26], [30, .24, .4]); for (const s of [-1, 1]) k.block('brick', [s * 15.7, 31, 24.5], [1, 6, 1.5]);
    // Clock pavilion: paired arches, clock gable, truncated roof and an open lantern.
    const pav = rect(16, 9.2, 0, 28.8), arches = [2.95, 4.65, 7.15, 8.85, 11.35, 13.05].map((u) => arched(u, 1.4, 18.6, 21.9, { mull: 1, bar: .06 }));
    k.walls('stone', pav, SECOND, 23.5, (i) => i === 2 ? arches : []); k.band('trim', pav, 23.5, 24.35, .55, { lid: true, under: true }); k.within({ x: 8, z: 33.4, r: Math.PI }, () => { for (const x of [.4, 1.35, 5.9, 10.1, 14.65, 15.6]) pilaster('trim', x, .5, 18.4, 23.4, .3); rail('trim', 1.8, 14.2, 17.3, 1.05, -.35, .45); k.block('trim', [8, 24.75, .3], [15.8, .8, .4]); if (near) for (const [x, y, rx, ry] of [[.9, 25.9, .8, 1.1], [15.1, 25.9, .8, 1.1]]) k.lathe('trim', x, .5, [[.75, 24.6], [.8, 25.4], [.45, 26.2], [.5, 26.7], [0, 27.1]], 7); });
    k.loft('slate', rect(15.4, 8.7, 0, 28.8), 24.35, rect(3, 2.6, 0, 28.8), 35); k.flat('lead', rect(3, 2.6, 0, 28.8), 35); for (const s of [-1, 1]) for (const e of [-1, 1]) { const a = [s * 7.7, 24.45, 28.8 + e * 4.35], b = [s * 1.5, 35.1, 28.8 + e * 1.3]; for (const [dx, dz] of [[.4, 0], [0, .4]]) k.quad('trim', a, [a[0] - s * dx, a[1] + .1, a[2] - e * dz], [b[0] - s * dx * .8, b[1] + .1, b[2] - e * dz * .8], b, [s * dz, .5, e * dx]); }
    k.within({ x: 0, z: 32.7, r: Math.PI }, () => {
      k.block('trim', [0, 26.6, .9], [5, 4.6, 2.2], { skip: 'bs' }); hood('trim', 0, 5.8, 28.85, 'seg', .4); k.block('trim', [0, 30.2, .9], [1.7, 1.5, .5]); k.poly('dial', circle(1.05, near ? 20 : 10, 0, 26.7).map(([a, b]) => [a, b, -.36]), [0, 0, -1]); if (near) { for (let j = 0; j < 20; j++) { const p = (R, t, z) => [Math.cos(t) * R, 26.7 + Math.sin(t) * R, z], t0 = j * Math.PI / 10, t1 = t0 + Math.PI / 10; k.quad('trim', p(1.05, t0, -.38), p(1.4, t0, -.38), p(1.4, t1, -.38), p(1.05, t1, -.38), [0, 0, -1]); k.quad('trim', p(1.4, t0, -.38), p(1.4, t0, -.2), p(1.4, t1, -.2), p(1.4, t1, -.38), [Math.cos(t0), Math.sin(t0), 0]); } k.block('grille', [0, 27.05, -.42], [.09, .75, .05], { skip: 's' }); k.block('grille', [.25, 26.7, -.42], [.5, .09, .05], { skip: 's' }); for (const s of [-1, 1]) k.boss('trim', s * 2.1, 26.2, -.2, .75, 1.5, .6, s); }
      for (const s of near ? [-1, 1] : []) dormer('trim', 'slate', s * 4.4, 26.1, .9, 1.4, 1.7, 1.6, 'round');
    });
    { const oct = (r) => outward(circle(r, 8, 0, 28.8, Math.PI / 8)); k.loft('lead', oct(1.5), 35, oct(2.1), 35.7); k.prism('lead', oct(2.15), 35.7, 35.95, { bottom: true }); if (near) { const o = oct(2); o.forEach((a, i) => edge(a, o[(i + 1) % 8], (L) => rail('lead', 0, L, 35.95, .9, .1, .36))); } else k.walls('lead', oct(2), 35.95, 36.8);
      k.prism('lead', oct(1.35), 35.9, 37.1, { bottom: false }); for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4 + Math.PI / 8; k.lathe('lead', Math.cos(t) * 1.12, 28.8 + Math.sin(t) * 1.12, [[.17, 37.1], [.15, 40]], near ? 5 : 3); } if (near) k.lathe('lead', 0, 28.8, [[.4, 37.1], [.4, 40]], 6); k.prism('lead', oct(1.6), 40, 40.45, { bottom: true }); k.lathe('lead', 0, 28.8, [[1.4, 40.45], [1.3, 41.2], [.75, 42.1], [.3, 42.5], [.35, 43], [.1, 43.4], [.05, 46], [0, 46.1]], near ? 8 : 5); }
    // Glazed roof of the great hall between two courts.
    k.within({ x: 0, z: .5, r: Math.PI / 2 }, () => { k.walls('stone', rect(35, 18.4), COURT, 23.1, null); k.band('trim', rect(35, 18.4), 23.1, 23.45, .25, { lid: true, under: true }); k.roof('roofglass', 34.4, 17.8, 23.45, 4.5, { hip: 6.5 }); k.block('lead', [0, 27.98, 0], [21.6, .3, .6]); if (near) for (let x = -10; x <= 10; x += 2.5) for (const s of [-1, 1]) k.quad('lead', [x - .09, 23.6, s * 8.9], [x + .09, 23.6, s * 8.9], [x + .09, 28.08, s * .1], [x - .09, 28.08, s * .1], [0, 1, s]); });
    // North range: parapet, steep roof and a carved centrepiece.
    k.within({ z: -30.8 }, () => {
      rail('trim', -15, -3, SECOND + .2, 1.2, .1); rail('trim', 3, 15, SECOND + .2, 1.2, .1); k.quad('slate', [-15, 18, .7], [15, 18, .7], [15, 25.8, 6.3], [-15, 25.8, 6.3], [0, 1, -1]); k.quad('slate', [-15, 25.8, 6.3], [15, 25.8, 6.3], [15, 22.6, 11.8], [-15, 22.6, 11.8], [0, 1, 1]); k.wall('stone', [15, 11.8], [-15, 11.8], COURT, 22.6, []); k.quad('trim', [-15, 18, .28], [15, 18, .28], [15, 18, .72], [-15, 18, .72], [0, 1, 0]); k.quad('trim', [-15, SECOND + .1, .7], [15, SECOND + .1, .7], [15, 18, .7], [-15, 18, .7], [0, 0, -1]); k.block('lead', [0, 25.85, 6.3], [30, .24, .4]);
      k.block('trim', [0, 20.2, 1.2], [5.4, 6.2, 3], { skip: 'bs' }); k.within({ z: -.3 }, () => { hood('trim', 0, 6.2, 23.3, 'seg', .4); if (near) { k.boss('trim', 0, 20.8, 0, 1.6, 1.7, .5, .3, 9); for (const s of [-1, 1]) k.boss('trim', s * 2.1, 19.6, 0, .6, 1.4, .5, s); } });
      for (const x of near ? [-12.4, -9, -5.6, 5.6, 9, 12.4] : [-9, 9]) dormer('trim', 'slate', x, 19.2, 1.4, 1.5, 1.9, 1.9, 'round');
      for (let i = 0; i < (near ? 5 : 1); i++) k.block('trim', [0, (1.8 - i * .36) / 2, -.6 - (3 + i * .38) / 2], [17 + i * .76, 1.8 - i * .36, 3 + i * .38], { skip: 'bs' });
    });
    // Twin stairs and the carved fountain wall of the south front.
    k.within({ z: 33.4, r: Math.PI }, () => {
      const T = 1.85, F = -4.1; k.block('trim', [0, T / 2, F / 2 - .25], [13, T, -F - .5], { skip: 'bs' }); rail('trim', -6.4, 6.4, T, 1, F + .55); if (near) k.boss('trim', 0, 1.1, F + .02, 2.9, .85, .4, .2, 10);
      for (const s of [-1, 1]) { const n = near ? 9 : 1; for (let i = 0; i < n; i++) { const w = 4.6 / n, h = T * (n > 1 ? 1 - (i + 1) / (n + 1) : .5); k.block('trim', [s * (6.5 + w * (i + .5)), h / 2, F / 2 - .4], [w, h, -F - 1.4], { skip: s > 0 ? 'bw' : 'be' }); } const p = (x, y, z) => [s * x, y, z]; for (const z of [F + .25, F + .5]) k.quad('trim', p(6.5, 0, z), p(11.1, 0, z), p(11.1, .95, z), p(6.5, T + 1, z), [0, 0, z < F + .4 ? -1 : 1]); k.quad('trim', p(6.5, T + 1, F + .25), p(11.1, .95, F + .25), p(11.1, .95, F + .5), p(6.5, T + 1, F + .5), [0, 1, 0]); k.block('trim', [s * 11.4, .75, F + .38], [.7, 1.5, .7]); }
    });
  });
  return k.finish();
}
