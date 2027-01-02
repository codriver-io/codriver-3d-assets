// Gare de Pau: low 19th-century station with a rusticated three-arched entrance pavilion
// (clock pediment, balustrade), glazed street canopies either side, a long slate roof and
// the wide metal train shed behind. Drawn with the entrance facing -Z.
import { masonry, rect, bays } from './gare-de-pau-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { ink: 'void', gable: 'skylight', ridge: 'zinc' }, far: { trim: 'wall', wallShade: 'wall', frame: 'metal', metalLight: 'metal', ridge: 'zinc', canopy: 'zinc', gable: 'skylight', ink: 'void', clock: 'wall', paving: 'wall' } }), { near } = k;
  const W = -48.7, E = 61.5, FRONT = -8.8, MID = 3.1, BACK = 27, PX = 3.25, PW = 12.2, PF = -12.9, EAVE = 6.6;
  // A thin sheet seen from both sides.
  const both = (mat, pts, n) => { k.poly(mat, pts, n); k.poly(mat, pts, n.map((v) => -v)); };
  k.within({ r: 16.8 * Math.PI / 180 }, () => {
    // Street front of the wings: tall arched doors under the canopy.
    const openings = (L) => bays(Math.round(L / 4.9), .8, L - .8, { w: 2.1, y0: .1, y1: 4.5, arch: true, depth: .3, mull: 1, bar: .1 });
    for (const [a, b] of [[W, PX - PW / 2], [PX + PW / 2, E]]) {
      k.wall('wall', [a, FRONT], [b, FRONT], 0, EAVE, openings(b - a));
      // Lean-to canopy: glazed slope on brackets, wooden valance, and a small end pavilion.
      const end = a === W, u0 = end ? a + 7.4 : a, u1 = end ? b : b - 7.4;
      both('canopy', [[u0, 5.1, PF], [u1, 5.1, PF], [u1, 6.5, FRONT], [u0, 6.5, FRONT]], [0, 1, -.3]);
      k.block('frame', [(u0 + u1) / 2, 4.85, PF], [u1 - u0, .55, .16], { skip: '' });
      const n = Math.round((u1 - u0) / (near ? 4.9 : 12));
      for (let i = 0; i <= n; i++) { const x = u0 + .1 + i * (u1 - u0 - .2) / n; k.bar('frame', [x, 5, PF + .1], [x, 6.35, FRONT], .14, .16); if (near) k.bar('frame', [x, 5, PF + 1.2], [x, 3.4, FRONT], .1, .1); }
      if (near) for (let i = 1; i < (u1 - u0) / 2.45; i++) k.bar('frame', [u0 + i * 2.45, 5.14, PF], [u0 + i * 2.45, 6.54, FRONT], .06, .06);
      const x = end ? a + 3.7 : b - 3.7;
      k.within({ x, z: (PF + FRONT) / 2 }, () => { const w = 7.4, d = FRONT - PF, h = 6.4; k.wall('wall', [-w / 2, -d / 2], [w / 2, -d / 2], 0, h, [{ u: w / 2, w: 2.6, y0: .1, y1: 4.7, arch: true, depth: .35, mull: 1, bar: .1 }]); k.wall('wall', [w / 2, -d / 2], [w / 2, d / 2], 0, h); k.wall('wall', [-w / 2, d / 2], [-w / 2, -d / 2], 0, h); k.band('trim', rect(w, d), h - .4, h, .22, { lid: false }); k.flat('zinc', rect(w, d), h); if (near) for (const s of [-1, 1]) k.pilaster('trim', s * (w / 2 - .45), -d / 2, .7, 0, h - .4, .16); });
    }
    // Entrance pavilion.
    k.within({ x: PX, z: PF }, () => {
      const w = PW, h = 6.9, d = FRONT - PF + 1;
      const arches = [-3.75, 0, 3.75].map((x) => ({ u: w / 2 + x, w: 2.75, y0: .12, y1: 5.35, arch: true, depth: .7, mull: 1, bar: .14, side: 'trim' }));
      k.wall('wall', [-w / 2, 0], [w / 2, 0], 0, h, arches); k.wall('wall', [w / 2, 0], [w / 2, d], 0, h); k.wall('wall', [-w / 2, d], [-w / 2, 0], 0, h); k.wall('wall', [w / 2, d], [-w / 2, d], 5.8, h);
      k.flat('zinc', [[-w / 2, 0], [w / 2, 0], [w / 2, d], [-w / 2, d]], h);
      for (const o of arches) k.archivolt('trim', [-w / 2, 0], [w / 2, 0], o.u, 5.35 - 1.375, 1.375, .34, .14, { steps: near ? 12 : 6 });
      for (const x of [-5.65, -1.9, 1.9, 5.65]) { k.block('trim', [x, h / 2 - .15, -.12], [.95, h - .3, .28], { skip: 's' }); if (near) for (let i = 0; i < 9; i++) k.block('wallShade', [x, .72 + i * .68, -.265], [.96, .07, .05], { skip: 's' }); }
      k.block('trim', [0, h, -.2], [w + .5, .42, .75], { skip: 's' });
      for (const s of [-1, 1]) k.balustrade('trim', [s > 0 ? 2.75 : -w / 2, .1], [s > 0 ? w / 2 : -2.75, .1], h + .2, 1.15, { pitch: .38 });
      // Clock pediment.
      k.block('wall', [0, h + 1.15, .2], [5.1, 1.9, .55], { skip: 'b' }); k.pediment('trim', 0, -.08, 5.2, h + 2.05, 1.25, .3, { over: .2, back: .6, tymp: 'wall' });
      for (const s of [-1, 1]) { k.block('trim', [s * 2.6, h + 1.2, .1], [.72, 2, .85], { skip: 'b' }); k.lathe('trim', s * 2.6, .1, [[.42, h + 2.2], [.3, h + 2.6], [.38, h + 2.85], [0, h + 3.2]], near ? 8 : 4); }
      k.within({ y: h + 1.55, z: -.1 }, () => { const seg = near ? 20 : 10, disc = (r) => circleXY(r, seg); k.poly('trim', disc(.95), [0, 0, -1]); if (near) { k.within({ z: -.07 }, () => k.poly('clock', disc(.72), [0, 0, -1])); k.block('ink', [0, .22, -.1], [.07, .5, .03]); k.block('ink', [.17, .05, -.1], [.36, .07, .03]); } });
      k.lathe('trim', 0, .1, [[.4, h + 3.2], [.62, h + 3.7], [.3, h + 4.1], [0, h + 4.4]], near ? 8 : 4);
      // Glazed canopy over the doors; the station name is left out.
      k.block('frame', [0, 3.55, -.75], [4, .14, 1.5], { skip: '' });
    });
    // Slate roof of the main building: long ridge, hipped at both ends.
    k.wall('wall', [E, FRONT], [E, MID], 0, EAVE, bays(2, 1, MID - FRONT - 1, { w: 1.9, y0: .1, y1: 4.3, arch: true, depth: .3 }));
    k.wall('wall', [W, MID], [W, FRONT], 0, EAVE, bays(2, 1, MID - FRONT - 1, { w: 1.9, y0: .1, y1: 4.3, arch: true, depth: .3 }));
    k.block('trim', [(W + E) / 2, EAVE - .02, FRONT - .15], [E - W, .3, .4], { skip: 's' });
    k.roof('slate', E - W + .4, MID - FRONT + .5, EAVE, 2.5, { hip: 5, x: (W + E) / 2, z: (FRONT + MID) / 2 });
    k.block('zinc', [(W + E) / 2, EAVE + 2.52, (FRONT + MID) / 2], [E - W - 10, .14, .4]);
    if (near) for (const x of [-34, -27, -20, 10, 24, 38, 50]) k.block('zinc', [x, EAVE + 2.1, -.8], [1.1, 1.1, .8]);

    // Train shed: segmental metal roof with a raised ventilator, glazed fan gables, open platform side.
    const mid = (MID + BACK) / 2, half = (BACK - MID) / 2, rise = 4.6, base = 8.1, shedY = (z) => base + rise * (1 - Math.abs(z - mid) / half);
    const strip = (mat, z0, z1, up = 0) => both(mat, [[W, shedY(z0) + up, z0], [E, shedY(z0) + up, z0], [E, shedY(z1) + up, z1], [W, shedY(z1) + up, z1]], [0, 1, 0]);
    strip('metal', MID, 6.2); strip('skylight', 6.2, 9.2); strip('metal', 9.2, mid); strip('metalLight', mid, 21); strip('skylight', 21, 23.4); strip('metalLight', 23.4, BACK);
    k.within({ x: (W + E) / 2 }, () => { const l = E - W - 6; for (const s of [-1, 1]) { both('metal', [[-l / 2, 13.35, mid + s * 3], [l / 2, 13.35, mid + s * 3], [l / 2, 13.95, mid], [-l / 2, 13.95, mid]], [0, 1, 0]); both('metal', [[-l / 2, shedY(mid + s * 2.8), mid + s * 2.8], [l / 2, shedY(mid + s * 2.8), mid + s * 2.8], [l / 2, 13.35, mid + s * 2.8], [-l / 2, 13.35, mid + s * 2.8]], [0, 0, s]); for (const e of [-1, 1]) k.poly('frame', [[e * l / 2, 12.3, mid + s * 2.8], [e * l / 2, 13.35, mid + s * 3], [e * l / 2, 13.95, mid], [e * l / 2, 12.3, mid]], [e, 0, 0]); } });
    // Wall between hall and building, and the far side on iron columns.
    k.quad('wall', [E, EAVE - .5, MID], [W, EAVE - .5, MID], [W, base, MID], [E, base, MID], [0, 0, -1]);
    for (const x of [W, E]) k.quad('wall', [x, 0, MID], [x, 0, MID + 1], [x, base, MID + 1], [x, base, MID], [Math.sign(x), 0, 0]);
    k.block('frame', [(W + E) / 2, base - .25, BACK - .1], [E - W, .5, .3], { skip: '' });
    const cols = near ? 16 : 8; for (let i = 0; i < cols; i++) { const x = W + .3 + i * (E - W - .6) / (cols - 1); k.tube('frame', [x, 0, BACK - .2], [x, base - .3, BACK - .2], .17); if (near) for (const s of [-1, 1]) k.bar('frame', [x + s * 1.6, base - .45, BACK - .2], [x, 6.4, BACK - .2], .1, .1); }
    for (const x of [W + .12, E - .12]) {
      const s = Math.sign(x), y0 = 6.1, p = [[MID + .2, y0], [BACK - .2, y0], [BACK - .2, base - .05], [mid, base + rise - .1], [MID + .2, base - .05]];
      both('gable', p.map(([z, y]) => [x, y, z]), [s, 0, 0]);
      const n = near ? 14 : 5; for (let i = 0; i <= n; i++) { const z = MID + .3 + i * (BACK - MID - .6) / n; k.bar('frame', [x + s * .1, y0, z], [x + s * .1, shedY(z) - .1, z], .12, .12); }
      k.block('frame', [x + s * .1, y0, mid], [.24, .4, BACK - MID], { skip: '' }); if (near) k.block('frame', [x + s * .1, 8.2, mid], [.18, .16, BACK - MID], { skip: '' });
      for (const q of [-1, 1]) k.bar('frame', [x + s * .1, base, mid + q * half], [x + s * .1, base + rise, mid], .28, .22);
    }
    if (near) for (let i = 1; i < 11; i++) { const x = W + i * (E - W) / 11; for (const q of [-1, 1]) k.bar('frame', [x, base - .1, mid + q * (half - .2)], [x, base + rise - .3, mid], .16, .22); k.bar('frame', [x, base - .1, MID + .2], [x, base - .1, BACK - .2], .1, .1); }
    k.block('paving', [(W + E) / 2, .28, 7.4], [E - W, .56, 8.4], { skip: 'b' }); k.block('paving', [(W + E) / 2, .28, 24], [E - W, .56, 5.6], { skip: 'b' });
  });
  return k.finish();
}
const circleXY = (r, n) => Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n; return [r * Math.cos(a), r * Math.sin(a), 0]; });
