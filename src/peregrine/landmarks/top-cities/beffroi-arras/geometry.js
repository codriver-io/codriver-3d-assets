// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle } from './beffroi-arras-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out along the front: +u runs north-east (the viewer's right), +v out to the place des Héros.
export const FRAME = { x: 0, z: 0, r: -53 * Math.PI / 180 };
const F0 = -7, F1 = 17.5, FV = 16.8, BACK = 13.6, EAVE = 16.5, RIDGE_V = 10.8, RIDGE = 24.5; // Gothic block
const TU = -1.4, TV = -0.2; // belfry axis

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { carved: 'stone', dial: 'trim', door: 'glass' } }), { near } = k;
  const rng = (u0, u1, v0, v1) => rect(u1 - u0, v1 - v0, (u0 + u1) / 2, (v0 + v1) / 2);
  // wall facing +v / -v / +u / -u
  const S = (v, u0, u1) => [[u1, v], [u0, v]], N = (v, u0, u1) => [[u0, v], [u1, v]], E = (u, v0, v1) => [[u, v0], [u, v1]], W = (u, v0, v1) => [[u, v1], [u, v0]];
  const slab = (mat, u0, u1, y0, y1, v0, v1) => k.block(mat, [(u0 + u1) / 2, (y0 + y1) / 2, (v0 + v1) / 2], [u1 - u0, y1 - y0, v1 - v0], { skip: 'b' });
  const pinnacle = (u, v, y, r, h, mat = 'trim') => { k.prism(mat, rect(r * 2, r * 2, u, v), y, y + h * .45, { top: false }); k.spire(mat, rect(r * 2.4, r * 2.4, u, v), y + h * .45, y + h); };
  const disc = (mat, u, y, v, r, n = near ? 10 : 6) => k.poly(mat, Array.from({ length: n }, (_, i) => [u + r * Math.cos(i / n * 6.2832), y + r * Math.sin(i / n * 6.2832), v]), [0, 0, 1]);
  const ring = (mat, u, y, v, r0, r1, n = near ? 10 : 6) => { for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832, p = (r, t) => [u + r * Math.cos(t), y + r * Math.sin(t), v]; k.quad(mat, p(r0, a), p(r1, a), p(r1, b), p(r0, b), [0, 0, 1]); } };

  k.within(FRAME, () => {
    /* ---- the Gothic hall: seven arcades, eight windows, seven roundels ---- */
    const L = F1 - F0, widths = [2.2, 2.9, 4.1, 3.0, 4.1, 2.9, 2.3], sum = widths.reduce((a, b) => a + b, 0), pier = (L - sum) / 8;
    let x = 0; const arches = widths.map((w) => { x += pier; const u = x + w / 2; x += w; return { u, w, y0: 0, y1: 4.5, arch: Math.min(2.2, w * .62), pointed: true, depth: .8, glass: null, keepDepth: true }; });
    const [fa, fc] = S(FV, F0, F1);
    k.wall('stone', fa, fc, 0, 5.2, arches, { left: true, side: 'trim' });
    const [ba, bc] = N(FV - .8, F0, F1); k.wall('stone', ba, bc, 0, 5.2, arches.map((o) => ({ ...o, depth: 0 })));
    // the passage behind the arcade
    k.wall('carved', ...S(BACK, F0, F1), 0, 5.2, arches.map((o, i) => ({ u: o.u, w: Math.min(2, o.w * .6), y0: 0, y1: 3.4, arch: true, depth: .25, glass: i % 2 ? 'door' : 'glass' })), { left: true });
    k.flat('stone', rng(F0, F1, BACK, FV - .8), 5.2, false);
    for (const u of [F0, F1]) { k.wall('stone', ...(u === F0 ? W(u, BACK, FV) : E(u, BACK, FV)), 0, 5.2, []); }
    if (near) for (const o of arches) { // archivolts
      const u = F0 + o.u, spring = o.y1 - o.arch;
      k.bar('trim', [u - o.w / 2 - .15, spring - .1, FV + .1], [u, o.y1 + .35, FV + .1], .3, .2); k.bar('trim', [u + o.w / 2 + .15, spring - .1, FV + .1], [u, o.y1 + .35, FV + .1], .3, .2);
    }
    slab('trim', F0 - .15, F1 + .15, 5.2, 5.75, FV - .2, FV + .3);
    // the hall floor
    const wins = Array.from({ length: 8 }, (_, i) => ({ u: (i + .5) * L / 8, w: 1.7, y0: 6.4, y1: 11, arch: 1.35, pointed: true, depth: .45, mull: 1, bar: .09 }));
    k.wall('stone', fa, fc, 5.2, 14.7, wins, { left: true, side: 'trim' });
    for (let i = 0; i < 8; i++) {
      const u = F0 + wins[i].u;
      k.bar('trim', [u - 1.15, 9.4, FV + .12], [u, 11.9, FV + .12], .24, .2); k.bar('trim', [u + 1.15, 9.4, FV + .12], [u, 11.9, FV + .12], .24, .2);
      if (near) { pinnacle(u, FV + .12, 11.7, .11, .8, 'carved'); slab('trim', u - 1.1, u + 1.1, 6.05, 6.4, FV, FV + .22); }
    }
    for (let i = 0; i <= 8; i++) { const u = F0 + i * L / 8; if (near && i && i < 8) { slab('carved', u - .16, u + .16, 7.6, 9, FV, FV + .3); slab('carved', u - .1, u + .1, 10.2, 11.4, FV, FV + .16); } }
    for (let i = 1; i < 8; i++) { const u = F0 + i * L / 8; disc('glass', u, 13, FV + .12, .62); ring('trim', u, 13, FV + .2, .55, .9); if (near) { k.bar('trim', [u - .55, 13, FV + .22], [u + .55, 13, FV + .22], .1, .06); k.bar('trim', [u, 12.45, FV + .22], [u, 13.55, FV + .22], .1, .06); } }
    // open parapet
    slab('trim', F0 - .15, F1 + .15, 14.7, 15.15, FV - .5, FV + .3);
    for (let i = 0; i <= (near ? 34 : 8); i++) { const u = F0 + i * L / (near ? 34 : 8); slab('trim', u - .09, u + .09, 15.15, 16.2, FV - .1, FV + .14); }
    slab('trim', F0, F1, 16.2, EAVE, FV - .15, FV + .2);
    k.wall('carved', ...S(FV - .45, F0, F1), 14.7, EAVE, []);
    // gable ends, corner turrets
    for (const u of [F0, F1]) {
      const [ga, gc] = u === F0 ? W(u, 6.4, FV) : E(u, 6.4, FV), len = FV - 6.4, atV = (v) => (u === F0 ? FV - v : v - 6.4);
      const top = (u === F0 ? [[len, 17.5], [atV(RIDGE_V), RIDGE + .3], [0, EAVE]] : [[len, EAVE], [atV(RIDGE_V), RIDGE + .3], [0, 17.5]]);
      k.wall('stone', ga, gc, 5.2, 17.5, [], { top });
      const s = u === F0 ? -1 : 1;
      k.bar('trim', [u, EAVE, FV], [u, RIDGE + .4, RIDGE_V], .55, .5); k.bar('trim', [u, RIDGE + .4, RIDGE_V], [u, 17.5, 6.4], .55, .5);
      for (const [v, y0, h] of [[FV + .1, 5.2, 16], [RIDGE_V, RIDGE - .2, 3.2]]) {
        if (h > 5) { k.lathe('trim', u, v, [[.62, y0], [.62, 17.6], [.8, 17.9], [.55, 18.2], [.55, 19.6]], near ? 8 : 4, { facet: true }); k.lathe('slate', u, v, [[.68, 19.6], [0, 23.2]], near ? 8 : 4, { facet: true }); }
        else pinnacle(u, v, y0, .32, h);
      }
      void s;
    }
    // steep slate roof with three staggered rows of dormers
    k.quad('slate', [F0, EAVE, FV - .3], [F1, EAVE, FV - .3], [F1, RIDGE, RIDGE_V], [F0, RIDGE, RIDGE_V], [0, .6, 1]);
    k.quad('slate', [F0, RIDGE, RIDGE_V], [F1, RIDGE, RIDGE_V], [F1, 17.5, 6.5], [F0, 17.5, 6.5], [0, .6, -1]);
    const vAt = (y) => FV - .3 - (y - EAVE) * (FV - .3 - RIDGE_V) / (RIDGE - EAVE);
    for (const [y, n] of [[17.1, 8], [19.3, 7], [21.4, 8]]) for (let i = 0; i < n; i++) {
      const u = F0 + 2 + (n === 8 ? i * (L - 4) / 7 : (i + .5) * (L - 4) / 7), w = .5, v = vAt(y) + .25, vb = vAt(y + 1), apex = y + 1.55;
      k.quad('trim', [u - w, y, v], [u + w, y, v], [u + w, y + .8, v], [u - w, y + .8, v], [0, 0, 1]);
      k.poly('trim', [[u - w, y + .8, v], [u + w, y + .8, v], [u, apex, v]], [0, 0, 1]);
      k.quad('door', [u - .26, y + .12, v + .1], [u + .26, y + .12, v + .1], [u + .26, y + .82, v + .1], [u - .26, y + .82, v + .1], [0, 0, 1]);
      for (const s of [-1, 1]) { k.poly('slate', [[u + s * w, y, v], [u + s * w, y + .8, v], [u + s * w, y + .8, vAt(y + .8)]], [s, 0, 0]); k.quad('slate', [u + s * w, y + .8, v], [u, apex, v], [u, apex, vAt(apex)], [u + s * w, y + .8, vAt(y + .8)], [s, 1, 0]); }
      if (near) k.bar('gold', [u, apex - .1, v - .1], [u, apex + .75, v - .1], .12);
      void vb;
    }
    // iron cresting on the ridge
    slab('door', F0, F1, RIDGE - .05, RIDGE + .25, RIDGE_V - .1, RIDGE_V + .1);
    if (near) for (let i = 0; i <= 40; i++) { const u = F0 + i * L / 40; k.spire(i % 4 ? 'door' : 'gold', rect(.22, .22, u, RIDGE_V), RIDGE + .25, RIDGE + (i % 4 ? .8 : 1.15)); }
    // the little balcony over the middle arcade
    slab('trim', 6.6, 9, 5.75, 6.05, FV + .3, FV + .9); slab('carved', 6.7, 8.9, 6.05, 6.9, FV + .75, FV + .88); slab('carved', 7.2, 8.4, 4.6, 5.2, FV, FV + .45);

    /* ---- the Renaissance wings ---- */
    const WH = 14;
    const bays = (len, step = 3.3) => { const n = Math.max(1, Math.floor(len / step)); return Array.from({ length: n }, (_, i) => (i + .5) * len / n); };
    const wing = (a, c, opt = {}) => {
      const len = Math.hypot(c[0] - a[0], c[1] - a[1]), list = [];
      for (const u of bays(len, opt.step)) for (const [y0, y1] of [[1.2, 3.8], [5.5, 8.6], [10, 12.6]]) list.push({ u, w: 1.7, y0, y1, depth: .3, mull: 1, bar: .08 });
      k.wall('stone', a, c, 0, WH, list, { side: 'trim' });
      if (near) k.surround('trim', a, c, list.filter((o) => o.y0 > 1.5), .24, .14, {});
      const dx = (c[0] - a[0]) / len, dz = (c[1] - a[1]) / len, nx = dz, nz = -dx, r = Math.atan2(dz, dx);
      k.within({ x: a[0], z: a[1], r }, () => {
        for (const [y, h, p] of [[4.4, .45, .28], [9.1, .45, .28], [13.3, .7, .45]]) k.block('trim', [len / 2, y + h / 2, -p / 2], [len, h, p], { skip: 's' });
        if (near) for (const u of bays(len, opt.step).map((u) => u - len / bays(len, opt.step).length / 2).concat([len - .2])) k.block('trim', [Math.max(.25, u), 9, -.11], [.4, 8.6, .22], { skip: 's' });
      });
      void nx; void nz;
    };
    wing(...S(12, -19, F0), { step: 3.6 }); wing(...W(-19, -29, 12)); wing(...N(-29, -19, -7)); wing(...E(-7, -29, -10)); wing(...N(-10, -7, 12));
    wing(...W(12, -29, -10)); wing(...N(-29, 12, 26.4)); wing(...E(26.4, -29, 12)); wing(...S(12, F1, 26.4), { step: 2.9 });
    k.wall('stone', ...W(F0, 12, BACK), 0, 5.2, []); k.wall('stone', ...E(F1, 12, BACK), 0, 5.2, []);
    // mansard roofs: a sloped skirt to a flat top
    const mansard = (u0, u1, v0, v1, y0, y1, inset) => { const lo = rng(u0, u1, v0, v1), hi = rng(u0 + inset, u1 - inset, v0 + inset, v1 - inset); k.loft('slate', lo, y0, hi, y1); k.flat('slate', hi, y1); };
    mansard(-19, -7, -29, 12, WH, 17.5, 1.8); mansard(17.5, 26.4, -10, 12, WH, 17.5, 1.8); mansard(12, 26.4, -29, -10, WH, 17.45, 1.8);
    // flat-topped range between the hall and the courtyard
    k.quad('slate', [-7, 17.5, 6.5], [F1, 17.5, 6.5], [F1, 17.5, -8.4], [-7, 17.5, -8.4], [0, 1, 0]);
    k.quad('slate', [-7, WH, -10], [12, WH, -10], [12, 17.5, -8.4], [-7, 17.5, -8.4], [0, .6, -1]);
    k.wall('stone', ...W(-7, -10, 6.5), WH, 17.5, []); k.wall('stone', ...E(F1, -10, 6.5), WH, 17.5, []);
    // end pavilions with tall hipped roofs, chimneys and dormers
    for (const [u0, u1, v0, v1] of [[-18.9, -8.6, -28.9, -19], [-18.9, -7.4, 1, 11.9], [15.2, 26.3, -28.9, -19], [17.6, 26.3, 1, 11.9]]) {
      const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2, lo = rng(u0, u1, v0, v1), hi = rng(cu - (u1 - u0) * .2, cu + (u1 - u0) * .2, cv - .3, cv + .3);
      k.loft('slate', lo, WH + .05, hi, 21.6); k.flat('slate', hi, 21.6);
      slab('door', cu - (u1 - u0) * .2, cu + (u1 - u0) * .2, 21.6, 21.95, cv - .15, cv + .15);
      for (const s of [-1, 1]) { slab('stone', cu + s * (u1 - u0) * .34 - .45, cu + s * (u1 - u0) * .34 + .45, 16, 22.6, cv - .6, cv + .6); slab('trim', cu + s * (u1 - u0) * .34 - .55, cu + s * (u1 - u0) * .34 + .55, 22.6, 22.9, cv - .7, cv + .7); }
      for (const [du, dv] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { // lucarne on each face
        const eu = du ? (du > 0 ? u1 : u0) - du * .55 : cu, ev = dv ? (dv > 0 ? v1 : v0) - dv * .55 : cv, w = du ? [.45, .9] : [.9, .45];
        slab('trim', eu - w[0], eu + w[0], 14.1, 15.9, ev - w[1], ev + w[1]);
        k.spire('slate', rect(w[0] * 2.3, w[1] * 2.3, eu, ev), 15.9, 17.4);
        const gu = eu + du * (w[0] + .22), gv = ev + dv * (w[1] + .22);
        if (du) k.quad('glass', [gu, 14.45, gv - .42], [gu, 14.45, gv + .42], [gu, 15.5, gv + .42], [gu, 15.5, gv - .42], [du, 0, 0]); else k.quad('glass', [gu - .42, 14.45, gv], [gu + .42, 14.45, gv], [gu + .42, 15.5, gv], [gu - .42, 15.5, gv], [0, 0, dv]);
      }
    }
    // the corner tourelle right of the hall
    k.lathe('stone', 19.2, 12.4, [[1.35, 0], [1.35, 17.5]], near ? 10 : 6, { facet: true });
    for (const y of [4.4, 9.1, 13.3, 17.2]) k.lathe('trim', 19.2, 12.4, [[1.35, y], [1.65, y + .1], [1.65, y + .4], [1.35, y + .5]], near ? 10 : 6, { facet: true, crisp: true });
    k.lathe('trim', 19.2, 12.4, [[1.05, 17.7], [1.05, 19.4], [1.3, 19.6], [1.05, 19.8]], near ? 8 : 6, { facet: true });
    k.lathe('slate', 19.2, 12.4, [[1.1, 19.8], [.5, 21.2], [.55, 21.6], [0, 22.4]], near ? 8 : 6);

    /* ---- the belfry ---- */
    const sq = (h) => rect(h * 2, h * 2, TU, TV);
    const faces = (h) => [S(TV + h, TU - h, TU + h), E(TU + h, TV - h, TV + h), N(TV - h, TU - h, TU + h), W(TU - h, TV - h, TV + h)];
    const turn = (fn) => [0, 1, 2, 3].forEach((i) => k.within({ x: TU, z: TV, r: i * Math.PI / 2 }, fn));
    // lower shaft with blind tracery
    for (const [a, c] of faces(3.9)) k.wall('stone', a, c, 17.4, 36.5, [{ u: 2.55, w: 1.1, y0: 24, y1: 28.2, arch: true, pointed: true, depth: .25, glass: 'carved' }, { u: 5.25, w: 1.1, y0: 24, y1: 28.2, arch: true, pointed: true, depth: .25, glass: 'carved' }, { u: 2.55, w: 1.1, y0: 30, y1: 34.6, arch: true, pointed: true, depth: .25, glass: 'carved' }, { u: 5.25, w: 1.1, y0: 30, y1: 34.6, arch: true, pointed: true, depth: .25, glass: 'carved' }]);
    for (const y of [29, 36]) k.band('trim', sq(3.9), y, y + .5, .3, { under: true });
    // bell stage: two tall lancets a face
    for (const [a, c] of faces(3.8)) {
      const l = [{ u: 2.45, w: 1.5, y0: 38.2, y1: 45.4, arch: 1.2, pointed: true, depth: .7, glass: 'door' }, { u: 5.15, w: 1.5, y0: 38.2, y1: 45.4, arch: 1.2, pointed: true, depth: .7, glass: 'door' }];
      k.wall('stone', a, c, 36.5, 48, l, { side: 'trim' });
    }
    turn(() => {
      for (const x of [-1.35, 1.35]) { if (near) for (let y = 39; y < 44; y += .75) k.block('carved', [x, y, -3.45], [1.45, .22, .22], { skip: '' }); k.bar('trim', [x - .95, 44.2, -3.92], [x, 46.4, -3.92], .22, .2); k.bar('trim', [x + .95, 44.2, -3.92], [x, 46.4, -3.92], .22, .2); }
      // corner buttresses, stepped, with pinnacles (one corner a turn)
      for (const [w, y0, y1] of [[1.5, 17.4, 29], [1.25, 29, 40], [1, 40, 48]]) k.block('stone', [-3.9, (y0 + y1) / 2, -3.9], [w, y1 - y0, w], { skip: 'b' });
      for (const [y, r] of [[29, .42], [40, .36]]) pinnacle(-4.45, -4.45, y - 1, r, 4);
      pinnacle(-3.9, -3.9, 48, .45, 4.6);
    });
    // first gallery
    k.band('trim', sq(4), 47.6, 48.4, .75, { under: true, lid: true });
    const rail = (h, y, hh, n) => turn(() => { for (let i = 0; i <= (near ? n : 2); i++) k.block('trim', [-h + i * 2 * h / (near ? n : 2), y + hh / 2, -h], [.2, hh, .2], { skip: 'b' }); k.block('trim', [0, y + hh + .12, -h], [2 * h + .25, .24, .3], { skip: '' }); });
    rail(4.6, 48.4, 1.05, 10);
    // clock stage
    for (const [a, c] of faces(3.1)) k.wall('stone', a, c, 48.4, 56, []);
    turn(() => {
      const y = 52, v = -3.1;
      const n = near ? 16 : 8, p = (r, t, z) => [r * Math.cos(t), y + r * Math.sin(t), z];
      k.poly('dial', Array.from({ length: n }, (_, i) => p(1.55, i / n * 6.2832, v - .14)), [0, 0, -1]);
      for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832; k.quad('gold', p(1.45, a, v - .26), p(1.85, a, v - .26), p(1.85, b, v - .26), p(1.45, b, v - .26), [0, 0, -1]); k.quad('gold', p(1.85, a, v), p(1.85, a, v - .26), p(1.85, b, v - .26), p(1.85, b, v), [Math.cos(a), Math.sin(a), 0]); }
      k.bar('door', [0, y, v - .3], [.05, y + 1.25, v - .3], .18, .06); k.bar('door', [0, y, v - .3], [.8, y + .35, v - .3], .22, .06);
      k.bar('trim', [-1.9, 53.6, v - .12], [0, 55.6, v - .12], .28, .24); k.bar('trim', [1.9, 53.6, v - .12], [0, 55.6, v - .12], .28, .24);
      k.block('stone', [-3.05, 52.2, -3.05], [1.1, 7.6, 1.1], { r: 0, skip: 'b' }); pinnacle(-3.05, -3.05, 56, .42, 4.8);
    });
    k.band('trim', sq(3.1), 55.6, 56.4, .7, { under: true, lid: true });
    rail(3.7, 56.4, .95, 8);
    // octagonal lantern
    const oct = (r) => circle(r / Math.cos(Math.PI / 8), 8, TU, TV, Math.PI / 8);
    const lights = (y0, y1, f) => (i, len) => [{ u: len / 2, w: len * f, y0, y1, arch: true, pointed: true, depth: .5, glass: 'door' }];
    k.walls('stone', oct(2.55), 56.4, 63.8, lights(57.3, 62.6, .52), { side: 'trim' });
    for (const [x, z] of circle(2.95, 8, TU, TV, Math.PI / 8)) { k.prism('trim', rect(.45, .45, x, z), 56.4, 61.5, { top: false }); pinnacle(x, z, 61.5, .3, 3); }
    k.band('trim', oct(2.55), 63.4, 64.2, .5, { under: true, lid: true });
    for (const [x, z] of circle(3.1, 16, TU, TV)) if (near) k.prism('trim', rect(.18, .18, x, z), 64.2, 65.1);
    k.walls('stone', oct(1.9), 64.2, 67.2, lights(64.6, 66.6, .45), { side: 'trim' });
    k.band('trim', oct(1.9), 66.9, 67.5, .4, { under: true, lid: true });
    // the open stone crown and its lion
    for (const [x, z] of circle(2.1, 8, 0, 0, Math.PI / 8)) {
      const at = (s, y) => [TU + x * s, y, TV + z * s];
      k.tube('carved', [at(1, 67.5), at(1.08, 68.4), at(.8, 69.4), at(.38, 70.2), at(.1, 70.5)], .27, near ? 5 : 4);
      pinnacle(TU + x, TV + z, 67.5, .22, 2.1);
    }
    k.lathe('carved', TU, TV, [[.95, 67.5], [.75, 69.3], [.35, 70.4], [.55, 70.8], [.3, 71.3], [.22, 72.6], [.5, 72.9], [.18, 73.2]], near ? 8 : 6);
    // the golden lion holding its sun vane
    k.within({ x: TU, z: TV, r: 0 }, () => {
      k.block('gold', [0, 73.75, 0], [.95, 1.25, 1.05], { skip: '' }); k.block('gold', [0, 74.75, .2], [1.05, 1, 1], { skip: '' }); k.block('gold', [-.2, 73.35, .3], [.2, .5, .25]); k.block('gold', [.2, 73.35, .3], [.2, .5, .25]);
      k.bar('gold', [0, 73.3, -.25], [0, 74.6, -.75], .16); k.bar('gold', [.35, 73.4, .35], [.35, 76.7, .35], .11, .11, { caps: true }); k.bar('gold', [-.4, 76.2, .35], [1.2, 76.2, .35], .6, .1, { caps: true }); k.spire('gold', rect(.3, .3, .35, .35), 76.6, 77);
    });
  });
  return k.finish();
}
