import { masonry, rect, bays, circle, outward } from './theatre-des-celestins-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x along the main front, -Z towards the place des Celestins, centred on the front. y = 0 is the square.
const HALF = 18.7, FRONT = -15, CENTRE = 11.7, BACK = 19.2, CORNICE = 20.4;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', step: 'render', crest: 'slate', fig: 'stone' } }), { near } = k;
  // Facade work in the frame of one wall: x runs along it, -Z is outside.
  const edge = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const slab = (mat, x0, x1, y0, y1, by, skip = 's') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, -by / 2], [x1 - x0, y1 - y0, by], { skip });
  const pilaster = (mat, x, w, y0, y1, by = .16) => { slab(mat, x - w / 2, x + w / 2, y0, y1, by, 'sbt'); if (near) { slab(mat, x - w / 2 - .09, x + w / 2 + .09, y0, y0 + .4, by + .1); slab(mat, x - w / 2 - .11, x + w / 2 + .11, y1 - .55, y1, by + .13); } };
  /** Window hood: a cornice, with a triangular or a segmental pediment on it. */
  const hood = (mat, x, w, y, kind = 'flat', by = .34) => {
    slab(mat, x - w / 2, x + w / 2, y, y + .2, by); if (kind === 'flat') return; const h = w * .2, n = kind === 'seg' ? 5 : 2, P = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, s = 2 * t - 1; return [x + s * w / 2, y + .2 + (kind === 'seg' ? h * (1 - s * s) : h * (1 - Math.abs(s)))]; });
    k.poly(mat, P.map(([u, v]) => [u, v, -by]), [0, 0, -1]); P.slice(1).forEach((q, i) => { const p = P[i]; k.quad(mat, [p[0], p[1], -by], [q[0], q[1], -by], [q[0], q[1], 0], [p[0], p[1], 0], [0, 1, 0]); });
  };
  /** Balustrade along x at depth z. */
  const rail = (mat, x0, x1, y, h = 1, z = 0, step = .5) => {
    const c = (x0 + x1) / 2, L = x1 - x0; k.block(mat, [c, y + h - .1, z], [L, .2, .34], { skip: '' }); k.block(mat, [c, y + .1, z], [L, .2, .3]);
    if (near) { const n = Math.max(1, Math.round(L / step)); for (let i = 0; i < n; i++) k.block(mat, [x0 + L * (i + .5) / n, y + h / 2, z], [step * .38, h - .4, .18], { skip: 'bt' }); } else for (const s of [-1, 1]) k.quad(mat, [x0, y + .2, z + s * .08], [x1, y + .2, z + s * .08], [x1, y + h - .2, z + s * .08], [x0, y + h - .2, z + s * .08], [0, 0, s]);
  };
  /** Stone dormer facing -Z: front at z, foot at y, running back into the slope by d. */
  const dormer = (mat, roofMat, x, y, z, w, h, d, kind = 'tri') => {
    k.within({ x, z }, () => { k.block(mat, [0, y + h / 2, d / 2], [w, h, d], { skip: 'bst' }); const g = w * .52, t = y + .35, H = h - .7; k.poly('glass', kind === 'round' ? circle(Math.min(g, H) / 2, near ? 10 : 6, 0, y + h * .5).map(([a, b]) => [a, b, -.04]) : [[-g / 2, t, -.04], [g / 2, t, -.04], [g / 2, t + H, -.04], [-g / 2, t + H, -.04]], [0, 0, -1]);
      k.within({ y: 0 }, () => hood(mat, 0, w + .3, y + h - .02, kind === 'round' ? 'seg' : kind, .2)); const p = w * .22 + .2; for (const s of [-1, 1]) k.quad(roofMat, [s * (w / 2 + .1), y + h, 0], [0, y + h + p, 0], [0, y + h + p, d * 1.5], [s * (w / 2 + .1), y + h, d], [s, 1, 0]); });
  };
  const win = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, depth: .35, side: 'trim', mull: 1, ...o });
  k.within({ x: 2, z: 1, r: 118.5 * Math.PI / 180 }, () => k.within({ x: .4 }, () => {
    // Body: two side wings under low roofs, seven bays deep, with a blind back against the neighbours.
    const body = rect(2 * HALF, BACK - FRONT, 0, (BACK + FRONT) / 2), wing = [win(3.5, 1.6, 2, 5), win(3.5, 1.5, 12, 15.6)], front = [...wing, ...wing.map((o) => ({ ...o, u: 2 * HALF - o.u }))], long = (L) => [...bays(7, 2, L - 2, win(0, 1.6, 2, 5)), ...bays(7, 2, L - 2, win(0, 1.3, 7, 9)), ...bays(7, 2, L - 2, win(0, 1.6, 12, 15.6))];
    k.walls('stone', body, 0, CORNICE, (i, L) => (i === 0 ? front : i === 2 ? [] : long(L)));
    k.band('stone', body, 0, 1.5, .14); k.band('trim', body, 8.4, 9, .22); k.band('trim', body, CORNICE - 1.1, CORNICE - .7, .25); k.band('trim', body, CORNICE - .25, CORNICE + .3, .6, { under: true, lid: true });
    k.loft('slate', rect(2 * HALF - .8, BACK - FRONT - .8, 0, (BACK + FRONT) / 2), CORNICE + .3, rect(2 * HALF - 5, BACK - FRONT - 5, 0, (BACK + FRONT) / 2), 22.4); k.flat('copper', rect(2 * HALF - 5, BACK - FRONT - 5, 0, (BACK + FRONT) / 2), 22.4);
    body.forEach((a, i) => { if (i === 2) return; edge(a, body[(i + 1) % 4], (L) => {
      const list = i ? long(L) : front; if (near) for (const o of list) { if (o.y1 - o.y0 < 2.5) continue; slab('trim', o.u - 1.1, o.u + 1.1, o.y0 - .3, o.y0, .2); hood('trim', o.u, 2.5, o.y1 + .3, o.y0 > 10 ? (i ? 'tri' : 'seg') : 'flat', .36); }
      if (i) { for (let j = 0; j <= 7; j++) pilaster('trim', 2 + (L - 4) * j / 7 - (j === 0 ? 1.3 : j === 7 ? -1.3 : 0), .7, 9, CORNICE - 1.1, .16); return; }
      for (const s of [0, 1]) { const at = (x) => (s ? L - x : x); pilaster('trim', at(.6), .9, 1.5, 8.4, .16); pilaster('trim', at(.6), .9, 9, CORNICE - 1.1, .16); if (near) { for (const d of [-1.15, 1.15]) k.lathe('trim', at(3.5) + d, -.3, [[.2, 11.9], [.17, 15.8]], 7); slab('trim', at(3.5) - 1.5, at(3.5) + 1.5, 11.4, 11.75, .6, 's'); k.boss('trim', at(3.5), 17.4, 0, .6, .7, .35, s); } }
    }); });
    // Entrance front: three doors under bowed balconies, paired columns, three arched windows, a tall attic.
    const door = [-6.2, 0, 6.2], F = FRONT - .9;
    k.within({ x: -CENTRE, z: F }, () => {
      const L = 2 * CENTRE, u = (x) => x + CENTRE, doors = door.map((x) => ({ u: u(x), w: 3, y0: 1.3, y1: 7.2, arch: true, depth: .8, glass: 'void', side: 'trim', keepDepth: true })), small = door.map((x) => win(u(x), 1.25, 10, 11.4, { mull: 0 })), tall = door.map((x) => win(u(x), 2.8, 12.7, 17.6, { arch: true, mull: 0, depth: .8, side: 'wood', keepDepth: true }));
      k.wall('stone', [0, 0], [L, 0], 0, 24.6, [...doors, ...small, ...tall]); for (const x of [0, L]) k.quad('stone', [x, 0, 0], [x, 0, 1], [x, CORNICE, 1], [x, CORNICE, 0], [x ? 1 : -1, 0, 0]);
      slab('trim', -.1, L + .1, 8.4, 8.8, .3); for (const o of doors) { k.archivolt('trim', [0, 0], [L, 0], o.u, 5.7, 1.55, .5, .2); if (near) for (let j = -4; j <= 4; j++) k.block('void', [o.u + j * .32, 2.4, .5], [.07, 2.2, .07], { skip: 'bt' }); }
      for (const o of tall) { const n = near ? 8 : 4; k.poly('wood', Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * i / n; return [o.u + Math.cos(t) * 1.4, 16.2 + Math.sin(t) * 1.4, .5]; }), [0, 0, -1]); k.quad('wood', [o.u - 1.4, 15.9, .5], [o.u + 1.4, 15.9, .5], [o.u + 1.4, 16.2, .5], [o.u - 1.4, 16.2, .5], [0, 0, -1]); for (const s of [-1, 1]) { const a = o.u + s * 1.4, b = o.u + s * .95; k.quad('wood', [Math.min(a, b), 12.7, .5], [Math.max(a, b), 12.7, .5], [Math.max(a, b), 15.9, .5], [Math.min(a, b), 15.9, .5], [0, 0, -1]); } k.quad('wood', [o.u - .06, 12.7, .5], [o.u + .06, 12.7, .5], [o.u + .06, 15.9, .5], [o.u - .06, 15.9, .5], [0, 0, -1]); if (near) k.boss('void', o.u, 16.75, .5, .42, .42, .12, .2, 8); k.archivolt('trim', [0, 0], [L, 0], o.u, 16.2, 1.43, .4, .22); for (const s of [-1, 1]) if (near) k.lathe('trim', o.u + s * 1.7, -.28, [[.24, 12.2], [.24, 12.6], [.2, 12.7], [.17, 15.8], [.27, 16.1]], 7); if (near) rail('trim', o.u - 1.35, o.u + 1.35, 11.75, .95, -.2, .4); }
      for (const x of [-10.75, -8.7, -3, 3, 8.7, 10.75]) { slab('trim', u(x) - .7, u(x) + .7, 8.8, 10.2, 1.15); k.column('trim', u(x), -.6, .47, 10.2, 18.6, { seg: 10, keep: true }); }
      if (near) for (const x of [-9.72, 9.72]) k.lathe('fig', u(x), -.85, [[.55, 10.2], [.5, 11.2], [.42, 12], [.5, 12.6], [.2, 13], [.24, 13.35], [0, 13.6]], 7);
      // Entablature, attic panels, cornice and the segmental pediment.
      k.block('trim', [L / 2, 19.5, .4], [L + .6, 1.8, 3.1], { skip: 's' }); k.block('trim', [L / 2, CORNICE + .2, .1], [L + 1.7, .5, 3.7], { skip: 's' });
      for (const x of [-10.75, -8.7, -2.9, 2.9, 8.7, 10.75]) slab('trim', u(x) - .45, u(x) + .45, 20.85, 24.6, .3); slab('fig', u(-2.2), u(2.2), 21.9, 23.5, .16); for (const s of [-1, 1]) slab('trim', u(s * 5.8) - 2.3, u(s * 5.8) + 2.3, 21.7, 21.95, .16); if (near) { for (const s of [-1, 1]) { k.boss('fig', u(s * 5.8), 22.9, 0, 1.6, .55, .28, s, 9); k.boss('fig', u(s * 9.72), 22.7, 0, .45, .85, .25, s, 7); } }
      hood('trim', L / 2, 7.4, 25.4, 'seg', .8); k.block('trim', [L / 2, 26, .5], [7, 1.1, 1], { skip: 'bs' }); if (near) { k.boss('fig', L / 2, 26.1, -.8, .7, .55, .3); k.lathe('fig', L / 2, -.2, [[.25, 27], [.55, 27.5], [.3, 27.9], [0, 28.2]], 7); for (const x of [-9.8, 9.8]) { k.block('trim', [u(x), 25.75, .3], [2, .7, .8], { skip: 'b' }); k.block('trim', [u(x), 26.35, .3], [1.1, .7, .6], { skip: 'b' }); k.boss('fig', u(x), 26.15, -.05, .6, .75, .25, .3, 8); } }
      // Bowed balconies on consoles, and the wide flight of steps.
      for (const o of doors) { const n = near ? 8 : 4, P = Array.from({ length: n + 1 }, (_, i) => { const t = -1 + 2 * i / n; return [o.u + t * 2.95, -.9 - .85 * (1 - t * t)]; }), ring = [[o.u - 2.95, 0], ...P, [o.u + 2.95, 0]]; k.prism('trim', [...ring], 8.8, 9.15, { bottom: true }); P.slice(1).forEach((q, i) => edge(P[i], q, (l) => rail('trim', 0, l, 9.15, 1.05, .18, .34))); if (near) for (const s of [-1, 1]) k.block('trim', [o.u + s * 2.5, 8.2, -.45], [.5, 1.2, .9]); }
      for (let i = 0; i < (near ? 7 : 2); i++) { const t = i / (near ? 7 : 2); k.block('step', [L / 2, 1.3 * (1 - t) / 2, -(.9 + t * 2.7) / 2], [21 + t * 3, 1.3 * (1 - t), .9 + t * 2.7], { skip: 'bs' }); }
    });
    // Attic sides, and the dark domed roof with its cresting; a pale metal roof covers the auditorium behind it.
    const box = (i, set = 1.5) => { const w = 2 * (CENTRE - .1 - i), z0 = F + set + i; return outward([[-w / 2, z0], [w / 2, z0], [w / 2, 7.2], [-w / 2, 7.2]]); }, side = box(0, 0);
    for (const i of [1, 3]) k.wall('stone', side[i], side[(i + 1) % 4], CORNICE, 24.6, []); k.band('trim', side, 24.6, 25.4, .55, { lid: true, under: true });
    const shape = near ? [[0, 25.4], [.55, 26.9], [1.5, 28.3], [2.8, 29.4], [4.2, 30]] : [[0, 25.4], [1.2, 28], [4.2, 30]]; shape.slice(1).forEach(([i, y], j) => k.loft('slate', box(shape[j][0]), shape[j][1], box(i), y));
    const top = box(4.2), ridge = [[-.4, F + 12], [.4, F + 12], [.4, 7.2], [-.4, 7.2]]; k.loft('zinc', top, 30, outward(ridge), 32.2); k.flat('zinc', outward(ridge), 32.2);
    top.forEach((a, i) => { if (i === 2) return; edge(a, top[(i + 1) % 4], (L) => { const l = i ? 7 : L, x = i === 3 ? L - 7 : 0; rail('crest', x, x + l, 30, 1.05, .1, .5); }); });
    // Stage house: green copper roof between two stepped gables, with pedimented bays on both sides.
    const S0 = 7.2, S1 = 19, SH = 12.9, EAVE = 29.9, RIDGE = 34.7, slope = (x) => EAVE + (RIDGE - EAVE) * (1 - Math.abs(x) / SH), gable = [[2 * SH, EAVE], [SH, RIDGE], [0, EAVE]];
    k.wall('render', [-SH, S0], [SH, S0], 22.4, EAVE, [], { top: gable }); k.wall('render', [SH, S1], [-SH, S1], CORNICE, EAVE, [], { top: gable }); for (const s of [-1, 1]) { k.wall('stone', s > 0 ? [SH, S0] : [-SH, S1], s > 0 ? [SH, S1] : [-SH, S0], 22.4, EAVE - .1, bays(3, s > 0 ? 3 : 1, s > 0 ? 10.8 : 8.8, { w: 1.1, y0: 25, y1: 27.4, arch: true, depth: .3, side: 'trim' })); k.quad('copper', [s * SH, EAVE, S0], [s * SH, EAVE, S1], [0, RIDGE, S1], [0, RIDGE, S0], [s, 2, 0]); k.block('trim', [s * (SH + .2), EAVE - .15, (S0 + S1) / 2 + .6], [.5, .5, S1 - S0 - 1.2], { skip: '' }); }
    for (const z of [S0, S1]) { const n = near ? 11 : 5; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const x0 = SH * i / n, x1 = SH * (i + 1) / n, hi = slope(x0) + .35, lo = slope(x1) - .3; k.block('render', [s * (x0 + x1) / 2, (hi + lo) / 2, z], [x1 - x0, hi - lo, .7], { skip: '' }); } }
    if (near) for (const x of [-8.6, -4.3, 0, 4.3, 8.6]) k.block('render', [x, (20 + slope(x) - .8) / 2, S1 + .25], [1.1, slope(x) - .8 - 20, .5], { skip: 'nb' });
    for (const s of [-1, 1]) k.within({ x: s * 14.4, z: 6.4, r: s * Math.PI / 2 }, () => { k.wall('stone', [-2.6, 0], [2.6, 0], 22.4, 28.6, [{ u: 2.6, w: 1.3, y0: 24, y1: 27, arch: true, depth: .3, side: 'trim' }], { top: [[5.2, 28.6], [2.6, 30.2], [0, 28.6]] }); slab('trim', -2.8, 2.8, 28.3, 28.65, .3); for (const e of [-1, 1]) { k.wall('stone', e > 0 ? [2.6, 0] : [-2.6, 7], e > 0 ? [2.6, 7] : [-2.6, 0], 22.4, 28.6, []); k.quad('copper', [e * 2.9, 28.55, -.35], [0, 30.35, -.35], [0, 30.35, 7], [e * 2.9, 28.55, 7], [e, 1, 0]); } });
    // Two ventilation lanterns.
    k.block('render', [-.4, 35.3, 13.5], [4.8, 3.2, 4]); k.block('copper', [-.4, 37, 13.5], [6.2, .3, 5.4], { skip: '' }); k.spire('copper', rect(6.2, 5.4, -.4, 13.5), 37.15, 38.6);
    k.block('zinc', [0, 33.6, 2.2], [3.4, 3.6, 3.8]); if (near) for (let i = 0; i < 4; i++) k.within({ x: 0, z: 2.2, r: i * Math.PI / 2 }, () => { const d = i % 2 ? 1.7 : 1.9, w = i % 2 ? 1.9 : 1.7; for (let j = 0; j < 6; j++) k.block('copper', [-w + .25 + j * (2 * w - .5) / 5, 34, -d - .07], [.22, 2.6, .14], { skip: 's' }); }); k.block('copper', [0, 35.5, 2.2], [4.6, .3, 5], { skip: '' }); k.spire('copper', rect(4.6, 5, 0, 2.2), 35.65, 36.7);
  }));
  return k.finish();
}
