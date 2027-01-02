import { masonry, rect, circle, outward } from './cathedrale-trois-rivieres-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: +Z is the tower front (compass 200), +X the right hand of someone facing it (east side).
// Plan, heights and window counts: LiDAR and photographs, see docs.
export const AXIS = { x: -1.2, turn: 20.1 };
const CX = AXIS.x, HALF = 14.5, W = CX - HALF, E = CX + HALF; // aisle walls
const FRONT = 35.5, APSE_Z = -17, EAVE = 12.5, RIDGE = 23;
const TZ = 39.5, TH = 6, CORNICE = 31;

export function create({ detail = 'near' } = {}) {
  const near = detail === 'near';
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', metal: 'glass' } });
  const lancet = (u, w, y0, y1, extra = {}) => ({ u, w, y0, y1, arch: Math.min(y1 - y0 - .3, w * .9), pointed: true, depth: .4, glass: 'glass', ...extra });
  const oct = (r, x, z, n = 8) => circle(r, n, x, z, Math.PI / n);
  const cross = (x, y, z, h) => { k.beam('metal', [x, y, z], [x, y + h, z], .22, .22, { caps: true }); k.beam('metal', [x - h * .22, y + h * .68, z], [x + h * .22, y + h * .68, z], .2, .2, { caps: true }); };

  /** Octagonal stone turret with rings and a ringed conical cap (the corners of the front and of the chevet). */
  const turret = (x, z, r, h, cap) => {
    k.prism('trim', oct(r, x, z), 0, h, { top: false });
    for (const y of [2.2, h * .55, h]) k.band('trim', oct(r, x, z), y - .35, y, .22);
    const steps = near ? 4 : 1;
    for (let i = 0; i < steps; i++) {
      const y0 = h + (cap * i) / steps, y1 = h + (cap * (i + 1)) / steps, r0 = (r + .15) * (1 - i / steps), r1 = (r + .15) * (1 - (i + 1) / steps);
      if (i === steps - 1) k.spire('trim', oct(r0, x, z), y0, y1);
      else { const m = r0 * .12; k.loft('trim', oct(r0 + m, x, z), y0, oct(r1, x, z), y1); k.flat('trim', oct(r0 + m, x, z), y0, false, []); }
    }
  };

  /** Pane flush proud of a wall, for round windows. */
  const disc = (mat, cx, y, z, r, axis, out, n = near ? 14 : 8) => {
    const pts = Array.from({ length: n }, (_, i) => { const t = (i / n) * Math.PI * 2; return axis === 'x' ? [cx + out, y + r * Math.sin(t), z + r * Math.cos(t)] : [cx + r * Math.cos(t), y + r * Math.sin(t), z + out]; });
    k.poly(mat, pts, axis === 'x' ? [Math.sign(out), 0, 0] : [0, 0, Math.sign(out)]);
  };

  k.within({ r: AXIS.turn * Math.PI / 180 }, () => {
    // ---- nave and aisles: dark rubble sides with tall pointed windows --------------------
    const side = (a, c, spans) => {
      const L = Math.hypot(c[0] - a[0], c[1] - a[1]), dir = Math.sign(c[1] - a[1]);
      const u = (z) => (z - a[1]) * dir;
      const list = [];
      for (const z of spans) list.push(lancet(u(z), 1.7, 3.3, 11.1, { mull: 1 }));
      const small = spans.map((z) => ({ u: u(z), w: 1.1, y0: .6, y1: 1.7, depth: .25, glass: 'glass' }));
      k.wall('rubble', a, c, 0, EAVE, near ? list.concat(small) : list);
      if (near) k.surround('trim', a, c, list, .28, .16);
      if (!near) return L;
      k.beam('trim', [a[0] + Math.sign(c[1] - a[1]) * .1, EAVE - .15, a[1]], [c[0] + Math.sign(c[1] - a[1]) * .1, EAVE - .15, c[1]], .3, .4);
      return L;
    };
    const front = [32.4, 27.6, 22.6, 17.6], back = [1, -3.6, -8.2, -12.8];
    side([W, FRONT], [W, APSE_Z], [...front, ...back]);   // west, faces -X
    side([E, APSE_Z], [E, FRONT], [...front, ...back]);   // east, faces +X
    // chevet side of the nave: the end wall above the chapels
    k.wall('rubble', [W, APSE_Z], [E, APSE_Z], 0, EAVE, [], { top: [[2 * HALF, EAVE], [HALF, RIDGE - .2], [0, EAVE]] });

    // nave roof, ridge along the axis; overhang and soffit
    k.within({ x: CX, z: (FRONT + APSE_Z) / 2, r: Math.PI / 2 }, () => k.roof('roof', FRONT - APSE_Z + .1, 2 * HALF + .8, EAVE, RIDGE - EAVE, { eave: true }));

    // ---- front gable in pale ashlar, with a lancet each side of the tower -----------------
    const flank = [lancet(E - 8.6, 2.0, 4, 11.5, { mull: 1 }), lancet(E + 11.4, 2.0, 4, 11.5, { mull: 1 })];
    k.wall('stone', [E, FRONT], [W, FRONT], 0, EAVE, flank, { top: [[2 * HALF, EAVE], [HALF, RIDGE + .5], [0, EAVE]] });
    if (near) k.surround('trim', [E, FRONT], [W, FRONT], flank, .35, .2);
    for (const s of [-1, 1]) k.beam('trim', [CX + s * HALF, EAVE + .1, FRONT + .1], [CX, RIDGE + .6, FRONT + .1], .7, .45, { caps: true });
    turret(W + .2, FRONT, 1.55, 17.8, 4.6);
    turret(E - .2, FRONT, 1.55, 17.8, 4.6);

    // ---- transepts: shallow gabled arms with buttresses, pinnacles and a round window ----
    for (const s of [-1, 1]) {
      const wallX = CX + s * HALF, endX = s < 0 ? -19.4 : 17, z0 = 4.6, z1 = 13.6, mid = (z0 + z1) / 2, peak = 19.6;
      const a = s < 0 ? [endX, z1] : [endX, z0], c = s < 0 ? [endX, z0] : [endX, z1];
      const tall = [lancet((z1 - z0) / 2, 1.9, 7, 13.4, { mull: 1 }), { u: (z1 - z0) / 2, w: 2.1, y0: 0, y1: 5.2, arch: 1.7, pointed: true, depth: .7, glass: 'glass' }];
      k.wall('rubble', a, c, 0, EAVE, tall, { top: [[z1 - z0, EAVE], [(z1 - z0) / 2, peak], [0, EAVE]] });
      if (near) k.surround('trim', a, c, tall, .3, .18);
      disc('trim', endX, 15.7, mid, 1.4, 'x', s * .12);
      disc('glass', endX, 15.7, mid, 1.0, 'x', s * (near ? .34 : .4));
      k.wall('rubble', s < 0 ? [endX, z0] : [wallX, z0], s < 0 ? [wallX, z0] : [endX, z0], 0, EAVE, []);
      k.wall('rubble', s < 0 ? [wallX, z1] : [endX, z1], s < 0 ? [endX, z1] : [wallX, z1], 0, EAVE, []);
      const inner = CX + s * .2;
      k.within({ x: (endX + inner) / 2, z: mid }, () => k.roof('roof', Math.abs(endX - inner) - .1, z1 - z0 + .6, EAVE, peak - EAVE - .2, { eave: true }));
      for (const z of [z0, z1]) {
        k.beam('trim', [endX + s * .1, EAVE + .1, z], [endX + s * .1, peak + .1, mid], .55, .4, { caps: true });
        const bx = endX + s * .2;
        k.block('trim', [bx, 5.5, z], [1.5, 11, 1.4]);
        k.block('trim', [bx, 14, z], [1.15, 6, 1.1]);
        k.spire('trim', rect(1.3, 1.25, bx, z), 17, 22);
        if (near) for (const y of [4.5, 11, 17]) k.band('trim', rect(y > 11 ? 1.15 : 1.5, y > 11 ? 1.1 : 1.4, bx, z), y - .2, y, .15);
      }
      cross(endX + s * .1, peak, mid, 1.6);
    }

    // ---- the turrets where the nave meets the chevet ------------------------------------
    turret(W - .1, APSE_Z, 1.75, 20, 5.2);
    turret(E + .1, APSE_Z, 1.75, 20, 5.2);

    // ---- apse: two storeys of small pointed windows under little gables ------------------
    const AC = -25, AR = 11, APEX = 22.4, AE = 15.6, facets = 7;
    const arc = Array.from({ length: facets + 1 }, (_, i) => { const t = Math.PI + (i / facets) * Math.PI; return [CX + AR * Math.cos(t), AC + AR * Math.sin(t)]; });
    const apse = outward([[CX - AR, APSE_Z], ...arc, [CX + AR, APSE_Z]]);
    apse.forEach((p, i) => {
      const q = apse[(i + 1) % apse.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (Math.abs(p[1] - APSE_Z) < .1 && Math.abs(q[1] - APSE_Z) < .1) return; // against the nave
      const n = L > 6 ? 2 : 1, ws = [];
      for (let j = 0; j < n; j++) { const u = ((j + .5) * L) / n; ws.push(lancet(u, 1.15, 8.4, 11.4), lancet(u, 1.15, 12.6, 15.1)); }
      k.wall('rubble', p, q, 0, AE, ws);
      if (near) k.surround('trim', p, q, ws, .2, .14);
      k.beam('trim', [p[0], 12, p[1]], [q[0], 12, q[1]], .3, .3);
      k.beam('trim', [p[0], AE - .1, p[1]], [q[0], AE - .1, q[1]], .35, .35);
      const mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2, ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, nx = uz, nz = -ux;
      k.poly('roof', [[p[0], AE, p[1]], [q[0], AE, q[1]], [CX, APEX, AC + 2]], [nx, 1, nz]);
      // gablet over the facet
      const gw = Math.min(L, 4.2) / 2, o = .12, top = [mx + nx * o, AE + 2.6, mz + nz * o];
      const l = [mx - ux * gw + nx * o, AE, mz - uz * gw + nz * o], r = [mx + ux * gw + nx * o, AE, mz + uz * gw + nz * o], back = [mx - nx * 3, AE + 2.6, mz - nz * 3];
      k.poly('rubble', [l, r, top], [nx, 0, nz]);
      k.poly('roof', [l, top, back], [-ux, 1, -uz]);
      k.poly('roof', [r, back, top], [ux, 1, uz]);
      if (near) { k.beam('trim', l, top, .25, .25); k.beam('trim', r, top, .25, .25); k.beam('copper', top, [top[0], top[1] + 1.4, top[2]], .16, .16, { caps: true }); }
    });
    k.poly('roof', [[CX - AR, AE, APSE_Z], [CX, APEX, AC + 2], [CX, RIDGE - .4, APSE_Z]], [-1, 1, 0]);
    k.poly('roof', [[CX + AR, AE, APSE_Z], [CX, RIDGE - .4, APSE_Z], [CX, APEX, AC + 2]], [1, 1, 0]);

    // ---- low round chapels ringing the apse, each under a green cone ---------------------
    for (const deg of [188, 229, 270, 311, 352]) {
      const t = (deg * Math.PI) / 180, x = CX + 11.6 * Math.cos(t), z = AC + 11.2 * Math.sin(t), r = 3.7;
      const ring = circle(r, near ? 10 : 6, x, z, t + Math.PI / (near ? 10 : 6));
      outward(ring).forEach((p, i, all) => {
        const q = all[(i + 1) % all.length], mx = (p[0] + q[0]) / 2 - x, mz = (p[1] + q[1]) / 2 - z, L = Math.hypot(q[0] - p[0], q[1] - p[1]);
        const outer = (mx * Math.cos(t) + mz * Math.sin(t)) / Math.hypot(mx, mz) > .5;
        k.wall('rubble', p, q, 0, 7, outer ? [lancet(L / 2, .95, 2.8, 5.4, { depth: .25 })] : []);
      });
      k.band('trim', ring, 6.7, 7.05, .25, { under: true });
      k.spire('roof', circle(r + .4, near ? 10 : 6, x, z, t + Math.PI / (near ? 10 : 6)), 7.05, 10.2);
    }

    // ---- the slender spirelet on the crossing of the chevet ------------------------------
    const fz = APSE_Z - .5;
    k.prism('copper', oct(1.55, CX, fz), 20.5, 24.4, { cap: 'copper' });
    k.band('copper', oct(1.55, CX, fz), 24, 24.5, .25, { under: true });
    for (let i = 0; i < 8; i++) { const [x, z] = oct(1.35, CX, fz)[i]; if (near || i % 2 === 0) k.beam('copper', [x, 24.4, z], [x, 28.6, z], .28, .28); }
    k.prism('copper', oct(.45, CX, fz), 24.4, 28.6, { top: false });
    k.prism('copper', oct(1.7, CX, fz), 28.4, 29.1, { bottom: true });
    k.spire('copper', oct(1.4, CX, fz), 29.1, 35.5);
    cross(CX, 35.2, fz, 1.6);

    // ---- sacristy behind the chevet (unmapped in OSM, on LiDAR) --------------------------
    const SX0 = -13.8, SX1 = 8, SZ0 = -50, SZ1 = -39.4, SM = (SZ0 + SZ1) / 2, SH = 9.4, SR = 14.6;
    const sw = SZ1 - SZ0;
    const westBays = [lancet(sw / 2 - 1.9, .9, 4.2, 7.6), lancet(sw / 2, 1.15, 4.2, 8.6), lancet(sw / 2 + 1.9, .9, 4.2, 7.6), { u: 1.6, w: 1.4, y0: 0, y1: 2.9, arch: 1.1, pointed: true, depth: .4, glass: 'glass' }];
    k.wall('rubble', [SX0, SZ1], [SX0, SZ0], 0, SH, westBays, { top: [[sw, SH], [sw / 2, SR + .2], [0, SH]] });
    if (near) k.surround('trim', [SX0, SZ1], [SX0, SZ0], westBays, .24, .15);
    disc('trim', SX0, 11.4, SM, 1.35, 'x', -.12);
    disc('glass', SX0, 11.4, SM, .95, 'x', near ? -.34 : -.4);
    for (const z of [SZ0, SZ1]) k.beam('trim', [SX0 - .1, SH, z], [SX0 - .1, SR + .3, SM], .45, .35, { caps: true });
    cross(SX0 - .1, SR + .2, SM, 1.8);
    const along = (x0, x1, n) => Array.from({ length: n }, (_, i) => lancet(((i + .5) * Math.abs(x1 - x0)) / n, 1.2, 3.6, 7.6));
    k.wall('rubble', [SX0, SZ0], [SX1, SZ0], 0, SH, along(SX0, SX1, 5));
    k.wall('rubble', [SX1, SZ1], [SX0, SZ1], 0, SH, along(SX0, SX1, 3).map((o) => ({ ...o, u: o.u })));
    k.wall('rubble', [SX1, SZ0], [SX1, SZ1], 0, SH, [lancet(sw / 2, 1.4, 4, 8)], { top: [[sw, SH], [sw / 2, SR], [0, SH]] });
    k.within({ x: (SX0 + SX1) / 2, z: SM }, () => k.roof('roof', SX1 - SX0 - .2, sw + .5, SH, SR - SH, { eave: true }));
    for (const z of [SZ0, SZ1]) { // hanging turrets at the street gable
      k.spire('copper', oct(.75, SX0, z), 9, 6.6);
      k.prism('copper', oct(.75, SX0, z), 9, 12.6, { top: false });
      k.band('copper', oct(.75, SX0, z), 12.2, 12.7, .2, { under: true });
      k.spire('copper', oct(.85, SX0, z), 12.7, 17.2);
    }
    k.block('rubble', [4.5, 14, SZ0 + 1.4], [1.6, 5, 1.6]);
    // porch of the sacristy door
    const pz = SZ1 - 1.6, px = SX0 - 1;
    for (const z of [pz - 1.25, pz + 1.25]) k.block('stone', [px, 1.6, z], [2, 3.2, .35]);
    k.within({ x: px, z: pz }, () => k.roof('roof', 2.3, 3.3, 3.2, 1.3, { gable: 'trim', eave: true }));

    // ---- the tower -----------------------------------------------------------------------
    const T0 = CX - TH, T1 = CX + TH, Z0 = TZ - TH, Z1 = TZ + TH, D = 2 * TH;
    const portal = { u: D / 2, w: 3.9, y0: 0, y1: 8.2, arch: 3.1, pointed: true, depth: 1.3, glass: 'glass' };
    const great = lancet(D / 2, 2.7, 13.2, 20.8, { mull: 2, depth: .55 });
    const belfry = [lancet(D / 2 - 1.35, 1.45, 23.8, 29.2, { depth: .7, mull: 1 }), lancet(D / 2 + 1.35, 1.45, 23.8, 29.2, { depth: .7, mull: 1 })];
    const faces = [
      [[T1, Z1], [T0, Z1], [portal, great, ...belfry]],
      [[T0, Z1], [T0, Z0], [{ ...portal, w: 2.6, y1: 6.4, arch: 2, depth: .7 }, lancet(D / 2, 1.6, 13.5, 20, { mull: 1 }), ...belfry]],
      [[T1, Z0], [T1, Z1], [{ ...portal, w: 2.6, y1: 6.4, arch: 2, depth: .7 }, lancet(D / 2, 1.6, 13.5, 20, { mull: 1 }), ...belfry]],
      [[T0, Z0], [T1, Z0], belfry],
    ];
    for (const [a, c, list] of faces) {
      k.wall('stone', a, c, 0, CORNICE, list);
      if (near) k.surround('trim', a, c, list, .3, .2);
    }
    for (const [y, by] of [[11.8, .3], [22.4, .3], [CORNICE, .45]]) k.band('trim', rect(D, D, CX, TZ), y - .45, y, by, { under: true });
    k.flat('copper', outward(rect(D, D, CX, TZ)), CORNICE - .01); // the deck the spire stands on
    // gabled hoods over the doors
    const hood = (x, z, nx, nz, w, y0, y1) => {
      const tx = nz, tz = -nx, at = (s, y, d) => [x + tx * s + nx * d, y, z + tz * s + nz * d];
      k.poly('trim', [at(-w / 2, y0, .12), at(w / 2, y0, .12), at(0, y1, .12)], [nx, 0, nz]);
      if (near) { for (const s of [-1, 1]) k.beam('stone', at(s * (w / 2 + .1), y0 - .2, .3), at(0, y1 + .2, .3), .4, .4, { caps: true }); }
    };
    hood(CX, Z1, 0, 1, 4.6, 7.9, 11.3);
    hood(T0, TZ, -1, 0, 3.2, 6.2, 8.8);
    hood(T1, TZ, 1, 0, 3.2, 6.2, 8.8);

    // octagonal corner buttresses with narrow slit windows
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const x = CX + sx * (TH - .1), z = TZ + sz * (TH - .1), r = 1.75;
      k.prism('stone', oct(r, x, z), 0, CORNICE, { cap: 'trim' });
      for (const y of [11.8, 22.4, CORNICE]) k.band('trim', oct(r, x, z), y - .45, y, .22, { under: true });
      if (near) k.band('trim', oct(r, x, z), 0, 1.2, .2);
      const a = Math.atan2(sz, sx), face = r * Math.cos(Math.PI / 8);
      for (const da of [-Math.PI / 4, 0, Math.PI / 4]) {
        const t = a + da, nx = Math.cos(t), nz = Math.sin(t), tx = -nz, tz = nx, d = face + (near ? .12 : .26);
        for (const [y0, y1] of [[2.6, 5.4], [7.2, 10], [13.4, 16.2], [17.8, 20.6]]) {
          if (!near && da) continue;
          const hw = .19, at = (s, y) => [x + nx * d + tx * s, y, z + nz * d + tz * s];
          k.poly('glass', [at(-hw, y0), at(hw, y0), at(hw, y1), at(0, y1 + .35), at(-hw, y1)], [nx, 0, nz]);
        }
      }
      // open copper pinnacle standing on the buttress
      k.prism('copper', oct(1.65, x, z), CORNICE, 33.1, { cap: 'copper' });
      for (let i = 0; i < 8; i++) { if (!near && i % 2) continue; const [px2, pz2] = oct(1.25, x, z)[i]; k.beam('copper', [px2, 33.1, pz2], [px2, 37.2, pz2], near ? .26 : .45); }
      k.prism('copper', oct(.45, x, z), 33.1, 37.2, { top: false });
      k.prism('copper', oct(1.6, x, z), 37, 37.9, { bottom: true });
      if (near) for (let i = 0; i < 4; i++) { const [gx, gz] = circle(1.4, 4, x, z, 0)[i]; k.spire('copper', rect(.55, .55, gx, gz), 37.9, 39.6); }
      k.spire('copper', oct(1.15, x, z), 37.9, 44);
      k.beam('metal', [x, 43.6, z], [x, 45, z], .12, .12, { caps: true });
    }

    // clock gables on the four faces
    for (const [nx, nz] of [[0, 1], [-1, 0], [1, 0], [0, -1]]) {
      const tx = nz, tz = -nx, at = (s, y, d) => [CX + tx * s + nx * d, y, TZ + tz * s + nz * d];
      const f = TH - .15, hw = 2.35, sh = 35.4, peak = 39.8;
      k.poly('copper', [at(-hw, CORNICE, f), at(hw, CORNICE, f), at(hw, sh, f), at(0, peak, f), at(-hw, sh, f)], [nx, 0, nz]);
      k.poly('copper', [at(-hw, CORNICE, f), at(-hw, sh, f), at(-hw, sh, 3.6), at(-hw, CORNICE, 3.6)], [-tx, 0, -tz]);
      k.poly('copper', [at(hw, CORNICE, f), at(hw, sh, f), at(hw, sh, 3.6), at(hw, CORNICE, 3.6)], [tx, 0, tz]);
      k.poly('copper', [at(-hw, sh, f), at(0, peak, f), at(0, peak, 2.8), at(-hw, sh, 3.6)], [-tx, 1, -tz]);
      k.poly('copper', [at(hw, sh, f), at(0, peak, f), at(0, peak, 2.8), at(hw, sh, 3.6)], [tx, 1, tz]);
      const ring = (r, d, mat) => k.poly(mat, Array.from({ length: near ? 16 : 8 }, (_, i) => { const t = (i / (near ? 16 : 8)) * Math.PI * 2; return at(r * Math.cos(t), 34.2 + r * Math.sin(t), d); }), [nx, 0, nz]);
      ring(1.75, f + (near ? .12 : .26), 'metal');
      ring(1.4, f + (near ? .24 : .55), 'clock');
      if (near) { k.beam('metal', at(0, 34.2, f + .46), at(0, 35.25, f + .46), .12, .08, { caps: true }); k.beam('metal', at(0, 34.2, f + .46), at(.75, 34.2, f + .46), .12, .08, { caps: true }); }
      if (near) for (const s of [-1, 1]) k.beam('copper', at(s * (hw + .1), sh, f + .15), at(0, peak + .25, f + .15), .3, .3, { caps: true });
      k.beam('copper', at(0, peak - .2, f - .2), at(0, peak + 1.8, f - .2), .22, .22, { caps: true });
      if (near) for (const s of [-1, 1]) { const [px3, , pz3] = at(s * (hw + .35), 0, f - .3); k.prism('copper', rect(.6, .6, px3, pz3), CORNICE, 36.6, { top: false }); k.spire('copper', rect(.75, .75, px3, pz3), 36.6, 39.2); }
    }

    // the spire: two octagonal stages divided by a moulded ring, then the finial and cross
    k.loft('copper', oct(5.3, CX, TZ), CORNICE, oct(3.05, CX, TZ), 47);
    k.band('copper', oct(3.05, CX, TZ), 46.5, 47.4, .35, { under: true, lid: true });
    k.loft('copper', oct(2.8, CX, TZ), 47.4, oct(.34, CX, TZ), 70.6);
    k.prism('copper', oct(.75, CX, TZ), 70.4, 71.3, { bottom: true });
    k.prism('copper', oct(.3, CX, TZ), 71.3, 72.2);
    cross(CX, 72, TZ, 3);
    for (const [nx, nz] of [[0, 1], [-1, 0], [1, 0]]) { // louvred lucarne just above the ring
      const tx = nz, tz = -nx, r = (y) => (2.8 + (.34 - 2.8) * ((y - 47.4) / 23.2)) * Math.cos(Math.PI / 8), at = (s, y) => [CX + tx * s + nx * (r(y) + (near ? .14 : .28)), y, TZ + tz * s + nz * (r(y) + (near ? .14 : .28))];
      k.poly('glass', [at(-.7, 49), at(.7, 49), at(.55, 52), at(-.55, 52)], [nx, .1, nz]);
    }
    if (near) for (let y = 52; y < 69.5; y += 2.2) for (let i = 0; i < 8; i++) { // crockets up the arrises
      const R = 2.8 + (.34 - 2.8) * ((y - 47.4) / 23.2) + .1, t = Math.PI / 8 + (i * Math.PI) / 4, x = CX + R * Math.cos(t), z = TZ + R * Math.sin(t);
      k.spire('copper', rect(.3, .3, x, z), y, y + .7);
    }

    // front steps before the three doors
    for (const [y, out] of [[.3, 3.6], [.65, 2.6], [1.0, 1.6]]) k.block('trim', [CX, y / 2 + .02, Z1 + out / 2 + .1], [D + 5 - (y - .3) * 2, y, out]);
  });
  return k.finish();
}
