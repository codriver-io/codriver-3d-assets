// St. Patrick's Basilica. Set-out frame (before the mapped turn): +X along the axis towards the front (115°), +Z the south side.
import { masonry, rect, circle } from './basilique-saint-patrick-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

const TAU = Math.PI * 2, TURN = 24.5 * Math.PI / 180;
const VC = -1.3, VS = 14.4, VN = -17.0, HW = VS - VC; // axis, side wall faces
const X0 = -26, X1 = 30.9; // west end of the nave, face of the front
const EAVE = 19.5, RIDGE = 34.5, SLOPE = (RIDGE - EAVE) / HW;
const TX = 26.9, TH = 4.3, BELFRY = 33, TOWER_TOP = 44, TIP = 66.5; // tower

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { seam: 'roof', dark: 'stone', iron: 'slate' } });
  const near = k.near, P = near ? 0.12 : 0.3;
  const dirs = (a, c) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L; return { L, at: (u, y, d = 0) => [a[0] + ux * u + uz * d, y, a[1] + uz * u - ux * d], n: [uz, 0, -ux], t: [ux, 0, uz] }; };
  /** Pointed moulding following the kit's pointed opening. */
  const hood = (a, c, u, spring, hw, rise, t, by, mat = 'trim', steps = near ? 8 : 4) => {
    const { at, n, t: T } = dirs(a, c);
    const curve = (h, r) => Array.from({ length: steps + 1 }, (_, i) => { const f = i / steps, side = f <= .5 ? 1 : -1, q = f <= .5 ? f * 2 : (1 - f) * 2; return [u + side * h * (1 - q * q * .15 - q * .85), spring + r * Math.sin(q * Math.PI / 2 * .92) / Math.sin(Math.PI / 2 * .92)]; });
    const inner = curve(hw, rise), outer = curve(hw + t, rise + t * 1.2);
    for (let i = 0; i < steps; i++) {
      k.quad(mat, at(...inner[i], by), at(...outer[i], by), at(...outer[i + 1], by), at(...inner[i + 1], by), n);
      for (const [line, sign] of [[outer, 1], [inner, -1]]) { const m = (line[i][0] + line[i + 1][0]) / 2 - u; k.quad(mat, at(...line[i], 0), at(...line[i], by), at(...line[i + 1], by), at(...line[i + 1], 0), [T[0] * m * sign, sign * .6, T[2] * m * sign]); }
    }
  };
  /** A pointed window opening; its head moulding and sill are added by `windowed`. */
  const win = (u, y0, y1, w, { mull = 0, depth = .45 } = {}) => ({ u, w, y0, y1, arch: Math.min(w * .85, (y1 - y0) * .45), pointed: true, depth, side: 'trim', mull: near ? mull : 0, bar: .07, sill: true });
  const windowed = (a, c, y0, y1, list, opt = {}, mat = 'stone') => {
    k.wall(mat, a, c, y0, y1, list, opt);
    const { at } = dirs(a, c);
    for (const o of list) {
      hood(a, c, o.u, o.y1 - o.arch, o.w / 2, o.arch, near ? .2 : .32, near ? .12 : .28);
      if (near) { k.beam('trim', at(o.u - o.w / 2 - .25, o.y0 - .12, .1), at(o.u + o.w / 2 + .25, o.y0 - .12, .1), .2, .22, { caps: true }); if (o.y1 - o.y0 > 6 && !o.glass) for (let y = o.y0 + 1.5; y < o.y1 - o.arch - .3; y += 1.5) k.beam('iron', at(o.u - o.w / 2, y, -.3), at(o.u + o.w / 2, y, -.3), .08, .08); }
    }
  };
  /** Stepped buttress with sloped caps. */
  const buttress = (x, z, nx, nz, h, { w = 1.0, out = 1.3, pinnacle = 0, low = .55 } = {}) => {
    const r = Math.atan2(nz, nx) + Math.PI / 2; // local -Z looks outwards
    k.within({ x, z, r }, () => {
      const l = h * low, o2 = out * .62, X = w / 2;
      k.block('stone', [0, l / 2, -out / 2], [w, l, out], { skip: 'bt' });
      k.quad('trim', [-X, l, -out], [X, l, -out], [X, l + .8, -o2], [-X, l + .8, -o2], [0, 1, -1]);
      for (const s of [-1, 1]) k.poly('stone', [[s * X, l, -out], [s * X, l + .8, -o2], [s * X, l, -o2]], [s, 0, 0]);
      k.block('stone', [0, (l + h) / 2, -o2 / 2], [w, h - l, o2], { skip: 'bt' });
      k.quad('trim', [-X, h, -o2], [X, h, -o2], [X, h + 1, 0], [-X, h + 1, 0], [0, 1, -1]);
      for (const s of [-1, 1]) k.poly('stone', [[s * X, h, -o2], [s * X, h + 1, 0], [s * X, h, 0]], [s, 0, 0]);
      if (near) k.block('trim', [0, .5, -out - .07], [w + .2, 1.0, .18], { skip: 'bs' });
      if (pinnacle) { const pz = -o2 * .55; k.block('stone', [0, (h + pinnacle - 1.6) / 2, pz], [.6, pinnacle - 1.6 - h, .6], { skip: 'bt' }); k.spire('trim', rect(.82, .82, 0, pz), pinnacle - 1.6, pinnacle, [0, pz]); k.flat('trim', rect(.82, .82, 0, pz), pinnacle - 1.6, false); }
    });
  };
  /** Flat string course standing proud of a wall face. */
  const course = (a, c, y, h = .4, by = .15, mat = 'trim') => { const { at, n, L } = dirs(a, c); const q = Math.max(by, P), e = -q; k.quad(mat, at(e, y, q), at(L - e, y, q), at(L - e, y + h, q), at(e, y + h, q), n); k.quad(mat, at(e, y + h, 0), at(L - e, y + h, 0), at(L - e, y + h, q), at(e, y + h, q), [0, 1, 0]); if (near) k.quad(mat, at(e, y, 0), at(L - e, y, 0), at(L - e, y, q), at(e, y, q), [0, -1, 0]); for (const u of [e, L - e]) k.quad(mat, at(u, y, 0), at(u, y, q), at(u, y + h, q), at(u, y + h, 0), [u < L / 2 ? n[2] : -n[2], 0, u < L / 2 ? -n[0] : n[0]]); };
  /** Darker courses, the banded grey of the dressed limestone. */
  const banding = (a, c, y0, y1, list) => { if (near) k.courses('dark', a, c, y0, y1, list, { pitch: 1.9, h: .42, by: .05, rim: .55 }); };

  function sides() {
    const bay = (25.2 - X0) / 8, xs = Array.from({ length: 8 }, (_, i) => X0 + (i + .5) * bay); // west to east
    for (const s of [-1, 1]) {
      const zf = s > 0 ? VS : VN, a = s > 0 ? [X1, zf] : [X0, zf], c = s > 0 ? [X0, zf] : [X1, zf];
      const u = (x) => (s > 0 ? X1 - x : x - X0);
      const porch = s > 0 ? 4 : -1;
      const list = xs.map((x, i) => (i === porch ? win(u(x), 8.2, 15.6, 1.5, { mull: 1 }) : win(u(x), 3.6, 15.8, 1.7, { mull: 1 })));
      windowed(a, c, 0, EAVE, list);
      banding(a, c, 1.6, EAVE - 1, list);
      course(a, c, EAVE - .55, .55, .22, 'dark');
      for (let i = 1; i <= 8; i++) buttress(X0 + i * bay, zf, 0, s, 15.8, { w: .95, out: 1.35 });
      buttress(X0 + .5, zf, 0, s, 15.8, { w: .95, out: 1.35 });
      // the corner of the front block
      buttress(X1 - .65, zf, 0, s, 17.5, { w: 1.3, out: 1.5, pinnacle: 25.2 });
    }
    // south porch at the mapped bump
    const x = 3.3, z0 = VS, z1 = 17.7, hw = 2.2, eave = 3.2, peak = 6.4;
    k.wall('stone', [x - hw, z1], [x - hw, z0], 0, eave, []); k.wall('stone', [x + hw, z0], [x + hw, z1], 0, eave, []);
    const a = [x + hw, z1], c = [x - hw, z1];
    k.wall('stone', a, c, 0, eave, [{ u: hw, w: 2.1, y0: 0, y1: 4.0, arch: 1.5, pointed: true, depth: .45, glass: 'door', side: 'trim', keepDepth: true }], { top: [[2 * hw, eave], [hw, peak]] .concat([[0, eave]]) });
    hood(a, c, hw, 2.5, 1.05, 1.5, .28, near ? .18 : .3);
    for (const s of [-1, 1]) { k.beam('trim', [x + s * (hw + .15), eave - .15, z1 + .12], [x, peak + .1, z1 + .12], .3, .3, { caps: true }); k.quad('roof', [x + s * (hw + .3), eave - .25, z0], [x + s * (hw + .3), eave - .25, z1 - .05], [x, peak, z1 - .05], [x, peak, z0], [s, 1, 0]); }
  }

  function roofs() {
    const ov = .35, zs = VS + ov, zn = VN - ov, ye = EAVE - ov * SLOPE, XR = X1 - .65;
    for (const [z, s] of [[zs, 1], [zn, -1]]) {
      k.quad('roof', [X0, ye, z], [XR, ye, z], [XR, RIDGE, VC], [X0, RIDGE, VC], [0, HW, s * (RIDGE - EAVE)]);
      k.quad('seam', [X0, ye - .02, z], [XR, ye - .02, z], [XR, ye - .3, z - s * .1], [X0, ye - .3, z - s * .1], [0, 0, s]);
      k.quad('seam', [X0, ye - .3, z - s * .1], [XR, ye - .3, z - s * .1], [XR, EAVE - .1, z - s * .6], [X0, EAVE - .1, z - s * .6], [0, -1, 0]); // soffit
      if (near) for (let x = X0 + .9; x < XR - .5; x += 1.3) { const up = [0, .09, s * .09]; const p = (xx, t) => [xx, ye + (RIDGE - ye) * t + up[1], z + (VC - z) * t + up[2]]; k.quad('seam', p(x - .06, 0), p(x + .06, 0), p(x + .06, 1), p(x - .06, 1), [0, 1, s]); }
    }
    k.beam('seam', [X0, RIDGE + .05, VC], [XR, RIDGE + .05, VC], .4, .3, { caps: true });
    // copper ridge vents
    for (const x of [-17, -3, 12]) { k.block('copper', [x, RIDGE + .35, VC], [.9, .8, .9], { skip: 'bt' }); k.spire('copper', rect(1.25, 1.25, x, VC), RIDGE + .75, RIDGE + 1.9); k.flat('copper', rect(1.25, 1.25, x, VC), RIDGE + .75, false); }
    // polygonal apse: walls with a window per face and a hip roof
    const apse = [[X0, -11.7], [-29.4, -11.6], [-35.0, -9.7], [-37.7, -5.4], [-37.9, 1.1], [-34.1, 5.5], [-29.5, 7.7], [X0, 7.8]];
    const eaveRing = apse.map(([px, pz]) => [px === X0 ? X0 : px - .25 * Math.sign(px - X0) * -1, pz]);
    for (let i = 0; i < apse.length - 1; i++) {
      const p = apse[i], q = apse[i + 1], a = q, c = p; // outside on the left
      const A = dirs(p, q).n, mid = [(p[0] + q[0]) / 2 + 30, (p[1] + q[1]) / 2 - VC], flip = A[0] * mid[0] + A[2] * mid[1] < 0;
      const [from, to] = flip ? [q, p] : [p, q], L = Math.hypot(to[0] - from[0], to[1] - from[1]);
      const list = L > 3.6 ? [win(L / 2, 5.0, 16.0, 1.6, { mull: 1 })] : [];
      windowed(from, to, 0, EAVE, list);
      banding(from, to, 1.6, EAVE - 1, list);
      course(from, to, EAVE - .55, .55, .22, 'dark');
      k.quad('roof', [eaveRing[i][0], EAVE, eaveRing[i][1]], [eaveRing[i + 1][0], EAVE, eaveRing[i + 1][1]], [X0, RIDGE, VC], [X0, RIDGE, VC], [(p[0] + q[0]) / 2 - X0, 8, (p[1] + q[1]) / 2 - VC]);
    }
    for (let i = 1; i < apse.length - 1; i++) { const p = apse[i], dx = p[0] + 29, dz = p[1] - VC, l = Math.hypot(dx, dz); buttress(p[0], p[1], dx / l, dz / l, 15.0, { w: .9, out: 1.0 }); }
    // the nave's west gable beside the apse, and the aisle ends below it
    for (const [z, inner] of [[VN, -11.7], [VS, 7.8]]) {
      const [from, to] = z < 0 ? [[X0, inner], [X0, z]] : [[X0, z], [X0, inner]];
      k.wall('stone', from, to, 0, EAVE, []);
      k.poly('stone', [[X0, EAVE, z], [X0, EAVE, inner], [X0, RIDGE, VC]], [-1, 0, 0]);
      course(from, to, EAVE - .55, .55, .22, 'dark');
    }
  }

  function front() {
    for (const s of [-1, 1]) {
      // wall of one side bay under the raking parapet; the outer end is at z = edge
      const edge = s > 0 ? VS : VN, inner = VC + s * 4.3, top = (z) => EAVE + (HW - Math.abs(z - VC)) * SLOPE + .9;
      const a = [X1, s > 0 ? inner : edge], c = [X1, s > 0 ? edge : inner], L = Math.abs(edge - inner);
      const u = Math.abs(VC + s * 10.8 - a[1]);
      const list = [win(u, 10.2, 18.6, 1.9, { mull: 1, depth: .5 }), { u, w: 2.4, y0: 0, y1: 6.2, arch: 1.9, pointed: true, depth: .7, glass: 'door', side: 'trim', keepDepth: true }];
      const { at, n } = dirs(a, c);
      k.wall('stone', a, c, 0, top(a[1]), list, { top: [[L, top(c[1])], [0, top(a[1])]] });
      for (const o of list) { hood(a, c, o.u, o.y1 - o.arch, o.w / 2, o.arch, .24, near ? .16 : .3); if (o.glass) hood(a, c, o.u, o.y1 - o.arch, o.w / 2 + .3, o.arch + .35, .24, near ? .3 : .34); }
      banding(a, c, 1.6, top(edge) - .6, list);
      // raking coping with crockets, and the back of the parapet above the roof
      k.beam('trim', [X1 + .1, top(edge) + .1, edge], [X1 + .1, top(inner) + .1, inner], .55, .4, { caps: true });
      k.quad('stone', [X1 - .7, top(edge) - .9, edge], [X1 - .7, top(edge), edge], [X1 - .7, top(inner), inner], [X1 - .7, top(inner) - .9, inner], [-1, 0, 0]);
      k.quad('trim', [X1 - .7, top(edge), edge], [X1, top(edge), edge], [X1, top(inner), inner], [X1 - .7, top(inner), inner], [0, 1, 0]);
      if (near) for (let i = 1; i < 9; i++) { const t = i / 9, z = edge + (inner - edge) * t, y = top(z) + .25; k.block('trim', [X1 + .1, y + .3, z], [.3, .55, .3]); }
    }
    // central bay: the tower's face down to the ground
    const hw = TH, a = [X1 + .5, VC - hw], c = [X1 + .5, VC + hw], L = 2 * hw;
    k.wall('stone', a, c, 0, BELFRY, [{ u: hw, w: 3.3, y0: 0, y1: 9.3, arch: 2.6, pointed: true, depth: 1.1, glass: 'door', side: 'trim', keepDepth: true }]);
    k.wall('stone', [X1, VC - hw], [X1 + .5, VC - hw], 0, BELFRY, []); k.wall('stone', [X1 + .5, VC + hw], [X1, VC + hw], 0, BELFRY, []);
    banding(a, c, 17.9, 31, [{ u: hw, w: 7.2, y0: 17, y1: 31, arch: 6, pointed: true }]);
    course(a, c, 18.0, .35, .2);
    // corbel frieze below the belfry
    course(a, c, 31.6, .25, .2); course(a, c, 32.7, .45, .3);
    if (near) for (let i = 0; i < 12; i++) { const z = VC - hw + (i + .5) * L / 12; k.block('trim', [a[0] + .09, 32.25, z], [.18, .8, .36], { skip: 'w' }); }
    // great pointed hood round the rose
    hood(a, c, hw, 25.0, 3.45, 5.6, .35, near ? .25 : .34, 'trim', near ? 12 : 6);
    for (const s of [-1, 1]) k.beam('trim', [a[0] + .14, 18.3, VC + s * 3.62], [a[0] + .14, 25.0, VC + s * 3.62], .28, .28, { caps: true });
    // trefoil
    for (const [dy, dz] of [[.42, 0], [-.2, -.42], [-.2, .42]]) k.poly('glass', circle(.42, near ? 8 : 6).map(([z, y]) => [a[0] + P, 28.1 + dy + y, VC + dz + z]), [1, 0, 0]);
    rose(a[0], 22.6, 2.45);
    portal(a[0]);
  }

  function rose(x, y, r) {
    const n = near ? 24 : 12, at = (R, i, d) => [x + d, y + R * Math.sin(i / n * TAU), VC + R * Math.cos(i / n * TAU)];
    for (let i = 0; i < n; i++) {
      k.quad('trim', at(r, i, P + .12), at(r + .45, i, P + .12), at(r + .45, i + 1, P + .12), at(r, i + 1, P + .12), [1, 0, 0]);
      k.quad('trim', at(r + .45, i, 0), at(r + .45, i + 1, 0), at(r + .45, i + 1, P + .12), at(r + .45, i, P + .12), [0, Math.sin((i + .5) / n * TAU), Math.cos((i + .5) / n * TAU)]);
    }
    k.poly('glass', Array.from({ length: n }, (_, i) => at(r, i, P)), [1, 0, 0]);
    const d = P + .1, petals = near ? 16 : 6;
    for (let i = 0; i < petals; i++) { const t = i / petals * TAU; k.beam('trim', [x + d, y + Math.sin(t) * r * .2, VC + Math.cos(t) * r * .2], [x + d, y + Math.sin(t) * r, VC + Math.cos(t) * r], .09, .09); }
    if (near) for (const [R, m] of [[.22, 10], [.68, 16]]) for (let j = 0; j < m; j++) { const s = j / m * TAU, e = (j + 1) / m * TAU; k.beam('trim', [x + d + .02, y + Math.sin(s) * r * R, VC + Math.cos(s) * r * R], [x + d + .02, y + Math.sin(e) * r * R, VC + Math.cos(e) * r * R], .09, .09); }
  }

  function portal(x) {
    const PX = x + .8, hw = 2.65, eave = 9.6, peak = 15.8;
    const a = [PX, VC - hw], c = [PX, VC + hw];
    const door = { u: hw, w: 3.3, y0: 0, y1: 9.3, arch: 2.6, pointed: true, depth: .8, glass: null, side: 'trim', keepDepth: true };
    k.wall('stone', a, c, 0, eave, [door], { top: [[2 * hw, eave], [hw, peak], [0, eave]] });
    for (const s of [-1, 1]) { const z = VC + s * hw; const [f, t] = s < 0 ? [[x, z], [PX, z]] : [[PX, z], [x, z]]; k.wall('stone', f, t, 0, eave, []); k.quad('trim', [x, eave, z], [PX, eave, z], [PX, peak, VC], [x, peak, VC], [0, hw, s * (peak - eave)]); }
    for (let i = 0; i < (near ? 3 : 1); i++) hood(a, c, hw, 6.7, 1.65 + i * .28, 2.6 + i * .3, .2, (near ? .06 : .26) + (2 - i) * .05 * (near ? 1 : 0), i % 2 ? 'dark' : 'trim');
    for (const s of [-1, 1]) {
      k.beam('trim', [PX + .12, eave - .3, VC + s * (hw + .05)], [PX + .12, peak + .1, VC], .34, .34, { caps: true });
      if (near) for (let i = 1; i < 7; i++) { const t = i / 7; k.block('trim', [PX + .12, eave + (peak - eave) * t + .3, VC + s * hw * (1 - t)], [.24, .4, .24]); }
      // flanking pinnacles and colonnettes
      const z = VC + s * (hw + .4);
      k.block('trim', [x + .45, 6.4, z], [.9, 12.8, .7], { skip: 'bwt' });
      k.spire('trim', rect(.95, .8, x + .45, z), 12.8, 16.4); k.flat('trim', rect(.95, .8, x + .45, z), 12.8, false);
      if (near) for (let i = 0; i < 3; i++) k.lathe('trim', PX + .02, VC + s * (1.72 + i * .25), [[.11, 0], [.1, 6.4], [.18, 6.8]], 6);
    }
    for (const [dy, dz, r] of [[12.3, 0, .55], [11.1, -.9, .32], [11.1, .9, .32], [13.8, 0, .3]]) k.poly('dark', circle(r, near ? 8 : 4).map(([z, y]) => [PX + P, dy + y, VC + dz + z]), [1, 0, 0]);
    // door leaves' seam and the transom
    if (near) { k.beam('iron', [x + .5 - 1.0, 0, VC], [x + .5 - 1.0, 6.3, VC], .1, .08); k.beam('trim', [x + .5 - .9, 6.55, VC - 1.65], [x + .5 - .9, 6.55, VC + 1.65], .25, .2); }
    // statue of the patron on its corbel
    k.block('trim', [x + .35, 16.3, VC], [.7, .4, .7], { skip: 'w' });
    k.lathe('copper', x + .35, VC, [[.42, 16.5], [.3, 17.8], [.36, 18.0], [.16, 18.35], [.22, 18.6], [0, 19.2]], near ? 8 : 4);
    if (near) k.beam('copper', [x + .4, 17.0, VC + .5], [x + .4, 19.3, VC + .5], .08, .08, { caps: true });
  }

  function tower() {
    // shaft above the roof (its face to the front is `front`)
    const x0 = TX - TH, x1 = TX + TH, z0 = VC - TH, z1 = VC + TH;
    for (const [a, c] of [[[x0, z1], [x0, z0]], [[x0, z0], [x1, z0]], [[x1, z1], [x0, z1]]]) k.wall('stone', a, c, 19, BELFRY, []);
    k.wall('stone', [x1, z0], [x1, z1], BELFRY - .2, BELFRY, []);
    // belfry: two tall openings between two blind arches on every face
    const bw = TH - .05, ring = rect(2 * bw, 2 * bw, x1 - bw + .5, VC);
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % 4], { L, at, n } = dirs(p, q);
      const open = [L / 2 - 1.3, L / 2 + 1.3].map((u) => win(u, 34.2, 41.8, 1.35, { depth: .7 }));
      const blind = [L / 2 - 3.15, L / 2 + 3.15].map((u) => ({ ...win(u, 34.2, 41.4, 1.0, { depth: .2 }), glass: 'dark' }));
      windowed(p, q, BELFRY, TOWER_TOP, [...open, ...blind], {}, 'stone');
      if (near) for (const o of open) for (let y = 35.2; y < 40; y += .8) k.beam('iron', at(o.u - o.w / 2, y, -.35), at(o.u + o.w / 2, y, -.35), .3, .14);
      course(p, q, 33.9, .3, .18); course(p, q, TOWER_TOP - .6, .6, .32);
      if (near) for (let j = 0; j < 14; j++) { const u = (j + .5) * L / 14; k.quad('trim', at(u - .18, TOWER_TOP - 1.0, .2), at(u + .18, TOWER_TOP - 1.0, .2), at(u + .18, TOWER_TOP - .6, .2), at(u - .18, TOWER_TOP - .6, .2), n); }
      for (const u of [L / 2 - 2.2, L / 2 - .5, L / 2 + .5, L / 2 + 2.2]) if (near) k.beam('trim', at(u, 34.2, .14), at(u, 40.4, .14), .2, .2, { caps: true });
    });
    k.flat('stone', ring, TOWER_TOP);
    // copper spire: broached octagon, lucarnes, finial cross
    const cx = x1 - bw + .5, oct = (r) => circle(r, 8, cx, VC, Math.PI / 8), R = 4.0, y0 = TOWER_TOP;
    k.loft('copper', oct(4.45), y0, oct(R - .1), y0 + 1.2);
    k.spire('copper', oct(R - .1), y0 + 1.2, TIP, [cx, VC]);
    const rad = (y) => (R - .1) * (TIP - y) / (TIP - y0 - 1.2);
    if (near) for (let i = 0; i < 8; i++) { const t = i / 8 * TAU + Math.PI / 8, r0 = rad(y0 + 1.2) + .05; k.beam('copper', [cx + Math.cos(t) * r0, y0 + 1.2, VC + Math.sin(t) * r0], [cx, TIP + .05, VC], .16, .16); }
    for (let f = 0; f < 4; f++) k.within({ x: cx, z: VC, r: f * Math.PI / 2 }, () => {
      for (const [ya, hh, hw] of [[47.5, 2.3, .6], [55.0, 1.3, .32]]) {
        const ap = Math.cos(Math.PI / 8), xf = rad(ya) * ap + .25, back = (y) => rad(y) * ap - .15, yb = ya + hh * .55, top = ya + hh;
        k.poly('copper', [[xf, ya, -hw], [xf, ya, hw], [xf, yb, hw], [xf, top, 0], [xf, yb, -hw]], [1, 0, 0]);
        for (const s of [-1, 1]) { k.poly('copper', [[xf, ya, s * hw], [xf, yb, s * hw], [back(yb), yb, s * hw], [back(ya), ya, s * hw]], [0, 0, s]); k.quad('copper', [xf, yb, s * hw], [xf, top, 0], [back(top), top, 0], [back(yb), yb, s * hw], [0, 1, s]); }
        k.poly('glass', [[xf + P, ya + .3, -hw * .45], [xf + P, ya + .3, hw * .45], [xf + P, yb, hw * .45], [xf + P, yb + hw * .7, 0], [xf + P, yb, -hw * .45]], [1, 0, 0]);
      }
    });
    k.lathe('copper', cx, VC, [[.2, TIP - 1.1], [.5, TIP - .4], [.15, TIP]], near ? 8 : 4);
    k.beam('copper', [cx, TIP - .2, VC], [cx, SPEC.height, VC], .2, .2, { caps: true });
    k.beam('copper', [cx, SPEC.height - .8, VC - .6], [cx, SPEC.height - .8, VC + .6], .18, .18, { caps: true });
    // two octagonal turrets with slate spirelets, each on a pair of thin buttresses
    for (const s of [-1, 1]) {
      const z = VC + s * 5.35, x = X1 + .2, o = (r) => circle(r, 8, x, z, Math.PI / 8);
      k.prism('stone', o(1.55), 0, BELFRY - 1.5, { top: false });
      k.prism('stone', o(1.38), BELFRY - 1.5, 41.0, { top: false });
      for (const [y, h, by, r] of [[BELFRY - 1.6, .5, .14, 1.55], [35.6, .3, .12, 1.38], [40.7, .5, .2, 1.38]]) k.band('trim', o(r), y, y + h, by, { lid: true, solid: true });
      for (let i = 0; i < 8; i += near ? 1 : 2) { const t = i / 8 * TAU, ap = 1.38 * Math.cos(Math.PI / 8) + P, c = [x + Math.cos(t) * ap, z + Math.sin(t) * ap], e = [-Math.sin(t), Math.cos(t)], at = (u, y) => [c[0] + e[0] * u, y, c[1] + e[1] * u]; k.poly('glass', [at(-.17, 36.5), at(.17, 36.5), at(.17, 39.6), at(0, 40.2), at(-.17, 39.6)], [Math.cos(t), 0, Math.sin(t)]); }
      k.spire('slate', o(1.75), 41.2, 47.2, [x, z]); k.flat('slate', o(1.75), 41.2, false);
      k.beam('iron', [x, 46.9, z], [x, 48.0, z], .12, .12, { caps: true });
      for (const dz of [-1.05, 1.05]) buttress(X1 + 1.45, z + dz, 1, 0, 16.6, { w: 1.0, out: 1.2, low: .85 });
    }
  }

  k.within({ r: TURN }, () => { sides(); roofs(); front(); tower(); });
  return k.finish();
}
