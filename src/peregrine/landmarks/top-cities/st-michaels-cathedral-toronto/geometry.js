// St. Michael's Cathedral, Toronto: buff brick nave under one steep slate roof with gabled dormers, and a west tower with a tall spire.
import { masonry, rect, rose } from './st-michaels-cathedral-toronto-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Set-out frame: X along the nave from the west front to the east window, axis on z = 0. */
const W = 13.1, X0 = -22.5, X1 = 34.6, EAVE = 13.9, RIDGE = 23.4, EDGE = 13.35, SLOPE = (RIDGE - EAVE) / EDGE;
const roofY = (z) => RIDGE - Math.abs(z) * SLOPE;
const WINDOWS = [-19.4, -13.1, -6.9, -0.9, 12.2, 18.2, 24.4, 30.7], BUTTRESSES = [-16.3, -10, -3.9, 15.1, 21.4, 27.8], PORCH = 5.65;
const TOWER = { x: -19.75, h: 4.25, b: 3.9 }, FRONT = -24, PARAPET = 42.2;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { pattern: 'slate', wood: 'glass', louvre: 'glass', bronze: 'slate' } }), { near } = k;
  const light = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: w * .95, pointed: true, depth: .5, mull: 0, bar: .06, ...o });
  const wall = (a, c, y0, y1, list = [], o = {}, trim = .22) => { k.wall('brick', a, c, y0, y1, list, o); if (near) for (const q of list) if (q.pointed) hood(a, c, q, trim); };
  // Dressed stone round a pointed opening: sill, jambs and two raking arcs.
  function hood(a, c, o, w) {
    const r = Math.atan2(c[1] - a[1], c[0] - a[0]), rise = o.arch, sp = o.y1 - rise, h = o.w / 2, d = -.12;
    k.within({ x: a[0], z: a[1], r }, () => {
      if (o.y0 > .5) k.block('trim', [o.u, o.y0 - w / 2, d], [o.w + 3 * w, w, -2 * d], { skip: 's' });
      for (const s of [-1, 1]) { k.block('trim', [o.u + s * (h + w / 2), (Math.max(o.y0, .02) + sp) / 2, d / 2], [w, sp - o.y0, -d], { skip: 'sb' }); const P = (t, e) => { const q = Math.sin(t * Math.PI / 2 * .92) / Math.sin(Math.PI / 2 * .92); return [o.u + s * (h * (1 - t * t * .15 - t * .85) + e * (1 - t * .55)), sp + rise * q + e * t * 1.1, d]; }; for (let i = 0; i < 4; i++) { const A = P(i / 4, 0), B = P((i + 1) / 4, 0), C = P((i + 1) / 4, w), D = P(i / 4, w); k.quad('trim', A, B, C, D, [0, 0, -1]); k.quad('trim', D, C, [C[0], C[1], 0], [D[0], D[1], 0], [s, .7, 0]); } }
    });
  }
  const pinnacle = (x, z, y0, y1, y2, r, o = {}) => {
    k.block('brick', [x, (y0 + y1) / 2, z], [2 * r, y1 - y0, 2 * r], { skip: 'bt' }); if (near || o.keep) k.band('trim', rect(2 * r, 2 * r, x, z), y1 - .25, y1, .12, { lid: true }); k.spire('trim', rect(2 * r, 2 * r, x, z), y1, y2);
    if (near) { k.block('trim', [x, y2 - .1, z], [.34, .3, .34], { skip: '' }); for (const t of [.35, .68]) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) k.block('trim', [x + a * r * (1 - t), y1 + (y2 - y1) * t, z + b * r * (1 - t)], [.2, .22, .2], { skip: 'b' }); }
  };
  // Raking coping on a wall that slopes from (za, ya) to (zb, yb) in the plane x.
  const coping = (x, za, ya, zb, yb, out) => { const P = (z, y, d, e) => [x + d, y + e, z], m = [out, 0, 0]; k.quad('trim', P(za, ya, out * .18, .22), P(zb, yb, out * .18, .22), P(zb, yb, out * .18, -.4), P(za, ya, out * .18, -.4), m); k.quad('trim', P(za, ya, out * .18, .22), P(zb, yb, out * .18, .22), P(zb, yb, -out * .55, .22), P(za, ya, -out * .55, .22), [0, 1, 0]); k.quad('trim', P(za, ya, -out * .55, .22), P(zb, yb, -out * .55, .22), P(zb, yb, -out * .55, -1.4), P(za, ya, -out * .55, -1.4), [-out, 0, 0]); if (near) k.quad('trim', P(za, ya, out * .18, -.4), P(zb, yb, out * .18, -.4), P(zb, yb, 0, -.4), P(za, ya, 0, -.4), [0, -1, 0]); };

  k.within({ x: -5.11, z: -8.38, r: -16.1 * Math.PI / 180 }, () => {
    // ---- The two long sides, each drawn facing local -Z.
    for (const s of [-1, 1]) k.within({ r: s > 0 ? Math.PI : 0 }, () => {
      const X = (x) => (s > 0 ? -x : x), span = (p, q) => (s > 0 ? [-q, -p] : [p, q]), OUT = s > 0 ? 16.8 : 17.7, H = 3.55;
      for (const [p, q] of [[X0, PORCH - H], [PORCH + H, X1]]) {
        const [a, c] = span(p, q), list = WINDOWS.filter((x) => x > p && x < q).map((x) => light(X(x) - a, 2.6, 2.7, 11.4, { mull: 2, arch: 2.7 }));
        wall([a, -W], [c, -W], 0, EAVE, list); k.block('trim', [(a + c) / 2, EAVE - .15, -W - .2], [c - a, .4, .4], { skip: 's' });
        if (near) { const n = Math.round((c - a) / .8); for (let i = 0; i < n; i++) k.block('trim', [a + (i + .5) * (c - a) / n, EAVE - .85, -W - .12], [.36, 1, .24], { skip: 's' }); k.block('trim', [(a + c) / 2, 1.5, -W - .1], [c - a, .3, .2], { skip: 's' }); }
      }
      for (const x of BUTTRESSES) { k.block('brick', [X(x), 4.2, -W - .6], [1, 8.4, 1.2], { skip: 'sb' }); k.quad('trim', [X(x) - .5, 8.4, -W - 1.2], [X(x) + .5, 8.4, -W - 1.2], [X(x) + .5, 9.1, -W - .7], [X(x) - .5, 9.1, -W - .7], [0, 1, -1]); k.block('brick', [X(x), 11.6, -W - .35], [.85, 6.4, .7], { skip: 'sb', cap: 'trim' }); pinnacle(X(x), -W - .3, 14.8, 16.3, 18.4, .35); }
      // Main slope with its bands and crosses of light slate.
      const [r0, r1] = span(X0 + .3, X1); k.quad('slate', [r0, EAVE, -EDGE], [r1, EAVE, -EDGE], [r1, RIDGE, 0], [r0, RIDGE, 0], [0, 1, -1]);
      const on = (x, z, d = .1) => [x, roofY(z) + d, -z];
      const [b0, b1] = span(-15, X1 - .7); if (near) { for (const [z, w] of [[.5, .3], [4.7, .35], [12.6, .5]]) k.quad('pattern', on(b0, z + w), on(b1, z + w), on(b1, z), on(b0, z), [0, 1, -1]); for (let i = 0; i < 16; i++) { const x = X(-12 + i * 3), z = 2.5, q = i % 2 ? .55 : .85; k.quad('pattern', on(x - q, z), on(x, z + q), on(x + q, z), on(x, z - q), [0, 1, -1]); } }
      // Dormers: a gabled tracery light over every bay, the middle one larger.
      for (const x of [...WINDOWS, PORCH]) k.within({ x: X(x) }, () => {
        const big = x === PORCH ? .8 : 0, z = 9.6, w = 1.45 + big / 4, e = 17.9 + big, p = 19.7 + big, foot = roofY(z) - .1, ze = (RIDGE - e) / SLOPE, zp = (RIDGE - p) / SLOPE;
        k.wall('trim', [-w, -z], [w, -z], foot, e, [{ u: w, w: 1.7, y0: foot + .4, y1: p - .7, arch: 1.6, pointed: true, depth: .25, mull: 1, bar: .06 }], { top: [[2 * w, e], [w, p + .8], [0, e]] });
        for (const t of [-1, 1]) { k.poly('slate', [[t * w, foot, -z], [t * w, e, -z], [t * w, e, -ze]], [t, 0, 0]); k.quad('slate', [t * (w + .1), e, -z], [0, p, -z], [0, p, -zp], [t * (w + .1), e, -ze], [t, 1, 0]); if (near) pinnacle(t * (w + .1), -z - .05, foot, e + 1.1, e + 2.2, .16); }
        for (const t of [-1, 1]) k.quad('trim', [t * (w + .2), e - .05, -z - .1], [0, p + 1, -z - .1], [0, p + 1, -z + .45], [t * (w + .2), e - .05, -z + .45], [t, 1, 0]);
        k.poly('trim', [[-w, e, -z + .02], [w, e, -z + .02], [0, p + .8, -z + .02]], [0, 0, 1]);
      });
      // Gabled porch with a rose window over its door.
      k.within({ x: X(PORCH) }, () => {
        const a = [-H, -OUT], c = [H, -OUT], ring = rose(k, { wall: 'brick', ring: 'trim', spoke: 'trim' }, a, c, H, 10.2, 1.75, { n: 10, w: .4 });
        wall(a, c, 0, 13.4, [{ ...light(H, 2.5, 0, 5.8, { arch: 2.1, depth: .8, glass: 'wood' }) }, ring], { top: [[2 * H, 13.4], [H, 18.4], [0, 13.4]] }, .4);
        k.wall('brick', c, [H, -W], 0, 13.4); k.wall('brick', [-H, -W], a, 0, 13.4);
        for (const t of [-1, 1]) { k.quad('slate', [t * (H + .15), 13.4, -OUT + .3], [0, 17.5, -OUT + .3], [0, 17.5, -(RIDGE - 17.5) / SLOPE], [t * (H + .15), 13.4, -W], [t, 1, 0]); k.quad('trim', [t * H, 13.6, -OUT - .18], [0, 18.65, -OUT - .18], [0, 18, -OUT - .18], [t * H, 12.95, -OUT - .18], [0, 0, -1]); k.quad('trim', [t * H, 13.6, -OUT - .18], [0, 18.65, -OUT - .18], [0, 18.65, -OUT + .4], [t * H, 13.6, -OUT + .4], [t, 1, 0]); k.quad('brick', [t * H, 13.6, -OUT + .4], [0, 18.65, -OUT + .4], [0, 17.3, -OUT + .4], [t * H, 13.2, -OUT + .4], [0, 0, 1]); k.block('brick', [t * (H + .2), 4.6, -OUT - .2], [1.1, 9.2, 1], { skip: 'b', cap: 'trim' }); pinnacle(t * (H + .1), -OUT - .1, 9.2, 15.4, 18.2, .42); }
        if (near) { k.block('trim', [0, 7.4, -OUT - .12], [5.8, .3, .24], { skip: 's' }); k.block('trim', [0, 14.4, -OUT - .2], [.55, 2, .4], { skip: 's' }); k.block('trim', [0, 19.3, -OUT], [.18, 1.4, .18]); k.block('trim', [0, 19.5, -OUT], [.8, .18, .18], { skip: '' }); }
      });
      // Corner turrets of the west and east fronts.
      for (const x of [X0, X1]) { k.block('brick', [X(x), 7.9, -W], [1.3, 15.8, 1.3], { skip: 'bt' }); pinnacle(X(x), -W, 15.8, 17.4, 21, .5, { keep: true }); }
    });

    // ---- West front: raking aisles, narrow bays with two lancets, statues on the buttresses.
    for (const s of [-1, 1]) {
      const top = (z) => 15.1 + (W - Math.abs(z)) * .76, H = 7.25;
      const seg = s < 0 ? [[X0, -H], [X0, -W]] : [[X0, W], [X0, H]], L = W - H; // west faces head north
      wall(...seg, 0, 15, [light(L / 2, 1.9, 6.6, 11.8, { mull: 1 }), light(L / 2, 1.9, 0, 4.7, { glass: 'wood', mull: 0 })], { top: s < 0 ? [[L, top(W)], [0, top(H)]] : [[L, top(H)], [0, top(W)]] }); coping(X0, s * W, top(W), s * H, top(H), -1);
      if (near) for (let i = 0; i < 7; i++) { const z = H + (i + .5) * L / 7; k.block('trim', [X0 - .1, top(z) - 1, s * z], [.2, .9, .34], { skip: 'e' }); }
      const T = TOWER.h, a = s < 0 ? [FRONT, -T] : [FRONT, H], c = s < 0 ? [FRONT, -H] : [FRONT, T], M = H - T;
      wall(a, c, 0, 20.6, [light(M / 2, 1.2, 7.8, 12.2), light(M / 2, 1.2, 14.4, 18.2)], { top: [[M, 20.6], [M / 2, 22.6], [0, 20.6]] }); k.wall('brick', s < 0 ? [FRONT, -H] : [-21.6, H], s < 0 ? [-21.6, -H] : [FRONT, H], 0, 20.6); k.wall('brick', s < 0 ? [-21.6, -H] : [-21.6, T], s < 0 ? [-21.6, -T] : [-21.6, H], 15, 20.6, [], { top: [[M, 20.6], [M / 2, 22.6], [0, 20.6]] });
      for (const t of [T, H]) k.quad('trim', [FRONT, 20.6, s * t], [-21.6, 20.6, s * t], [-21.6, 22.6, s * (T + M / 2)], [FRONT, 22.6, s * (T + M / 2)], [0, 1, (t === T ? -1 : 1) * s]);
      for (const [z, top2] of [[H - .05, 1], [T - .15, 0]]) { const Z = s * z; k.block('brick', [FRONT - .5, 6.7, Z], [1, 13.4, 1.15], { skip: 'eb' }); k.block('trim', [FRONT - .5, 13.55, Z], [1.15, .3, 1.35], { skip: 'e' }); k.block('brick', [FRONT - .25, 15.4, Z], [.5, 3.4, 1.15], { skip: 'eb' }); for (const e of [-1, 1]) k.quad('trim', [FRONT - 1, 16.6, Z + e * .62], [FRONT - 1, 18, Z], [FRONT, 18, Z], [FRONT, 16.6, Z + e * .62], [0, 1, e]); k.poly('trim', [[FRONT - 1, 16.6, Z - .62], [FRONT - 1, 16.6, Z + .62], [FRONT - 1, 18, Z]], [-1, 0, 0]); if (near) { k.lathe('trim', FRONT - .72, Z, [[.24, 13.7], [.2, 14.6], [.26, 15.2], [.1, 15.4], [.13, 15.65], [0, 15.85]], 6); for (const e of [-1, 1]) k.block('trim', [FRONT - .86, 15.15, Z + e * .5], [.14, 2.9, .14]); } if (top2) pinnacle(FRONT + .45, Z, 16, 23.4, 26.6, .5, { keep: true }); }
    }

    // ---- Tower: portal, great west window, blind arcade, belfry with three gabled louvres on every face.
    const { x: tx, h, b } = TOWER; k.within({ x: tx }, () => {
      const L = 2 * h, a = [-h, h], c = [-h, -h], door = { u: h, w: 4.4, y0: 0, y1: 7.5, arch: 3.6, pointed: true, depth: 2.4, glass: null };
      wall(a, c, 0, 26.6, [door, light(h, 4.9, 9.4, 18.6, { arch: 4, mull: 5, depth: .9, bar: .08 }), light(h, 1.1, 22.8, 25.4)], {}, .45);
      k.wall('brick', [-h + 2.4, h], [-h + 2.4, -h], 0, 7.8, [{ u: h - 1, w: 1.5, y0: 0, y1: 4, depth: .2, glass: 'wood' }, { u: h + 1, w: 1.5, y0: 0, y1: 4, depth: .2, glass: 'wood' }]);
      if (near) for (let i = 1; i < 4; i++) for (const s of [-1, 1]) k.block('trim', [-h + i * .6, 2, s * (2.2 - .09)], [.2, 3.9, .18], { skip: 'b' });
      if (near) for (const s of [-1, 1]) { const x = -h - .2; k.quad('trim', [x, 16.3, s * 3.3], [x, 21.9, 0], [x, 21.4, 0], [x, 15.8, s * 3.3], [-1, 0, 0]); k.quad('trim', [x, 16.3, s * 3.3], [x, 21.9, 0], [-h, 21.9, 0], [-h, 16.3, s * 3.3], [0, 1, s]); }
      k.wall('brick', [-h, -h], [h, -h], 14, 26.6, [light(h, 1.1, 22.8, 25.4)]); k.wall('brick', [h, -h], [h, h], 18, 26.6); k.wall('brick', [h, h], [-h, h], 14, 26.6, [light(h, 1.1, 22.8, 25.4)]);
      k.band('trim', rect(L, L), 8.6, 9, .15); k.band('trim', rect(L, L), 26.2, 26.6, .3, { lid: true, under: true });
      for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => {
        const list = [-2, 0, 2].map((d) => light(b + d, 1.35, 30.6, 37, { arch: 1.7, glass: 'louvre', depth: .6, mull: 1 })); wall([-b, -b], [b, -b], 26.6, 41, list, {}, .16);
        for (const e of [-1, 1]) { k.block('brick', [e * (h - .5), 23, -h - .3], [1.1, 7.2, .6], { skip: 'sb', cap: 'trim' }); k.block('brick', [e * (b - .25), 33.6, -b - .3], [.9, 14, .6], { skip: 'sb', cap: 'trim' }); }
        if (!near) return;
        for (const d of [-2, 0, 2]) for (const e of [-1, 1]) { const z = -b - .2, y = 36.5; k.quad('trim', [d + e * .95, y, z], [d, y + 2.5, z], [d, y + 2.1, z], [d + e * .95, y - .4, z], [0, 0, -1]); k.quad('trim', [d + e * .95, y, z], [d, y + 2.5, z], [d, y + 2.5, -b], [d + e * .95, y, -b], [e, 1, 0]); }
        for (let i = 0; i < 9; i++) k.wall('trim', [-3 + i * .67, -b - .12], [-3 + (i + 1) * .67, -b - .12], 27.2, 29.6, [{ u: .335, w: .4, y0: 27.6, y1: 29.2, arch: .4, pointed: true, depth: .1, glass: 'brick', steps: 4 }]); k.block('trim', [0, 29.75, -b - .15], [6.2, .3, .3], { skip: 's' });
        for (let i = 0; i < 8; i++) k.block('trim', [-2.6 + i * .743, 40, -b - .12], [.3, 1, .24], { skip: 's' }); for (let i = 0; i < 6; i++) k.block('trim', [-2.6 + i * 1.04, 42.45, -b - .15], [.55, .5, .3], { skip: 'b' });
      });
      k.band('trim', rect(2 * b, 2 * b), 40.6, 41, .5, { under: true, lid: true }); k.walls('trim', rect(2 * b + .6, 2 * b + .6), 41, PARAPET); k.flat('trim', rect(2 * b + .6, 2 * b + .6), PARAPET);
      // Spire between eight pinnacles; crockets climb its ribs.
      const A = 77.2, R = 3.15; k.lathe('slate', 0, 0, [[R, PARAPET], [.1, A]], 8, { from: Math.PI / 8, facet: true, crisp: true });
      if (near) for (let q = 0; q < 8; q++) { const t = Math.PI / 8 + q * Math.PI / 4; for (let i = 1; i < 16; i++) { const y = PARAPET + i * 2.1, r = R * (1 - i * 2.1 / 35); k.block('slate', [Math.cos(t) * (r + .08), y, Math.sin(t) * (r + .08)], [.32, .42, .32], { r: t, skip: 'bw' }); } }
      for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => {
        pinnacle(b - .1, -b + .1, PARAPET, 46.2, 50.6, .5, { keep: true });
        // A canopied gable at the foot of each cardinal face and a lucarne higher up.
        const z = -3.3; k.wall('trim', [-.8, z], [.8, z], PARAPET, 45.4, [{ u: .8, w: .8, y0: PARAPET + .5, y1: 45, arch: .7, pointed: true, depth: .3, glass: 'slate' }], { top: [[1.6, 45.4], [.8, 47.6], [0, 45.4]] }); for (const e of [-1, 1]) { k.quad('trim', [e * .8, PARAPET, z], [e * .8, 45.4, z], [e * .8, 45.4, -2.4], [e * .8, PARAPET, -2.6], [e, 0, 0]); k.quad('slate', [e * .8, 45.4, z], [0, 47.6, z], [0, 47.6, -2], [e * .8, 45.4, -2], [e, 1, 0]); }
        if (near) { k.poly('slate', [[-.45, 52, -2.35], [.45, 52, -2.35], [.45, 54, -2.35], [0, 55.6, -2.35], [-.45, 54, -2.35]], [0, 0, -1]); for (const e of [-1, 1]) { k.quad('slate', [e * .45, 52, -2.35], [e * .45, 54, -2.35], [e * .45, 54, -1.6], [e * .45, 52, -1.6], [e, 0, 0]); k.quad('slate', [e * .45, 54, -2.35], [0, 55.6, -2.35], [0, 55.6, -1.5], [e * .45, 54, -1.5], [e, 1, 0]); } k.poly('louvre', [[-.25, 52.3, -2.46], [.25, 52.3, -2.46], [.25, 53.9, -2.46], [0, 54.6, -2.46], [-.25, 53.9, -2.46]], [0, 0, -1]); }
      });
      k.block('bronze', [0, 78.1, 0], [.16, 2.3, .16], { skip: 'b' }); k.block('bronze', [0, 78.3, 0], [.16, .18, 1.3], { skip: '' });
    });

    // ---- East end: raking aisles and a gable with one tall window and a round light.
    const Z = 6.6, XE = 35.9, eastTop = (z) => 15.1 + (W - Math.abs(z)) * .76; for (const s of [-1, 1]) {
      const seg = s < 0 ? [[X1, -W], [X1, -Z]] : [[X1, Z], [X1, W]], L = W - Z; wall(...seg, 0, 15, [light(L / 2, 1.7, 6.5, 12)], { top: s < 0 ? [[L, eastTop(Z)], [0, eastTop(W)]] : [[L, eastTop(W)], [0, eastTop(Z)]] }); coping(X1, s * W, eastTop(W), s * Z, eastTop(Z), 1);
      k.wall('brick', s < 0 ? [X1 - .6, -Z] : [XE, Z], s < 0 ? [XE, -Z] : [X1 - .6, Z], 0, 20.1); k.block('brick', [XE - .1, 9, s * Z], [1.5, 18, 1.2], { skip: 'b', cap: 'trim' }); pinnacle(XE - .4, s * Z, 18, 22.4, 25.4, .45, { keep: true }); coping(XE, s * Z, 20.1, 0, 25, 1);
      if (near) for (let i = 0; i < 7; i++) { const z = (i + .7) * Z / 7.6; k.block('trim', [XE + .1, 23.9 - z * 4.9 / Z, s * z], [.2, 1, .36], { skip: 'w' }); }
      k.quad('slate', [X1 - .1, 20.2 - .7, s * Z], [XE - .5, 20.2 - .7, s * Z], [XE - .5, 24, 0], [X1 - .1, 24, 0], [0, 1, s]);
    }
    const a = [XE, -Z], c = [XE, Z], eye = rose(k, { wall: 'brick', ring: 'trim', spoke: 'trim' }, a, c, Z, 21.3, .8, { n: 4, w: .25, depth: .4 }); wall(a, c, 0, 20.1, [light(Z, 5.4, 7.6, 18.6, { arch: 4.6, mull: 4, depth: .8 }), eye], { top: [[2 * Z, 20.1], [Z, 25], [0, 20.1]] }, .4);
    k.block('trim', [XE - .2, 26.2, 0], [.55, 2.2, .55]); if (near) { k.block('trim', [XE - .2, 27.9, 0], [.18, 1.4, .18]); k.block('trim', [XE - .2, 28.1, 0], [.18, .18, .8], { skip: '' }); }
  });
  return k.finish();
}
