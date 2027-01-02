import { masonry, classic, rect, outward, offset } from './vieille-bourse-de-lille-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'sand' }, far: { step: 'sand', void: 'glass', joinery: 'brickwall' } }), { near } = k, q = classic(k, { wall: 'brickwall' });
  // -X is the Grand-Place front with the campanile, the court is in the middle.
  k.within({ r: -36.6 * Math.PI / 180 }, () => {
    const EAVE = 11.9, RIDGE = 17.4, O = outward(rect(40.2, 34.8, -.1, .2)), I = outward(rect(20.8, 14.8, -.5, .2)), RO = offset(O, .5), M = offset(O, -5.1), RI = offset(I, -.4);
    const sash = { w: 1.75, dress: 'full', mull: 1 }, rows = [{ ...sash, y0: 4.7, y1: 7.3, hood: 'arc' }, { ...sash, y0: 8.5, y1: 10.9 }], shop = { y0: .3, y1: 3.3, w: 2.1, arch: true, depth: .3 };
    // Two ornate storeys of brick and gilded stone over a grey sandstone arcade.
    O.forEach((a, i) => { const c = O[(i + 1) % 4], L = q.span(a, c), long = L > 38, n = long ? 13 : 11, mid = (n - 1) / 2, west = Math.abs(a[0] + 20.2) < .5 && Math.abs(c[0] + 20.2) < .5;
      q.front(a, c, 0, 3.95, { n, mat: 'sand', rows: [{ ...shop, skip: [mid] }, { ...shop, y0: 0, y1: 3.6, w: 2.3, only: [mid], glass: 'void', depth: .9 }], belts: [[3.65, .4, .3, true]] });
      q.front(a, c, 3.95, EAVE, { n, rows, belts: [[7.7, .5, .25, true], [EAVE - .7, .7, .45, true]], pil: { w: .55, by: .25, y0: 4.1, y1: 11.1, far: true } });
      q.along(a, c, () => { const u = L / 2, p = L / n; k.block('sand', [u - 1.55, 2.2, -.35], [.7, 4.4, .7], { skip: 'sb' }); k.block('sand', [u + 1.55, 2.2, -.35], [.7, 4.4, .7], { skip: 'sb' }); k.poly('sand', [[u - 2.2, 4.4, -.6], [u + 2.2, 4.4, -.6], [u + 1.3, 5.6, -.6], [u, 6.1, -.6], [u - 1.3, 5.6, -.6]], [0, 0, -1]); if (near) { k.quad('brick', [u - .7, 4.5, -.75], [u + .7, 4.5, -.75], [u + .55, 5.4, -.75], [u - .55, 5.4, -.75], [0, 0, -1]); k.quad('sand', [u - 2.2, 4.4, -.6], [u + 2.2, 4.4, -.6], [u + 2.2, 4.4, 0], [u - 2.2, 4.4, 0], [0, -1, 0]); for (const s of [-1, 1]) { k.quad('sand', [u + s * 2.2, 4.4, -.6], [u + s * 1.3, 5.6, -.6], [u + s * 1.3, 5.6, 0], [u + s * 2.2, 4.4, 0], [s, 1, 0]); k.quad('sand', [u + s * 1.3, 5.6, -.6], [u, 6.1, -.6], [u, 6.1, 0], [u + s * 1.3, 5.6, 0], [s, 2, 0]); } }
        // Red-painted dormers with lead caps, a stone one over each doorway.
        for (let j = 0; j < n; j++) { if (j === mid) q.dormer(u, EAVE + .35, .35, west ? 3 : 2.4, 3, 2.7, { style: 'tri', mat: 'sand', open: .7, arch: .6 }); else if (near || j % 2 === 0) q.dormer((j + .5) * p, EAVE + .5, .3, near ? 1.45 : 1.9, 1.9, 1.7, { style: 'flat', mat: 'joinery', cap: 'slate', open: .62, finial: 0 }); }
        if (near) for (let j = 0; j < n; j++) if (j !== mid) { k.spire('gilt', rect(.16, .16, (j + .5) * p, .9), EAVE + 2.5, EAVE + 3.5); } }); });
    // Slate ring, steep outside and towards the court.
    k.flat('trim', RO, EAVE - .02, false, [[...O].reverse()]); k.loft('slate', RO, EAVE, M, RIDGE); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; k.quad('slate', [M[i][0], RIDGE, M[i][1]], [M[j][0], RIDGE, M[j][1]], [RI[j][0], 11.4, RI[j][1]], [RI[i][0], 11.4, RI[i][1]], [-(M[i][0] + M[j][0]) / 2, 9, -(M[i][1] + M[j][1]) / 2]); } if (near) for (let i = 0; i < 4; i++) { const a = M[i], b = M[(i + 1) % 4]; q.beam('lead', [a[0], RIDGE + .14, a[1]], [b[0], RIDGE + .14, b[1]], .3, .3); }
    // Court: round arches on blue-stone columns, one storey of windows, dormers.
    [...I].reverse().forEach((a, i, R) => { const c = R[(i + 1) % 4], L = q.span(a, c), n = Math.round(L / 2.95); q.front(a, c, 0, 11.4, { n, rows: [{ y0: 0, y1: 5, w: L / n - .5, arch: true, depth: near ? 2.4 : .3, glass: 'void', side: 'sand', keepDepth: near }, { ...sash, y0: 7, y1: 9.9, w: 1.6 }], belts: [[5.9, .5, .2], [10.8, .6, .35]] }); if (near) q.along(a, c, () => { for (let j = 0; j < n; j++) q.dormer((j + .5) * L / n, 11.8, .4, 1.35, 1.8, 1.7, { style: 'flat', mat: 'joinery', cap: 'slate', open: .6 }); }); });
    // Tall chimney stacks astride the ridge.
    for (const [x, z] of [[-15.1, -13], [-15.1, -7], [-15.1, 7.4], [-15.1, 13.4], [15, -9], [15, 0], [15, 9.4], [-7, -12.1], [2, -12.1], [9.6, -12.1], [-7, 12.5], [2, 12.5], [9.6, 12.5]]) { const s = Math.abs(x) > 14 ? 1 : 0; k.block('trim', [x, 17.6, z], [s ? 1 : 1.3, 3.8, s ? 1.3 : 1], { skip: 'b' }); if (near) { k.block('trim', [x, 19.3, z], [s ? 1.4 : 1.7, .3, s ? 1.7 : 1.4], { skip: '' }); k.block('brickwall', [x, 19.65, z], [.8, .4, .8], { skip: 'b' }); } }
    // Campanile: brick drum, balustrade, open timber belfry, two leaden bulbs.
    k.within({ x: -15.1, z: .2 }, () => { const o = (r) => outward(circle8(r)), n = near ? 8 : 6;
      k.walls('brickwall', o(2.35), 15.4, 19.3); if (near) o(2.4).forEach(([x, z]) => k.block('trim', [x * .98, 17.4, z * .98], [.5, 3.8, .5], { skip: 'bt' })); k.band('trim', o(2.35), 18.9, 19.4, .5, { lid: true, under: true }); q.balustrade(o(2.7), 19.4, .8, { mat: 'joinery', posts: 0, pitch: .5 });
      k.walls('joinery', o(1.6), 19.4, 20.1); o(1.55).forEach(([x, z]) => k.block('joinery', [x, 21.3, z], [.34, 2.6, .34], { skip: 'bt' })); if (near) k.lathe('void', 0, 0, [[.9, 20], [.9, 22.6]], 8); else k.walls('void', o(1.4), 20, 22.6); k.walls('joinery', o(1.75), 22.5, 23.5); k.band('joinery', o(1.75), 23.3, 23.6, .25, { lid: true, under: true });
      k.lathe('lead', 0, 0, [[1.6, 23.6], [1.75, 24.1], [1.3, 24.7], [.8, 25]], n); for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3; k.block('white', [.62 * Math.cos(t), 25.7, .62 * Math.sin(t)], [.2, 1.5, .2], { skip: 'bt' }); } k.lathe('white', 0, 0, [[.95, 26.4], [.95, 26.6], [.75, 27], [.2, 27.4]], n); k.lathe('gilt', 0, 0, [[.16, 27.3], [.26, 27.6], [.05, 27.9], [0, 29]], 5); });
  });
  return k.finish();
}
const circle8 = (r) => Array.from({ length: 8 }, (_, i) => [r * Math.cos((i + .5) * Math.PI / 4), r * Math.sin((i + .5) * Math.PI / 4)]);
