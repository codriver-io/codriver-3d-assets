import { masonry, rect, bays, outward } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X along the nave (west tower at -X, choir at +X), Z across it. Axis, eaves and ridges are LiDAR values.
export const AXIS = 1.1, TOWER = [-37, .5, 9.6];
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { louvre: 'void', door: 'void', zinc: 'slate' } }), { near } = k, H = Math.PI / 2, wall = 'stone';
  const buttress = (x, z, r, h, d, w = 1.1) => k.within({ x, z, r }, () => { k.block(wall, [0, h / 2 - .4, -d / 2], [w, h - .8, d], { skip: 'sbt' }); const X = w / 2; k.quad('trim', [-X, h - .8, -d], [X, h - .8, -d], [X, h + .4, 0], [-X, h + .4, 0], [0, 1, -1]); for (const s of [-1, 1]) k.poly(wall, [[s * X, h - .8, -d], [s * X, h - .8, 0], [s * X, h + .4, 0]], [s, 0, 0]); });

  function tower() {
    const [x, z, w] = TOWER;
    k.within({ x, z }, () => {
      const body = rect(w, w); k.walls(wall, body, 0, 27.6, near ? (i, L) => (i === 3 ? [{ u: L / 2, w: 2.6, y0: 11, y1: 17, arch: true, depth: .5 }] : i === 1 ? [] : [{ u: L / 2, w: 1.1, y0: 19.5, y1: 22.5, arch: true, depth: .5, glass: 'void' }]) : null);
      // Stepped corner buttresses of the porch tower.
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { k.block(wall, [sx * (w / 2 - .7), 12.6, sz * (w / 2 + .45)], [2.2, 25.2, .9], { skip: 'b', cap: 'trim' }); k.block(wall, [sx * (w / 2 + .45), 12.6, sz * (w / 2 - .7)], [.9, 25.2, 2.2], { skip: 'b', cap: 'trim' }); }
      k.band('trim', body, 27.2, 27.7, .28, { under: true });
      const top = rect(w - .5, w - .5);
      // Two upper stages: blind arcade, then the paired belfry openings between colonnettes.
      k.walls(wall, top, 27.7, 34.6, (i, L) => bays(3, .9, L - .9, { w: 1.5, y0: 29, y1: 33.2, arch: true, depth: .4, glass: 'shade', keepDepth: false }));
      k.band('trim', top, 34.3, 34.8, .25, { under: true });
      k.walls(wall, top, 34.8, 43.2, (i, L) => bays(2, .8, L - .8, { w: 2.7, y0: 36, y1: 41.8, arch: true, depth: .7, glass: 'louvre' }));
      if (near) k.sides(w - .5, w - .5, (s, L) => {
        for (const o of bays(2, .8, L - .8, {})) { const u = o.u - L / 2; k.column('trim', u, -.05, .2, 36, 39.9, { seg: 6 }); for (const e of [-1, 1]) k.column('trim', u + e * 1.5, -.12, .2, 36, 40.4, { seg: 6 }); k.archivolt('trim', [-L / 2, 0], [L / 2, 0], o.u, 40.45, 1.35, .34, .16); for (const e of [-1, 1]) k.block('trim', [u + e * .68, 40.05, .2], [1.3, .32, .4], { skip: 's' }); for (let j = 0; j < 5; j++) k.block('trim', [u, 36.7 + j * .72, .55], [2.6, .14, .3], { skip: 's' }); }
        k.courses('trim', [-L / 2, 0], [L / 2, 0], 27.8, 34.2, bays(3, .9, L - .9, { w: 1.5, y0: 29, y1: 33.2, arch: true }), { pitch: 6.8, h: .3, by: .12, rim: .2, from: 1 });
      });
      if (near) k.sides(w - .5, w - .5, (s, L) => { for (let i = 0; i < 12; i++) k.block('trim', [-L / 2 + (i + .5) * L / 12, 43, -.18], [.3, .4, .36], { skip: 's' }); });
      k.band('trim', top, 43.2, 43.8, .4, { under: true, lid: true });
      // Slate spire: a straight eight-sided pyramid between four corner pinnacles, with its cross.
      k.spire('slate', Array.from({ length: 8 }, (_, i) => { const t = Math.PI / 8 + i * Math.PI / 4; return [4.45 * Math.cos(t), 4.45 * Math.sin(t)]; }), 43.8, 55.2);
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const f = rect(1.5, 1.5, a * 3.75, b * 3.75); k.walls(wall, f, 43.8, 44.8); k.spire('slate', rect(1.7, 1.7, a * 3.75, b * 3.75), 44.8, 47.6); }
      const t = near ? .12 : .2; k.block('zinc', [0, 56.2, 0], [t, 2.4, t], { skip: 'b' }); k.block('zinc', [0, 56.4, 0], [1.2, t, t], { skip: '' });
    });
    // West porch and its classical doorway.
    k.within({ x: -42, z: .5, r: -H }, () => { k.within({ z: -4.6 }, () => { k.wall(wall, [-4, 0], [4, 0], 0, 8.6, [{ u: 4, w: 3, y0: 0, y1: 5.9, arch: true, depth: .7, glass: 'door' }]); k.pilasters('trim', [-2.6, 2.6], .7, 0, 6.6, .3); k.course('trim', 0, 6.6, 6.6, 7.1, .5); k.course('trim', 0, 8, 8.2, 8.6, .3); }); for (const s of [-1, 1]) k.quad(wall, [s * 4, 0, -4.6], [s * 4, 0, 0], [s * 4, 8.6, 0], [s * 4, 8.6, -4.6], [s, 0, 0]); k.flat('zinc', outward([[-4, -4.6], [4, -4.6], [4, 0], [-4, 0]]), 8.6); });
    k.lathe(wall, -31.4, 6.4, [[1.7, 0], [1.7, 28.2]], near ? 8 : 5, { facet: true }); k.lathe('slate', -31.4, 6.4, [[1.9, 28.2], [0, 31.4]], near ? 8 : 5, { facet: true });
  }

  function nave() {
    const x0 = -32, x1 = 5, L = x1 - x0, xm = (x0 + x1) / 2, n = 5;
    k.within({ x: xm, z: AXIS }, () => {
      for (const [r, h, y] of [[0, 5.7, 10.9], [Math.PI, 5.7, 11.2]]) k.within({ r }, () => k.within({ z: -h }, () => { k.facade(wall, L, y, 17.5, n, [{ w: 1.7, y0: 13, y1: 16.6, arch: true, depth: .45 }], { lit: 4, trim: 'trim', rim: .25 }); k.course('trim', 0, L, 17.1, 17.55, .3); }));
      k.roof('slate', L + 5, 12.2, 17.55, 8, { x: 2.5 });
    });
    for (const [s, zo, zi, hi, lo] of [[-1, -11.1, -4.6, 11.1, 9.2], [1, 13, 6.8, 11.4, 9.2]]) {
      k.within({ x: xm, z: zo, r: s < 0 ? 0 : Math.PI }, () => { k.facade(wall, L, 0, lo, n, [{ w: 1.8, y0: 3.4, y1: 7.6, arch: true, depth: .45 }], { lit: 5, seed: s + 1, trim: 'trim', rim: .25 }); k.course('trim', 0, L, lo - .4, lo, .25); for (let i = 0; i <= n; i++) buttress(-L / 2 + .6 + i * (L - 1.2) / n, 0, 0, 8.4, 1.1); });
      k.quad('slate', [x0, lo, zo], [x1, lo, zo], [x1, hi, zi], [x0, hi, zi], [0, 1, s * .3]);
      k.poly(wall, [[x0, 0, zo], [x0, 0, zi], [x0, hi, zi], [x0, lo, zo]], [-1, 0, 0]);
    }
    k.wall(wall, [x0, AXIS + 5.7], [x0, AXIS - 5.7], 0, 17.55, [], { top: [[11.4, 17.55], [5.7, 25.4], [0, 17.55]] });
  }

  function transept() {
    const x0 = 5, x1 = 15, z0 = -13.6, z1 = 17.6, w = x1 - x0, d = z1 - z0;
    k.within({ x: 10, z: (z0 + z1) / 2 }, () => {
      for (const r of [0, Math.PI]) k.within({ r }, () => k.within({ z: -d / 2 }, () => {
        const list = [{ u: w / 2, w: 3.6, y0: 7.6, y1: 16.2, arch: 2.6, pointed: true, depth: .55, mull: 2, bar: .1 }]; k.wall(wall, [-w / 2, 0], [w / 2, 0], 0, 18, list, { top: [[w, 18], [w / 2, 25.6], [0, 18]] });
        if (near) { k.surround('trim', [-w / 2, 0], [w / 2, 0], list, .35, .18, { jambs: true }); k.course('trim', 0, w, 6.6, 6.9, .2); }
        for (const s of [-1, 1]) buttress(s * (w / 2 - .7), 0, 0, 15.6, 1.4, 1.4);
      }));
      for (const s of [-1, 1]) k.within({ x: s * w / 2, r: s * H }, () => { k.facade(wall, d, 0, 18, 6, [{ w: 1.8, y0: 11, y1: 16, arch: true, depth: .45 }], { omit: (i) => i > 0 && i < 5 }); k.course('trim', 0, d, 17.6, 18, .28); });
      k.within({ r: H }, () => k.roof('slate', d, w + .7, 18, 7.8, {}));
    });
    // Stumps of the two choir towers, cut down in 1822.
    for (const [z, s] of [[-6.9, -1], [9.7, 1]]) k.within({ x: 18, z }, () => { const r = rect(5.6, 5.8); k.walls(wall, r, 0, 21, (i, L) => (i === (s < 0 ? 0 : 2) ? [{ u: L / 2, w: 1.4, y0: 14.6, y1: 18.4, arch: true, depth: .4, glass: 'void' }] : [])); k.band('trim', r, 20.6, 21, .2, { under: true }); k.spire('slate', rect(5.9, 6.1), 21, 23.2); });
  }

  function choir() {
    const X0 = 15, C = [37.4, AXIS], r0 = 5.6, r1 = 10.4, m = 8, arc = (R, n = m) => Array.from({ length: n + 1 }, (_, i) => { const t = -H + i / n * Math.PI; return [C[0] + R * Math.cos(t), C[1] + R * Math.sin(t)]; });
    // Gothic clerestory and round east end.
    const high = [[X0, C[1] - r0], ...arc(r0, 6), [X0, C[1] + r0]];
    k.walls(wall, high, 10, 17.8, (i, L) => (L > 10 ? bays(4, 5, L - .4, { w: 2, y0: 13.2, y1: 17, arch: 1.4, pointed: true, depth: .4, mull: 1, bar: .08 }).map((o, j) => ({ ...o, u: i > 3 ? L - o.u : o.u, glass: (i + j) % 4 === 2 ? 'lit' : 'glass' })) : [{ u: L / 2, w: 1.5, y0: 13.2, y1: 17, arch: 1.2, pointed: true, depth: .4, glass: i % 3 === 1 ? 'lit' : 'glass' }]), { keep: true, skip: [high.length - 1] });
    k.band('trim', high, 17.5, 17.9, .3, { under: true });
    const e = arc(r0 + .45, 6), XC = 10, top = [C[0] - .6, 24.6, C[1]], R0 = [XC, 25.2, C[1]];
    k.quad('slate', [XC, 17.9, C[1] - r0 - .45], [C[0], 17.9, C[1] - r0 - .45], top, R0, [0, 1, -1]); k.quad('slate', [XC, 17.9, C[1] + r0 + .45], [C[0], 17.9, C[1] + r0 + .45], top, R0, [0, 1, 1]);
    e.slice(1).forEach((q, i) => { const p = e[i]; k.poly('slate', [[p[0], 17.9, p[1]], [q[0], 17.9, q[1]], top], [(p[0] + q[0]) / 2 - C[0], 1, (p[1] + q[1]) / 2 - C[1]]); });
    // Ambulatory with its chapels under lean-to roofs.
    const low = [[X0, -12.2], [33, -12.2], ...arc(r1, 8), [33, 15], [X0, 15]];
    const lowTop = 10.6, highTop = 13;
    k.walls(wall, low, 0, lowTop, (i, L) => (L > 10 ? bays(4, .6, L - .6, { w: 1.9, y0: 3.6, y1: 8.6, arch: 1.5, pointed: true, depth: .45, mull: 1, bar: .08 }).map((o, j) => ({ ...o, glass: (i + j) % 4 ? 'glass' : 'lit' })) : []), { keep: true, skip: [low.length - 1] });
    k.band('trim', low, lowTop - .35, lowTop, .25, { under: true });
    const inner = [[X0, C[1] - r0], [33, C[1] - r0], ...arc(r0, 8), [33, C[1] + r0], [X0, C[1] + r0]];
    for (let i = 0; i < low.length - 1; i++) { const p = low[i], q = low[i + 1], u = inner[i], v = inner[i + 1]; k.quad('slate', [p[0], lowTop, p[1]], [q[0], lowTop, q[1]], [v[0], highTop, v[1]], [u[0], highTop, u[1]], [0, 1, 0]); }
    for (const [t, len] of [[-68, 0], [-34, 0], [0, 5.6], [34, 0], [68, 0]]) k.within({ x: C[0], z: C[1], r: t * Math.PI / 180 }, () => {
      const R = len ? 3.9 : 3, x = r1 - .9 + len, n = near ? 6 : 4, h = len ? 10.6 : 9.4, ring = [[r1 - 1.2, -R], ...Array.from({ length: n + 1 }, (_, i) => { const a = -H + i / n * Math.PI; return [x + R * Math.cos(a), R * Math.sin(a)]; }), [r1 - 1.2, R]].filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > .05);
      k.walls(wall, ring, 0, h - 1.2, (i, L) => (L > 1.3 ? bays(L > 5 ? 2 : 1, 0, L, { w: len ? 1.1 : .9, y0: 3.4, y1: 7.6, arch: .8, pointed: true, depth: .3, glass: i % 3 === 1 ? 'lit' : 'glass' }) : []), { keep: true, skip: [ring.length - 1] }); k.band('trim', ring, h - 1.5, h - 1.2, .2, { under: true });
      const tip = [len ? x : r1 - .6, h + (len ? 1.8 : 1), 0]; if (len) { const back = [r1 - 1, tip[1], 0]; ring.slice(0, -1).forEach((p, i) => { const q = ring[i + 1], flatSide = i === 0 || i === ring.length - 2; if (flatSide) k.quad('slate', [p[0], h - 1.2, p[1]], [q[0], h - 1.2, q[1]], i ? back : tip, i ? tip : back, [0, 1, 0]); else k.poly('slate', [[p[0], h - 1.2, p[1]], [q[0], h - 1.2, q[1]], tip], [0, 1, 0]); }); } else ring.slice(0, -1).forEach((p, i) => { const q = ring[i + 1]; k.poly('slate', [[p[0], h - 1.2, p[1]], [q[0], h - 1.2, q[1]], tip], [0, 1, 0]); });
    });
    // Flying buttresses: pier, sloping arch and pinnacle.
    const flyer = (x, z, r, reach) => k.within({ x, z, r }, () => {
      const w = .42; k.block(wall, [0, 7.4, -reach], [1.1, 14.8, 1.5], { skip: 'b' }); k.spire('trim', rect(1.3, 1.7, 0, -reach), 14.8, 16.6);
      const a = [[-reach + .7, 11.4], [-reach + .7, 13.4], [0, 16.6], [0, 15.4], [-reach * .35, 14.2]]; for (const s of [-1, 1]) k.poly(wall, a.map(([zz, y]) => [s * w, y, zz]), [s, 0, 0], [[0, 1, 4], [1, 2, 4], [2, 3, 4]]);
      k.quad('trim', [-w, 13.4, -reach + .7], [w, 13.4, -reach + .7], [w, 16.6, 0], [-w, 16.6, 0], [0, 1, 0]); k.quad(wall, [-w, 11.4, -reach + .7], [w, 11.4, -reach + .7], [w, 14.2, -reach * .35], [-w, 14.2, -reach * .35], [0, -1, 0]); k.quad(wall, [-w, 14.2, -reach * .35], [w, 14.2, -reach * .35], [w, 15.4, 0], [-w, 15.4, 0], [0, -1, 0]);
    });
    for (const x of [22.6, 27.6, 32.6, 37]) { flyer(x, C[1] - r0, 0, 6); flyer(x, C[1] + r0, Math.PI, 6.6); }
    for (const t of [30, 62, 118, 150]) { const a = -H + t * Math.PI / 180; flyer(C[0] + (r0 - .1) * Math.cos(a), C[1] + (r0 - .1) * Math.sin(a), a + H, 4.6); }
  }
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => { tower(); nave(); transept(); choir(); });
  return k.finish();
}
