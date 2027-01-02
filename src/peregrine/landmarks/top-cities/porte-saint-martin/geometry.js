import * as THREE from 'three';
import { masonry, rect } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: centre of the arch, X along its width, faces to -Z and +Z.
export const W = 17, D = 4.6;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'relief' } }), { near } = k, H = D / 2, X = W / 2;
  const ARCHES = [{ u: X, w: 5.2, y0: 0, y1: 10.4 }, { u: X - 5.75, w: 2.7, y0: 0, y1: 5.4 }, { u: X + 5.75, w: 2.7, y0: 0, y1: 5.4 }].map((o) => ({ ...o, arch: true, glass: null, depth: H, side: 'stone', steps: near ? 14 : 8 }));
  // The carved field hugs the big arch, so the bosses stop short of a stepped outline of it.
  const CLEAR = [-1, 1].flatMap((s) => [[6.5, 8.5, 3.75], [8.5, 9.7, 3.3], [9.7, 10.7, 2.5], [10.7, 11.7, 1.3]].map(([y0, y1, x]) => ({ u: X + s * (x + 8.1) / 2, w: 8.1 - x, y0, y1 })));
  const wedges = (mat, u, y0, r, w, by, n) => { for (let i = 0; i < n; i++) { const g = near ? .1 : 0, t0 = (i + g) / n * Math.PI, t1 = (i + 1 - g) / n * Math.PI, R = r + w * (i % 2 ? 1 : .86), q = (d, t, z) => [u - X + Math.cos(t) * d, y0 + Math.sin(t) * d, -z], m = (t0 + t1) / 2; k.quad(mat, q(r, t0, by), q(R, t0, by), q(R, t1, by), q(r, t1, by), [0, 0, -1]); k.quad(mat, q(R, t0, 0), q(R, t0, by), q(R, t1, by), q(R, t1, 0), [Math.cos(m), Math.sin(m), 0]); k.quad(mat, q(r, t0, 0), q(r, t0, by), q(r, t1, by), q(r, t1, 0), [-Math.cos(m), -Math.sin(m), 0]); if (near) for (const [t, s] of [[t0, 1], [t1, -1]]) k.quad(mat, q(r, t, 0), q(R, t, 0), q(R, t, by), q(r, t, by), [Math.sin(t) * s, -Math.cos(t) * s, 0]); } };
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    for (const r of [0, Math.PI]) k.within({ r }, () => k.within({ z: -H }, () => {
      const a = [-X, 0], c = [X, 0];
      // Bossed stone: bright blocks proud of a darker joint, cut back round arches and reliefs.
      k.wall('joint', a, c, 0, 13.1, ARCHES);
      k.courses('stone', a, c, 0, 13.1, [...ARCHES, ...CLEAR], { pitch: near ? .82 : 1.64, h: near ? .66 : 1.36, by: near ? .13 : .2, rim: near ? .12 : .2, from: .08 });
      for (const o of ARCHES) wedges('stone', o.u, o.y1 - o.w / 2, o.w / 2, o.w > 4 ? 1.15 : .85, .34, o.w > 4 ? near ? 23 : 11 : near ? 13 : 7);
      k.block('stone', [0, 11.4, -.3], [1.1, 1.9, .6], { skip: 's' });
      for (const s of [-1, 1]) {
        const m = near ? .16 : .22, arc = [...Array(near ? 9 : 5)].map((_, i, A) => { const t = i / (A.length - 1) * 1.23; return [s * 3.72 * Math.cos(t), 7.8 + 3.72 * Math.sin(t)]; });
        const field = [[s * 8.1, 6.5], [s * 8.1, 11.7], [s * 1.24, 11.7], ...arc.slice(0, -1).reverse(), [s * 3.72, 6.5]], tris = THREE.ShapeUtils.triangulateShape(field.map((p) => new THREE.Vector2(...p)), []);
        k.poly('relief', field.map(([x, y]) => [x, y, -m]), [0, 0, -1], tris);
        if (near) { k.block('stone', [s * 8.1, 9.1, -.2], [.24, 5.4, .4], { skip: 's' }); for (const y of [6.4, 11.8]) { const x0 = y < 7 ? 3.72 : 1.4; k.block('stone', [s * (x0 + 8.2) / 2, y, -.21], [8.2 - x0, .3, .42], { skip: 's' }); } }
        // Allegorical groups: a seated victor among standing, kneeling and falling figures, thinning out over the arch.
        const crowd = near ? [[7.5, 6.6, 3.4, -.5], [6.7, 6.6, 2.4], [5.8, 7.2, 4, .8], [5.1, 6.6, 2.1], [4.4, 6.6, 3.2, .6], [6.4, 9.6, 1.8], [4.3, 9.9, 1.6, .7], [7.3, 10.1, 1.4], [3.3, 10.5, 1.1]] : [[7, 6.7, 3.4, .5], [5.7, 6.7, 4.2, .9], [4.4, 6.7, 3, -.5]];
        for (const [x, y, h, arm] of crowd) k.figure('figure', s * x, y, -.3, h, s * (x - 5.8) * .2, { arm: arm && arm * s });
        if (near) for (const [x, y, a, b] of [[6.9, 6.9, 1.1, .5], [5.2, 6.95, 1.2, .5], [5.4, 9.4, 1, .45]]) k.boss('figure', s * x, y, -.16, a, b, .32, x, 9);
      }
      // Entablature on heavy consoles.
      if (near) for (let i = 0; i < 17; i++) k.block('stone', [-X + .5 + i, 13.75, -.36], [.42, .75, .72], { skip: 's' });
      k.wall('relief', a, c, 13.1, 14.15);
      // Attic with its inscription tablet.
      k.wall('stone', [-X + .5, .5], [X - .5, .5], 14.7, 17);
      const z = .32; if (near) k.quad('relief', [-5.4, 15.05, z], [5.4, 15.05, z], [5.4, 16.6, z], [-5.4, 16.6, z], [0, 0, -1]);
      if (near) for (let j = 0; j < 3; j++) k.block('joint', [0, 15.35 + j * .48, .2], [[9.4, 8.6, 7][j], .16, .24], { skip: 's' });
      if (near) for (const y of [14.95, 16.7]) k.block('stone', [0, y, .27], [11.2, .2, .46], { skip: 's' });
    }));
    for (const s of [-1, 1]) {
      const a = s > 0 ? [X, -H] : [-X, H], c = s > 0 ? [X, H] : [-X, -H];
      k.wall('joint', a, c, 0, 13.1); k.courses('stone', a, c, 0, 13.1, [], { pitch: near ? .82 : 1.64, h: near ? .66 : 1.36, by: near ? .13 : .2, from: .08 }); k.wall('relief', a, c, 13.1, 14.15);
      k.wall('stone', s > 0 ? [X - .5, -H + .5] : [-X + .5, H - .5], s > 0 ? [X - .5, H - .5] : [-X + .5, -H + .5], 14.7, 17);
    }
    k.band('stone', rect(W, D), 13, 13.3, near ? .28 : .55, { under: true }); k.band('stone', rect(W, D), 14.15, 14.7, .85, { under: true, lid: true });
    k.band('stone', rect(W - 1, D - 1), 17, 17.35, .3, { under: true, lid: true });
  });
  return k.finish();
}
