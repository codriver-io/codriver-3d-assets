// Porte de Bourgogne: a single-arched Doric gate of 1755. Local frame: u along the
// long side, -Z the river front (engaged columns), +Z the city front (pilasters),
// turned 58 degrees. A real passage runs through it; the attic stands back on the cornice.
import { masonry, rect, offset } from './porte-de-bourgogne-bordeaux-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'stone', trim: 'stone' } }), { near } = k;
  const X = 8.2, Z = 3.1, O = 2.75, CROWN = 13.4, ORDER = 14.9, BASE = 2.3;
  const passage = { u: X, w: 2 * O, y0: 0, y1: CROWN, arch: true, depth: Z, glass: null, side: 'joint', steps: near ? 20 : 8 };
  k.within({ r: 58 * Math.PI / 180 }, () => {
    const fronts = [[[-X, -Z], [X, -Z]], [[X, Z], [-X, Z]]];
    for (const [a, c] of fronts) k.wall('stone', a, c, 0, ORDER, [passage]);
    k.wall('stone', [X, -Z], [X, Z], 0, ORDER); k.wall('stone', [-X, Z], [-X, -Z], 0, ORDER);
    // Rusticated courses: proud faces with the joint of the wall behind them showing.
    if (near) {
      for (const [a, c] of fronts) k.courses('trim', a, c, BASE + .4, ORDER - .1, [{ ...passage, w: 2 * O + 2.4, y1: CROWN + 1.2 }], { pitch: .92, h: .78, by: .1, rim: 0 });
      for (const s of [1, -1]) k.courses('trim', [s * X, -s * Z], [s * X, s * Z], BASE + .4, ORDER - .1, [], { pitch: .92, h: .78, by: .1 });
    }
    // Voussoirs and keystone; impost course where the arch springs.
    for (const [a, c] of fronts) k.archivolt('trim', a, c, X, CROWN - O, O, 1.15, .22, { steps: near ? 15 : 6 });
    for (const s of [1, -1]) {
      k.block('trim', [0, CROWN + .73, s * (Z + .2)], [1.05, 1.66, .4], { skip: '' });
      // The plinth, broken by the passage.
      for (const u of [-1, 1]) k.block('trim', [u * (X + O) / 2, BASE / 2, s * (Z + .24)], [X - O + .3, BASE, .48], { skip: s > 0 ? 'nb' : 'sb' });
      k.block('trim', [s * (X + .24), BASE / 2, 0], [.48, BASE, 2 * Z + .96], { skip: s > 0 ? 'wb' : 'eb' });
    }
    // River front: paired engaged Doric columns. City front: paired pilasters.
    for (const u of [-6.75, -4.45, 4.45, 6.75]) {
      k.block('trim', [u, BASE / 2, -Z - .8], [1.9, BASE + .02, .66], { skip: 'sb' });
      k.lathe('stone', u, -Z - .38, near ? [[.92, BASE], [.92, BASE + .28], [.78, BASE + .42], [.76, 6.5], [.66, 13.95], [.7, 14], [.7, 14.15], [.88, 14.45]] : [[.76, BASE], [.66, 14.4]], near ? 14 : 6, { from: Math.PI, sweep: Math.PI });
      k.block('trim', [u, 14.68, -Z - .5], [1.9, .46, 1.02], { skip: 's' });
      k.within({ r: Math.PI }, () => k.pilaster('trim', u, -Z, 1.5, BASE, ORDER, .34, { base: .5, cap: .6 }));
    }
    // Entablature: architrave, triglyph frieze, cornice on mutules.
    const ent = rect(2 * X + 1, 2 * Z + 2.1);
    k.flat('stone', ent, ORDER, false, [[...rect(2 * X, 2 * Z)].reverse()]);
    k.walls('stone', ent, ORDER, 16.75);
    k.band('trim', ent, 15.55, 15.72, .14, { under: true });
    const EX = X + .5, EZ = Z + 1.05;
    if (near) for (const s of [1, -1]) {
      for (let i = 0; i <= 12; i++) { const u = (i - 6) * 1.42; k.block('trim', [u, 16.18, s * (EZ + .07)], [.62, .86, .14], { skip: s > 0 ? 'nb' : 'sb' }); k.block('trim', [u, 16.86, s * (EZ + .45)], [.74, .24, .9], { skip: s > 0 ? 'nt' : 'st' }); }
      for (let i = 0; i <= 5; i++) { const z = (i - 2.5) * 1.5; k.block('trim', [s * (EX + .07), 16.18, z], [.14, .86, .62], { skip: s > 0 ? 'wb' : 'eb' }); k.block('trim', [s * (EX + .45), 16.86, z], [.9, .24, .74], { skip: s > 0 ? 'wt' : 'et' }); }
    }
    k.band('trim', ent, 16.98, 17.35, 1.05, { lid: true, under: true });
    k.walls('stone', ent, 16.75, 16.98);
    // Attic: a long panel between end blocks, under a flat coping.
    const attic = rect(2 * X - .3, 4.7);
    k.walls('stone', attic, 17.35, 20.45);
    k.flat('stone', offset(attic, .3), 21.02);
    k.band('trim', attic, 20.45, 21.02, .3, { under: true });
    k.band('trim', attic, 17.35, 17.85, .2, {});
    for (const u of [-1, 1]) for (const s of [-1, 1]) k.block('trim', [u * 6, 19.15, s * 2.45], [3.7, 2.6, .24], { skip: s > 0 ? 'nb' : 'sb' });
    // Roadway kerb stones at the feet of the passage.
    if (near) for (const u of [-1, 1]) for (const s of [-1, 1]) k.block('trim', [u * (O - .25), .4, s * (Z - .1)], [.5, .8, .9]);
  });
  return k.finish();
}
