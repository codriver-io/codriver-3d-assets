import { masonry, classic, rect, offset } from './chateau-de-maisons-laffitte-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'trim' }, far: { void: 'glass', step: 'trim', stack: 'stone' } }), { near } = k, q = classic(k, { chim: 'stack' });
  const GROUND = { y0: 1.7, y1: 6.2, w: 1.7, dress: 'full', mull: 1 }, FIRST = { y0: 8.9, y1: 13.6, w: 1.6, dress: 'full', mull: 1 };
  const BELTS = [1.2, [7.5, .55, .4, true], [8.4, .3, .2]], EAVE = 16, orders = (o = {}) => ({ w: .75, by: .3, y0: 1.35, y1: 15.2, ...o });
  // X runs along the house from south-west to north-east; -Z is the court side, +Z the garden side.
  k.within({ x: -20.5, z: 0, r: -51.9 * Math.PI / 180 }, () => {
    // Long central range under a cut-off slate roof with an iron cresting.
    q.wing({ z: 4.2, L: 42, D: 12.4, h: EAVE, n: 9, m: 2, skip: 'ew', rows: [{ ...GROUND, skip: [3, 4, 5] }, { ...FIRST, skip: [3, 4, 5] }], belts: BELTS, pil: orders(), cornice: [1.2, .7], roof: { kind: 'trunc', h: 9.6, in: 4.1, crest: .9 }, ov: .3,
      dor: { n: { n: 9, w: 2.1, h: 2.9, inset: .4, style: 'tri', skip: [3, 4, 5] }, s: { n: 9, w: 2.1, h: 2.9, inset: .4, style: 'tri', skip: [3, 4, 5] } } });
    // Frontispiece: three orders stacked, stepping in as they rise, under a square domed roof and lantern.
    q.wing({ z: 3.9, L: 19, D: 15, h: EAVE, n: 3, m: 1, rows: [{ ...GROUND, w: 2, y1: 6.4 }, { ...FIRST, w: 1.9 }], side: [], belts: BELTS, pil: orders({ by: .45 }), cornice: [1.2, .7] });
    q.wing({ z: 3.9, L: 9.6, D: 17.6, h: 22.4, n: 1, m: 3, side: [], rows: [{ y0: .9, y1: 6.6, w: 2.8, arch: true, dress: 'full', depth: .7, glass: 'void' }, { ...FIRST, w: 2.4 }, { y0: 17.3, y1: 21, w: 2.1, arch: .6, dress: 'full', mull: 1 }], belts: [...BELTS, [EAVE - .6, 1.2, .5, true]], pil: orders({ at: [.7, 2.2, 7.4, 8.9], far: true, by: .4 }), cornice: [.9, .6] });
    for (const s of [0, 1]) k.within({ z: 3.9, r: s ? Math.PI : 0 }, () => k.within({ z: -8.8 }, () => { q.pediment(0, 22.4, 4.4, 2.7, .6, 4); if (near) { k.block('trim', [-4.1, 18.9, -.2], [.7, 5.2, .4], { skip: 'sb' }); k.block('trim', [4.1, 18.9, -.2], [.7, 5.2, .4], { skip: 'sb' }); for (const x of [-7, 7]) { q.figure(x, .9, EAVE, 3); k.lathe('trim', x + Math.sign(x) * 1.9, .9, [[.5, EAVE], [.3, EAVE + .6], [.7, EAVE + 1.6], [.2, EAVE + 2.4], [0, EAVE + 2.6]], 6); } } }));
    k.within({ z: 3.9 }, () => {
      const base = rect(18.6, 14), top = rect(10.6, 8); k.loft('slate', base, EAVE, offset(top, 1), 23.6); k.flat('slate', offset(top, 1), 23.6);
      const prof = [[5.2, 23.6], [5.1, 25.6], [4.6, 27.6], [3.7, 29.2], [2.3, 30.2]], ring = (r) => rect(2 * r, 1.7 * r); for (let i = 0; i < 4; i++) k.loft('slate', ring(prof[i][0]), prof[i][1], ring(prof[i + 1][0]), prof[i + 1][1]);
      k.flat('lead', ring(2.3), 30.2); k.band('lead', ring(2.3), 29.9, 30.3, .25, { lid: false });
      const n = near ? 8 : 6; k.prism('trim', rect(2.6, 2.6), 30.2, 30.7); for (let i = 0; i < 4; i++) { const t = (i + .5) * Math.PI / 2; k.block('trim', [Math.cos(t) * 1.35, 31.8, Math.sin(t) * 1.35], [.45, 2.2, .45], { skip: 'bt' }); }
      if (near) k.lathe('void', 0, 0, [[.75, 30.7], [.75, 32.9]], 8); k.block('trim', [0, 33, 0], [2.9, .3, 2.9], { skip: '' });
      k.lathe('lead', 0, 0, [[1.5, 33.15], [1.45, 33.8], [.9, 34.6], [.3, 35], [.12, 35.8], [.25, 36.1], [.05, 36.5], [0, 37.4]], n);
    });
    // End pavilions with tall cut-off roofs and pairs of stout chimneys; ground-floor porticoes stand out on the garden side.
    for (const s of [-1, 1]) {
      q.wing({ x: s * 27.4, z: -.2, L: 12.6, D: 23.4, h: EAVE, m: 5, rows: [], belts: BELTS, pil: orders(), cornice: [1.2, .7], roof: { kind: 'trunc', h: 13.4, in: 3.6, crest: 1 }, ov: .3,
        f: { n: { n: 2, rows: [GROUND, FIRST] }, s: { n: 2, rows: [GROUND, FIRST] }, e: { n: 5, rows: s > 0 ? [GROUND, FIRST] : [{ ...FIRST, only: [3, 4] }] }, w: { n: 5, rows: s < 0 ? [GROUND, FIRST] : [{ ...FIRST, only: [0, 1] }] } },
        dor: { n: { n: 1, w: 2.2, h: 2.8, inset: .4, style: 'arc' }, s: { n: 1, w: 2.2, h: 2.8, inset: .4, style: 'arc' }, [s > 0 ? 'e' : 'w']: { n: 3, w: 1.8, h: 2.4, inset: .5, style: 'arc' } },
        chim: [[s * 5.2, -4.2, 1.7, 3, 33.4], [s * 5.2, 5.4, 1.7, 3, 34], [-s * 4.6, 5.2, 1.6, 2.6, 32.6], [s * 2.6, -9.6, 2.8, 1.4, 31]] });
      k.within({ x: s * 27.4, z: 12.2 }, () => { // portico: four pairs of columns carrying a balustraded terrace
        for (const x of [-5.4, -3.9, 3.9, 5.4]) k.column('trim', x, .6, .42, 1.2, 7, { keep: false }); k.block('trim', [0, .6, .3], [12.4, 1.2, 1.9]); k.block('trim', [0, 7.45, .2], [12.6, .9, 2], { skip: '' });
        q.balustrade([[-6.1, -.5], [-6.1, 1], [6.1, 1], [6.1, -.5]], 7.9, 1, { open: true, posts: 3 });
      });
      // Low wings flanking the forecourt, one storey with a balustrade.
      const W = 12.2; q.wing({ x: s * 28, z: -15.6, L: W, D: 7.8, h: 9.4, n: 3, m: 2, rows: [{ y0: 1.2, y1: 6.6, w: 2, arch: true, dress: 'full', mull: 1 }], belts: [1, [7.8, .4, .3, true]], pil: { w: .8, by: .28, y0: 1.2, y1: 7.6, far: false }, cornice: [.8, .5] }); k.within({ x: s * 28, z: -15.6 }, () => { k.flat('lead', offset(rect(W, 7.8), -.1), 9.6); q.balustrade(rect(W, 7.8), 9.4, 1.1, { posts: 3 }); });
    }
    // Garden perron: two flights fall from the frontispiece to the terrace.
    k.within({ z: 12.1, r: Math.PI }, () => { q.steps(0, 0, 9, 1.5, 4.2, near ? 6 : 3, 'step', 2.4); }); k.within({ z: -4.3 }, () => q.steps(0, 0, 7, 1, 2.4, near ? 4 : 2, 'step', 1));
  });
  return k.finish();
}
