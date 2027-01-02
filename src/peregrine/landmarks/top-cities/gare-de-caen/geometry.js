import { masonry, rect } from './gare-de-caen-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out along the long bar: X runs along it to the east-north-east, +Z faces the square.
export const FRAME = { x: 20, z: 30, r: -22.6 * Math.PI / 180 };
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'render', pier: 'render', panel: 'louvre', deck: 'metal' } }), { near } = k;
  const H = 8.7, TOP = 14.7, CAN = 4.95, G = -.6, CX = -1, HW = 7.35;
  const win = (n, L, w, y0, y1, o = {}) => Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w, y0, y1, depth: .35, glass: 'glass', mull: near ? 1 : 0, ...o }));
  k.within(FRAME, () => {
    // Long two-storey bar with a flat roof behind a moulded parapet; the east wing comes forward.
    const body = [[-64, -7], [62, -7], [62, 3.4], [55.4, 3.4], [55.4, 12], [45.2, 12], [45.2, 3.4], [-64, 3.4]];
    const S = k.walls('render', body, G, H + .3, (i, L) => {
      if (L > 120) return win(30, L, 2.6, 1, 3.6); // platform side, under the canopies the map keeps
      if (L > 60) return Array.from({ length: 5 }, (_, i) => ({ u: 91.5 + i * 3.7, w: 2.2, y0: 1, y1: 3.4, depth: .35, glass: 'glass', mull: near ? 1 : 0 })); // square side: the porch covers the rest
      return L > 9 ? win(4, L, 1.5, 1, 3.4) : [];
    }, {});
    k.flat('roof', S, H); k.band('trim', S, H - .15, H + .35, .28); if (near) k.band('trim', S, 6.15, 6.35, .12);
    // Porch: a glazed screen behind a file of raking concrete piers, under one thin flat canopy.
    const P0 = -42, P1 = 45.15, n = 31, w = (P1 - P0) / n, line = 8.1, edge = 10.6;
    k.flat('canopy', box(P0 - .6, P1, 3.4, edge), CAN + .35); k.quad('canopy', [P0 - .6, CAN, edge], [P1, CAN, edge], [P1, CAN + .35, edge], [P0 - .6, CAN + .35, edge], [0, 0, 1]);
    k.quad('canopy', [P0 - .6, CAN, 3.4], [P0 - .6, CAN, edge], [P0 - .6, CAN + .35, edge], [P0 - .6, CAN + .35, 3.4], [-1, 0, 0]); k.quad('canopy', [P0 - .6, CAN, line], [P1, CAN, line], [P1, CAN, edge], [P0 - .6, CAN, edge], [0, -1, 0]);
    k.wall('render', [P1, line], [P0, line], G, CAN, Array.from({ length: n }, (_, i) => ({ u: (i + .5) * w, w: w * .82, y0: .1, y1: 4.75, depth: .2, glass: 'glass' })));
    k.wall('render', [P0, line], [P0, 3.4], G, CAN);
    for (let i = 0; i <= n; i++) { const x = P0 + i * w; k.quad('pier', [x - .16, G, line], [x - .16, G, 9.7], [x - .16, CAN, 10.2], [x - .16, CAN, line], [-1, 0, 0]); k.quad('pier', [x + .16, G, line], [x + .16, G, 9.7], [x + .16, CAN, 10.2], [x + .16, CAN, line], [1, 0, 0]); k.quad('pier', [x - .16, G, 9.7], [x + .16, G, 9.7], [x + .16, CAN, 10.2], [x - .16, CAN, 10.2], [0, 0, 1]); }
    if (near) for (let i = 0; i < n; i++) { const x = P0 + (i + .5) * w; k.block('canopy', [x, 3.35, line - .1], [w * .8, .14, .1]); if (i % 2) k.block('canopy', [x, 1.7, line - .1], [.08, 3.2, .1]); }
    // Tall hall: pale side walls stepping in to a bowed front of dark metal fins.
    const hall = [[-11.3, -7.3], [9.3, -7.3], [9.3, 4.3], [7.9, 4.3], [7.9, 5.2], [-9.9, 5.2], [-9.9, 4.3], [-11.3, 4.3]];
    k.prism('render', hall, 5.3, TOP + .1, { cap: 'deck' }); k.band('trim', hall, TOP - .25, TOP + .2, .22);
    const m = near ? 20 : 10, sag = 3, R = (HW * HW + sag * sag) / (2 * sag), zc = 8.5 - R, a0 = Math.asin(HW / R);
    const at = (t, y, d = 0) => { const a = -a0 + 2 * a0 * t; return [CX + (R + d) * Math.sin(a), y, zc + (R + d) * Math.cos(a)]; }, nr = (t) => { const a = -a0 + 2 * a0 * t; return [Math.sin(a), 0, Math.cos(a)]; };
    const strip = (mat, t0, t1, y0, y1, d) => k.quad(mat, at(t0, y0, d), at(t1, y0, d), at(t1, y1, d), at(t0, y1, d), nr((t0 + t1) / 2));
    const cap = [...Array.from({ length: m + 1 }, (_, i) => { const p = at(1 - i / m, 0, .35); return [p[0], p[2]]; }), [CX - HW - .1, 5], [CX + HW + .1, 5]];
    k.flat('deck', cap, TOP + .45);
    for (let i = 0; i < m; i++) { const t0 = i / m, t1 = (i + 1) / m; strip('louvre', t0, t1, 5.3, 12.6, 0); strip('panel', t0, t1, 12.6, 14.05, 0); strip('metal', t0, t1, 14.05, TOP + .45, .35); if (near) k.quad('metal', at(t0, 14.05, 0), at(t1, 14.05, 0), at(t1, 14.05, .35), at(t0, 14.05, .35), [0, -1, 0]); }
    const fin = (mat, t, half, y0, y1, d, d0 = 0) => { const e = half / (2 * R * a0), a = at(t - e, y0, d), c = at(t + e, y0, d), a1 = at(t - e, y1, d), c1 = at(t + e, y1, d); k.quad(mat, a, c, c1, a1, nr(t)); const N = nr(t), lat = [N[2], 0, -N[0]]; k.quad(mat, at(t + e, y0, d0), c, c1, at(t + e, y1, d0), lat); k.quad(mat, at(t - e, y0, d0), a, a1, at(t - e, y1, d0), lat.map((v) => -v)); if (near) k.quad(mat, a1, c1, at(t + e, y1, d0), at(t - e, y1, d0), [0, 1, 0]); };
    for (let i = 0; i <= 10; i++) { const end = i === 0 || i === 10; fin('metal', i / 10, end ? .42 : near ? .13 : .3, 5.3, 14.05, end ? .5 : .38); if (near && i < 10) { for (const s of [.22, .36, .64, .78]) fin('metal', (i + s) / 10, .05, 5.3, 12.6, .16); fin('panel', (i + .5) / 10, .07, 5.3, 13, .3); } }
    for (const t of [0, 1]) { const p = at(t, 0, .5), s = t ? 1 : -1; k.quad('metal', [p[0], 5.3, 5.2], [p[0], 5.3, p[2]], [p[0], TOP + .45, p[2]], [p[0], TOP + .45, 5.2], [s, 0, 0]); }
    k.band('metal', box(CX - HW - .1, CX + HW + .1, 2, 5.2), TOP + .1, TOP + .45, .02);
    // Platform side of the hall: one tall blue-framed window.
    const f = -7.3, b = (mat, x0, x1, y0, y1, d) => k.quad(mat, [x0, y0, f - d], [x1, y0, f - d], [x1, y1, f - d], [x0, y1, f - d], [0, 0, -1]);
    k.block('metal', [CX, 9.95, f - .1], [5.4, 9.3, .2], { skip: 's' }); b('blue', CX - 2.4, CX + 2.4, 5.4, 14.3, .32); if (near) for (let i = 0; i <= 5; i++) k.block('metal', [CX - 2.3 + i * .92, 9.9, f - .45], [.2, 9, .3], { skip: 's' });
  });
  return k.finish();
}
