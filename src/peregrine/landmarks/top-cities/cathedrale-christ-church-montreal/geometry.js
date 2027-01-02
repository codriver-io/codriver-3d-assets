// Christ Church Cathedral. Frame (before the mapped turn): +X towards the front on rue Sainte-Catherine, +Z the south-west side.
import { masonry, rect, circle } from './cathedrale-christ-church-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

const TAU = Math.PI * 2;
const FRONT = 24.6, CHANCEL = -31.7, CROSS = -12.5; // gable walls and the crossing along the axis
const NZ = 5.8, AZ = 11.1; // clerestory and aisle walls
const EAVE = 13.4, RIDGE = 21.2, AH = 7.4, AT = 11.3; // nave eave and ridge, aisle wall and lean-to head
const TOWER_TOP = 31.6, APEX = 69.0;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { seam: 'copper', clock: 'trim', iron: 'spire', paving: 'stone' } });
  const near = k.near, P = near ? 0.12 : 0.3;
  const turn = SPEC.axisDeg * Math.PI / 180;

  // ---- shared parts --------------------------------------------------------
  /** A pointed moulding following the kit's pointed opening: half width `hw`, springing y, `rise`, `t` thick, `by` proud. */
  const hood = (a, c, u, spring, hw, rise, t, by, steps = near ? 8 : 4) => {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L, n = [uz, -ux], at = (U, y, d) => [a[0] + ux * U + n[0] * d, y, a[1] + uz * U + n[1] * d];
    const curve = (h, r) => Array.from({ length: steps + 1 }, (_, i) => { const f = i / steps, side = f <= .5 ? 1 : -1, q = f <= .5 ? f * 2 : (1 - f) * 2; return [u + side * h * (1 - q * q * .15 - q * .85), spring + r * Math.sin(q * Math.PI / 2 * .92) / Math.sin(Math.PI / 2 * .92)]; });
    const inner = curve(hw, rise), outer = curve(hw + t, rise + t * 1.2);
    for (let i = 0; i < steps; i++) {
      k.quad('trim', at(...inner[i], by), at(...outer[i], by), at(...outer[i + 1], by), at(...inner[i + 1], by), [n[0], 0, n[1]]);
      for (const [line, sign] of [[outer, 1], [inner, -1]]) { const m = (line[i][0] + line[i + 1][0]) / 2 - u; k.quad('trim', at(...line[i], 0), at(...line[i], by), at(...line[i + 1], by), at(...line[i + 1], 0), [ux * m * sign, sign * .6, uz * m * sign]); }
    }
  };
  /** A pointed window: a real recess with glass, and a cream head and sill. */
  const win = (a, c, u, y0, y1, w, { mull = 0, depth = .45, head = true } = {}) => ({ u, w, y0, y1, arch: Math.min(w * .85, (y1 - y0) * .45), pointed: true, depth, side: 'trim', mull: near ? mull : 0, bar: .09, sill: true, head });
  const dress = (a, c, list) => {
    for (const o of list) {
      const rise = o.arch, spring = o.y1 - rise;
      hood(a, c, o.u, spring, o.w / 2, rise, near ? .22 : .32, near ? .12 : .26, near ? 8 : 4);
      if (near && o.head !== false) { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L, n = [uz, -ux], at = (U, y, d) => [a[0] + ux * U + n[0] * d, y, a[1] + uz * U + n[1] * d]; k.beam('trim', at(o.u - o.w / 2 - .25, o.y0 - .12, .1), at(o.u + o.w / 2 + .25, o.y0 - .12, .1), .22, .24, { caps: true }); }
    }
  };
  const windowed = (a, c, y0, y1, list, opt = {}) => { k.wall('stone', a, c, y0, y1, list, opt); dress(a, c, list); };
  /** Stepped buttress against a wall: foot and upper stage with sloped cream caps. */
  const buttress = (x, z, nx, nz, h, { w = 1.0, out = 1.1, pinnacle = 0 } = {}) => {
    const r = Math.atan2(nz, nx) + Math.PI / 2; // local -Z looks outwards
    k.within({ x, z, r }, () => {
      const low = h * .6;
      k.block('stone', [0, low / 2, -out / 2], [w, low, out], { skip: 'b' });
      k.quad('trim', [-w / 2, low, -out], [w / 2, low, -out], [w / 2, low + .7, -out * .55], [-w / 2, low + .7, -out * .55], [0, 1, -1]);
      k.poly('stone', [[-w / 2, low, -out], [-w / 2, low + .7, -out * .55], [-w / 2, low, 0]], [-1, 0, 0]); k.poly('stone', [[w / 2, low, -out], [w / 2, low + .7, -out * .55], [w / 2, low, 0]], [1, 0, 0]);
      k.block('stone', [0, (low + h) / 2, -out * .275], [w * .82, h - low, out * .55], { skip: 'bt' });
      k.quad('trim', [-w * .41, h, -out * .55], [w * .41, h, -out * .55], [w * .41, h + .7, 0], [-w * .41, h + .7, 0], [0, 1, -1]);
      k.poly('stone', [[-w * .41, h, -out * .55], [-w * .41, h + .7, 0], [-w * .41, h, 0]], [-1, 0, 0]); k.poly('stone', [[w * .41, h, -out * .55], [w * .41, h + .7, 0], [w * .41, h, 0]], [1, 0, 0]);
      if (near) k.block('trim', [0, .45, -out - .06], [w + .2, .9, .16], { skip: 'bs' });
      if (pinnacle) { const pz = -out * .55, ring = rect(.62, .62, 0, pz); k.prism('trim', ring, h + .1, pinnacle - 1.9, { top: false, bottom: true }); k.spire('trim', rect(.82, .82, 0, pz), pinnacle - 1.9, pinnacle, [0, pz]); k.flat('trim', rect(.82, .82, 0, pz), pinnacle - 1.9, false); if (near) k.band('trim', ring, pinnacle - 2.3, pinnacle - 1.9, .1, { lid: true }); }
    });
  };
  /** Copper slope with standing seams, from the eave edge (a, b) up to the ridge edge (c, d). */
  const slope = (a, b, c, d, hint) => {
    k.quad('copper', a, b, c, d, hint);
    k.quad('copper', a, b, c, d, hint.map((v) => -v)); // soffit of the overhang
    if (!near) return;
    const len = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.max(1, Math.round(len / 1.25)), mix = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t);
    const hl = Math.hypot(...hint), up = hint.map((v) => v / hl * .11), lift = (p) => p.map((v, i) => v + up[i]);
    for (let i = 1; i < n; i++) { const t = i / n, w = .07 / len; k.quad('seam', lift(mix(a, b, t - w)), lift(mix(a, b, t + w)), lift(mix(d, c, t + w)), lift(mix(d, c, t - w)), hint); }
  };
  /** Gable roof along X between x0 and x1, half width hw. */
  const gableRoof = (x0, x1, hw, eave, ridge, over = .35) => {
    const s = (ridge - eave) / hw, ye = eave - over * s;
    slope([x0, ye, -hw - over], [x1, ye, -hw - over], [x1, ridge, 0], [x0, ridge, 0], [0, hw, -(ridge - eave)]);
    slope([x0, ye, hw + over], [x1, ye, hw + over], [x1, ridge, 0], [x0, ridge, 0], [0, hw, ridge - eave]);
    k.beam('seam', [x0, ridge + .08, 0], [x1, ridge + .08, 0], .3, .24, { caps: true });
  };
  /** Cream coping along a gable's two rakes, in the plane x (facing dir ±1). */
  const coping = (x, dir, hw, eave, peak, { z = 0, t = .32 } = {}) => {
    for (const s of [-1, 1]) k.beam('trim', [x + dir * .12, eave, z + s * hw], [x + dir * .12, peak, z], t, t, { caps: true });
    k.beam('trim', [x + dir * .12, peak - .1, z], [x + dir * .12, peak + .9, z], .22, .22, { caps: true });
    if (near) k.beam('trim', [x + dir * .12, peak + .55, z - .38], [x + dir * .12, peak + .55, z + .38], .18, .18, { caps: true });
  };
  /** Lean-to copper roof of an aisle, on the side s (-1 north-east, +1 south-west). */
  const leanTo = (x0, x1, s, zo = AZ, zi = NZ, lo = AH, hi = AT) => slope([x0, lo - .15, s * (zo + .3)], [x1, lo - .15, s * (zo + .3)], [x1, hi, s * zi], [x0, hi, s * zi], [0, zo - zi, s * (hi - lo)]);
  const cornice = (a, c, y, h = .42, by = .14) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L, n = [uz, -ux]; k.quad('trim', [a[0] + n[0] * by, y, a[1] + n[1] * by], [c[0] + n[0] * by, y, c[1] + n[1] * by], [c[0] + n[0] * by, y + h, c[1] + n[1] * by], [a[0] + n[0] * by, y + h, a[1] + n[1] * by], [n[0], 0, n[1]]); if (near) k.quad('trim', [a[0], y + h, a[1]], [c[0], y + h, c[1]], [c[0] + n[0] * by, y + h, c[1] + n[1] * by], [a[0] + n[0] * by, y + h, a[1] + n[1] * by], [0, 1, 0]); };
  /** A round tracery window as a disc on a face looking along ±X. */
  const rose = (x, dir, y, r, z = 0) => {
    const n = near ? 20 : 10, at = (R, i, d) => [x + dir * d, y + R * Math.sin(i / n * TAU), z + R * Math.cos(i / n * TAU)];
    for (let i = 0; i < n; i++) {
      k.quad('trim', at(r, i, P + .06), at(r + .42, i, P + .06), at(r + .42, i + 1, P + .06), at(r, i + 1, P + .06), [dir, 0, 0]);
      k.quad('trim', at(r + .42, i, 0), at(r + .42, i + 1, 0), at(r + .42, i + 1, P + .06), at(r + .42, i, P + .06), [0, Math.sin((i + .5) / n * TAU), Math.cos((i + .5) / n * TAU)]);
    }
    k.poly('glass', Array.from({ length: n }, (_, i) => at(r, i, P)), [dir, 0, 0]);
    const spoke = near ? 6 : 0, d = P + .2;
    for (let i = 0; i < spoke; i++) { const t = i / spoke * Math.PI; k.beam('trim', [x + dir * d, y - Math.sin(t) * r, z - Math.cos(t) * r], [x + dir * d, y + Math.sin(t) * r, z + Math.cos(t) * r], .1, .1); }
    if (near) for (let i = 0; i < 6; i++) { const t = (i + .5) / 6 * TAU, cy = y + Math.sin(t) * r * .62, cz = z + Math.cos(t) * r * .62, q = r * .28; for (let j = 0; j < 8; j++) { const a = j / 8 * TAU, b = (j + 1) / 8 * TAU; k.beam('trim', [x + dir * (d + .02), cy + Math.sin(a) * q, cz + Math.cos(a) * q], [x + dir * (d + .02), cy + Math.sin(b) * q, cz + Math.cos(b) * q], .09, .09); } }
  };

  k.within({ r: turn }, () => k.within({ z: -.6 }, () => {
    // ---- nave: clerestory, aisles, buttresses -----------------------------
    const N0 = CROSS + 4.4, BAY = (FRONT - .6 - N0) / 5;
    for (const s of [-1, 1]) {
      const za = s * AZ, zn = s * NZ;
      // Walls are walked with the outside on the left: west to east on the north side, back again on the south.
      const run = (x0, x1, z) => (s < 0 ? [[x0, z], [x1, z]] : [[x1, z], [x0, z]]);
      const along = (x) => (s < 0 ? x - N0 : FRONT - .6 - x);
      // aisle
      const [a0, a1] = run(N0, FRONT - .6, za);
      const porchBay = (i) => s < 0 && i === 3;
      const list = [];
      for (let i = 0; i < 5; i++) { const x = N0 + (i + .5) * BAY; if (!porchBay(i)) list.push(win(a0, a1, along(x), 2.4, 6.5, 2.1, { mull: 2 })); }
      windowed(a0, a1, 0, AH, list);
      cornice(a0, a1, AH - .5, .5, .16);
      cornice(a0, a1, 0, 1.0, .14);
      for (let i = 1; i < 5; i++) buttress(N0 + i * BAY, za, 0, s, 5.8, { w: .85, out: .95 });
      buttress(FRONT - .9, za, 0, s, 8.2, { w: 1.15, out: 1.3, pinnacle: 13.6 });
      leanTo(N0, FRONT - .6, s);
      // clerestory
      const [c0, c1] = run(N0, FRONT - .6, zn);
      k.wall('stone', c0, c1, AH, EAVE, []);
      for (let i = 0; i < 5; i++) for (const off of [-.24, .24]) {
        const x = N0 + (i + .5 + off) * BAY, u = along(x), y = 12.35, n = near ? 8 : 6, zz = zn + s * P;
        const at = (r, j, lift = 0) => [x + Math.cos(j / n * TAU) * r, y + Math.sin(j / n * TAU) * r, zz + s * lift];
        k.poly('glass', Array.from({ length: n }, (_, j) => at(.55, j)), [0, 0, s]);
        for (let j = 0; j < n; j++) k.quad('trim', at(.55, j, .03), at(.82, j, .03), at(.82, j + 1, .03), at(.55, j + 1, .03), [0, 0, s]);
      }
      if (near) for (let i = 1; i < 5; i++) k.block('trim', [N0 + i * BAY, 12.3, zn + s * .08], [.4, 1.7, .16], { skip: s < 0 ? 's' : 'n' });
      cornice(c0, c1, EAVE - .35, .35, .18);
    }
    gableRoof(CROSS + 3.9, FRONT - .15, NZ, EAVE, RIDGE);

    // ---- west front -------------------------------------------------------
    const fa = [FRONT, -NZ], fc = [FRONT, NZ], FL = 2 * NZ;
    const lancets = [-3.2, -1.1, 1.1, 3.2].map((z) => win(fa, fc, z + NZ, 7.6, 11.1, .95, { depth: .4 }));
    windowed(fa, fc, 0, EAVE, lancets, { top: [[FL, EAVE], [FL / 2, RIDGE + .7], [0, EAVE]] });
    coping(FRONT, 1, NZ, EAVE, RIDGE + .7);
    rose(FRONT, 1, 14.4, 1.75);
    k.within({ x: FRONT, z: 0 }, () => k.block('trim', [.1, 11.75, 0], [.2, .3, 9.4], { skip: 'w' }));
    // gable back, above the roof
    k.poly('stone', [[FRONT - .5, EAVE, -NZ], [FRONT - .5, RIDGE + .7, 0], [FRONT - .5, EAVE, NZ]], [-1, 0, 0]);
    // aisle ends with their three-light windows, under a sloping coping
    for (const s of [-1, 1]) {
      const a = s < 0 ? [FRONT - .6, -AZ] : [FRONT - .6, NZ], c = s < 0 ? [FRONT - .6, -NZ] : [FRONT - .6, AZ], L = AZ - NZ;
      const ya = s < 0 ? AH + .2 : AT + .3, yc = s < 0 ? AT + .3 : AH + .2;
      windowed(a, c, 0, AH, [win(a, c, L / 2, 2.7, 6.9, 2.3, { mull: 2 })], { top: [[L, yc], [0, ya]] });
      k.beam('trim', [FRONT - .5, AH + .2, s * AZ], [FRONT - .5, AT + .3, s * NZ], .3, .3, { caps: true });
      cornice(a, c, 0, 1.0, .14);
    }
    // two octagonal turrets with stone caps
    for (const s of [-1, 1]) {
      const z = s * 6.25, x = FRONT + .35, oct = (r) => circle(r, 8, x, z, Math.PI / 8);
      k.prism('stone', oct(1.35), 0, 13.6, { top: false });
      k.prism('stone', oct(1.15), 13.6, 16.7, { top: false });
      for (const [y, by] of [[7.0, .12], [13.45, .18], [16.6, .28]]) k.band('trim', oct(y > 13.5 ? 1.15 : 1.35), y, y + .35, by, { lid: true, solid: true });
      // blind pointed belfry panels
      for (const i of near ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 2, 4, 6]) { const t = i / 8 * TAU, ap = 1.15 * Math.cos(Math.PI / 8) + P, c = [x + Math.cos(t) * ap, z + Math.sin(t) * ap], e = [-Math.sin(t), Math.cos(t)], at = (u, y) => [c[0] + e[0] * u, y, c[1] + e[1] * u]; k.poly('glass', [at(-.2, 14.2), at(.2, 14.2), at(.2, 15.4), at(0, 15.9), at(-.2, 15.4)], [Math.cos(t), 0, Math.sin(t)]); }
      k.spire('trim', oct(1.32), 17.0, 20.9, [x, z]);
      k.flat('trim', oct(1.43), 17.0, false);
      k.beam('iron', [x, 20.7, z], [x, 22.0, z], .12, .12, { caps: true });
      // corner buttresses at the turret foot, stepped, with a gablet
      buttress(x + 1.2, z, 1, 0, 8.6, { w: .9, out: .8 });
    }
    porch();
    body();
  }));

  function body() {
    // ---- transepts --------------------------------------------------------
    const TW = 5.0, TZ = 16.4, TE = 10.4, TR = 16.4;
    for (const s of [-1, 1]) {
      const zo = s * TZ, x0 = CROSS - TW, x1 = CROSS + TW;
      // side walls
      for (const [x, sx] of [[x0, -1], [x1, 1]]) {
        const a = [x, sx > 0 ? (s < 0 ? -TZ : NZ) : (s < 0 ? -NZ : TZ)], c = [x, sx > 0 ? (s < 0 ? -NZ : TZ) : (s < 0 ? -TZ : NZ)];
        // The stretch beyond the aisle carries a window; above the aisle roof the wall is plain.
        const [p, q] = [a, c], L = Math.abs(q[1] - p[1]), outer = Math.abs(TZ - AZ) / 2;
        const u = Math.abs((s * (AZ + outer)) - p[1]);
        windowed(p, q, 0, TE, [win(p, q, u, 3.0, 7.6, 1.6, { mull: 1 })]);
        cornice(p, q, TE - .4, .4, .14); cornice(p, q, 0, 1.0, .12);
      }
      // end wall with the big window and a small round one in the gable
      const a = s < 0 ? [x0, zo] : [x1, zo], c = s < 0 ? [x1, zo] : [x0, zo], L = 2 * TW;
      windowed(a, c, 0, TE, [win(a, c, L / 2, 3.2, 10.0, 4.2, { mull: 3, depth: .55 })], { top: [[L, TE], [L / 2, TR + .5], [0, TE]] });
      cornice(a, c, 0, 1.0, .14); cornice(a, c, 2.6, .3, .14);
      // small window high in the gable
      for (let j = 0, n = near ? 10 : 6; j < n; j++) { const at = (r, i, d) => [CROSS + Math.cos(i / n * TAU) * r, 12.6 + Math.sin(i / n * TAU) * r, zo + s * d]; k.poly('glass', [at(0, 0, P), at(.7, j, P), at(.7, j + 1, P)], [0, 0, s]); k.quad('trim', at(.7, j, P + .04), at(1.02, j, P + .04), at(1.02, j + 1, P + .04), at(.7, j + 1, P + .04), [0, 0, s]); }
      for (const t of [-1, 1]) { k.beam('trim', [CROSS + t * TW, TE, zo + s * .12], [CROSS, TR + .5, zo + s * .12], .32, .32, { caps: true }); buttress(CROSS + t * (TW - .55), zo, 0, s, 7.6, { w: 1.0, out: 1.0, pinnacle: 12.6 }); }
      k.beam('trim', [CROSS, TR + .3, zo + s * .12], [CROSS, TR + 1.5, zo + s * .12], .22, .22, { caps: true });
      // roof running along Z
      const ex = TW + .35, ye = TE - .35 * (TR - TE) / TW;
      for (const t of [-1, 1]) slope([CROSS + t * ex, ye, s * 3.8], [CROSS + t * ex, ye, s * (TZ + .2)], [CROSS, TR, s * (TZ + .2)], [CROSS, TR, s * 3.8], [t * (TR - TE), TW, 0]);
      k.beam('seam', [CROSS, TR + .08, s * 4], [CROSS, TR + .08, s * (TZ + .1)], .3, .24, { caps: true });
    }

    // ---- chancel and its aisles -------------------------------------------
    const CW = 5.6, C0 = CHANCEL, C1 = CROSS - 4.4, CE = 13.2, CR = 20.8;
    for (const s of [-1, 1]) {
      const run = (x0, x1, z) => (s < 0 ? [[x0, z], [x1, z]] : [[x1, z], [x0, z]]);
      const [a, c] = run(C0, C1, s * CW), L = C1 - C0;
      const along = (x) => (s < 0 ? x - C0 : C1 - x);
      windowed(a, c, 0, CE, [win(a, c, along(C0 + 1.8), 4.4, 9.2, 1.7, { mull: 1 })]);
      for (const x of [-27, -23.6, -20.2]) {
        const zz = s * (CW + P), n = near ? 8 : 6, at = (r, j) => [x + Math.cos(j / n * TAU) * r, 12.1 + Math.sin(j / n * TAU) * r, zz];
        k.poly('glass', Array.from({ length: n }, (_, j) => at(.55, j)), [0, 0, s]);
        for (let j = 0; j < n; j++) k.quad('trim', at(.55, j), at(.82, j), at(.82, j + 1), at(.55, j + 1), [0, 0, s]);
      }
      cornice(a, c, CE - .35, .35, .18);
      // side chapels
      const x0 = -28, x1 = CROSS - TW, z = s * 10.7, [p, q] = run(x0, x1, z);
      const al = (x) => (s < 0 ? x - x0 : x1 - x);
      windowed(p, q, 0, AH, [win(p, q, al(-25.2), 2.4, 6.2, 1.9, { mull: 2 }), win(p, q, al(-20.6), 2.4, 6.2, 1.9, { mull: 2 })]);
      cornice(p, q, AH - .5, .5, .16); cornice(p, q, 0, 1.0, .14);
      const e0 = s < 0 ? [x0, -CW] : [x0, 10.7], e1 = s < 0 ? [x0, -10.7] : [x0, CW], el = 10.7 - CW;
      windowed(e0, e1, 0, AH, [win(e0, e1, el / 2, 2.4, 6.4, 1.9, { mull: 1 })], { top: s < 0 ? [[el, AH + .1], [0, AT]] : [[el, AT], [0, AH + .1]] });
      leanTo(x0, x1, s, 10.7, CW, AH, AT);
      buttress(-22.9, z, 0, s, 5.8, { w: .9, out: .95 });
      buttress(x0 + .5, z, 0, s, 6.2, { w: .9, out: .9, pinnacle: 10.6 });
    }
    // east end: the great traceried window, blind panels, rosette and pinnacles
    {
      const a = [C0, CW], c = [C0, -CW], L = 2 * CW;
      windowed(a, c, 0, CE, [win(a, c, L / 2, 6.4, 15.0, 5.2, { mull: 4, depth: .6, head: false })].map((o) => ({ ...o, y1: 13.15, arch: 3.0 })), { top: [[L, CE], [L / 2, CR + .7], [0, CE]] });
      cornice(a, c, 5.5, .45, .18); cornice(a, c, 0, 1.0, .14);
      coping(C0, -1, CW, CE, CR + .7);
      rose(C0, -1, 16.6, 1.05);
      for (const z of [-2.0, 2.0]) { k.block('trim', [C0 - .18, 2.6, z], [.36, 3.0, .7], { skip: 'eb' }); k.spire('trim', rect(.4, .9, C0 - .18, z), 4.1, 5.2); }
      for (const s of [-1, 1]) buttress(C0, s * (CW - .55), -1, 0, 11.6, { w: 1.1, out: 1.25, pinnacle: 18.2 });
      k.poly('stone', [[C0 + .5, CE, -CW], [C0 + .5, CR + .7, 0], [C0 + .5, CE, CW]], [1, 0, 0]);
    }
    gableRoof(C0 + .15, C1 + .5, CW, CE, CR);

    // ---- north-east porch with its red door -------------------------------
    {
      const x0 = 16.6, x1 = 22.0, z0 = -14.9, z1 = -AZ, xm = (x0 + x1) / 2, pe = 4.4, pr = 8.8;
      k.wall('stone', [x0, z1], [x0, z0], 0, pe, []); k.wall('stone', [x1, z0], [x1, z1], 0, pe, []);
      const a = [x0, z0], c = [x1, z0], L = x1 - x0;
      const door = { u: L / 2, w: 2.2, y0: 0, y1: 4.5, arch: 1.6, pointed: true, depth: .5, side: 'trim', glass: 'door', keepDepth: true };
      k.wall('stone', a, c, 0, pe, [door], { top: [[L, pe], [L / 2, pr], [0, pe]] });
      hood(a, c, L / 2, 2.9, 1.1, 1.6, .35, .2);
      for (const t of [-1, 1]) k.beam('trim', [xm + t * (L / 2), pe, z0 - .1], [xm, pr, z0 - .1], .3, .3, { caps: true });
      k.beam('trim', [xm, pr - .1, z0 - .1], [xm, pr + .8, z0 - .1], .2, .2, { caps: true });
      for (const t of [-1, 1]) slope([xm + t * (L / 2 + .3), pe - .4, z0 + .1], [xm + t * (L / 2 + .3), pe - .4, -8.4], [xm, pr - .1, -8.4], [xm, pr - .1, z0 + .1], [t * (pr - pe), L / 2, 0]);
      k.poly('stone', [[x0, pe, z1], [xm, pr - .1, z1], [x1, pe, z1]], [0, 0, 1]);
      cornice(a, c, 0, .9, .12);
    }
    // ---- crossing tower and spire -----------------------------------------
    const H = 4.35, tower = rect(2 * H, 2 * H, CROSS, 0);
    k.walls('stone', tower, 9, TOWER_TOP, (i, L) => [win(null, null, L / 2, 23.4, 29.3, 2.5, { mull: 1, depth: .6 })], { keep: true });
    for (let i = 0; i < 4; i++) { const p = tower[i], q = tower[(i + 1) % 4]; dress(p, q, [win(p, q, H, 23.4, 29.3, 2.5, { head: false })]); if (near) for (let y = 24.4; y < 27.6; y += .75) { const t = [(q[0] - p[0]) / (2 * H), (q[1] - p[1]) / (2 * H)], n = [t[1], -t[0]], at = (u, d) => [p[0] + t[0] * u - n[0] * d, y, p[1] + t[1] * u - n[1] * d]; k.beam('iron', at(H - 1.2, .25), at(H + 1.2, .25), .34, .16); } }
    for (const [y, h, by] of [[21.9, .45, .2], [30.6, .5, .28], [TOWER_TOP, .5, .38]]) k.band('trim', tower, y, y + h, by, { lid: true, under: true, solid: false });
    k.flat('stone', tower, TOWER_TOP + .4);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const x = CROSS + sx * H, z = sz * H;
      for (const [px, pz] of [[sx * .45, -sz * .5], [-sx * .5, sz * .45]]) k.block('stone', [x + px, 19.5, z + pz], [.9, 17, .9]);
      if (near) for (const [px, pz] of [[sx * .45, -sz * .5], [-sx * .5, sz * .45]]) k.spire('trim', rect(.94, .94, x + px, z + pz), 28, 29.6);
      k.spire('trim', rect(.75, .75, x - sx * .15, z - sz * .15), TOWER_TOP + .4, TOWER_TOP + 2.6);
    }
    // octagonal spire with a splayed foot
    const oct = (r) => circle(r, 8, CROSS, 0, Math.PI / 8);
    const y0 = TOWER_TOP + .5, r0 = 4.45, y1 = 38.5, r1 = 3.05;
    k.loft('spire', oct(r0), y0, oct(r1), y1);
    k.spire('spire', oct(r1), y1, APEX, [CROSS, 0]);
    const radius = (y) => (y < y1 ? r0 + (r1 - r0) * (y - y0) / (y1 - y0) : r1 * (APEX - y) / (APEX - y1));
    // broaches on the four diagonals
    for (const t of [1, 3, 5, 7]) { const a = t / 8 * TAU, dx = Math.cos(a), dz = Math.sin(a), ex = -dz, ez = dx, at = (R, w, y) => [CROSS + dx * R + ex * w, y, dz * R + ez * w]; const tip = at(radius(36.8) * .92, 0, 36.8); for (const s of [-1, 1]) k.poly('spire', [at(H * 1.34, 0, y0), at(r0 * .9, s * 1.6, y0), tip], [dx + ex * s, .8, dz + ez * s]); }
    // cream arrises near the tip and ribbon courses
    for (const y of [50.5, 58.5]) k.band('spire', oct(radius(y)), y, y + .5, .14, { lid: true, solid: false });
    // clock gablets on the four faces, and lucarnes above
    for (let f = 0; f < 4; f++) k.within({ x: CROSS, z: 0, r: f * Math.PI / 2 }, () => {
      const gablet = (ya, yb, apex, hw, out) => { // on the +X face
        const xf = radius(ya) * Math.cos(Math.PI / 8) + out, back = (y) => radius(y) * Math.cos(Math.PI / 8) - .1;
        k.poly('spire', [[xf, ya, -hw], [xf, ya, hw], [xf, yb, hw], [xf, apex, 0], [xf, yb, -hw]], [1, 0, 0]);
        for (const s of [-1, 1]) { k.poly('spire', [[xf, ya, s * hw], [xf, yb, s * hw], [back(yb), yb, s * hw], [back(ya), ya, s * hw]], [0, 0, s]); k.quad('spire', [xf + .15, yb - .1, s * (hw + .12)], [xf + .15, apex + .15, 0], [back(apex), apex + .15, 0], [back(yb), yb - .1, s * (hw + .12)], [0, 1, s]); }
        return xf;
      };
      const x1 = gablet(33.0, 36.0, 37.8, 1.3, .35);
      const n = near ? 12 : 8, at = (r, j, d) => [x1 + d, 34.9 + Math.sin(j / n * TAU) * r, Math.cos(j / n * TAU) * r];
      k.poly('clock', Array.from({ length: n }, (_, j) => at(1.0, j, P)), [1, 0, 0]);
      if (near) { for (let j = 0; j < n; j++) k.quad('trim', at(1.0, j, P + .05), at(1.18, j, P + .05), at(1.18, j + 1, P + .05), at(1.0, j + 1, P + .05), [1, 0, 0]); k.beam('iron', at(0, 0, P + .14), [x1 + P + .14, 35.65, 0], .1, .1); k.beam('iron', at(0, 0, P + .14), [x1 + P + .14, 34.9, .5], .12, .12); }
      const x2 = gablet(41.2, 43.6, 45.4, .7, .3);
      k.poly('glass', [[x2 + P, 41.5, -.38], [x2 + P, 41.5, .38], [x2 + P, 43.0, .38], [x2 + P, 43.9, 0], [x2 + P, 43.0, -.38]], [1, 0, 0]);
    });
    k.lathe('trim', CROSS, 0, [[.34, APEX - .7], [.45, APEX - .2], [.12, APEX + .1]], near ? 8 : 4);
    k.beam('iron', [CROSS, APEX, 0], [CROSS, SPEC.height, 0], .16, .16, { caps: true });
    k.beam('iron', [CROSS, APEX + .55, -.4], [CROSS, APEX + .55, .4], .14, .14, { caps: true });
  }

  // Three pointed arches under three steep crocketed gables, on a short flight of steps.
  function porch() {
    const PX = FRONT + 3.0, FLOOR = 1.35, SPRING = 4.1, PHW = 5.0, BW = 2 * PHW / 3;
    const pa = [PX, -PHW], pc = [PX, PHW], head = SPRING + 2.0, W = 2.55, roofY = 6.9;
    const arches = [0, 1, 2].map((i) => ({ u: (i + .5) * BW, w: W, y0: FLOOR, y1: head, arch: 2.0, pointed: true, depth: .7, side: 'trim', glass: null }));
    k.wall('stone', pa, pc, FLOOR, roofY, arches);
    k.wall('stone', [PX - .7, PHW], [PX - .7, -PHW], FLOOR, roofY, arches.map((o) => ({ ...o, u: 2 * PHW - o.u, depth: 0 })));
    for (const o of arches) for (const [r, by] of [[W / 2, .22], [W / 2 + .3, .34]]) if (near || by > .3) hood(pa, pc, o.u, SPRING, r, 2.0 * r / (W / 2), .3, by);
    // the colonnettes and caps at each pier
    for (let i = 0; i <= 3; i++) { const z = -PHW + i * BW; for (const dz of i === 0 ? [.28] : i === 3 ? [-.28] : [-.22, .22]) k.lathe('trim', PX + .18, z + dz, [[.19, FLOOR], [.16, SPRING - .35], [.3, SPRING]], near ? 8 : 4); if (i === 1 || i === 2) buttress(PX - .05, z, 1, 0, 5.6, { w: .55, out: .45, pinnacle: 8.4 }); }
    // steep gables over the arches, with cream copings, a sunk quatrefoil and finial
    for (let i = 0; i < 3; i++) {
      const zc = -PHW + (i + .5) * BW, hw = BW / 2 + .02, eave = 5.7, peak = 9.7;
      k.poly('trim', [[PX + .06, roofY - .02, zc - hw * (peak - roofY + .02) / (peak - eave)], [PX + .06, roofY - .02, zc + hw * (peak - roofY + .02) / (peak - eave)], [PX + .06, peak, zc]], [1, 0, 0]);
      k.poly('stone', [[PX - .25, roofY, zc - hw * .7], [PX - .25, roofY, zc + hw * .7], [PX - .25, peak, zc]], [-1, 0, 0]);
      for (const s of [-1, 1]) { k.beam('trim', [PX + .18, eave, zc + s * hw], [PX + .18, peak, zc], .28, .28, { caps: true }); if (near) for (const t of [.3, .55, .8]) k.spire('trim', rect(.22, .22, PX + .18, zc + s * hw * (1 - t)), eave + (peak - eave) * t, eave + (peak - eave) * t + .55); }
      k.beam('trim', [PX + .15, peak - .1, zc], [PX + .15, peak + .95, zc], .2, .2, { caps: true });
      if (near) for (const [dy, dz] of [[.45, 0], [-.45, 0], [0, .45], [0, -.45]]) k.poly('iron', circle(.26, 6).map(([x, y]) => [PX + .18, 7.75 + dy + y, zc + dz + x]), [1, 0, 0]);
      else k.poly('iron', circle(.55, 6).map(([x, y]) => [PX + .65, 7.75 + y, zc + x]), [1, 0, 0]);
    }
    // end walls, ceiling and the lean-to copper roof behind the gables
    for (const s of [-1, 1]) { const a = s < 0 ? [FRONT, -PHW] : [PX, PHW], c = s < 0 ? [PX, -PHW] : [FRONT, PHW]; k.wall('stone', a, c, FLOOR, roofY, []); }
    k.flat('stone', rect(PX - .05 - FRONT, 2 * PHW - .1, (PX + FRONT) / 2, 0), head + .25, false);
    slope([PX - .25, roofY, -PHW - .1], [PX - .25, roofY, PHW + .1], [FRONT, 8.0, PHW + .1], [FRONT, 8.0, -PHW - .1], [PX - FRONT, 1.9, 0].map((v, i) => (i === 0 ? 1.1 : v)));
    // inner wall and the red doors
    const fx = FRONT + P;
    const doorShape = (hw, y1, spring) => [[fx, FLOOR, -hw], [fx, FLOOR, hw], [fx, spring, hw], [fx, spring + (y1 - spring) * .7, hw * .6], [fx, y1, 0], [fx, spring + (y1 - spring) * .7, -hw * .6], [fx, spring, -hw]];
    k.poly('door', doorShape(1.3, 5.3, 3.8), [1, 0, 0]);
    hood([FRONT, -PHW], [FRONT, PHW], PHW, 3.8, 1.3, 1.5, .3, .2);
    if (near) k.beam('iron', [fx + .04, FLOOR, 0], [fx + .04, 5.2, 0], .1, .06);
    // floor, steps down to the pavement of rue Sainte-Catherine
    k.block('paving', [(FRONT + PX + .3) / 2, FLOOR / 2, 0], [PX + .3 - FRONT, FLOOR, 13.6], { skip: 'bw' });
    const steps = near ? 6 : 2;
    for (let i = 0; i < steps; i++) { const h = FLOOR * (steps - i) / (steps + 1), d = 2.7 / steps; k.block('paving', [PX + .3 + d * (i + .5), h / 2, 0], [d, h, 13.6], { skip: 'bw' }); }
    if (near) for (const s of [-1, 1]) k.beam('iron', [PX + .3, FLOOR + 1.0, s * 2.3], [PX + 3.0, 1.0, s * 2.3], .09, .09, { caps: true });
    if (near) for (const s of [-1, 1]) for (const [x, y] of [[PX + .35, FLOOR], [PX + 2.95, .12]]) k.beam('iron', [x, y * (x > PX + 2 ? 0 : 1), s * 2.3], [x, x > PX + 2 ? 1.02 : FLOOR + 1.02, s * 2.3], .09, .09);
  }
  return k.finish();
}
