import { masonry, rect, bays, circle } from './prefecture-de-l-isere-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x along the front towards the east, z towards the garden, square in front (-z). y = 0 is the pavement.
const EAVE = 14.75, RIDGE = 22.4, ZR = 18.3;
const MAIN = [[-31.8, 4.5], [-19, 4.5], [-19, 10.5], [-4.4, 10.5], [-4.4, 8.8], [5.4, 8.8], [5.4, 10.5], [19.5, 10.5], [19.5, 4.1], [34.8, 4.1], [34.8, 32.4], [19.5, 32.4], [19.5, 26.3], [5.4, 26.3], [5.4, 27.9], [-4.4, 27.9], [-4.4, 26.3], [-19, 26.3], [-19, 32.2], [-31.8, 32.2]];
// Bays of each side of the ring: windows, corner margin.
const SIDES = [[3, 1.7], [1, 1.2], [4, .5], [0], ['front'], [0], [4, .5], [1, 1.2], [3, 2.6], [6, 1.6], [0], [1, 1.2], [4, .5], [0], ['back'], [0], [4, .5], [1, 1.2], [3, 1.7], [6, 1.6]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { stone: 'trim', base: 'trim', zinc: 'slate', lead: 'slate', paving: 'office' } }), { near } = k;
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
  const LOW = { w: 1.5, y0: 2.2, y1: 5.9, depth: .4, side: 'trim', mull: 1, bar: .06 }, HIGH = { ...LOW, y0: 9.4, y1: 12.5 };
  /** One side in the two-storey order of the main building: windows in frames, pilasters between them on each floor. */
  const order = (L, n, m) => {
    const w = n ? bays(n, m, L - m, LOW) : [], u = n ? bays(n, m, L - m, HIGH) : []; k.wall('stone', [0, 0], [L, 0], 0, 14.2, [...w, ...u]); if (!n) return;
    const p = (L - 2 * m) / n, posts = Array.from({ length: n - 1 }, (_, i) => m + p * (i + 1)); if (m > 1) posts.push(.5, L - .5); if (m > 1.5) posts.push(1.5, L - 1.5);
    for (const x of posts) for (const [a, b] of near && n === 4 ? [[1.45, 7.15]] : [[1.45, 7.15], [8.75, 13.55]]) pilaster('stone', x, .72, a, b, .16);
    if (!near) return; for (const list of [w, u]) k.surround('trim', [0, 0], [L, 0], list, .26, .13, { jambs: true, nosill: true });
    for (const o of u) hood('trim', o.u, 2.5, 12.85, 'flat', .3); for (const o of [...w, ...u]) { slab('trim', o.u - 1.15, o.u + 1.15, o.y0 - .3, o.y0, .28); slab('trim', o.u - .85, o.u + .85, o.y0 - .85, o.y0 - .4, .12); } for (const o of w) slab('dark', o.u - .45, o.u + .45, .45, .95, .32);
  };
  /** Bust on a tall console between two first-floor windows. */
  const bust = (x) => { slab('trim', x - .42, x + .42, 8.75, 9.1, .62); slab('trim', x - .3, x + .3, 9.1, 11.1, .46); slab('trim', x - .45, x + .45, 11.1, 11.3, .62); k.lathe('trim', x, -.4, [[.34, 11.3], [.36, 11.65], [.13, 11.85], [.22, 12.05], [.2, 12.3], [0, 12.4]], 6); };
  /** Middle three bays: niches and a door below, three windows behind a balcony, and the attic with its arms under a round pediment. */
  const centre = (L, back) => {
    const c = L / 2, w = [{ u: c, w: 2, y0: 1.35, y1: 6.6, depth: .5, side: 'trim', mull: 1, bar: .07 }, ...(back ? [-3.15, 3.15].map((d) => ({ u: c + d, w: 1.7, y0: 2.05, y1: 6.2, depth: .5, side: 'trim', mull: 1, bar: .07 })) : [-3.15, 3.15].map((d) => ({ u: c + d, w: 1.15, y0: 3.1, y1: 5.7, arch: true, depth: .45, side: 'trim', glass: 'trim' }))), ...[-3.15, 0, 3.15].map((d) => ({ u: c + d, w: 1.55, y0: 8.5, y1: 12.6, depth: .45, side: 'trim', mull: 1, bar: .06 }))];
    k.wall('trim', [0, 0], [L, 0], 0, 14.2, w); for (const d of [-4.45, -1.75, 1.75, 4.45]) for (const [a, b] of [[1.45, 7.15], [8.75, 13.55]]) pilaster('trim', c + d, .8, a, b, .26);
    slab('trim', 0, L, 7.75, 8.15, 1.35, 's'); rail('trim', 0, L, 8.15, 1, -1.15, .45); if (near) { for (let i = 0; i < 12; i++) slab('trim', L * (i + .5) / 12 - .14, L * (i + .5) / 12 + .14, 7.2, 7.75, 1); k.surround('trim', [0, 0], [L, 0], w.slice(3), .24, .14, { jambs: true, nosill: true }); if (!back) for (const d of [-3.15, 3.15]) { slab('trim', c + d - .75, c + d + .75, 2.7, 2.95, .4); slab('trim', c + d - .7, c + d + .7, 6.25, 6.7, .14); } }
    // Attic with the arms, its curved wings and a figure at each end.
    k.block('trim', [c, 16.2, 1.9], [4.9, 2.9, 3.6], { skip: 'bs' }); slab('trim', c - 2.9, c + 2.9, 17.55, 17.95, .5); const n = near ? 10 : 6, P = Array.from({ length: n + 1 }, (_, i) => { const s = 2 * i / n - 1; return [c + s * 2.9, 17.95 + 1.6 * Math.sqrt(Math.max(0, 1 - s * s * .93)) - .42]; });
    k.poly('trim', [[c - 2.9, 17.9, -.42], ...P.map(([u, v]) => [u, v, -.42]), [c + 2.9, 17.9, -.42]], [0, 0, -1]); P.slice(1).forEach((q, i) => k.quad('trim', [...P[i], -.42], [...q, -.42], [...q, 3.6], [...P[i], 3.6], [P[i][0] + q[0] - 2 * c, 4, 0]));
    if (near) { for (const d of [-2.05, 2.05]) slab('trim', c + d - .28, c + d + .28, 14.8, 17.5, .3); k.boss('stone', c, 16.2, .1, .95, 1.15, .4, .4, 8); k.boss('stone', c, 18.35, -.42, 1.5, .45, .22, .2, 9); for (const d of [-1, 1]) { k.poly('trim', [[c + d * 2.45, 14.75, .4], [c + d * 3.9, 14.75, .4], [c + d * 3.75, 15.5, .4], [c + d * 3.2, 16.3, .4], [c + d * 2.45, 16.7, .4]], [0, 0, -1]); k.quad('trim', [c + d * 3.9, 14.75, .4], [c + d * 3.75, 15.5, .4], [c + d * 3.75, 15.5, 1.1], [c + d * 3.9, 14.75, 1.1], [d, 0, 0]); k.quad('trim', [c + d * 3.75, 15.5, .4], [c + d * 3.2, 16.3, .4], [c + d * 3.2, 16.3, 1.1], [c + d * 3.75, 15.5, 1.1], [d, 1, 0]); k.quad('trim', [c + d * 3.2, 16.3, .4], [c + d * 2.45, 16.7, .4], [c + d * 2.45, 16.7, 1.1], [c + d * 3.2, 16.3, 1.1], [d * .5, 1, 0]); } }
    for (const d of [-4.4, 4.4]) { k.block('trim', [c + d, 15.3, .4], [.9, 1.1, .9]); k.lathe('trim', c + d, .4, [[.42, 15.85], [.36, 16.7], [.4, 17.3], [.14, 17.55], [.2, 17.8], [0, 18]], near ? 7 : 4); }
  };
  /** Zinc cover along a ridge or a hip. */
  const seam = (p, q) => { if (!near) return; const l = Math.hypot(q[0] - p[0], q[2] - p[2]), a = -(q[2] - p[2]) / l * .22, b = (q[0] - p[0]) / l * .22, y = .14; k.quad('zinc', [p[0] - a, p[1] + y, p[2] - b], [q[0] - a, q[1] + y, q[2] - b], [q[0] + a, q[1] + y, q[2] + b], [p[0] + a, p[1] + y, p[2] + b], [0, 1, 0]); };
  /** Tall chimney of brick between stone corners. */
  const stack = (x, z, y0, y1, w = 1.7, d = .95) => { k.block(near ? 'brick' : 'trim', [x, (y0 + y1 - .5) / 2, z], [w, y1 - .5 - y0, d], { skip: 'bt' }); k.block('trim', [x, y1 - .3, z], [w + .4, .6, d + .4], { skip: '' }); if (near) for (const s of [-1, 1]) for (const e of [-1, 1]) k.block('trim', [x + s * (w / 2 - .08), (y0 + y1 - .5) / 2, z + e * (d / 2 - .08)], [.56, y1 - .5 - y0, .5], { skip: 'bt' }); };
  k.within({ r: -28 * Math.PI / 180 }, () => {
    // ---- Main building.
    MAIN.forEach((a, i) => { const [n, m] = SIDES[i]; edge(a, MAIN[(i + 1) % MAIN.length], (L) => { if (typeof n === 'string') centre(L, n === 'back'); else { order(L, n, m); if (near && n === 4) for (let j = 0; j <= 4; j++) bust(.5 + (L - 1) * j / 4 + (j === 0 ? .1 : j === 4 ? -.1 : 0)); } }); });
    k.band('base', MAIN, 0, 1.35, .24); k.band('trim', MAIN, 7.2, 7.6, .24); k.band('trim', MAIN, 8.2, 8.6, .34); k.band('trim', MAIN, 13.6, 14.2, .3); k.band('trim', MAIN, 14.2, EAVE, .72, { lid: true });
    const xw = -25.4, xe = 27.15; k.roof('slate', xe - xw, 16, EAVE, RIDGE - EAVE, { x: (xw + xe) / 2, z: 18.4 }); seam([xw, RIDGE, 18.4], [xe, RIDGE, 18.4]);
    for (const [x, w, z0, z1] of [[xw, 13, 4.4, 32.3], [xe, 15.5, 4, 32.5]]) { const zm = (z0 + z1) / 2, d = z1 - z0, a = zm - d / 2 + 6.4, b = zm + d / 2 - 6.4; k.within({ x, z: zm, r: Math.PI / 2 }, () => k.roof('slate', d, w, EAVE, RIDGE - EAVE, { hip: 6.4 })); seam([x, RIDGE, a], [x, RIDGE, b]); for (const s of [-1, 1]) { seam([x + s * w / 2, EAVE, z0], [x, RIDGE, a]); seam([x + s * w / 2, EAVE, z1], [x, RIDGE, b]); } for (const z of [a, b]) k.lathe('zinc', x, z, [[.28, RIDGE], [.12, RIDGE + .6], [0, RIDGE + 1.4]], near ? 6 : 4); }
    const lid = (a, c, list, w = 1.9, h = 2.7) => edge(a, c, (L) => list.forEach(([t, kind]) => dormer('trim', 'slate', L * t, EAVE, .55, kind === 'seg' ? w + .6 : w, kind === 'seg' ? h + .4 : h, h / .98 + .2, kind)));
    const four = [.125, .375, .625, .875].map((t) => [t, 'tri']), three = [[.23, 'tri'], [.5, 'seg'], [.77, 'tri']], side = [[.18, 'tri'], [.5, 'seg'], [.82, 'tri']];
    for (const i of [2, 6, 12, 16]) lid(MAIN[i], MAIN[i + 1], four); for (const i of [0, 8, 10, 18]) lid(MAIN[i], MAIN[i + 1], three); lid(MAIN[9], MAIN[10], side); lid(MAIN[19], MAIN[0], side);
    for (const [x, z, y] of [[24.5, 13.5, 18], [29, 13.5, 18], [-20.3, 21.6, 18.5], [-12, 15, 18.5], [14, 15, 18.5], [20.3, 21.6, 18.5], [-24.2, 24.3, 20.5], [28.6, 23.6, 20.5]]) stack(x, z, y, 24.1); k.block('trim', [.5, 23, 18.4], [2.6, 1.4, 1.1]);
    // Terrace before the front with its balustrade, and the garden terrace behind.
    k.prism('base', rect(38.2, 4.95, .25, 8), 0, 1.35, { cap: 'paving' }); rail('base', -18.8, 19.3, 1.35, .85, 5.8, .6); k.prism('base', rect(38.2, 8.2, .25, 30.42), 0, 2, { cap: 'paving' });
    // ---- Low wings with a gate pavilion on each side.
    for (const [x0, x1, g] of [[-52.9, -31.8, -42.3], [34.8, 54.9, 44.3]]) {
      const zf = 9.3, zb = 17.6, G = 2.7;
      for (const [a, b] of [[x0, g - G], [g + G, x1]]) { const w = bays(2, .6, b - a - .6, { w: 1.2, y0: 1.5, y1: 3.7, depth: .38, side: 'trim', mull: 1, bar: .05 });
        for (const [p, q] of [[[a, zf], [b, zf]], [[b, zb], [a, zb]]]) edge(p, q, (L) => { k.wall('stone', [0, 0], [L, 0], 0, 4.7, w); slab('trim', 0, L, 4.3, 4.85, .4); slab('base', 0, L, 0, 1, .2); if (near) { k.surround('trim', [0, 0], [L, 0], w, .2, .13, { jambs: true }); for (const o of w) k.within({ x: o.u, z: .2 }, () => { k.block('trim', [0, 6, .5], [1.35, 1.4, 1.2], { skip: 'bs' }); k.poly('glass', circle(.4, 10, 0, 6.05).map(([u, v]) => [u, v, -.14]), [0, 0, -1]); hood('trim', 0, 1.6, 6.65, 'seg', .25); }); } k.quad('slate', [0, 4.85, .1], [L, 4.85, .1], [L, 8.1, 1.3], [0, 8.1, 1.3], [0, .5, -1]); });
        k.quad('slate', [a, 8.1, zf + 1.3], [b, 8.1, zf + 1.3], [b, 8.75, 13.45], [a, 8.75, 13.45], [0, 1, 0]); k.quad('slate', [a, 8.1, zb - 1.3], [b, 8.1, zb - 1.3], [b, 8.75, 13.45], [a, 8.75, 13.45], [0, 1, 0]); }
      for (const [p, q] of [[[g - G, zf - .5], [g + G, zf - .5]], [[g + G, zb + .5], [g - G, zb + .5]]]) edge(p, q, (L) => { const o = { u: L / 2, w: 3.1, y0: 0, y1: 5.9, arch: true, depth: .6, side: 'trim', glass: 'door', keepDepth: true }; k.wall('stone', [0, 0], [L, 0], 0, 7.1, [o]); for (const s of [-1, 1]) pilaster('stone', L / 2 + s * 2.2, .7, .1, 5.2, .22); slab('trim', 0, L / 2 - 1.95, 5.2, 5.6, .3); slab('trim', L / 2 + 1.95, L, 5.2, 5.6, .3); hood('trim', L / 2, L + .5, 6.9, 'seg', .45); if (near) { k.archivolt('trim', [0, 0], [L, 0], L / 2, 4.35, 1.55, .4, .16); k.boss('trim', L / 2, 6.45, 0, .8, .35, .26, .3, 8); k.block('door', [L / 2, 2.2, .5], [.12, 4.4, .16], { skip: 'bts' }); } });
      for (const s of [-1, 1]) k.quad('stone', [g + s * G, 0, zf - .5], [g + s * G, 0, zb + .5], [g + s * G, 7.1, zb + .5], [g + s * G, 7.1, zf - .5], [s, 0, 0]);
      k.roof('slate', 2 * G + .4, zb - zf + 1, 7.12, 2.8, { hip: 2, x: g, z: 13.45 });
    }
    // ---- Three-storey corner pavilions under tall slate roofs.
    for (const [x0, x1, z0, z1, pots] of [[-66.2, -52.9, 4, 34.4, [[-61.2, 27.2], [-58, 17], [-58, 25.8]]], [54.9, 68, 5.4, 35.6, [[59.8, 32], [62.6, 19], [60, 19]]]]) {
      const c = [(x0 + x1) / 2, (z0 + z1) / 2], ring = rect(x1 - x0, z1 - z0, ...c), far = x0 > 0;
      ring.forEach((a, i) => edge(a, ring[(i + 1) % 4], (L) => { if (far && i === 2) return k.wall('stone', [0, 0], [L, 0], 0, 12.1, []); const n = i % 2 ? 7 : 3, f = [[1.9, 4.2], [5.7, 7.8], [9.2, 11]].map(([y0, y1]) => bays(n, .8, L - .8, { w: 1.25, y0, y1, depth: .38, side: 'trim', mull: 1, bar: .05 })), all = f.flat(); k.wall('stone', [0, 0], [L, 0], 0, 12.1, all); if (near) { k.surround('trim', [0, 0], [L, 0], all, .2, .13, { jambs: true }); for (const u of [.35, L - .35]) slab('trim', u - .35, u + .35, 1.2, 11.9, .15, 'sbt'); }
        if (i % 2 === 0) { dormer('trim', 'slate', L / 2, 12.6, .5, 3, 1.1, 1.6, 'seg'); if (near) for (const s of [-1, 1]) dormer('trim', 'slate', L / 2 + s * 3.7, 12.6, .5, 1.5, 1.4, 1.6, 'round'); } else for (const t of near ? [.14, .38, .62, .86] : [.2, .5, .8]) dormer('trim', 'slate', L * t, 12.6, .5, near ? 1.5 : 2.2, 1.5, 1.7, 'seg'); }));
      k.band('base', ring, 0, 1.2, .2); k.band('trim', ring, 4.8, 5.15, .22); k.band('trim', ring, 8.3, 8.6, .18); k.band('trim', ring, 11.9, 12.6, .55, { lid: true });
      const hi = rect(x1 - x0 - 8.4, z1 - z0 - 8.6, ...c); k.loft('slate', ring, 12.6, hi, 17.5); k.flat('lead', hi, 17.5); if (near) { const h = [...hi]; h.forEach((p, i) => { seam([ring[i][0], 12.6, ring[i][1]], [p[0], 17.5, p[1]]); const q = h[(i + 1) % 4]; seam([p[0], 17.5, p[1]], [q[0], 17.5, q[1]]); }); }
      for (const [x, z] of pots) stack(x, z, 17, 19.4, 1.9, .8);
    }
    // ---- Later office wings behind the east side, plain and flat-roofed.
    const office = (ring, h, floors, skip = []) => { ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; edge(a, b, (L) => { const list = []; if (!skip.includes(i) && L > 3) for (let f = 0; f < floors; f++) list.push({ u: L / 2, w: L - 1.2, y0: 1.1 + f * h / floors, y1: 1.1 + f * h / floors + h / floors * .55, depth: .25, mull: near ? Math.max(1, Math.round(L / 2.6)) : 0, bar: .45 }); k.wall('office', [0, 0], [L, 0], 0, h, list); }); }); k.flat('roof', ring, h); };
    office([[22, 32.6], [34.8, 32.6], [34.8, 34.6], [51.6, 34.6], [51.6, 49.5], [31.6, 49.5], [31.6, 37.2], [22, 37.2]], 12.3, 3, [0, 1, 7]); office([[22, 37.2], [31.6, 37.2], [31.6, 49.5], [51.4, 49.5], [51.4, 52.6], [22, 52.6]], 9.1, 2, [0, 1, 2, 3]); office([[54.9, 35.6], [66, 35.6], [66, 70.4], [51.6, 70.4], [51.6, 47.2], [54.9, 47.2]], 15.5, 4, [0, 4]);
  });
  return k.finish();
}
