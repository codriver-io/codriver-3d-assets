import { masonry, rect, circle, outward, bays, offset } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the plot at grade on avenue George V, the front faces -Z, the nave runs back along +Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', shade: 'glass', door: 'glass', gilt: 'stone' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const F = -22.4, B = 21.4, win = (w, y0, y1, o = {}) => ({ w, y0, y1, arch: w * .8, pointed: true, depth: .4, glass: 'glass', mull: near && w > 2 ? 1 : 0, ...o });
    // Nave front: one great window between buttresses under a steep gable.
    const N0 = -12.7, N1 = -3, NX = -7.85, H = 16.2, R = 22.4;
    k.wall('stone', [N0, F], [N1, F], 0, H, [{ u: 4.85, ...win(6, 5.6, 15.4, { mull: near ? 3 : 0, bar: .13, steps: near ? 14 : 8 }) }], { top: [[9.7, H], [4.85, R + .5], [0, H]] });
    if (near) k.within({ x: NX, y: 18, z: F }, () => { k.block('glass', [0, .3, -.03], [.9, 1.6, .06], { skip: 's' }); });
    k.within({ x: NX, z: F }, () => { k.course('trim', 0, 9.7, 4.7, 5.1, .3); for (const s of [-1, 1]) k.quad('trim', [s * 5.1, H + .1, -.35], [0, R + .9, -.35], [0, R + .1, -.35], [s * 4.5, H + .1, -.35], [0, 0, -1]); });
    for (const x of [N0, N1]) { k.block('stone', [x, 5.6, F - .5], [1.5, 11.2, 1.7]); k.block('stone', [x, 13.6, F - .1], [1.3, 5, 1.1], { skip: 'bs' }); k.pinnacle('trim', x, F, 1.1, 16.1, 18.6, 22.2); }
    k.within({ x: NX, z: (F + B) / 2, r: Math.PI / 2 }, () => k.roof('slate', B - F, 10.4, H, R - H, {}));
    k.wall('stone', [N1, B], [N0, B], 0, H, [{ u: 4.85, ...win(5, 6, 14.6, { mull: near ? 2 : 0 }) }], { top: [[9.7, H], [4.85, R], [0, H]] });
    // Clerestory over the two aisles.
    const L = B - F, n = 8;
    k.wall('stone', [N1, F], [N1, B], 8.7, H, bays(n, 0, L, win(1.9, 10.4, 14.8))); k.wall('stone', [N0, B], [N0, F], 8.7, H, bays(n, 0, L, win(1.9, 10.4, 14.8)));
    // Aisle to the right of the front, with a lean-to roof.
    k.wall('stone', [-19.6, F + .3], [N0, F + .3], 0, 7.4, [{ u: 3.2, ...win(2.6, 0, 5, { depth: .9, glass: 'door' }) }], { top: [[6.9, 9.4], [0, 7.2]] });
    k.wall('stone', [-19.6, B], [-19.6, F + .3], 0, 7.2, bays(7, 0, L - .3, win(1.8, 2.4, 6.2))); k.quad('slate', [-20, 7.1, F + .3], [-20, 7.1, 8], [N0, 9.7, 8], [N0, 9.7, F + .3], [-.3, 1, 0]);
    for (let i = 0; i <= 7; i++) k.block('stone', [-20, 3.1, F + .9 + i * 6.1], [.9, 6.2, .9], { skip: 'be' });
    // Taller choir chapel at the back of that aisle.
    k.walls('stone', outward([[-19.6, 8], [N0, 8], [N0, B], [-19.6, B]]), 7.2, 14.2, (i, l) => (l > 10 ? bays(3, 0, l, win(1.7, 8.6, 12.6)) : []), { skip: [1] }); k.within({ x: -16.15, z: 14.7, r: Math.PI / 2 }, () => k.roof('slate', 13.4, 7.4, 14.2, 2.4, { gable: 'stone' })); k.wall('stone', [N0, B], [-19.6, B], 0, 7.2, []);
    // Aisle and cloister walk on the tower side.
    k.wall('stone', [N1, F + .8], [5.6, F + .8], 0, 7.4, [{ u: 4.3, ...win(3.2, 2.8, 6.8, { mull: near ? 2 : 0 }) }], { top: [[8.6, 7], [0, 9.4]] }); k.quad('slate', [N1, 9.7, F + .8], [N1, 9.7, B], [3.2, 7, B], [3.2, 7, F + .8], [.3, 1, 0]); k.quad('slate', [3.2, 7, F + .8], [3.2, 7, -13.2], [5.7, 7, -13.2], [5.7, 7, F + .8], [0, 1, 0]);
    k.wall('stone', [3.2, -13.2], [3.2, B], near ? 4.4 : 4.6, 7, []); k.wall('stone', [5.6, -13.2], [5.6, 7.6], 0, 3.9, bays(6, 0, 20.8, { w: 2.3, y0: .9, y1: 3.2, arch: .8, pointed: true, depth: .3, glass: 'shade' })); k.quad('slate', [3.2, 4.6, -13.2], [3.2, 4.6, 7.6], [5.8, 3.9, 7.6], [5.8, 3.9, -13.2], [.3, 1, 0]);
    k.wall('stone', [3.2, B], [N1, B], 0, 7, [], { top: [[6.2, 9.7], [0, 7]] }); k.wall('stone', [3.2, 7.6], [3.2, B], 0, near ? 4.4 : 4.6); k.wall('stone', [5.6, 7.6], [3.2, 7.6], 0, 3.9, [], { top: [[2.4, 4.6], [0, 3.9]] });
    if (near) for (let i = 0; i < 7; i++) k.block('stone', [3.6, 5.2, -11 + i * 3.2], [.8, 2.4, .7], { skip: 'bw' });
    // Deanery and parish house round the cloister garden.
    const gabled = (x0, x1, z0, z1, y, h, along, list) => { const w = x1 - x0, d = z1 - z0; k.walls('stone', rect(w, d, (x0 + x1) / 2, (z0 + z1) / 2), 0, y, list); k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: along ? Math.PI / 2 : 0 }, () => k.roof('slate', along ? d : w, (along ? w : d) + .4, y, h, { gable: 'stone' })); };
    const rooms = (rows) => (i, l) => (l < 4 ? [] : rows.flatMap(([y0, y1]) => bays(Math.max(1, Math.round(l / 3.4)), 0, l, { w: 1.5, y0, y1, depth: .25, mull: near ? 1 : 0, bar: .07 })));
    gabled(14.8, 20.2, F, .4, 7.4, 3.2, true, rooms([[1, 3], [4.2, 6.2]])); gabled(14.4, 20.2, 4, 21.4, 10.4, 3.4, true, rooms([[1.2, 3.6], [4.8, 6.8], [7.8, 9.6]])); gabled(5.8, 14.4, 8, 21.4, 8.8, 3.6, true, rooms([[1.2, 3.6], [5, 7.4]]));
    // Bell tower: portal, paired windows, open belfry, corner pinnacles, tall stone spire.
    k.within({ x: 10.2, z: -18 }, () => {
      const W = 7.8, T = 36.6; k.walls('stone', rect(W, W), 0, T, (i, l) => [...(i ? [] : [{ u: l / 2, ...win(3.6, 0, 6.4, { depth: 1.1, glass: 'door', side: 'trim', keepDepth: true, mull: 0 }) }]), ...[-1.35, 1.35].flatMap((x) => [{ u: l / 2 + x, ...win(1.7, 13.4, 20) }, { u: l / 2 + x, ...win(2, 24.2, 34, { depth: .7, glass: 'shade', keepDepth: true, mull: near ? 1 : 0, bar: .1 }) }])]);
      k.sides(W, W, (s) => { if (s === 'n') { for (const q of [-1, 1]) k.quad('trim', [q * 3, 5.2, -.5], [0, 10, -.5], [0, 8.6, -.5], [q * 2.2, 5.2, -.5], [0, 0, -1]); if (near) k.archivolt('trim', [-3.9, 0], [3.9, 0], 3.9, 4.6, 1.85, .5, .4, { rise: 2 }); } for (const [y, h, by] of [[11.6, .5, .3], [22, .5, .3], [35.4, .4, .3]]) k.course('trim', 0, W, y, y + h, by); if (near) k.block('trim', [0, 23.2, -.12], [6, 1.2, .24], { skip: 's' }); });
      for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { k.block('stone', [x * 4, 11, z * 4], [2, 22, 2]); k.block('stone', [x * 3.95, 29, z * 3.95], [1.6, 14, 1.6], { skip: 'bt' }); k.pinnacle('trim', x * 3.7, z * 3.7, 1.9, 36, 41, 47.4); if (near) k.pinnacle('trim', x * 2.7, z * 2.7, .8, 37.6, 42.6, 45.6); }
      k.sides(W, W, (s, l) => k.balustrade('trim', -l / 2 + .8, l / 2 - .8, T, .2, { h: 1.2, t: .3, pitch: 3, gap: .7 })); k.flat('stone', rect(W, W), T);
      const o = circle(3.35, 8, 0, 0, Math.PI / 8); k.walls('stone', o, T, 40.4); k.spire('stone', o, 40.4, 82);
      const at = (y) => 3.35 * (82 - y) / 41.6 * .924; for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => { // lucarnes: gabled openings at the foot of the spire and higher up
        for (const [y, w, h] of near ? [[38, 1.7, 6], [51, 1.1, 3.2]] : [[38, 1.7, 6]]) { const z = -at(y + h) - (y < 45 ? .75 : .5); k.wall('trim', [-w / 2, z], [w / 2, z], y, y + h, [{ u: w / 2, ...win(w * .55, y + .5, y + h - .3, { depth: .25, glass: 'shade', mull: 0 }) }], { top: [[w, y + h], [w / 2, y + h + w * 1.5], [0, y + h]] }); for (const s of [-1, 1]) { k.quad('trim', [s * w / 2, y, z], [s * w / 2, y + h, z], [s * w / 2, y + h, z + 1.7], [s * w / 2, y, z + 1.7], [s, 0, 0]); k.quad('trim', [s * w / 2, y + h, z], [0, y + h + w * 1.5, z], [0, y + h + w * 1.5, z + 1.7], [s * w / 2, y + h, z + 1.7], [s, .5, 0]); } }
      });
      if (near) for (const y of [47, 56, 64, 72]) k.band('trim', circle(at(y) / .924, 8, 0, 0, Math.PI / 8), y, y + .3, .14, {});
      k.block('gilt', [0, 83.4, 0], [.2, 3.2, .2]); if (near) k.block('gilt', [0, 83.9, 0], [1.3, .2, .2], { skip: '' });
    });
  });
  return k.finish();
}
