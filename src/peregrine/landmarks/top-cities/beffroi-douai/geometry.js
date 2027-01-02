import { masonry, rect, circle, outward, offset } from './beffroi-douai-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out along the street front: X runs east along it, -Z faces the Rue de la Mairie, +Z the main courtyard.
export const FRAME = { x: 0, z: 7, r: 14.5 * Math.PI / 180 };
const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { shutter: 'stone', dial: 'cream', dark: 'slate' } }), { near } = k, G = -.8;
  const even = (L, pitch, fn) => { const n = Math.max(1, Math.round(L / pitch)), b = L / n; return Array.from({ length: n }, (_, i) => fn((i + .5) * b, b, i)).flat(); };
  // Work on one wall as if it faced -Z: u runs from the viewer's right corner a towards c.
  const on = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(len(a, c)));
  const pin = (mat, x, z, y, h, w = .5) => { k.block(mat, [x, y + h * .2, z], [w, h * .4, w], { skip: 'b' }); k.spire(mat, rect(w * 1.25, w * 1.25, x, z), y + h * .4, y + h); };
  const tri = (mat, x, y, w, h, z, dz) => { k.poly(mat, [[x - w / 2, y, z], [x + w / 2, y, z], [x, y + h, z]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('slate', [x + s * w / 2, y, z], [x, y + h, z], [x, y + h, z + dz], [x + s * w / 2, y, z + dz], [s * h, w / 2, 0]); };
  // Stone dormer with a gable and a finial, standing on the eaves.
  const dormer = (mat, x, y, w, h, deep, z = 0) => { k.wall(mat, [x - w / 2, z], [x + w / 2, z], y, y + h, [{ u: w / 2, w: w * .56, y0: y + .35, y1: y + h - .1, glass: 'glass', depth: .22 }]); for (const s of [-1, 1]) k.quad(mat, [x + s * w / 2, y, z], [x + s * w / 2, y + h, z], [x + s * w / 2, y + h, z + deep], [x + s * w / 2, y, z + deep], [s, 0, 0]); tri(mat, x, y + h, w * 1.1, w * .85, z - .06, deep); if (near) pin(mat, x, z + .2, y + h + w * .75, 1.1, .22); };
  k.within(FRAME, () => {
    // Two halls on the street, one each side of the tower: tall traceried windows, an openwork parapet, slate roofs.
    const hall = (x0, x1, eF, ridge, eB) => {
      const zF = -4.2, zB = 15.9, zr = 5.2;
      const lancets = even(x1 - x0, 3.95, (u, b) => [{ u, w: near ? 2.5 : 2.7, y0: 5.4, y1: 11.9, arch: near ? 1.9 : 2, pointed: true, steps: near ? 8 : 2, glass: 'glass', depth: .5 }, { u, w: near ? 1.5 : 1.8, y0: 1.3, y1: 3.4, glass: 'glass', depth: .35 }]);
      k.wall('stone', [x0, zF], [x1, zF], G, eF, lancets);
      on([x0, zF], [x1, zF], (L) => {
        k.block('stone', [L / 2, 4.65, -.12], [L, .4, .24], { skip: 's' }); k.block('stone', [L / 2, 13.1, -.2], [L, .45, .4], { skip: 's' });
        k.block('stone', [L / 2, eF + .1, .1], [L, .3, .7], { skip: '' });
        const n = Math.round(L / 3.95), b = L / n;
        if (near) for (let i = 0; i < n; i++) {
          const u = (i + .5) * b; k.block('stone', [u, 8.1, .33], [.16, 5.4, .16], { skip: 'sbt' }); k.block('stone', [u, 8.6, .33], [2.5, .16, .16], { skip: 's' });
          for (const s of [-1, 1]) { k.bar('stone', [u + s * 1.5, 10.1, -.1], [u + s * .95, 11.5, -.1], .3, .3); k.bar('stone', [u + s * .95, 11.5, -.1], [u, 12.9, -.1], .3, .3); } pin('stone', u, -.12, 12.6, 1.5, .26);
        }
        for (let i = 0; i <= n; i++) if (near || i % 2 === 0) { const u = Math.min(L - .35, Math.max(.35, i * b)); k.block('stone', [u, 8.6, -.3], [.6, 9, .6], { skip: 'sb' }); pin('stone', u, -.28, 13.1, 3.9, .55); }
        // Parapet: posts under a rail with small cresting.
        if (near) { for (let u = .8; u < L - .4; u += .8) k.block('stone', [u, eF + .8, .1], [.26, 1.1, .2], { skip: 'bt' }); for (let u = 1.6; u < L - 1; u += 1.6) k.spire('stone', rect(.34, .34, u, .1), eF + 1.55, eF + 2.2); }
        k.block('stone', [L / 2, near ? eF + 1.45 : eF + .85, .1], [L, near ? .24 : 1.4, .3], { skip: '' });
      });
      // Roof over the hall, steeper to the street.
      const A = [x0, eF + .2, zF + .5], B = [x1, eF + .2, zF + .5], R0 = [x0, ridge, zr], R1 = [x1, ridge, zr], C = [x1, eB, zB + .35], E = [x0, eB, zB + .35];
      k.quad('slate', A, B, R1, R0, [0, 1, -.5]); k.quad('slate', R0, R1, C, E, [0, 1, .5]); k.bar('slate', [x0, ridge + .05, zr], [x1, ridge + .05, zr], .4, .35);
    };
    hall(-39.5, -6.6, 14.6, 20.2, 12.9); hall(2.5, 31.4, 14.6, 20, 12.9);
    // Closed ends: a stone gable to the west with a stepped, crocketed top, a plain one to the east.
    k.wall('stone', [-39.5, 15.9], [-39.5, -4.2], G, 14.6, [], { top: [[20.1, 14.8], [19.4, 14.8], [19.4, 16.4], [10.7, 22.2], [2, 14.6], [0, 13]] });
    k.wall('stone', [-39.05, -4.2], [-39.05, 15.9], 13, 14.6, [], { top: [[20.1, 13], [18.1, 14.6], [9.4, 22.2], [.7, 16.4], [.7, 14.8], [0, 14.8]] });
    for (const [a, b] of [[[14.8, -3.5], [14.8, -4.2]], [[16.4, -3.5], [14.8, -3.5]], [[22.2, 5.2], [16.4, -3.5]], [[14.6, 13.9], [22.2, 5.2]], [[13, 15.9], [14.6, 13.9]]]) k.quad('stone', [-39.5, a[0], a[1]], [-39.05, a[0], a[1]], [-39.05, b[0], b[1]], [-39.5, b[0], b[1]], [0, 1, 0]);
    if (near) { for (let i = 0; i < 6; i++) k.spire('stone', rect(.5, .5, -39.28, -2.6 + i * 1.35), 16.9 + i * .9, 18.1 + i * .9); } pin('stone', -39.28, 5.2, 21.6, 2.2, .6);
    k.wall('brick', [31.4, -4.2], [31.4, 15.9], G, 13, [], { top: [[20.1, 13], [19.6, 13.1], [9.4, 20], [.5, 14.7], [0, 14.7]] });

    // Courtyard front of the halls: brick with cream stone frames, pilasters and gabled dormers.
    const court = (a, c, eaves, pitch, dormers = true) => {
      k.wall('brick', a, c, G, eaves - 1.1, even(len(a, c), pitch, (u) => [{ u, w: near ? 1.9 : 2.1, y0: .7, y1: 3, arch: .5, steps: 4, glass: 'glass', side: 'cream', depth: .35 }, { u, w: near ? 1.9 : 2.1, y0: 5, y1: 8.8, arch: .45, steps: 4, glass: 'glass', side: 'cream', depth: .35 }]));
      on(a, c, (L) => {
        k.block('cream', [L / 2, eaves - .55, -.12], [L, 1.1, .5], { skip: '' }); k.block('cream', [L / 2, 4, -.12], [L, .5, .24], { skip: 's' }); k.block('cream', [L / 2, -.1, -.14], [L, 1.2, .28], { skip: 's' });
        const n = Math.max(1, Math.round(L / pitch)), b = L / n;
        for (let i = 0; i < n; i++) {
          const u = (i + .5) * b; if (near) { for (const s of [-1, 1]) { k.block('cream', [u + s * 1.15, 6.7, -.1], [.38, 4.6, .2], { skip: 's' }); k.block('cream', [u + s * 1.15, 1.9, -.1], [.38, 3.2, .2], { skip: 's' }); } k.block('cream', [u, 9.1, -.12], [2.8, .5, .24], { skip: 's' }); k.spire('cream', rect(.7, .3, u, -.15), 9.3, 10.6); }
          if (dormers && (near || i % 2 === 0)) dormer('cream', u, eaves, 1.7, 1.75, 3.4, .1);
        }
        for (let i = 0; i <= n; i++) { const u = Math.min(L - .3, Math.max(.3, i * b)); if (near) { k.block('cream', [u, 5.6, -.2], [.5, 12.4, .4], { skip: 'sb' }); if (dormers) pin('cream', u, -.1, eaves - .1, 2.6, .42); } }
      });
    };
    court([-9, 15.9], [-31.3, 15.9], 12.9, 5.6); court([31.4, 15.9], [2.4, 15.9], 12.9, 5.3);
    // West wing down the courtyard and its rounded far end; low east wing.
    const W = [[-39.5, 15.9], [-31.3, 15.9], [-30.9, 37.3], [-28.9, 39.6], [-28, 46.8], [-37.9, 47.6], [-47.4, 45.1], [-46.5, 33.4], [-41.3, 33.9]];
    const wr = outward(W); wr.forEach((p, i) => { const q = wr[(i + 1) % wr.length]; if (Math.abs(p[1] - 15.9) < .01 && Math.abs(q[1] - 15.9) < .01) return; const L = len(p, q); if (p[0] > -32 && q[0] > -32 && L > 15) return court(p, q, 12.9, 5.4); k.wall('brick', p, q, G, 12.9, L > 5 ? even(L, 4, (u) => [[.9, 3.2], [5.2, 8.4], [9.6, 11.6]].map(([a, b]) => ({ u, w: near ? 1.5 : 1.8, y0: a, y1: b, glass: 'glass', depth: .3 }))) : []); });
    k.band('cream', W, 12.2, 12.95, .35);
    k.quad('slate', [-39.8, 12.9, 15.9], [-35.4, 17.6, 15.9], [-36.2, 17.6, 35], [-41.6, 12.9, 34], [-1, 1, 0]); k.quad('slate', [-31, 12.9, 15.9], [-35.4, 17.6, 15.9], [-36.2, 17.6, 35], [-30.6, 12.9, 37.2], [1, 1, 0]); k.poly('slate', [[-39.8, 12.9, 15.9], [-31, 12.9, 15.9], [-35.4, 17.6, 15.9]], [0, 0, -1]);
    const end = [[-41.6, 34], [-46.8, 33.1], [-47.8, 45.4], [-37.9, 48], [-27.6, 47.1], [-28.5, 39.4], [-30.6, 37.2]], e0 = [-36.2, 35], e1 = [-37.6, 41];
    [[0, e0], [1, e1], [2, e1], [3, e1], [4, e1], [5, e1]].forEach(([i]) => { const p = end[i], q = end[i + 1]; k.poly('slate', [[p[0], 12.9, p[1]], [q[0], 12.9, q[1]], [e1[0], 17.6, e1[1]]], [(p[0] + q[0]) / 2 - e1[0], 6, (p[1] + q[1]) / 2 - e1[1]]); });
    k.poly('slate', [[end[0][0], 12.9, end[0][1]], [e0[0], 17.6, e0[1]], [e1[0], 17.6, e1[1]]], [-1, 1, -.4]); k.poly('slate', [[end[6][0], 12.9, end[6][1]], [e0[0], 17.6, e0[1]], [e1[0], 17.6, e1[1]]], [1, 1, -.4]);
    const X0 = 23.8, X1 = 31.4, Z1 = 48.2; k.wall('brick', [X0, Z1], [X0, 15.9], G, 7.6, even(Z1 - 15.9, 4.6, (u) => [{ u, w: near ? 1.9 : 2.1, y0: .7, y1: 3.4, arch: .5, steps: 4, glass: 'glass', side: 'cream', depth: .3 }, ...(near ? [{ u, w: 1.5, y0: 4.7, y1: 6.7, glass: 'glass', side: 'cream', depth: .3 }] : [])]));
    k.wall('brick', [X1, 15.9], [X1, Z1], G, 7.6); k.wall('brick', [X1, Z1], [X0, Z1], G, 7.6, [{ u: 3.8, w: 1.8, y0: 1, y1: 3.6, glass: 'glass', depth: .3 }], { top: [[7.6, 7.6], [3.8, 10.9], [0, 7.6]] });
    on([X0, Z1], [X0, 15.9], (L) => { k.block('cream', [L / 2, 7.4, -.15], [L, .5, .5], { skip: '' }); k.block('cream', [L / 2, 4.05, -.1], [L, .35, .2], { skip: 's' }); });
    k.quad('slate', [X0 - .3, 7.6, 15.9], [27.6, 10.9, 15.9], [27.6, 10.9, Z1 + .2], [X0 - .3, 7.6, Z1 + .2], [-1, 1, 0]); k.quad('slate', [X1 + .2, 7.6, 15.9], [27.6, 10.9, 15.9], [27.6, 10.9, Z1 + .2], [X1 + .2, 7.6, Z1 + .2], [1, 1, 0]);

    // Pale many-sided pavilion on the courtyard, under one steep pointed roof.
    const Q = [[2.4, 15.9], [2.4, 20.5], [-.6, 23.6], [-6.1, 23.6], [-9, 20.6], [-9, 15.9]], top = 15.6;
    for (let i = 0; i + 1 < Q.length; i++) {
      const a = Q[i], c = Q[i + 1], L = len(a, c), mid = i === 2, w = mid ? 2.9 : 1.6;
      k.wall('cream', a, c, G, top, [{ u: L / 2, w: mid ? 2.9 : 1.6, y0: .5, y1: 3.4, arch: .6, steps: 6, glass: 'glass', depth: .4 }, { u: L / 2, w, y0: 5.1, y1: 8.8, glass: 'glass', depth: .4 }, { u: L / 2, w, y0: 10.2, y1: mid ? 14.7 : 13.2, arch: mid ? 1.9 : undefined, pointed: mid, glass: 'glass', depth: .4 }]);
      on(a, c, (l) => {
        for (const [y, h, d] of [[4.2, .5, .25], [9.5, .4, .22], [15.4, .6, .5]]) k.block('cream', [l / 2, y, -d / 2], [l + d, h, d], { skip: 's' });
        for (const u of [0, l]) if (near) { k.block('cream', [u, 7, -.05], [.7, 15.6, .7], { skip: 'bt' }); } for (const u of [0]) pin('cream', u, 0, top, 3, .6);
        k.block('cream', [l / 2, top + .6, 0], [l, 1.1, .3], { skip: 'b' });
        if (near) { for (const [y0, y1] of [[5.1, 8.8], [10.2, mid ? 13.6 : 13.2]]) k.block('cream', [l / 2, (y0 + y1) / 2, .2], [mid ? .4 : .14, y1 - y0, .2], { skip: 'bts' }); if (!mid) for (const y of [9.05, 13.5]) k.block('cream', [l / 2, y, -.12], [2.3, .35, .24], { skip: 's' }); }
        if (mid) { tri('cream', l / 2, top + .9, 3.4, 2.9, -.1, 2); pin('cream', l / 2, .1, top + 3.5, 1.6, .3); }
      });
    }
    pin('cream', -9, 15.9, top, 3, .6);
    const peak = [-3.3, 24, 13.6], P = [[2.6, 9], ...Q.map(([x, z]) => [x, z]), [-9.2, 9]]; for (let i = 0; i + 1 < P.length; i++) { const p = P[i], q = P[i + 1]; k.poly('slate', [[p[0], top + .3, p[1]], [q[0], top + .3, q[1]], peak], [(p[0] + q[0]) / 2 - peak[0], 3, (p[1] + q[1]) / 2 - peak[2]]); }
    k.poly('slate', [[2.6, top + .3, 9], [-9.2, top + .3, 9], peak], [0, 1, -1]);

    // Belfry: square stone tower with a pair of stepped buttresses at every corner.
    const cx = -2.05, cz = -.05, H = 4.2, TB = 33, TP = 36.4, sq = rect(2 * H, 2 * H, cx, cz);
    k.walls('stone', sq, G, TP, (i, L) => {
      const street = i === 0; const big = near ? [-1, 1].map((s) => ({ u: L / 2 + s * 1.12, w: 1.25, y0: 21.6, y1: 29, arch: 1.5, pointed: true, steps: 8, glass: null, depth: .55 })) : [{ u: L / 2, w: 2.8, y0: 21.6, y1: 29, arch: 1.6, pointed: true, glass: 'dark' }];
      const merlon = near ? [-1, 1].map((s) => ({ u: L / 2 + s * 1.15, w: .85, y0: 34.6, y1: 36.1, glass: 'shutter', depth: .3 })) : [];
      return [...big, ...merlon, ...(street ? [{ u: L / 2, w: 2.2, y0: 5, y1: 11, arch: 1.5, pointed: true, glass: 'glass', depth: .5 }] : [])];
    });
    k.flat('slate', sq, TP - .3);
    for (let i = 0; i < 4; i++) k.within({ x: cx, z: cz, r: i * Math.PI / 2 }, () => {
      // Buttress pairs step back three times on the way up.
      for (const s of [-1, 1]) for (const [y0, y1, d] of [[i === 0 ? G : 11, 14, 1.35], [14, 20.5, 1.1], [20.5, 27, .85], [27, 31.4, .6]]) { k.block('stone', [s * (H - .75), (y0 + y1) / 2, -H - d / 2], [1.4, y1 - y0, d], { skip: 'bts' }); k.quad('stone', [s * (H - .75) - .7, y1, -H - d], [s * (H - .75) + .7, y1, -H - d], [s * (H - .75) + .7, y1 + .5, -H - d + .25], [s * (H - .75) - .7, y1 + .5, -H - d + .25], [0, 1, -1]); }
      k.block('stone', [0, 20.7, -H - .15], [5.5, .4, .3], { skip: 's' }); if (i === 0 && near) { for (const [r, d] of [[1.6, .22], [1.1, .4]]) k.poly('stone', circle(r, 16).map(([a, b]) => [a, 15.6 + b, -H - d]), [0, 0, -1]); k.block('stone', [0, 15.6, -H - .1], [2.2, 2.2, .2], { skip: 's' }); }
      if (near) {
        // Sloping louvre boards behind the paired openings, and a stepped arch round them.
        for (const s of [-1, 1]) { k.quad('dark', [s * 1.12 - .7, 21.4, -H + .56], [s * 1.12 + .7, 21.4, -H + .56], [s * 1.12 + .7, 29.1, -H + .56], [s * 1.12 - .7, 29.1, -H + .56], [0, 0, -1]); for (let j = 0; j < 5; j++) k.quad('slate', [s * 1.12 - .62, 22.4 + j * 1.3, -H + .12], [s * 1.12 + .62, 22.4 + j * 1.3, -H + .12], [s * 1.12 + .62, 23.1 + j * 1.3, -H + .5], [s * 1.12 - .62, 23.1 + j * 1.3, -H + .5], [0, .6, -1]);
          for (const [a, b, c, d] of [[.95, 27.2, .62, 28.6], [.62, 28.6, 0, 29.6], [-.95, 27.2, -.62, 28.6], [-.62, 28.6, 0, 29.6]]) k.bar('stone', [s * 1.12 + a, b, -H - .1], [s * 1.12 + c, d, -H - .1], .3, .24); }
        k.block('stone', [0, 24.4, -H - .12], [.5, 5.6, .24], { skip: 'sb' });
        for (let j = 0; j < 9; j++) k.block('stone', [-2.4 + j * .6, TB - .75, -H - .15], [.28, .5, .3], { skip: 's' });
      }
      k.block('stone', [0, TB - .3, -H - .18], [5.4, .4, .36], { skip: 's' });
      // Clock.
      const ring = circle(1.32, near ? 20 : 10), face = circle(1.1, near ? 20 : 10); k.poly('dark', ring.map(([a, b]) => [a, 31 + b, -H - .42]), [0, 0, -1]); if (near) ring.forEach((p, j) => { const q = ring[(j + 1) % 20]; k.quad('dark', [p[0], 31 + p[1], -H], [q[0], 31 + q[1], -H], [q[0], 31 + q[1], -H - .42], [p[0], 31 + p[1], -H - .42], [p[0] + q[0], p[1] + q[1], 0]); });
      k.poly('dial', face.map(([a, b]) => [a, 31 + b, -H - (near ? .56 : .75)]), [0, 0, -1]); if (near) { k.bar('dark', [0, 31, -H - .72], [.32, 31.72, -H - .72], .14, .05); k.bar('dark', [0, 31, -H - .72], [-.5, 30.2, -H - .72], .1, .05); }
      // Two gabled dormers between the corner turrets.
      for (const s of near ? [-1, 1] : [0]) { const w = near ? 2.1 : 4, x = s * 1.15; tri('dark', x, TP, w, near ? 2.2 : 2.6, -H - .25, 2.6); if (near) { for (const t of [-1, 1]) k.bar('slate', [x + t * w / 2, TP - .1, -H - .42], [x, TP + 2.35, -H - .42], .22, .3); vane(x, TP + 2.2, -H - .3, 2.6); } }
    });
    function vane(x, y, z, h) { k.tube('gold', [[x, y, z], [x, y + h, z]], .055, 3); k.lathe('gold', x, z, [[0, y + h * .3], [.2, y + h * .38], [0, y + h * .46]], 6); k.quad('gold', [x, y + h * .78, z], [x + .5, y + h * .78, z], [x + .5, y + h, z], [x, y + h, z], [0, 0, -1]); k.quad('gold', [x, y + h * .78, z], [x + .5, y + h * .78, z], [x + .5, y + h, z], [x, y + h, z], [0, 0, 1]); }
    // Four round corner turrets on corbels; the south-west one runs down as a stair tower.
    const seg = near ? 14 : 8;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const x = cx + sx * (H - .25), z = cz + sz * (H - .25), r = 1.6, stair = sx < 0 && sz > 0;
      if (stair) k.lathe('stone', x, z, [[1.75, 11], [1.75, 20.5], [1.62, 20.7], [1.62, 31.8]], seg);
      k.lathe('stone', x, z, stair ? [[1.62, 31.8], [r + .22, 32.6], [r + .22, 33.1], [r, 33.2], [r, 38.6]] : [[.7, 29.9], [1.15, 31.1], [r + .22, 32.4], [r + .22, 33.1], [r, 33.2], [r, 38.6]], seg);
      if (near) { k.lathe('stone', x, z, [[r, 34.9], [r + .14, 35], [r + .14, 35.25], [r, 35.35]], seg); for (let j = 0; j < 8; j++) { const t = (j + .5) * Math.PI / 4 , y = j % 2 ? 37.55 : 35.95; k.within({ x: x + Math.cos(t) * (r + .02), z: z + Math.sin(t) * (r + .02), r: t + Math.PI / 2 }, () => k.block('dark', [0, y, 0], [.62, 1.1, .24], { skip: 's' })); } }
      k.lathe('slate', x, z, near ? [[r + .3, 38.5], [r + .22, 38.75], [1.25, 40], [.85, 41.6], [.5, 42.8], [.14, 44.4], [0, 44.5]] : [[r + .3, 38.5], [.9, 41.6], [0, 44.5]], seg); k.lathe('slate', x, z, [[0, 38.5], [r + .3, 38.5]].reverse(), seg);
      if (!near) k.block('gold', [x, 45.4, z], [.4, 2, .4], { skip: 'b' });
      if (near) { vane(x, 44.2, z, 2.9); for (let j = 0; j < 4; j++) { const t = j * Math.PI / 2 + Math.PI / 4, c = Math.cos(t), s = Math.sin(t); k.within({ x: x + c * 1.35, z: z + s * 1.35, r: t + Math.PI / 2 }, () => tri('dark', 0, 40, .95, 1.5, 0, .9)); vane(x + c * 1.3, 41.4, z + s * 1.3, 1.5); } }
    }
    // Openwork slate crown: an eight-sided lantern in shrinking tiers of gables, gilded suns and vanes, a lion on top.
    const oc = (r) => circle(r / Math.cos(Math.PI / 8), 8, cx, cz, Math.PI / 8);
    k.loft('slate', oc(3.7), TP - .3, oc(2.75), 39.4); k.loft('slate', oc(2.75), 39.4, oc(2.4), 40.4);
    const tier = (r0, y0, r1, y1, g) => {
      const a = outward(oc(r0)), w = len(a[0], a[1]);
      if (!near) return k.loft('dark', oc(r0), y0, oc(r1), y1);
      k.loft('dark', oc(r0 * .62), y0, oc(r1 * .62), y1); k.flat('slate', oc(r0), y0 + .02);
      a.forEach((p, i) => { const q = a[(i + 1) % 8], b = outward(oc(r1)), P1 = b[i], Q1 = b[(i + 1) % 8]; k.bar('slate', [p[0], y0, p[1]], [P1[0], y1, P1[1]], .34, .34); k.bar('slate', [p[0], y1 - .4, p[1]], [q[0], y1 - .4, q[1]], .28, .3);
        on(p, q, (L) => { for (const s of [-1, 1]) k.bar('slate', [L / 2 + s * L * .5, y1 - .3, -.12], [L / 2, y1 + g, .1], .26, .3); k.poly('dark', [[0, y1 - .3, .12], [L, y1 - .3, .12], [L / 2, y1 + g - .3, .25]], [0, 0, -1]); if (i % 2 === 0) vane(L / 2, y1 + g - .2, .05, 1.7); else k.lathe('gold', L / 2, -.1, [[0, y1 + g - .35], [.26, y1 + g], [0, y1 + g + .35]], 6); }); });
    };
    tier(2.35, 40.4, 2.2, 43, 1.5); tier(1.95, 43, 1.85, 46.4, 1.7); tier(1.65, 46.4, 1.35, 49, 1.3); tier(1.15, 49, .8, 51, .9);
    k.spire('slate', oc(.72), 51, 54); k.lathe('gold', cx, cz, [[.16, 53], [.16, 54.2], [.42, 54.4], [.42, 54.6], [.14, 54.7]], 8);
    k.block('gold', [cx, 55.6, cz], [.42, 1.8, .5]); k.block('gold', [cx - .3, 56.6, cz], [.6, .5, .4], { skip: '' }); k.tube('gold', [[cx + .4, 54.6, cz], [cx + .4, 60, cz]], near ? .07 : .14, 3); for (const s of [1, -1]) k.quad('gold', [cx - .7, 58.4, cz], [cx + .4, 58.4, cz], [cx + .4, 59.6, cz], [cx - .7, 59.6, cz], [0, 0, s]);
  });
  return k.finish();
}
