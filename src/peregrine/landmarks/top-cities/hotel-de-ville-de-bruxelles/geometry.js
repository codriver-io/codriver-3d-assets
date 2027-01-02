import { masonry, rect, circle, bays, outward, offset } from './hotel-de-ville-de-bruxelles-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, sub = (a, b) => a.map((v, i) => v - b[i]), unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const oct = (r, x = 0, z = 0) => outward(circle(r / Math.cos(Math.PI / 8), 8, x, z, Math.PI / 8));

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', carved: 'stone', door: 'void', lead: 'slate', porch: 'void' } }), { near } = k;
  const each = (ring, fn) => ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => fn(L, i)); });
  /** Pierced parapet along a ring or an open line: two rails and close-set uprights, never a solid wall when near. */
  const parapet = (ring, y, h, { pitch = .55, t = .22, mat = 'trim' } = {}) => each(ring, (L) => {
    if (near) { k.block(mat, [L / 2, y + h - .11, t / 2], [L, .22, t], { skip: '' }); k.block(mat, [L / 2, y + .09, t / 2], [L, .18, t], { skip: 'b' }); const n = Math.max(1, Math.round(L / pitch)); for (let j = 0; j < n; j++) k.block(mat, [(j + .5) * L / n, y + h / 2, t / 2], [.17, h - .4, .14], { skip: 'bt' }); }
    else k.block(mat, [L / 2, y + h / 2, t / 2], [L, h, t]);
  });
  /** Gallery: a corbelled octagon or square with its parapet and floor. */
  const gallery = (ring, y, out, h = 1.5) => { const o = offset(ring, out); k.loft('stone', ring, y - out * 1.3, o, y); if (!near) { k.prism('trim', o, y, y + .32 + h); return; } k.prism('trim', o, y, y + .32); parapet(offset(o, -.04), y + .32, h); };
  /** Wall of a hollow stage: both faces and the reveals, so the sky shows through the bays. */
  const stage = (ring, by, y0, y1, list) => { const inner = offset(ring, -by), n = ring.length; ring.forEach((p, i) => { const q = ring[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]), a = inner[i], b = inner[(i + 1) % n], M = Math.hypot(b[0] - a[0], b[1] - a[1]), l = list(i, L); k.wall('stone', p, q, y0, y1, l.map((o) => ({ ...o, glass: null, depth: by }))); k.wall('carved', b, a, y0, y1, l.map((o) => ({ ...o, u: M - (o.u - (L - M) / 2), glass: null, depth: 0 }))); }); };
  const limb = (mat, path, seg = near ? 7 : 4) => {
    const run = unit(sub(path.at(-1).slice(0, 3), path[0].slice(0, 3))), ref = Math.abs(run[2]) > .8 ? [1, 0, 0] : [0, 0, 1];
    const rings = path.map(([x, y, z, a, b = a], i) => { const p = path[Math.max(0, i - 1)], q = path[Math.min(path.length - 1, i + 1)], d = unit(sub(q.slice(0, 3), p.slice(0, 3))), e = d.reduce((v, c, n) => v + c * ref[n], 0), side = unit(ref.map((v, n) => v - d[n] * e)), up = unit(cross(side, d)); return Array.from({ length: seg }, (_, j) => { const t = (j / seg) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); return { p: [x, y, z].map((v, n) => v + side[n] * c * a + up[n] * s * b), n: [0, 1, 2].map((n) => side[n] * c / a + up[n] * s / b) }; }); });
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < seg; j++) { const m = (j + 1) % seg, v = [rings[i][j], rings[i][m], rings[i + 1][m], rings[i + 1][j]]; k.smooth(mat, v.map((q) => q.p), v.map((q) => q.n)); }
    k.poly(mat, rings[0].map((q) => q.p), sub(path[0].slice(0, 3), path[1].slice(0, 3))); k.poly(mat, rings.at(-1).map((q) => q.p), sub(path.at(-1).slice(0, 3), path.at(-2).slice(0, 3)));
  };
  /** Crocketed stone spirelet and gilt vane. */
  const spirelet = (r, y, h, vane = 1.6) => { k.spire('trim', oct(r), y, y + h); if (near) { for (let j = 1; j < 5; j++) for (let i = 0; i < 4; i++) { const t = i * Math.PI / 2 + Math.PI / 8, R = r * (1 - j / 5.2) + .06; k.block('trim', [Math.cos(t) * R, y + h * j / 5.2, Math.sin(t) * R], [.22, .24, .22], { skip: '' }); } if (vane) k.lathe('gold', 0, 0, [[.05, y + h - .3], [.2, y + h + .15], [.05, y + h + .4], [.04, y + h + vane], [0, y + h + vane + .1]], 5); } else if (vane) k.block('gold', [0, y + h + vane / 2 - .1, 0], [.16, vane + .3, .16]); };
  /** Octagonal stair turret with ringed galleries. */
  const turret = (x, z, r0, base, rings, r1, tip) => k.within({ x, z }, () => {
    k.walls('stone', oct(r0), 0, base); let y = base, r = r0;
    if (near) for (const h of [7, 14.4]) k.band('trim', oct(r0), h, h + .3, .16);
    for (const [i, top] of rings.entries()) { gallery(oct(r), y, .45, 1.35); r = r1 - i * .12; k.walls('stone', oct(r), y + .32, top, (q) => (near && q % 2 ? [{ u: r * .41, w: .34, y0: y + 2.2, y1: y + 3.3, depth: .2, glass: 'void' }] : [])); y = top; }
    gallery(oct(r), y, .45, 1.2); spirelet(r * .92, y + .32, tip - y - .3);
  });
  const cw = (u, w, y0, y1) => ({ u, w, y0, y1, mull: 1, bar: .07, depth: .4, side: 'trim' }), lancet = (u, w, y0, y1) => ({ u, w, y0, y1, arch: w * .85, pointed: true, mull: 1, bar: .06, depth: .42, side: 'trim' });
  /** Statue on its bracket under a canopy, on a wall that faces -Z. */
  const saint = (x, y, z) => { k.block('carved', [x, y + .12, z - .22], [.42, .26, .44], { skip: 's' }); k.lathe('trim', x, z - .24, [[.2, y + .25], [.17, y + 1.1], [.08, y + 1.35], [.11, y + 1.5], [0, y + 1.68]], 5); k.spire('carved', rect(.46, .46, x, z - .23), y + 1.95, y + 3.1); k.flat('carved', rect(.46, .46, x, z - .23), y + 1.95, false); };
  const EAVE = SPEC.eave, RIDGE = SPEC.ridge;
  /** Street front between two u's on a wall facing -Z: windows of two storeys, the frieze of figures and the pierced parapet. */
  const front = (x0, x1, z, n, pointed, y0 = 7.2) => {
    const L = x1 - x0, p = L / n, w = Math.min(1.55, p * .6), list = [...bays(n, 0, L, pointed ? lancet(0, w, 8.8, 13) : cw(0, w, 8.8, 12.3)), ...bays(n, 0, L, pointed ? lancet(0, w, 15.4, 20) : cw(0, w, 15.4, 18.7))];
    k.wall('stone', [x0, z], [x1, z], y0, EAVE, list);
    if (near) { k.within({ x: x0, z }, () => {
      for (const y of [12.65, 14.75]) k.block('trim', [L / 2, y, -.13], [L, .24, .26], { skip: 's' });
      if (!pointed) for (let i = 0; i < n; i++) k.archivolt('trim', [0, 0], [L, 0], (i + .5) * p, 18.9, w / 2 - .06, .2, .16, { rise: w * .72, steps: 6 }); // blind pointed arch over a square-headed window
      const m = Math.round(L / .72); for (let i = 0; i < m; i++) k.block(i % 3 ? 'trim' : 'carved', [(i + .5) * L / m, 13.72, -.13], [.34, 1.5, .26], { skip: 's' });
      for (let i = 0; i <= n; i++) { const x = Math.min(L - .3, Math.max(.3, i * p)), big = i % 2 === 0; k.block('stone', [x, 14.1, -.17], [big ? .5 : .3, 13.8, .34], { skip: 'sb' }); if (i && i < n) { saint(x, 9.4, -.34); saint(x, 16.2, -.34); } }
    }); }
    else k.block('carved', [(x0 + x1) / 2, 13.7, z - .25], [L, 1.9, .5], { skip: 's' });
    k.block('trim', [(x0 + x1) / 2, EAVE + .2, z + .05], [L, .4, .9], { skip: '' });
    k.within({}, () => { k.block('trim', [(x0 + x1) / 2, EAVE + 1.72, z - .05], [L, .2, .3], { skip: '' }); if (near) { const m = Math.round(L / .62); for (let i = 0; i < m; i++) k.block('trim', [x0 + (i + .5) * L / m, EAVE + 1.02, z - .05], [.2, 1.25, .2], { skip: 'bt' }); } else k.quad('trim', [x0, EAVE + .4, z - .05], [x1, EAVE + .4, z - .05], [x1, EAVE + 1.65, z - .05], [x0, EAVE + 1.65, z - .05], [0, 0, -1]);
      for (let i = 0; i <= n; i += near ? 2 : n) { const x = Math.min(x1 - .3, Math.max(x0 + .3, x0 + i * p)); k.block('trim', [x, EAVE + 1.4, z - .05], [.5, 2, .5]); } });
  };
  /** Open arcade under the balcony. */
  const arcade = (x0, x1, n) => {
    const L = x1 - x0, Z = -3.7, B = -1.5, w = L / n - .75;
    const arches = bays(n, 0, L, { w, y0: 0, y1: 6.1, arch: w * .72, pointed: true, depth: .8, glass: null, side: 'stone' });
    k.wall('stone', [x0, Z], [x1, Z], 0, 7.2, arches); k.wall('stone', [x1, Z + .8], [x0, Z + .8], 0, 6.7, arches.map((o) => ({ ...o, u: L - o.u, depth: 0 })));
    k.wall('porch', [x0, B], [x1, B], 0, 7.2, bays(n, 0, L, { w: w * .62, y0: .5, y1: 4.8, arch: w * .4, pointed: true, depth: .4, glass: 'void' }));
    k.flat('porch', [[x0, Z + .8], [x1, Z + .8], [x1, B], [x0, B]], 6.7, false); k.flat('trim', [[x0, Z - .1], [x1, Z - .1], [x1, B], [x0, B]], 7.2); k.block('trim', [(x0 + x1) / 2, 7.05, Z - .12], [L, .3, .24], { skip: 's' });
    k.block('trim', [(x0 + x1) / 2, 8.4, Z + .1], [L, .2, .34], { skip: '' }); if (near) { const m = Math.round(L / .5); for (let i = 0; i < m; i++) k.block('trim', [x0 + (i + .5) * L / m, 7.75, Z + .1], [.16, 1.1, .16], { skip: 'bt' }); for (let i = 1; i < n; i++) saint(x0 + i * L / n, 3.6, Z); } else for (const s of [-1, 1]) k.quad('trim', [x0, 7.2, Z + .1], [x1, 7.2, Z + .1], [x1, 8.3, Z + .1], [x0, 8.3, Z + .1], [0, 0, s]);
    for (const x of [x0, x1]) k.quad('stone', [x, 0, Z], [x, 0, B], [x, 7.2, B], [x, 7.2, Z], [x === x0 ? -1 : 1, 0, 0]);
  };
  const dormer = (x, y, z, s = 1) => { k.block('lead', [x, y + .55 * s, z + .5], [.85 * s, 1.1 * s, 1.5], { skip: 'bst' }); if (near) k.quad('void', [x - .28 * s, y + .2, z - .36], [x + .28 * s, y + .2, z - .36], [x + .28 * s, y + .9 * s, z - .36], [x - .28 * s, y + .9 * s, z - .36], [0, 0, -1]); const e = .58 * s, t = y + 1.1 * s; k.poly('slate', [[x - e, t, z - .45], [x + e, t, z - .45], [x, t + .55 * s, z + .1]], [0, .5, -1]); for (const q of [-1, 1]) k.quad('lead', [x + q * e, t, z - .45], [x, t + .55 * s, z + .1], [x, t + .55 * s, z + 1.6], [x + q * e, t, z + 1.3], [q, 1, 0]); };
  /** Steep slate roof, ridge along X, with staggered rows of little dormers. */
  const steep = (x0, x1, z, half, y0, y1, rows, n, back = 0) => {
    k.within({ x: (x0 + x1) / 2, z }, () => { const W = x1 - x0, h = y1 - y0; k.roof('slate', W, half * 2, y0, h); if (near) k.block('lead', [0, y1 + .05, 0], [W, .3, .36]);
      for (const s of back ? [0, 1] : [0]) k.within({ r: s ? Math.PI : 0 }, () => { for (let r = 0; r < rows; r++) { const t = .1 + r * .21, m = s ? back : n - (r % 2); for (let i = 0; i < m; i++) dormer((i + .5 - m / 2) * W / (n + .2), y0 + h * t, -half * (1 - t) + .02, r ? .85 : 1.15); } }); });
  };
  /** Stepped gable wall closing a roof, standing along local X at z = 0 and facing -Z. */
  const gable = (w, y0, y1, steps, list = []) => { const prof = [], sw = (w / 2 - .7) / steps, sh = (y1 - y0) / (steps + .4); for (let i = 0; i <= steps; i++) { const u = w - i * sw; prof.push([u, y0 + 1.6 + i * sh * .98]); prof.push([i < steps ? u - sw : w / 2 + .7, y0 + 1.6 + i * sh * .98]); }
    const left = [...prof].reverse().map(([u, y]) => [w - u, y]), top = [...prof, ...left].filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > .01); const T = .75, full = [[w, y0], ...top, [0, y0]];
    k.wall('stone', [-w / 2, 0], [w / 2, 0], y0, y1, list, { top }); k.wall('stone', [w / 2, T], [-w / 2, T], y0, y1, [], { top });
    for (let i = 0; i < full.length - 1; i++) { const p = full[i], q = full[i + 1], up = Math.abs(p[1] - q[1]) < .01; if (Math.hypot(p[0] - q[0], p[1] - q[1]) < .01) continue; k.quad(up ? 'trim' : 'stone', [p[0] - w / 2, p[1], 0], [q[0] - w / 2, q[1], 0], [q[0] - w / 2, q[1], T], [p[0] - w / 2, p[1], T], up ? [0, 1, 0] : [p[0] > w / 2 ? 1 : -1, 0, 0]); } };

  k.within({ x: SPEC.axis.x, z: SPEC.axis.z, r: SPEC.axis.turn * DEG }, () => { // X runs south-east along the Grand-Place, -Z faces the square
    const CX = 2.2, CZ = 2.6, S = 5.2, WL = 34.6, WR = -25.2, B = -1.5, BACK = 13.3;
    // ---- The two wings of the front: the older, longer one on the viewer's left, the shorter one of 1444 on the right.
    arcade(CX + S, WL - 1.4, 10); front(CX + S, WL, B, 10, false); arcade(WR + 1.4, CX - S, 7); front(WR, CX - S, B, 8, true);
    k.wall('stone', [WL, BACK], [WR, BACK], 0, EAVE, [...bays(10, 1, 58, cw(0, 1.5, 8.6, 11.8)), ...bays(10, 1, 58, cw(0, 1.5, 14.6, 17.6)), ...bays(10, 1, 58, { w: 1.6, y0: 1, y1: 4.6, arch: 1, pointed: true, depth: .4 })]);
    k.block('trim', [(WL + WR) / 2, EAVE + .2, BACK - .05], [WL - WR, .4, .9], { skip: '' });
    const mid = (B + BACK) / 2, half = (BACK - B) / 2 - .5; steep(CX + S, WL - .7, mid, half, EAVE + .4, RIDGE, near ? 4 : 2, near ? 11 : 9); steep(WR + .7, CX - S, mid, half, EAVE + .4, RIDGE, near ? 4 : 2, near ? 9 : 7);
    // Ends: walls and stepped gables between the corner turrets.
    k.within({ x: WR, z: mid, r: -Math.PI / 2 }, () => { k.wall('stone', [-7.4, 0], [7.4, 0], 0, EAVE, [...bays(3, 2, 12.8, lancet(0, 1.5, 8.8, 13)), ...bays(3, 2, 12.8, lancet(0, 1.5, 15.4, 20)), ...bays(3, 2, 12.8, cw(0, 1.4, 1.6, 4.8))]); gable(12.6, EAVE, 36.4, 5, bays(2, 3, 9.6, cw(0, 1.3, 23, 26))); });
    k.within({ x: WL, z: mid, r: Math.PI / 2 }, () => { k.wall('stone', [-7.4, 0], [7.4, 0], 0, EAVE, [...bays(3, 2, 12.8, cw(0, 1.5, 8.8, 12.3)), ...bays(3, 2, 12.8, lancet(0, 1.5, 15.4, 20)), ...bays(3, 2, 12.8, cw(0, 1.4, 1.6, 4.8))]); gable(12.6, EAVE, 36.4, 5, bays(2, 3, 9.6, cw(0, 1.3, 23, 26))); });
    for (const [x, z] of [[WL - .6, B + .4], [WR + .6, B + .4], [WR + .3, BACK - .5]]) turret(x, z, 2.15, EAVE + 1.2, [27.4, 32], 1.6, 36.4);
    if (near) k.within({ x: WL - .6, z: B + .4, r: 0 }, () => { k.within({ r: 0 }, () => { k.poly('void', circle(.95, 16).map(([a, b]) => [a, 13.6 + b, -2.35]), [0, 0, -1]); for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; k.block('gold', [Math.cos(t) * .78, 13.6 + Math.sin(t) * .78, -2.4], [.13, .13, .1], { skip: 's' }); } k.block('gold', [0, 13.9, -2.4], [.09, .7, .1], { skip: 's' }); k.block('gold', [.22, 13.6, -2.4], [.5, .09, .1], { skip: 's' }); }); });

    // ---- South-east wing towards Rue Charles Buls, its own ridge, turrets and gable.
    k.within({ x: 33.9, z: BACK, r: 0 }, () => { const a = Math.atan2(18.6, -1.35), L = 18.65; k.within({ r: a }, () => {
      k.wall('stone', [0, 0], [L, 0], 0, EAVE, [...bays(6, .8, L - .8, cw(0, 1.5, 8.8, 12.3)), ...bays(6, .8, L - .8, lancet(0, 1.5, 15.4, 20)), ...bays(6, .8, L - .8, cw(0, 1.4, 1.6, 4.8))]);
      if (near) for (let i = 0; i <= 6; i++) k.block('stone', [Math.min(L - .3, .8 + i * (L - 1.6) / 6), 10.5, -.17], [.4, 21, .34], { skip: 's' });
      k.block('trim', [L / 2, EAVE + .2, .05], [L, .4, .9], { skip: '' }); parapet([[0, 0], [L, 0]].slice(0, 2), EAVE + .4, 1.3); 
      const W = 15.4; k.within({ z: W / 2 + .3 }, () => { const X0 = -7, h = RIDGE - .3 - EAVE - .4, H = W / 2 - .4; k.within({ x: (X0 + L) / 2 }, () => { const wd = L - X0 - .8; k.roof('slate', wd, H * 2, EAVE + .4, h); if (near) k.block('lead', [0, RIDGE - .25, 0], [wd, .3, .36]); });
        for (const s of [0, 1]) k.within({ x: L / 2, r: s ? Math.PI : 0 }, () => { for (let r = 0; r < (near ? 4 : 2); r++) { const t = .1 + r * .21, m = 7 - (r % 2); for (let i = 0; i < m; i++) dormer((i + .5 - m / 2) * L / 7.4, EAVE + .4 + h * t, -H * (1 - t) + .02, r ? .85 : 1.15); } });
        k.within({ x: L, r: Math.PI / 2 }, () => { k.wall('stone', [-W / 2, 0], [W / 2, 0], 0, EAVE, bays(3, 1.5, W - 1.5, cw(0, 1.4, 15.4, 18.6))); gable(W - 2, EAVE, 35.8, 5, bays(2, 3.5, W - 5.5, cw(0, 1.3, 23, 26))); }); });
      turret(-.6, .6, 1.7, EAVE + 1.2, [27.2], 1.4, 32.4); turret(L - .5, .6, 1.9, EAVE + 1.2, [27.4, 31.4], 1.5, 35.4); turret(L - .5, W, 1.8, EAVE + 1.2, [27.4, 30.6], 1.5, 34.6);
      // lower range against the courtyard
      k.wall('stone', [L, W + 4.2], [-.4, W + 4.2], 0, 16, [...bays(5, 1, L - 1, cw(0, 1.4, 8.4, 11.4)), ...bays(5, 1, L - 1, cw(0, 1.4, 2, 5))]); k.wall('stone', [L, W], [L, W + 4.2], 0, 16); k.quad('slate', [-.4, 16, W + 4.4], [L, 16, W + 4.4], [L, 20.6, W], [-.4, 20.6, W], [0, 1, .6]); k.poly('stone', [[L, 16, W], [L, 16, W + 4.2], [L, 20.6, W]], [1, 0, 0]); k.wall('stone', [L, W], [-.4, W], 15.9, EAVE + .4);
    }); });

    // ---- Rear wings of 1706-1717 round the courtyard: plain stone, tall windows, slate hips.
    const A = [-33, 40.7], Bn = [-28.3, 14], C = [-12.3, 13.4], Dn = [-14.9, 31.6], E = [13.1, 35.4], F = [13.1, 46.7], G = [31.2, 49.1], Hh = [32.4, 33.5], J = [13.1, 33.1], E1 = 12.6;
    const plain = (a, c, n, gate) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('rear', a, c, 0, E1, [...bays(n, .9, L - .9, { w: 1.45, y0: 6.6, y1: 10.2, mull: 1, bar: .07, depth: .3, side: 'trim' }), ...bays(n, .9, L - .9, { w: 1.45, y0: 1.2, y1: 4.4, mull: 1, bar: .07, depth: .3, side: 'trim' }).filter((o) => !gate || Math.abs(o.u - L / 2) > 2.4), ...(gate ? [{ u: L / 2, w: 3.4, y0: 0, y1: 5.4, arch: true, depth: .6, glass: 'door', side: 'trim', keepDepth: true }] : [])]); if (near) { const r = Math.atan2(c[1] - a[1], c[0] - a[0]); k.within({ x: a[0], z: a[1], r }, () => k.block('trim', [L / 2, 5.65, -.09], [L, .3, .18], { skip: 's' })); } };
    plain(A, Bn, 9); plain(G, F, 6); plain(F, A, 16, true); plain(C, Dn, 6); plain(Dn, E, 9); plain(Hh, G, 5);
    const wr = [A, Bn, C, Dn, E, J, Hh, G]; k.band('trim', wr, E1, E1 + .5, .4, { under: true });
    const y = E1 + .5, up = ([x, z], h) => [x, h, z], sl = (h, ...p) => k.poly('slate', p.map((q) => (q.length === 3 ? q : up(q, y))), h);
    const n0 = [-20.4, 25, 13.6], n1 = [-23.6, 25, 32.6]; sl([-1, 1, 0], A, Bn, n0, n1); sl([1, 1, 0], C, Dn, n1, n0); sl([0, 1, 1], A, [-14.2, 43.1], n1); sl([1, 1, .3], Dn, [-14.2, 43.1], n1);
    const w0 = [-22, 20.6, 37], w1 = [15, 20.6, 41]; sl([0, 1, -1], Dn, E, w1, w0); sl([0, 1, 1], [-24, 41.9], F, w1, w0);
    const p0 = [19.6, 27.6, 40.4], p1 = [25.2, 27.6, 41.1]; sl([0, 1, -1], J, Hh, p1, p0); sl([0, 1, 1], F, G, p1, p0); sl([1, 1, 0], Hh, G, p1); sl([-1, 1, 0], J, F, p0);
    const along = (a, c, n, h, dep) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { for (let i = 0; i < n; i++) dormer((i + .5) * L / n, y + h, dep, near ? 1.3 : 1.5); }); };
    along(F, A, near ? 9 : 6, 1.5, 1.2); along(A, Bn, near ? 6 : 4, 2.2, 1.5); along(C, Dn, 4, 2.4, 1.6); along(Dn, E, 5, 1.7, 1.2); along(G, F, 3, 3, 1.6);

    // ---- The tower. Square shaft with octagonal corner turrets.
    k.within({ x: CX, z: CZ }, () => {
      const G1 = SPEC.gallery[0], G2 = SPEC.gallery[1], G3 = SPEC.gallery[2], sq = rect(S * 2 - .8, S * 2 - .8), Q = S - .4;
      sq.forEach((p, i) => { const q = sq[(i + 1) % 4], L = 2 * Q, n = p[1] === q[1] && p[1] < 0;
        k.wall('stone', p, q, 0, G1, n ? [{ u: Q, w: 4, y0: 0, y1: 8.2, arch: 3.2, pointed: true, depth: 1.1, glass: 'door', side: 'trim', keepDepth: true }, ...bays(2, 1.6, L - 1.6, cw(0, 1.5, 10, 13)), ...bays(2, 1.6, L - 1.6, lancet(0, 1.5, 16.2, 20.4)), ...bays(2, 1.6, L - 1.6, lancet(0, 1.6, 23.6, 29.2)), ...bays(2, 1.6, L - 1.6, lancet(0, 1.6, 30.8, 36))] : near ? [{ u: Q, w: .6, y0: 29, y1: 30.2, depth: .3, glass: 'void' }] : []); });
      if (near) { k.archivolt('trim', [-Q, -Q], [Q, -Q], Q, 5, 2, .5, .3, { rise: 3.2 }); for (const h of [9.2, 14.6, 22.2, 30]) k.block('trim', [0, h, -Q - .12], [2 * Q - 2, .28, .24], { skip: 's' }); k.block('stone', [0, 22.6, -Q - .16], [.45, 28, .32], { skip: 's' }); for (const x of [-3.1, 3.1]) for (const h of [10, 16.4]) saint(x, h, -Q); for (const x of [-1.9, 1.9]) k.spire('trim', rect(.5, .5, x * 1.35, -Q - .3), 6.4, 9.4); }
      const corner = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (const [sx, sz] of corner) k.within({ x: sx * (Q - .15), z: sz * (Q - .15) }, () => { k.walls('stone', oct(1.5), 0, G1, (i) => (near ? [{ u: .62, w: .3, y0: 25 + i % 2, y1: 26 + i % 2, depth: .2, glass: 'void' }] : [])); if (near) for (const h of [9.2, 14.6, 22.2, 30]) k.band('trim', oct(1.5), h - .14, h + .14, .14); });
      // First gallery follows the turrets; the corner pinnacles stand on it and lean on the octagon with little flying arches.
      const plan = []; for (const [sx, sz] of corner) for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const inX = dx !== sx, inZ = dz !== sz; if (inX && inZ) continue; plan.push([sx * (Q - .15) + dx * 1.45, sz * (Q - .15) + dz * 1.45, sx, sz, inX, inZ]); }
      const o1 = outward([[-6.1, -3.3], [-6.1, -5.1], [-5.1, -6.1], [-3.3, -6.1], [-2.5, -5.3], [2.5, -5.3], [3.3, -6.1], [5.1, -6.1], [6.1, -5.1], [6.1, -3.3], [5.3, -2.5], [5.3, 2.5], [6.1, 3.3], [6.1, 5.1], [5.1, 6.1], [3.3, 6.1], [2.5, 5.3], [-2.5, 5.3], [-3.3, 6.1], [-5.1, 6.1], [-6.1, 5.1], [-6.1, 3.3], [-5.3, 2.5], [-5.3, -2.5]]);
      gallery(o1, G1 + .3, .45, 1.7);
      for (const [sx, sz] of corner) k.within({ x: sx * 4.95, z: sz * 4.95 }, () => { k.walls('stone', oct(1.02), G1 + .6, 43.8); gallery(oct(1.02), 43.8, .42, 1); k.walls('stone', oct(.92), 44.1, 49.2); gallery(oct(.92), 49.2, .44, 1); spirelet(.86, 49.5, 3.8, 2);
        k.within({ r: Math.atan2(-sz, -sx) }, () => { const f = (t) => [t, 46.2 + 1.5 * Math.sin(t / 2.1 * 1.5)]; for (let i = 0; i < 3; i++) { const [a, h0] = f(.6 + i * .5), [b, h1] = f(1.1 + i * .5); k.quad('trim', [a, h0 + .5, -.16], [b, h1 + .5, -.16], [b, h1 + .5, .16], [a, h0 + .5, .16], [0, 1, 0]); k.quad('trim', [a, h0, -.16], [b, h1, -.16], [b, h1, .16], [a, h0, .16], [0, -1, 0]); for (const s of [-1, 1]) k.quad('trim', [a, h0, s * .16], [b, h1, s * .16], [b, h1 + .5, s * .16], [a, h0 + .5, s * .16], [0, 0, s]); } }); });
      // Octagon in three open stages, each a little slimmer.
      const pair = (L, w, y0, y1) => [-1, 1].map((s) => ({ u: L / 2 + s * w * .68, w, y0, y1, arch: w * .9, pointed: true })), card = (i) => i % 2 === 0;
      const facing = (ring) => ring.map((p, i) => { const q = ring[(i + 1) % 8], m = [Math.abs(p[0] + q[0]), Math.abs(p[1] + q[1])]; return Math.min(...m) < .1; });
      const s2 = oct(4), f2 = facing(s2); stage(s2, .6, G1 + .6, G2, (i, L) => (f2[i] ? pair(L, 1.12, 40.4, 49.4) : [])); k.flat('carved', oct(3.6), G1 + .9);
      if (near) s2.forEach((p, i) => { if (!f2[i]) return; const q = s2[(i + 1) % 8], r = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.within({ x: p[0], z: p[1], r }, () => { for (const s of [-1, 1]) { k.block('trim', [L / 2 + s * .76, 44.3, .3], [1.12, .5, .4], { skip: '' }); k.block('trim', [L / 2 + s * .76, 44.4, .3], [.12, 8, .2], { skip: 'bt' }); } k.block('trim', [L / 2, 45.4, -.1], [.24, 11, .2], { skip: 'sb' }); }); });
      for (const [sx, sz] of corner) k.within({ x: sx * 3.05, z: sz * 3.05 }, () => { k.walls('stone', oct(.84), G1 + .6, 47); gallery(oct(.84), 47, .3, .9); k.walls('stone', oct(.8), 47.3, 54.2); gallery(oct(.8), 54.2, .3, .9); k.walls('stone', oct(.7), 54.5, 60.6); gallery(oct(.7), 60.6, .28, .85); spirelet(.62, 60.9, 2.4, 1.2); });
      gallery(oct(4), G2, .35, 1.5);
      const s3 = oct(3.35), f3 = facing(s3); stage(s3, .5, G2 + .3, G3, (i, L) => (f3[i] ? pair(L, .92, 55, 62.4) : [])); if (near) s3.forEach((p, i) => { if (!f3[i]) return; const q = s3[(i + 1) % 8], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { for (const s of [-1, 1]) k.block('trim', [L / 2 + s * .63, 58.4, .25], [.92, .4, .35], { skip: '' }); k.block('trim', [L / 2, 58.8, -.1], [.2, 8.6, .2], { skip: 'sb' }); }); });
      gallery(oct(3.35), G3, .5, 2.1);
      const s4 = oct(3.05); stage(s4, .45, G3 + .3, SPEC.spire[0], (i, L) => [{ u: L / 2, w: 1.15, y0: 68.8, y1: 73.4, arch: 1, pointed: true }]);
      circle(3.42, 8, 0, 0, Math.PI / 8).forEach(([x, z]) => { k.block('trim', [x, 70.4, z], [.36, 8.8, .36], { skip: 'bt', r: Math.atan2(z, x) }); k.spire('trim', rect(.42, .42, x, z), 74.8, 77.6); });
      s4.forEach((p, i) => { const q = s4[(i + 1) % 8], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { for (const s of [-1, 1]) k.poly('trim', [[.25, 74, -.15 + (s > 0 ? .3 : 0)], [L - .25, 74, -.15 + (s > 0 ? .3 : 0)], [L / 2, 77.2, .1]], [0, .1, s]); }); });
      // Openwork spire: eight ribs, dark lights between them, gilded crockets.
      const [P0, P1] = SPEC.spire, R0 = 2.85, R1 = .42; k.loft('stone', oct(R0), P0, oct(R1), P1); k.flat('stone', oct(3.05), P0);
      const ribs = circle(1, 8, 0, 0, Math.PI / 8); for (const [c, s] of ribs) { const f = 1 / Math.cos(Math.PI / 8), at = (r, y, o) => [c * r * f - s * o, y, s * r * f + c * o]; k.quad('trim', at(R0 + .16, P0, -.15), at(R0 + .16, P0, .15), at(R1 + .14, P1, .08), at(R1 + .14, P1, -.08), [c, .15, s]); for (const e of [-1, 1]) k.quad('trim', at(R0 - .1, P0, e * .15), at(R0 + .16, P0, e * .15), at(R1 + .14, P1, e * .08), at(R1 - .08, P1, e * .08), [-s * e, 0, c * e]); const n = near ? 11 : 4; for (let j = 0; j < n; j++) { const t = (j + .7) / (n + .3), r = R0 + (R1 - R0) * t + .24, d = near ? .27 : .42; k.block('gold', at(r, P0 + (P1 - P0) * t, 0), [d, d, d], { skip: '', r: Math.atan2(s, c) }); } }
      for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, c = Math.cos(t), s = Math.sin(t), at = (q, o) => { const r = R0 + (R1 - R0) * q + .11; return [c * r - s * o, P0 + (P1 - P0) * q, s * r + c * o]; }; for (const [a, b, w] of near ? [[.07, .22, .5], [.26, .4, .36], [.44, .6, .24]] : [[.07, .42, .42]]) k.poly('lace', [at(a, -w), at(a, w), at((a + b * 2) / 3, w * .85), at(b, 0), at((a + b * 2) / 3, -w * .85)], [c, .15, s]); }
      gallery(oct(.42), P1 - .2, .3, .45);
      // Saint Michael in gilt copper, sword raised over the dragon.
      k.within({ y: P1 + .3, r: -20 * DEG }, () => { const g = 'gold'; limb(g, [[-1, .35, 0, .16], [-.4, .3, .1, .28], [.4, .35, 0, .24], [1.05, .75, 0, .12]]); for (const s of [-1, 1]) limb(g, [[s * .3, .45, 0, .13], [s * .24, 1.1, -.05, .17], [s * .14, 1.9, 0, .22]]); limb(g, [[0, 1.75, 0, .3, .24], [0, 2.4, 0, .34, .26], [0, 2.95, 0, .38, .26], [0, 3.15, 0, .13]]); k.lathe(g, 0, 0, [[.1, 3.05], [.22, 3.3], [.2, 3.5], [0, 3.72]], near ? 7 : 4); limb(g, [[.32, 2.9, 0, .12], [.72, 3.3, 0, .1], [.8, 3.85, 0, .09]]); limb(g, [[.8, 3.8, 0, .07], [.35, 4.65, 0, .03]], 4); limb(g, [[-.32, 2.9, 0, .12], [-.75, 2.45, -.1, .1], [-.85, 1.9, -.2, .09]]); });
    });
  });
  return k.finish();
}
