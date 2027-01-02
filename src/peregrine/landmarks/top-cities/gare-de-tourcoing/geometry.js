import { masonry, classic, rect, circle, outward, offset } from './gare-de-tourcoing-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'glass', white: 'trim', lead: 'slate' } }), { near } = k, q = classic(k, { wall: 'brickwall' });
  // -Z is the square, X runs along the tracks from west to east.
  k.within({ x: -11.1, z: -26.1, r: -18.65 * Math.PI / 180 }, () => {
    const D = 18.8, X = 9.9, EAVE = 11.8, TOP = 16.3, SL = (TOP - EAVE) / X;
    // Iron gable of seven arched lights, tallest in the middle.
    const gable = (z, flip, sill, mat) => k.within({ z, r: flip ? Math.PI : 0 }, () => { const w = 2 * X / 7, L = Array.from({ length: 7 }, (_, i) => { const c = (i - 3) * w; return { u: X + c, w: w - .5, y0: sill + .4, y1: TOP - .7 - (Math.abs(c) + w * .34) * SL, arch: true, depth: .25 }; });
      k.wall(mat, [-X, 0], [X, 0], sill, EAVE, L, { top: [[2 * X, EAVE], [X, TOP], [0, EAVE]] }); if (near) { for (let i = 1; i < 7; i++) { const c = (i - 3.5) * w, t = TOP - Math.abs(c) * SL - .3; k.block('red', [c, (sill + t) / 2, -.12], [.22, t - sill, .24], { skip: 'sb' }); } for (let y = sill + 1.5; y < 13; y += 1.3) k.block('iron', [0, y, .13], [2 * X - 1.5 - Math.max(0, y - 11) * 8, .06, .06], { skip: 'sew' }); }
      for (const s of [-1, 1]) { k.quad('red', [s * X, EAVE - .35, -.6], [0, TOP - .1, -.6], [0, TOP + .4, -.6], [s * X, EAVE + .15, -.6], [0, 0, -1]); k.quad('zinc', [s * X, EAVE + .15, -.6], [0, TOP + .4, -.6], [0, TOP + .4, .4], [s * X, EAVE + .15, .4], [s, 2, 0]); k.quad('red', [s * X, EAVE - .35, -.6], [0, TOP - .1, -.6], [0, TOP - .1, 0], [s * X, EAVE - .35, 0], [-s, -2, 0]); } });
    // Hall: seven arched doors between striped piers, the glass gable above, brick clerestories.
    q.front([-X, 0], [X, 0], 0, 6.8, { n: 7, rows: [{ y0: .1, y1: 4.9, w: 1.9, arch: .5, dress: 'full', depth: .5 }], belts: [[.5, .4, .15], [6.2, .6, .3, true]] }); if (near) q.along([-X, 0], [X, 0], (L) => { for (let i = 1; i < 7; i++) for (const y of [1.4, 2.4, 3.4, 4.4]) k.block('trim', [i * L / 7, y, -.05], [.56, .42, .1], { skip: 's' }); });
    gable(.1, false, 6.8, 'iron'); q.front([X, D], [-X, D], 0, 6.8, { n: 7, rows: [{ y0: .1, y1: 4.6, w: 1.8, arch: .4, dress: 'full' }], belts: [[6.2, .6, .3, true]] }); gable(D - .1, true, 6.8, 'brickwall');
    for (const s of [-1, 1]) { q.front(s > 0 ? [X + 1, 0] : [-X - 1, D], s > 0 ? [X + 1, D] : [-X - 1, 0], 0, EAVE, { n: 7, rows: [{ y0: 8.6, y1: 10.9, w: 1.6, arch: .5, dress: 'full' }], belts: [[11.2, .6, .35, true]] }); k.quad('zinc', [s * (X + 1.4), EAVE - .1, .4], [s * (X + 1.4), EAVE - .1, D - .4], [0, TOP + .3, D - .4], [0, TOP + .3, .4], [s, 2, 0]); if (near) for (let z = 1.6; z < D; z += 1.95) q.beam('zinc', [s * (X + 1.3), EAVE + .15, z], [0, TOP + .45, z], .14, .14);
      // Corner piers in bands of red brick and white stone, each with an urn.
      for (const z of [.55, D - .55]) { const x = s * (X + .55); k.block('brickwall', [x, 6.3, z], [1.7, 12.6, 1.7], { skip: 'b' }); for (let y = .7; y < 12.3; y += near ? 1.15 : 2.8) k.block('trim', [x, y, z], [1.7 + (near ? .2 : 1), near ? .55 : 1, 1.7 + (near ? .2 : 1)], { skip: '' }); k.block('trim', [x, 12.75, z], [2.3, .5, 2.3], { skip: '' }); if (z < 1) k.lathe('trim', x, z, [[.7, 13], [.8, 13.7], [.45, 14.3], [.55, 14.8], [.16, 15.4], [0, 15.9]], near ? 8 : 5); } }
    // Clock turret on the front gable.
    k.within({ z: .3 }, () => { k.block('trim', [0, 16.9, 0], [3.2, 1.5, 1.9], { skip: 'b' }); k.block('trim', [0, 17.9, 0], [2.5, .7, 1.9], { skip: 'b' }); const O = outward(circle(1.25, 8, 0, 0, Math.PI / 8)); k.walls('trim', O, 18.2, 20.9); for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => k.within({ z: -1.16 }, () => q.clock(0, 19.6, .72, .12, { rim: 'red' }))); k.band('trim', O, 20.7, 21, .35, { lid: true, under: true }); k.lathe('trim', 0, 0, [[1.35, 21], [1.3, 21.5], [.8, 22.2], [.75, 22.8], [.45, 23.1], [.3, 23.8], [.08, 24.2], [.05, 26.4], [0, 26.5]], near ? 8 : 5); });
    // Glazed canopy over the doors.
    k.prism('red', outward(rect(24, 3, 0, -1.75)), 6.05, 6.3, { bottom: true }); if (near) for (let i = 0; i < 8; i++) { const x = -X + i * 2 * X / 7; q.beam('red', [x, 5.95, -2.8], [x, 4.6, -.1], .14, .14); }
    // Long single-storey wings with arched windows and low hipped roofs.
    for (const s of [-1, 1]) { const x = s * 26.6, d = 17.1; q.wing({ x, z: 1.7 + d / 2, L: 31.2, D: d, h: 6.6, n: 10, m: 4, skip: 'ew', rows: [{ y0: .9, y1: 4.4, w: 1.75, arch: .5, dress: 'full', mull: 1 }], belts: [[.6, .3, .15, true], [5, .3, .12], [5.9, .7, .35, true]], roof: { kind: 'flat', mat: 'zinc' } }); k.within({ x, z: 1.7 + d / 2 }, () => { k.roof('zinc', 29, d - 2, 6.6 + (near ? .15 : .5), 2.7, { hip: 6 }); k.block('glass', [0, 9.3, 0], [15, .5, 1.6], { skip: 'b' }); });
      // Three-storey end pavilions: banded brick, mansard, grouped chimneys.
      k.within({ x: s * 48.1 + .3, z: 8.1 }, () => { q.wing({ r: 90, L: 21, D: 10.8, h: 12, n: 5, m: 3, rows: [{ y0: .9, y1: 4, w: 1.4, arch: .4, dress: 'full', mull: 1 }, { y0: 6, y1: 9.4, w: 1.4, arch: .4, dress: 'full', mull: 1 }], belts: [[.6, .3, .15, true], [5, .6, .3, true], ...(near ? [2, 3, 7, 8, 9].map((y) => [y, .3, .08]) : [])], quoins: true, cornice: [1, .6], roof: { kind: 'mansard', in: 2.1, knee: 5, h: 6.4, top: 'zinc', hip: 3 }, dor: { n: { n: 5, w: 1.4, h: 2.2, inset: .3, style: 'arc', mat: 'trim' }, s: { n: 5, w: 1.4, h: 2.2, inset: .3, style: 'arc', mat: 'trim' }, w: { n: 3, w: 1.4, h: 2.2, inset: .3, style: 'arc', mat: 'trim' }, e: { n: 3, w: 1.4, h: 2.2, inset: .3, style: 'arc', mat: 'trim' } } }); for (const [a, b] of [[-3, -7], [3, -7], [-3, 0], [3, 0], [-3, 7], [3, 7]]) q.chimney(a, b, .9, 1.9, 16.6, 20.2); }); }
    // Platform canopy.
    k.prism('red', outward(rect(107.4, 3.9, .1, 20.95)), 4.2, 4.45, { bottom: true }); for (let x = -50; x <= 51; x += near ? 7.2 : 20) k.block('red', [x, 2.1, 22.4], [near ? .2 : .5, 4.2, near ? .2 : .5], { skip: 'bt' });
  });
  return k.finish();
}
