import { masonry, classic, rect, outward, offset } from './grand-trianon-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'glass', step: 'trim' } }), { near } = k, q = classic(k, { lean: true });
  // X runs along the garden front from south-west to north-east, +Z is the entrance court.
  k.within({ x: -10, z: 0, r: -60.7 * DEG }, () => {
    const H = 8, tall = { y0: .9, y1: 5.7, w: 1.9, arch: true, dress: 'full', mull: 1 };
    /** One-storey marble range: arched French windows between pink pilasters, entablature, balustrade, low metal roof. */
    const range = (x0, x1, z0, z1, n, m, o = {}) => {
      const L = x1 - x0, D = z1 - z0, x = (x0 + x1) / 2, z = (z0 + z1) / 2, h = o.h || H;
      q.wing({ x, z, L, D, h, n, m, rows: [tall], belts: [[.55, .35, .2, true], [6.5, .3, .12]], pil: { w: .75, by: .22, y0: .75, y1: 6.7, mat: 'rose', far: true, plain: true }, cornice: [1.1, .6], ...o });
      k.within({ x, z }, () => { k.flat('lead', rect(L - .5, D - .5), h + (near ? .14 : .5)); k.roof('lead', L - 2.4, D - 2.4, h + (near ? .14 : .5), .8, { hip: Math.min(L, D) / 2 - 1.2 }); const X = L / 2, Z = D / 2; for (const e of 'nesw') if (!o.skip?.includes(e) && !o.bare?.includes(e)) q.balustrade({ n: [[-X, -Z], [X, -Z]], e: [[X, -Z], [X, Z]], s: [[X, Z], [-X, Z]], w: [[-X, Z], [-X, -Z]] }[e], h, 1.1, { open: true, posts: 4.2 }); });
    };
    range(-75.2, -65.6, -15, 5.2, 3, 5, { h: 8.4 }); range(-65.6, -39.7, -13.5, 3.8, 7, 1, { skip: 'ew' }); range(-39.7, -26.7, -15, 3.8, 3, 1, { skip: 'sw', bare: 'e', f: { e: { n: 5, rows: [{ ...tall, only: [3, 4] }] } } });
    range(-39.7, -26.6, 3.8, 34.4, 3, 8, { skip: 'n' }); range(11.3, 25.4, 3.9, 34.4, 3, 8, { skip: 'n' });
    range(12, 25.4, -15.3, 3.9, 3, 1, { skip: 'es', bare: 'w', f: { w: { n: 5, rows: [{ ...tall, only: [0, 1] }] } } }); range(25.4, 59.1, -14, 3.9, 9, 1, { skip: 'ew' });
    range(59.1, 69.7, -64.3, 5.4, 3, 17, { skip: '', f: { w: { n: 17, rows: [{ ...tall, only: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] }], } } });
    // Trianon-sous-Bois: the plain two-storey stone wing at the end of the gallery.
    const plain = { rows: [{ y0: 1, y1: 4.6, w: 1.5, dress: 'head', mull: 1 }, { y0: 6, y1: 8.8, w: 1.5, dress: 'head', mull: 1 }], belts: [[.5, .35, .15], 5.3], cornice: [.9, .55] };
    q.wing({ x: 91.4, z: -72.6, L: 64.4, D: 14.6, h: 10, n: 17, m: 4, ...plain }); k.within({ x: 91.4, z: -72.6 }, () => { k.flat('lead', rect(63.9, 14.1), near ? 10.14 : 10.5); k.roof('lead', 62, 12.4, near ? 10.14 : 10.5, 1, { hip: 6 }); q.balustrade(rect(64.4, 14.6), 10, .9, { posts: 4.2 }); });

    // Open peristyle between the court wings: arches towards the court, paired columns towards the garden.
    const X0 = -26.7, X1 = 12, L = X1 - X0, n = 7, st = L / n, arch = Array.from({ length: n }, (_, i) => ({ u: (i + .5) * st, w: 3, y0: .6, y1: 6, arch: true, glass: null, depth: 1, side: 'trim', keepDepth: true }));
    k.wall('stone', [X1, -5.8], [X0, -5.8], .6, H, arch); k.wall('stone', [X0, -6.8], [X1, -6.8], .6, H, arch.map((a) => ({ ...a, u: L - a.u, depth: 0 })));
    q.along([X1, -5.8], [X0, -5.8], () => { for (let i = 0; i <= n; i++) for (const s of [-1, 1]) { const u = i * st + s * .62; if (u > 0 && u < L) k.block('rose', [u, 3.7, -.11], [.6, 6, .22], { skip: 'sbt' }); } });
    for (let i = 0; i <= n; i++) { const x = X0 + .8 + i * (L - 1.6) / n; for (const s of [-1, 1]) for (const z of near ? [-15.6, -13.9] : [-15.6]) { const c = x + s * .55; k.lathe('rose', c, z, [[.38, 1.1], [.33, 6.1]], near ? 8 : 5); k.block('trim', [c, .85, z], [.95, .5, .95], { skip: 'b' }); k.block('trim', [c, 6.4, z], [.95, .6, .95], { skip: 't' }); } }
    k.block('trim', [(X0 + X1) / 2, 7.35, -14.8], [L, 1.3, 2.9], { skip: 'ewt' }); k.block('trim', [(X0 + X1) / 2, 7.75, -16.4], [L, .5, .5], { skip: 'ews' }); k.block('trim', [(X0 + X1) / 2, 7.75, -5.6], [L, .5, .45], { skip: 'ewn' });
    k.flat('stone', rect(L, 6.6, (X0 + X1) / 2, -10.1), 6.95, false); k.flat('lead', rect(L, 11, (X0 + X1) / 2, -11.2), H - .14); k.flat('step', rect(L, 12.4, (X0 + X1) / 2, -11.2), .6); for (const s of [0, 1]) k.wall('step', s ? [X1, -5] : [X0, -17.4], s ? [X0, -5] : [X1, -17.4], 0, .6);
    for (const [a, b] of [[[X0, -16.4], [X1, -16.4]], [[X1, -5.8], [X0, -5.8]]]) q.balustrade([a, b], H, 1.1, { open: true, posts: st });
  });
  // Service court south of the palace: low ranges round a curved yard, following the mapped outline.
  k.within({ x: -10, z: 0, r: -62 * DEG }, () => {
    const R = outward([[-40.7, 38.6], [-40.6, 34.2], [-47, 34.2], [-48.9, 35.6], [-51.6, 36.6], [-54.6, 36.5], [-57.3, 35.3], [-59, 33], [-65, 32.8], [-64.5, 15.6], [-42.9, 16.2], [-42.5, 8.1], [-64.9, 7.8], [-64.9, 4.6], [-75.4, 4.4], [-76.2, 39], [-64.9, 50.4], [-52.5, 50.7], [-44.6, 43.5], [-40.7, 39.9]]), h = 5.6;
    R.forEach((p, i) => { const t = R[(i + 1) % R.length], l = q.span(p, t); q.front(p, t, 0, h, { n: l > 5 ? Math.round(l / 4.4) : 0, rows: [{ y0: .9, y1: 3.8, w: 1.4, dress: 'head' }] }); });
    k.band('trim', R, h - .5, h, .3); k.flat('lead', offset(R, .02), h - .03);
  });
  return k.finish();
}
