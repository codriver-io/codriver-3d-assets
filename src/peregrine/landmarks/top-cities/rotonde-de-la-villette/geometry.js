import { masonry, rect, circle, outward, bays, offset } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: axis of the round tower at grade; pillared porches face +X and -X, closed fronts face -Z and +Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', shade: 'glass', door: 'glass' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const S = 14.65, H = 6, R = 11.8;
    // Square base of banded stone with low windows, four shallow arms and four plain pediments.
    k.sides(2 * S, 2 * S, (s, L) => {
      const porch = s === 'e' || s === 'w', W = porch ? 17 : 17.6, by = 3.1, a = [-W / 2, 0], win = (u, o = {}) => ({ u, w: 1.2, y0: 2.6, y1: 4.4, depth: .35, ...o });
      for (const q of [-1, 1]) { const A = q < 0 ? [-L / 2, 0] : [W / 2, 0], C = q < 0 ? [-W / 2, 0] : [L / 2, 0]; k.wall('stone', A, C, 0, H, [win(1.7), win(4.1)]); if (near) k.courses('trim', A, C, 0, 5, [win(1.7), win(4.1)], { pitch: 1, h: .82, by: .1, rim: .1, from: .1 }); }
      if (porch) { // eight square piers before a dark porch
        k.wall('shade', a, [W / 2, 0], 0, H, [{ u: W / 2, w: 1.8, y0: 0, y1: 3.8, depth: .4, glass: 'door' }, win(2.6, { y0: 1 }), win(5.4, { y0: 1 }), win(W - 5.4, { y0: 1 }), win(W - 2.6, { y0: 1 })]); for (let i = 0; i < 8; i++) { const x = -W / 2 + .7 + i * (W - 1.4) / 7; k.block('stone', [x, 2.5, -by + .55], [1.05, 5, 1.05], { skip: 'tb' }); if (near) { k.block('trim', [x, 4.85, -by + .55], [1.4, .35, 1.4], { skip: '' }); k.block('trim', [x, .2, -by + .55], [1.35, .4, 1.35], {}); } } k.quad('shade', [-W / 2, 4.98, -by], [W / 2, 4.98, -by], [W / 2, 4.98, 0], [-W / 2, 4.98, 0], [0, -1, 0]); k.block('step', [0, .1, -by / 2 - .3], [W + .8, .2, by + .6], {});
        k.wall('stone', [-W / 2, -by], [W / 2, -by], 5, H, []); for (const q of [-1, 1]) k.wall('stone', q < 0 ? [q * W / 2, 0] : [q * W / 2, -by], q < 0 ? [q * W / 2, -by] : [q * W / 2, 0], 5, H, []);
      } else { const list = [{ u: W / 2, w: 1.9, y0: 0, y1: 3.9, depth: .4, glass: 'door' }, ...[2, 4.6, W - 4.6, W - 2].map((u) => win(u))]; k.wall('stone', [-W / 2, -by], [W / 2, -by], 0, H, list); if (near) k.courses('trim', [-W / 2, -by], [W / 2, -by], 0, 5, list, { pitch: 1, h: .82, by: .1, rim: .1, from: .1 }); for (const q of [-1, 1]) k.wall('stone', q < 0 ? [q * W / 2, 0] : [q * W / 2, -by], q < 0 ? [q * W / 2, -by] : [q * W / 2, 0], 0, H, []); }
      for (const q of [-1, 1]) k.course('trim', q * (L / 2 + W / 2) / 2, (L - W) / 2 + (q ? .6 : 0), H - .75, H, .5); k.within({ z: -by }, () => { k.pediment('trim', 0, W + 1, H - .1, 1.75, .55, by + 3, { rim: .32, field: 'stone', roof: 'roof', set: .3 }); if (near) for (let i = 0; i < 17; i++) k.block('trim', [-W / 2 + .5 + i * (W - 1) / 16, H - .35, -.25], [.45, .4, .5], { skip: 's' }); });
    });
    k.flat('roof', rect(2 * S, 2 * S), H, true, [circle(R, near ? 40 : 20).reverse()]);
    // Round tower: twenty arches on paired columns before a ring gallery.
    const n = 20, seg = near ? 80 : 40, at = (r, t) => [r * Math.cos(t), r * Math.sin(t)]; k.lathe('trim', 0, 0, [[R + .75, H], [R + .75, H + .5], [R + .35, H + .5], [R + .35, H + .95], [9.4, H + .95]], seg / 2, { crisp: true }); k.lathe('gallery', 0, 0, [[9.4, H + .95], [9.4, 13.1]], seg / 2); k.lathe('shade', 0, 0, [[R, 13.1], [9.4, 13.1]], seg / 2, { crisp: true });
    const spring = 11.3, y1 = 17, a = Math.PI * 2 / n;
    for (let i = 0; i < n; i++) { const t = (i + .5) * a; k.edge(at(R / Math.cos(a / 2), t - a / 2), at(R / Math.cos(a / 2), t + a / 2), (L) => {
      k.wall('stone', [-L / 2, 0], [L / 2, 0], spring, y1, [{ u: L / 2, w: L - 1.5, y0: spring, y1: spring + (L - 1.5) / 2, arch: true, depth: .75, glass: null, steps: near ? 10 : 6 }, { u: L / 2, w: .95, y0: 14.5, y1: 15.6, depth: .3, glass: 'glass' }]);
      for (const s of [-1, 1]) { const x = s * (L / 2 - .42); k.lathe('stone', x, .45, near ? [[.36, H + .95], [.3, 10.8]] : [[.38, H + .95], [.36, spring]], near ? 8 : 4); if (near) { k.block('trim', [x, 10.95, .45], [.8, .3, .9], { skip: '' }); } } k.block('stone', [L / 2, 11.2, .42], [1.5, .22, .95], { skip: '' }); k.quad('shade', [-L / 2, spring, .75], [-L / 2 + .75, spring, .75], [-L / 2 + .75, 13.1, .75], [-L / 2, 13.1, .75], [0, 0, 1]);
      if (near) { k.quad('glass', [-.55, H + 1.1, 2.3], [.55, H + 1.1, 2.3], [.55, 10.4, 2.3], [-.55, 10.4, 2.3], [0, 0, -1]); k.archivolt('trim', [-L / 2, 0], [L / 2, 0], L / 2, spring, (L - 1.5) / 2, .3, .12, {}); }
    }); }
    // Frieze of flat brackets, deep cornice, blocking course and the sunken centre of the roof.
    k.lathe('trim', 0, 0, [[R, 16], [R + (near ? .3 : .55), 16.05], [R + (near ? .3 : .55), 16.35], [R, 16.4]], seg / 2, { crisp: true }); if (near) for (let i = 0; i < 60; i++) k.within({ r: i / 60 * Math.PI * 2 }, () => k.block('trim', [0, 16.72, -R - .2], [.5, .6, .5], { skip: 's' }));
    k.lathe('trim', 0, 0, [[R, 17], [R + 1, 17.1], [R + 1, 17.6], [R + .2, 17.7]], seg / 2, { crisp: true }); k.lathe('stone', 0, 0, [[R + .2, 17.7], [R + .1, 18.3], [R - .8, 18.3]], seg / 2, { crisp: true }); k.lathe('roof', 0, 0, [[R - .8, 18.3], [9.2, 17.9]], seg / 2, { crisp: true }); k.lathe('copper', 0, 0, [[9.2, 17.9], [5, 16.6]], seg / 2, { crisp: true }); k.lathe('trim', 0, 0, [[5, 16.6], [5, 17], [4.7, 17]], near ? 24 : 12, { crisp: true }); k.lathe('sky', 0, 0, [[4.7, 17], [0, 17.9]], near ? 24 : 12);
  });
  return k.finish();
}
