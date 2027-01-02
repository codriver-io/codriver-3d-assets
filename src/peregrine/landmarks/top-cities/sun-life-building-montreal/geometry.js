import { masonry, rect, outward, offset } from './sun-life-building-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: the building's long axis is X (towards the south-east, SPEC.axisDeg), +Z is the Dorchester Square front.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'wall', door: 'shade', deck: 'roof' } }), { near } = k;

  /** The four faces of a rectangle, walked with the outside on the left: front +Z, back -Z, east +X, west -X. */
  const faces = (x0, x1, z0, z1) => ({ front: [[x1, z1], [x0, z1]], back: [[x0, z0], [x1, z0]], east: [[x1, z0], [x1, z1]], west: [[x0, z1], [x0, z0]] });
  const box = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const len = ([a, c]) => Math.hypot(c[0] - a[0], c[1] - a[1]);
  /** Point `u` metres along a face, `d` metres behind it. */
  const at = ([a, c], u, d = 0) => { const L = len([a, c]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L; return [a[0] + ux * u - uz * d, a[1] + uz * u + ux * d]; };
  /** Flat panes on a face, optionally on a plane `d` behind it (a colonnade's inner wall). */
  const panes = (f, y0, y1, nu, nv, o = {}) => k.grid('glass', at(f, 0, o.d || 0), at(f, len(f), o.d || 0), y0, y1, nu, nv, { by: near ? .14 : .28, ...o });
  /** Cornice: a proud moulding, lidded; the soffit shows from the street. */
  const cornice = (ring, y0, y1, by) => k.band('trim', ring, y0, y1, by, { under: true });
  /** Parapet round a roof: outer face, coping and the inner face down to the roof. */
  const parapet = (ring, y0, y1, by = .25, t = .6) => {
    const R = outward(ring), O = offset(R, by), I = offset(R, -t);
    k.walls('trim', O, y0, y1, null, { keep: true }); k.walls('trim', [...I].reverse(), y0, y1, null, { keep: true });
    k.flat('trim', O, y1, true, [[...I].reverse()]);
    if (near) O.forEach((p, i) => { const q = O[(i + 1) % O.length], f = [p, q], L = len(f); if (L > 8) k.grid('shade', p, q, y0 + .2, y1 - .3, Math.floor(L / 1.6), 1, { fu: .38, fv: 1, by: .11 }); });
  };
  /** Square pilaster strips between window bays. */
  const pilasters = (f, u0, u1, n, y0, y1, w = .9, by = .45) => { const L = len(f); if (L <= 0) return; const r = Math.atan2(f[1][1] - f[0][1], f[1][0] - f[0][0]);
    k.within({ x: f[0][0], z: f[0][1], r }, () => { for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0) * i / n; k.block('trim', [u, (y0 + y1) / 2, -by / 2], [w, y1 - y0, by], { skip: 'sb' }); } }); };
  /** A free-standing column: round shaft on a block base under a block capital. */
  const column = (x, z, r, y0, y1) => {
    if (near) k.column('trim', x, z, r, y0, y1, { seg: 8, base: r * 1.1, cap: r * 1.8 });
    else k.lathe('trim', x, z, [[r * 1.15, y0], [r, y1]], 4, { facet: true });
  };
  /**
   * A face with a colonnade: the wall between two end pavilions is cut back `deep` metres from
   * y0 to y1, `spots` (metres along the field) carry columns on the face line, windows sit behind.
   */
  const colonnade = (f, pav, y0, y1, { deep = 2.6, r = .7, spots, rows, bays: nb, wallY0, wallY1 }) => {
    const L = len(f), field = L - 2 * pav;
    k.wall('wall', f[0], f[1], wallY0, wallY1, [{ u: L / 2, w: field, y0, y1, depth: deep, glass: 'shade', side: 'shade', keepDepth: true }]);
    panes(f, y0 + .5, y1 - .8, nb, rows, { d: deep, u0: pav, u1: L - pav, fu: .5, fv: .68 });
    for (const s of spots) column(...at(f, pav + s, r + .15), r, y0, y1);
  };
  const even = (n, field, inset) => Array.from({ length: n }, (_, i) => inset + (field - 2 * inset) * i / (n - 1));
  const paired = (n, field, gap) => Array.from({ length: n }, (_, i) => (i + .5) * field / n).flatMap((u) => [u - gap / 2, u + gap / 2]);

  k.within({ r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // ---- Base block: ground floor, giant order over three storeys, entablature, attic, balustrade (33 m).
    const B = [-63, 64.4, -32, 31.5], baseRing = box(...B), court = [39, 51, -14, 15], hole = outward(box(...court)).reverse();
    const base = faces(...B);
    for (const [name, f] of Object.entries(base)) {
      const L = len(f), pav = name === 'front' || name === 'back' ? 13 : 10, field = L - 2 * pav;
      // Ground floor: arched openings, taller doorways in the end pavilions.
      const n = Math.round(field / 5), ground = [];
      for (let i = 0; i < n; i++) ground.push({ u: pav + (i + .5) * field / n, w: 2.5, y0: 1, y1: 5.8, arch: true, depth: .55, side: 'shade', steps: near ? 6 : 3 });
      for (const u of [pav / 2, L - pav / 2]) ground.push({ u, w: 3.4, y0: 0, y1: 6.2, arch: name === 'front', depth: .9, glass: 'door', side: 'shade', steps: near ? 8 : 3 });
      if (name === 'back') {
        k.wall('wall', f[0], f[1], 0, 33, ground);
        pilasters(f, pav, L - pav, near ? n : Math.round(n / 2), 7.2, 24, 1.3, .5);
        panes(f, 8.4, 23.4, near ? n : Math.ceil(n / 2), 3, { u0: pav, u1: L - pav, fu: .46, fv: .66 });
      } else {
        const nc = Math.round((field - 3) / 4.8) + 1;
        colonnade(f, pav, 7.2, 24.2, { wallY0: 0, wallY1: 33, deep: 2.4, r: .85, rows: 3, bays: nc - 1, spots: even(nc, field, 1.3) });
        // Ground openings are panes in moulded frames: the wall behind already carries the colonnade's recess.
        for (const q of ground) { const u0 = q.u - q.w / 2, u1 = q.u + q.w / 2; k.grid(q.glass || 'glass', f[0], f[1], Math.max(q.y0, .05), q.y1, 1, 1, { u0, u1, fu: 1, fv: 1, by: near ? .1 : .28 }); }
        if (near) for (const q of ground) k.surround('trim', f[0], f[1], [{ ...q, y0: Math.max(q.y0, .05) }], .35, .36, { jambs: true, steps: 5, nosill: true });
      }
      // Pavilion windows, three storeys, with a pediment over each doorway.
      for (const u0 of [1.2, L - pav + 1.2]) { panes(f, 8.4, 23.4, 2, 3, { u0, u1: u0 + pav - 2.4, fu: .42, fv: .56 }); }
      if (near) for (const u of [pav / 2, L - pav / 2]) { const p = (du, y, d) => { const [x, z] = at(f, u + du, -d); return [x, y, z]; }; const out = [(f[1][1] - f[0][1]) / L, 0, -(f[1][0] - f[0][0]) / L];
        k.poly('trim', [p(-2.4, 6.7, .5), p(2.4, 6.7, .5), p(0, 8, .5)], out); k.quad('trim', p(-2.4, 6.7, 0), p(2.4, 6.7, 0), p(2.4, 6.7, .5), p(-2.4, 6.7, .5), [0, -1, 0]);
        for (const s of [-1, 1]) k.quad('trim', p(s * 2.4, 6.7, 0), p(s * 2.4, 6.7, .5), p(0, 8, .5), p(0, 8, 0), [0, 1, 0]); }
      // Attic storey of small paired windows under the main cornice.
      panes(f, 28.3, 31.2, Math.round(L / (near ? 2.6 : 5.2)), 1, { u0: 1, u1: L - 1, fu: near ? .48 : .55, fv: .86 });
    }
    cornice(baseRing, 6.6, 7.2, .35);
    cornice(baseRing, 24.2, 25.4, .55);
    cornice(baseRing, 26.6, 27.4, 1.0);
    cornice(baseRing, 31.9, 33, 1.3);
    parapet(baseRing, 33, 34.4, .6);
    k.flat('roof', baseRing, 33, true, [hole]);

    // ---- Set-back storeys over the base (to 40 m).
    const S = [-61.6, 62.6, -30.4, 29.8], setRing = box(...S);
    for (const f of Object.values(faces(...S))) { const L = len(f); k.wall('wall', f[0], f[1], 33, 40, []); panes(f, 34, 39.4, Math.round(L / (near ? 2.9 : 5.8)), 2, { u0: 1, u1: L - 1, fu: .46, fv: .66 }); }
    cornice(setRing, 39.2, 40.2, .8); parapet(setRing, 40.2, 41.2, .2);
    k.flat('roof', setRing, 40, true, [hole]);

    // ---- Light court in the south-east wing: floor at 17 m, walls up to the wing roof.
    k.flat('roof', box(...court), 17);
    { const cr = hole; cr.forEach((p, i) => { const q = cr[(i + 1) % cr.length], f = [p, q], L = len(f); k.wall('shade', p, q, 17, 54, []); panes(f, 19, 52, Math.round(L / (near ? 3.2 : 6.4)), near ? 9 : 5, { u0: .8, u1: L - .8, fu: .46, fv: .6 }); }); }

    // ---- The two 54 m wings, each with a colonnade on its end.
    for (const [x0, x1, z0, z1, end] of [[-57, -30, -26.8, 24.6, 'west'], [30, 57, -25, 26, 'east']]) {
      const F = faces(x0, x1, z0, z1), ring = box(x0, x1, z0, z1);
      for (const name of ['front', 'back', end]) {
        const f = F[name], L = len(f);
        if (name === end) {
          colonnade(f, 8, 42.6, 50.6, { wallY0: 40, wallY1: 54, deep: 2.2, r: .6, rows: 2, bays: 9, spots: even(10, L - 16, 1) });
          for (const u0 of [1, L - 7]) panes(f, 41, 53, 2, 3, { u0, u1: u0 + 6, fu: .42, fv: .58 });
        } else {
          k.wall('wall', f[0], f[1], 40, 54, []);
          const u0 = 1.2, u1 = L - 1.2, nw = near ? 6 : 3;
          panes(f, 41, 50.8, nw, near ? 3 : 2, { u0, u1, fu: .44, fv: .66 });
          pilasters(f, u0, u1, nw, 41, 50.8, .9, .4);
          panes(f, 51.6, 53.2, nw, 1, { u0, u1, fu: .46, fv: .8 });
        }
      }
      cornice(ring, 50.7, 51.5, .7);
      cornice(ring, 53.2, 54.2, 1.1);
      parapet(ring, 54.2, 55.4, .5);
      if (end === 'east') k.flat('deck', ring, 54, true, [hole]); else k.flat('deck', ring, 54);
    }

    // ---- The tower: a 74 x 52 m shaft with notched corners.
    const T = [[-36.5, 20], [-30, 20], [-30, 26], [31, 26], [31, 20], [37.5, 20], [37.5, -20], [31, -20], [31, -26.6], [-30, -26.6], [-30, -20], [-36.5, -20]];
    const R = outward(T), majors = [], minors = [];
    R.forEach((p, i) => { const f = [p, R[(i + 1) % R.length]]; (len(f) > 20 ? majors : minors).push(f); });
    for (const f of minors) { const L = len(f); k.wall('wall', f[0], f[1], 40, 95, []); panes(f, 41, 75.6, 1, 9, { fu: .34, fv: .56 }); panes(f, 76.2, 79, 1, 1, { fu: .34 , fv: .8 }); panes(f, 81, 90, 1, 3, { fu: .34, fv: .56 }); }
    for (const f of majors) {
      const L = len(f), broad = L > 50, pav = broad ? 9 : 7, field = L - 2 * pav;
      const pairs = broad ? 8 : 5;
      colonnade(f, pav, 80.2, 91, { wallY0: 40, wallY1: 95, deep: 2.8, r: .72, rows: 3, bays: pairs, spots: paired(pairs, field, broad ? 2.05 : 2.1) });
      // Shaft: nine storeys of windows between flat pilasters, plus the pavilions' single windows.
      const nb = broad ? 9 : 6, lit = near ? nb : Math.ceil(nb / 2), rows = near ? 9 : 5;
      panes(f, 41.2, 75.4, lit, rows, { u0: pav, u1: L - pav, fu: near ? .46 : .5, fv: .58 });
      pilasters(f, pav, L - pav, lit, 44, 74, near ? 1.1 : 1.6, .5);
      for (const u of [pav / 2, L - pav / 2]) { panes(f, 41.2, 75.4, 1, rows, { u0: u - 1.6, u1: u + 1.6, fu: .62, fv: .56 }); panes(f, 81, 90, 1, 3, { u0: u - 1.6, u1: u + 1.6, fu: .62, fv: .56 }); }
      panes(f, 76, 79.2, near ? nb : lit, 1, { u0: pav, u1: L - pav, fu: .5, fv: .78 });
      for (const u of [pav / 2, L - pav / 2]) panes(f, 76, 79.2, 1, 1, { u0: u - 1.6, u1: u + 1.6, fu: .6, fv: .78 });
      pilasters(f, 1.4, L - 1.4, 1, 41, 91, 2.2, .5);
    }
    const tower = R;
    cornice(tower, 40, 41, .5);
    cornice(tower, 74.6, 75.6, .9);
    cornice(tower, 79.4, 80.2, 1.2);
    cornice(tower, 91.1, 92, .5);
    cornice(tower, 93.6, 95, 1.6);
    parapet(tower, 95, 96.4, .9);
    k.flat('deck', tower, 95);

    // ---- Upper steps: arched window storey (105), rosette attic (113), crowning tier with cresting (122).
    const step = (x0, x1, z0, z1, y0, y1, fn) => { const ring = box(x0, x1, z0, z1), F = faces(x0, x1, z0, z1); for (const f of Object.values(F)) { k.wall('wall', f[0], f[1], y0, y1, []); fn(f, len(f)); } return ring; };
    const a = step(-33.5, 34.5, -21.2, 21.2, 95, 104.4, (f, L) => {
      const n = Math.round(L / (near ? 4.2 : 6.8));
      if (near) { for (let i = 0; i < n; i++) { const u = 1.5 + (i + .5) * (L - 3) / n, shape = Array.from({ length: 6 }, (_, j) => [Math.cos(j / 5 * Math.PI) * 1.05, 101 + Math.sin(j / 5 * Math.PI) * 1.05]);
        k.poly('glass', [[-1.05, 97], [1.05, 97], ...shape].map(([du, y]) => { const [x, z] = at(f, u + du, -.14); return [x, y, z]; }), [(f[1][1] - f[0][1]) / L, 0, -(f[1][0] - f[0][0]) / L]); } }
      else panes(f, 97, 102, n, 1, { u0: 1.5, u1: L - 1.5, fu: .46, fv: .95 });
    });
    cornice(a, 103.2, 104.4, 1.0); parapet(a, 104.4, 105.5, .4); k.flat('deck', a, 104.4);
    const b = step(-27.5, 30, -18, 18, 104.4, 112.4, (f, L) => {
      panes(f, 105.6, 108.6, Math.round(L / (near ? 4.2 : 7)), 1, { u0: 2, u1: L - 2, fu: .34, fv: .8 });
      if (near) { const n = Math.round(L / 4.2); for (let i = 0; i < n; i++) { const u = 2 + (i + .5) * (L - 4) / n; k.poly('shade', Array.from({ length: 8 }, (_, j) => { const t = j / 8 * Math.PI * 2, r = j % 2 ? .62 : 1, [x, z] = at(f, u + Math.cos(t) * r, -.13); return [x, 110.4 + Math.sin(t) * r, z]; }), [(f[1][1] - f[0][1]) / L, 0, -(f[1][0] - f[0][0]) / L]); } }
    });
    cornice(b, 111.6, 112.7, .7); parapet(b, 112.7, 113.6, .3); k.flat('deck', b, 112.7);
    const c = step(-20, 21.5, -10.8, 10.8, 112.7, 120.4, (f, L) => panes(f, 114.6, 117.8, Math.round(L / (near ? 5 : 8)), 1, { u0: 2, u1: L - 2, fu: .26, fv: .7 }));
    cornice(c, 119.4, 120.4, .6); k.flat('deck', c, 120.4);
    parapet(c, 120.4, 121.2, .2);
    // Cresting: a row of stone teeth on the crowning parapet.
    for (const f of Object.values(faces(-20.2, 21.7, -11, 11))) { const L = len(f), n = Math.floor(L / (near ? 1.7 : 3.4)), r = Math.atan2(f[1][1] - f[0][1], f[1][0] - f[0][0]);
      k.within({ x: f[0][0], z: f[0][1], r }, () => { for (let i = 0; i < n; i++) { const u = (i + .5) * L / n; if (near) k.block('trim', [u, 121.6, .2], [.7, .8, .4], { skip: 'b' }); } if (!near) k.block('trim', [L / 2, 121.6, .2], [L, .8, .4], { skip: 'b' }); }); }
    // The roof plant behind the cresting.
    k.block('roof', [-2, 121, 0], [20, 1.2, 9], { skip: 'b' });
  });
  return k.finish();
}
