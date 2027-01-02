import { masonry } from './chateau-borely-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: -Z is the garden front towards the basin, +Z the courtyard. y = 0 is the terrace.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone' } }), { near } = k;
  const X = 21.4, Z = 10.7, END = 14.6, MID = 6.5, CORN = 11.9, TOP = 13.4, ATT = 16.1;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const pair = (u) => [{ u, w: 1.45, y0: .9, y1: 4.5, depth: .35, mull: 1, bar: .05 }, { u, w: 1.45, y0: 6.7, y1: 10, depth: .35, mull: 1, bar: .05 }], attic = (u) => ({ u, w: 1.4, y0: 12.9, y1: 14.9, depth: .3, mull: 1, bar: .05 });
    const dress = (us) => { if (!near) return; for (const u of us) { for (const [y0, y1] of [[.9, 4.5], [6.7, 10]]) { k.slab('trim', u - 1, u + 1, y1, y1 + .3, .14); k.slab('trim', u - 1, u + 1, y0 - .25, y0, .2); } } };
    for (const s of [-1, 1]) { const at = (x, z) => [-s * x, s * z], F = Z, R = Z - .8; // s = -1 garden front, 1 court front
      // End bays stand a little forward; three bays recede between them and the middle.
      for (const e of [-1, 1]) { const a = e < 0 ? [-X, F] : [END, F], c = e < 0 ? [-END, F] : [X, F], L = X - END; k.wall('stone', at(...a), at(...c), 0, CORN, pair(L / 2)); k.face(at(...a), at(...c), () => { dress([L / 2]); for (const u of [0, L - .7]) k.slab('trim', u, u + .7, .4, CORN - .6, .1); });
        const a2 = e < 0 ? [-END, R] : [MID, R], c2 = e < 0 ? [-MID, R] : [END, R], L2 = END - MID, us = [1.3, L2 / 2, L2 - 1.3]; k.wall('stone', at(...a2), at(...c2), 0, CORN, us.flatMap(pair)); k.face(at(...a2), at(...c2), () => dress(us)); }
      k.wall('stone', at(-END, F), at(-END, R), 0, CORN); k.wall('stone', at(END, R), at(END, F), 0, CORN); k.wall('stone', at(-MID, R), at(-MID, F), 0, ATT); k.wall('stone', at(MID, F), at(MID, R), 0, ATT);
      const L = 2 * MID, us = [2.6, MID, L - 2.6]; k.wall('stone', at(-MID, F), at(MID, F), 0, ATT, us.flatMap((u) => [...pair(u), attic(u)]));
      k.face(at(-MID, F), at(MID, F), () => { dress(us); if (near) for (const u of us) k.slab('trim', u - 1, u + 1, 14.9, 15.15, .14); for (const u of [.4, 4.55, L - 4.55, L - .4]) k.slab('stone', u - .4, u + .4, 6, ATT - .6, .16); k.pediment('trim', 'stone', 0, L, ATT, 2.9, { t: .45, by: .5, over: .4, back: 2 }); for (const [dx, r] of near ? [[0, .95], [-1.6, .7], [1.6, .7], [-2.9, .45], [2.9, .45]] : [[0, 1.2]]) k.boss('trim', L / 2 + dx, ATT + 1.15, -.02, r, r * .85, .22, dx, 7);
        // Pillared porch carrying the balcony.
        for (const u of [.5, 4.55, L - 4.55, L - .5]) { k.block('trim', [u, 2.6, -1.7], [.75, 5.2, .75], { skip: 'bt' }); if (near) k.block('trim', [u, 5.05, -1.7], [.95, .3, .95], { skip: 't' }); } k.block('trim', [L / 2, 5.5, -1.1], [L + .3, .6, 2.2], { skip: 's' }); k.balustrade('trim', 0, L, 5.8, .95, { z: -1.95, pitch: .4, posts: 3 }); const st = near ? 4 : 2; for (let i = 0; i < st; i++) { const h = .8 * (i + 1) / st, d = 4.4 - 1.6 * i / (st - 1); k.block('trim', [L / 2, h / 2, -d / 2], [L + 3 - 2.4 * i / (st - 1), h, d], { skip: 'sb' }); } });
    }
    // Short ends, five bays.
    for (const s of [-1, 1]) { const a = [s * X, -s * Z], c = [s * X, s * Z], L = 2 * Z, us = [2, 6.3, L / 2, L - 6.3, L - 2]; k.wall('stone', a, c, 0, CORN, us.flatMap(pair)); k.face(a, c, () => { dress(us); for (const u of [0, L - .7]) k.slab('trim', u, u + .7, .4, CORN - .6, .1); }); }
    // Plinth, string course, cornice and balustraded parapet round the whole plan.
    const plan = [[-X, -Z], [-END, -Z], [-END, -Z + .8], [-MID, -Z + .8], [-MID, -Z], [MID, -Z], [MID, -Z + .8], [END, -Z + .8], [END, -Z], [X, -Z], [X, Z], [END, Z], [END, Z - .8], [MID, Z - .8], [MID, Z], [-MID, Z], [-MID, Z - .8], [-END, Z - .8], [-END, Z], [-X, Z]];
    k.band('trim', plan, 5.6, 5.95, .2); k.band('trim', plan, CORN - .4, CORN + .15, .55, { lid: true, under: true }); if (near) k.band('trim', plan, .02, .6, .12);
    k.sides(plan, (L, i) => { if (i === 4 || i === 14 || L < 1) return; const y = CORN + .15, n = Math.round(L / 3.5), p = L / n; if (!near) { k.slab('stone', 0, L, y, TOP, .32, 'b', -.4); return; } for (let j = 0; j <= n; j++) k.slab('stone', j ? (j - .5) * p + 1.05 : 0, j < n ? (j + .5) * p - 1.05 : L, y, TOP - .2, .32, 'bt', -.4); k.slab('trim', 0, L, TOP - .2, TOP, .42, '', -.45); for (let j = 0; j < n; j++) { const u = (j + .5) * p; k.slab('trim', u - 1.05, u + 1.05, y, y + .15, .32, 'b', -.4); for (let i = 0; i < 6; i++) k.slab('trim', u - 1.05 + (i + .5) * .35 - .08, u - 1.05 + (i + .5) * .35 + .08, y + .15, TOP - .2, .16, 'bt', -.32); } });
    // Dark hipped roofs behind the parapet, the gabled middle running through, chimneys and small dormers.
    for (const s of [-1, 1]) { const w = X - MID - .6; k.roof('roof', w, 2 * Z - 2, CORN + .15, 5.4, { x: s * (MID + w / 2), z: 0, ...(s > 0 ? { hipE: 5.5 } : { hipW: 5.5 }) }); for (const [x, z] of [[10.6, 0], [15.4, -3.4], [15.4, 3.2], [15.8, 0]]) k.block('stone', [s * x, 16.9, z], [z ? .9 : 2.2, 2.4, z ? 2.2 : 1]);
      if (near) for (const x of [9.6, 12.2, 14.8]) for (const z of [-1, 1]) { k.block('roof', [s * x, 13.3, z * 6.6], [1.4, 1.6, 2.6], { skip: 'b' }); k.block('trim', [s * x, 13.35, z * 7.97], [1.75, 1.7, .14], { skip: 'b' }); k.block('glass', [s * x, 13.5, z * 8.12], [.95, .9, .16], { skip: 'b' }); }
      k.wall('stone', s > 0 ? [MID, -Z] : [-MID, Z], s > 0 ? [MID, Z] : [-MID, -Z], CORN, ATT); }
    // The middle roof runs front to back: one pale slope, one dark like the wings.
    for (const s of [-1, 1]) { const e = MID + .45, z = Z - .3; k.quad(s < 0 ? 'tile' : 'roof', [s * e, ATT + .05, -z], [0, ATT + 3, -z], [0, ATT + 3, z], [s * e, ATT + .05, z], [s, 1.5, 0]); }
  });
  return k.finish();
}
