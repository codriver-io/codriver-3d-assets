import { masonry, rect, bays } from './gare-de-lyon-perrache-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out in the station's own frame: x along the building (east-north-east side of the tracks), -z towards
// the north-east forecourt. Mapped axis: 31° (local +x towards +z).
const R = 31 * Math.PI / 180;
// Cross-section of the two train sheds (z, height), measured on LiDAR.
const SHED_A = [[27, 12.2], [45, 20.4], [66, 10]];
const SHED_B = [[66, 10], [73.5, 13.6], [81, 10]];
const SHED_C = [[81, 9.8], [87, 6]];
const WEST = -105, EAST = 102;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone' } }), { near } = k;
  k.within({ r: R }, () => {
    const gable = (mat, a, c, y0, spring, peak, openings, opt = {}) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall(mat, a, c, y0, spring, openings, { ...opt, top: [[L, spring], [L / 2, peak], [0, spring]] }); };
    const teeth = (mat, a, c, y, h, pitch = 1.4) => { if (!near) return; const L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L; for (let u = pitch; u < L - .3; u += pitch) k.block(mat, [a[0] + ux * u + uz * .42, y, a[1] + uz * u - ux * .42], [pitch * .5, h, .3], { skip: 's', r: Math.atan2(uz, ux) }); };
    // ——— End pavilions: three gabled bays each, a big arched window per bay.
    for (const [x0, x1] of [[-105, -70], [72, 113]]) {
      const w = (x1 - x0) / 3;
      for (let i = 0; i < 3; i++) {
        const a = x0 + i * w, b = a + w, mid = (a + b) / 2;
        gable('stone', [a, 5], [b, 5], 0, 8.1, 11, [{ u: w / 2, w: w * .58, y0: 0, y1: 7, arch: true, depth: .6 }]);
        if (near) { for (const dx of [-w * .15, 0, w * .15]) k.block('trim', [mid + dx, 2.6, 5.42], [.18, 5.2, .1], { skip: 's' }); k.archivolt('trim', [a, 5], [b, 5], w / 2, 7 - w * .29, w * .29, .6, .2, { steps: 10 }); k.block('iron', [mid, 3.7, 5.3], [w * .58 - .1, .55, .1], { skip: 's' }); k.boss('trim', mid, 8.9, 5, .9, .8, .25); }
        // Raking cornice along each gable.
        for (const s of [-1, 1]) { const e = s < 0 ? a : b; k.quad('trim', [e, 8.1, 4.7], [mid, 11, 4.7], [mid, 11.45, 4.7], [e, 8.55, 4.7], [0, 0, -1]); k.quad('trim', [e, 8.55, 4.7], [mid, 11.45, 4.7], [mid, 11.45, 5], [e, 8.55, 5], [s * .3, 1, 0]); }
        k.quad('zinc', [a, 8.25, 5], [mid, 11.15, 5], [mid, 11.15, 27], [a, 8.25, 27], [-1, 2, 0]);
        k.quad('zinc', [b, 8.25, 5], [mid, 11.15, 5], [mid, 11.15, 27], [b, 8.25, 27], [1, 2, 0]);
        gable('stone', [b, 27], [a, 27], 0, 8.1, 11, []);
      }
      for (let i = 0; i <= 3; i++) { const x = x0 + i * w, e = i === 0 ? .4 : i === 3 ? -.4 : 0; k.block(near ? 'trim' : 'stone', [x + e, 4.2, 4.7], [.8, 8.4, .6], { skip: 'sb' }); if (near) k.block('trim', [x + e, 8.9, 4.75], [.55, 1, .5], { skip: 'sb' }); }
      // End walls with a row of arched windows below the eaves.
      const side = (a, c) => { k.wall('stone', a, c, 0, 8.1, bays(4, 1, 21, { w: 2.6, y0: 1, y1: 6.2, arch: true, depth: .4, mull: near ? 1 : 0 })); };
      side([x0, 27], [x0, 5]); side([x1, 5], [x1, 27]);
      for (const [x, s] of [[x0, -1], [x1, 1]]) { k.quad('trim', [x + s * .25, 7.6, 5], [x + s * .25, 7.6, 27], [x + s * .25, 8.3, 27], [x + s * .25, 8.3, 5], [s, 0, 0]); k.quad('trim', [x, 8.3, 5], [x + s * .25, 8.3, 5], [x + s * .25, 8.3, 27], [x, 8.3, 27], [0, 1, 0]); }
    }
    // ——— Low wings between pavilions and centre: an arcaded ground storey, the long range behind.
    for (const [x0, x1] of [[-70, -16], [16, 72]]) {
      const L = x1 - x0, n = Math.round(L / 4.6);
      k.wall('stone', [x0, 6], [x1, 6], 0, 4.6, bays(n, .6, L - .6, { w: 3.1, y0: 0, y1: 4, arch: .9, depth: .5, mull: near ? 1 : 0 }));
      k.wall('trim', [x0, 5.6], [x1, 5.6], 4.6, 5.2, []);
      k.quad('trim', [x0, 4.6, 5.6], [x1, 4.6, 5.6], [x1, 4.6, 6], [x0, 4.6, 6], [0, -1, 0]);
      k.quad('zinc', [x0, 5.2, 5.6], [x1, 5.2, 5.6], [x1, 5.2, 14], [x0, 5.2, 14], [0, 1, 0]);
      k.wall('stone', [x0, 14], [x1, 14], 5.2, 8.1, bays(n, .6, L - .6, { w: 1.7, y0: 5.7, y1: 7.6, depth: .3 }));
      k.wall('trim', [x0, 13.6], [x1, 13.6], 8.1, 8.55, []);
      k.quad('trim', [x0, 8.1, 13.6], [x1, 8.1, 13.6], [x1, 8.1, 14], [x0, 8.1, 14], [0, -1, 0]);
      k.quad('zinc', [x0, 8.55, 13.6], [x1, 8.55, 13.6], [x1, 10.8, 21], [x0, 10.8, 21], [0, 1, -.4]);
      k.quad('zinc', [x0, 10.8, 21], [x1, 10.8, 21], [x1, 10.4, 27], [x0, 10.4, 27], [0, 1, .1]);
      k.wall('stone', [x1, 27], [x0, 27], 0, 10.4, []);
    }
    // ——— The centre block with its two great arched windows and the clock.
    {
      const x0 = -16, x1 = 16, T = 15.2;
      const front = [];
      for (const u of [8, 24]) front.push({ u, w: 8.2, y0: 5.4, y1: 12.6, arch: true, depth: .7, mull: near ? 4 : 0, steps: near ? 14 : 8 });
      for (const u of [3.6, 8, 12.4, 19.6, 24, 28.4]) front.push({ u, w: 3, y0: 0, y1: 3.9, depth: .6 });
      front.push({ u: 16, w: 2.6, y0: 0, y1: 4.2, arch: true, depth: .6 });
      if (near) front.push({ u: 16, w: 1.6, y0: 6.5, y1: 9.4, arch: true, depth: .3 });
      k.wall('stone', [x0, 3.6], [x1, 3.6], 0, T, front);
      if (near) for (const x of [-8, 8]) for (const yy of [8.4, 10.4]) k.block('iron', [x, yy, 4.15], [8, .18, .1], { skip: 's' });
      if (near) for (const x of [-8, 8]) { k.archivolt('trim', [x0, 3.6], [x1, 3.6], x - x0, 12.6 - 4.1, 4.1, .75, .25, { steps: 12 }); k.block('trim', [x, 8.45, 4], [.3, 6.1, .25]); for (const s of [-1, 1]) k.boss('trim', x + s * 4.6, 12.6, 3.6, .65, .65, .2, 0, 10); }
      for (const x of [-15.5, -13.4, -2.4, 2.4, 13.4, 15.5]) k.block(near ? 'trim' : 'stone', [x, (T - .4 + 4.4) / 2, 3.32], [near ? .85 : 1.2, T - .4 - 4.4, .55], { skip: 'sb' });
      const sideRows = bays(3, 5, 20, { w: 1.6, y0: 10.6, y1: 13, depth: .35 });
      k.wall('stone', [x0, 27], [x0, 3.6], 0, T, sideRows); k.wall('stone', [x1, 3.6], [x1, 27], 0, T, sideRows);
      k.wall('stone', [x1, 27], [x0, 27], 0, T, []);
      k.band('trim', rect(32, 23.4, 0, 15.3), T, T + .9, .55, { under: true });
      k.walls('stone', rect(31.2, 22.6, 0, 15.3), T + .9, T + 1.6, null); teeth('trim', [x0, 3.6], [x1, 3.6], T - .25, .45, 1.1);
      // Hipped zinc roof behind the attic.
      const lo = [[-15.6, 4], [15.6, 4], [15.6, 26.6], [-15.6, 26.6]], y = T + 1.6, hi = [[-8, 14], [8, 14], [8, 17], [-8, 17]], Y = 18.4;
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; k.quad('zinc', [lo[i][0], y - .1, lo[i][1]], [lo[j][0], y - .1, lo[j][1]], [hi[j][0], Y, hi[j][1]], [hi[i][0], Y, hi[i][1]], [[0, 1, -.5], [1, 1, 0], [0, 1, .5], [-1, 1, 0]][i]); }
      k.flat('zinc', hi, Y);
      // Clock pediment: a stone frontispiece with a rounded head, the dial facing the forecourt.
      const Z = 2.9, Zb = 4.6, n = near ? 14 : 6, head = [[-4.6, T + .9], [4.6, T + .9], [4.6, T + 1.8], [2.7, T + 2.9]];
      for (let i = 0; i <= n; i++) { const t = i / n * Math.PI; head.push([2.7 * Math.cos(t), T + 2.9 + 2.7 * Math.sin(t)]); }
      head.push([-2.7, T + 2.9], [-4.6, T + 1.8]);
      const ring = head.filter((p, i) => !i || Math.hypot(p[0] - head[i - 1][0], p[1] - head[i - 1][1]) > .01);
      k.wall('stone', [-4.6, Z], [4.6, Z], T + .9, T + 1.8, [], { top: ring.slice(2).map(([x, yy]) => [x + 4.6, yy]) });
      for (let i = 1; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length], nx = q[1] - p[1], ny = -(q[0] - p[0]); k.quad('trim', [p[0], p[1], Z], [q[0], q[1], Z], [q[0], q[1], Zb], [p[0], p[1], Zb], [nx, ny, 0]); }
      k.poly('stone', ring.map(([x, yy]) => [x, yy, Zb]), [0, 0, 1]);
      const cy = T + 3.1, m = near ? 24 : 10, dial = (r, d) => Array.from({ length: m }, (_, i) => [r * Math.cos(i / m * Math.PI * 2), cy + r * Math.sin(i / m * Math.PI * 2), Z - d]);
      k.poly('lamp', dial(1.55, near ? .25 : .55), [0, 0, -1]);
      if (near) {
        for (let i = 0; i < m; i++) { const j = (i + 1) % m, a = dial(1.55, .32), b = dial(2, .32); k.quad('trim', a[i], a[j], b[j], b[i], [0, 0, -1]); k.quad('trim', b[i], b[j], [b[j][0], b[j][1], Z], [b[i][0], b[i][1], Z], [b[i][0] + b[j][0], b[i][1] + b[j][1] - 2 * cy, 0]); }
      }
      for (const [t, len] of [[Math.PI * .83, .9], [Math.PI * .17, 1.3]]) { const c = Math.cos(t), s = Math.sin(t), w = near ? .1 : .18, d = near ? .42 : 1.1; k.quad('rail', [s * w, cy - c * w, Z - d], [-s * w, cy + c * w, Z - d], [len * c - s * w, cy + len * s + c * w, Z - d], [len * c + s * w, cy + len * s - c * w, Z - d], [0, 0, -1]); }
    }
    // ——— Glass and iron marquise along the front (mapped 'roof' ways), on slim posts.
    for (const [x0, x1, z0] of [[-25, -16.6, -.5], [-16, -5, -.5], [5, 16, -.5], [20, 68, 1.4]]) {
      const zb = x0 >= -16 && x1 <= 16 ? 3.6 : 6, yb = 4.55, yf = 4.25;
      k.quad('glazing', [x0, yf, z0], [x1, yf, z0], [x1, yb, zb], [x0, yb, zb], [0, 1, -.2]);
      k.quad('iron', [x0, yf - .25, z0], [x1, yf - .25, z0], [x1, yb - .25, zb], [x0, yb - .25, zb], [0, -1, .1]);
      k.quad('iron', [x0, yf - .5, z0 - .02], [x1, yf - .5, z0 - .02], [x1, yf + .05, z0 - .02], [x0, yf + .05, z0 - .02], [0, 0, -1]);
      for (const [x, s] of [[x0, -1], [x1, 1]]) k.poly('iron', [[x, yf - .5, z0], [x, yf, z0], [x, yb, zb], [x, yb - .5, zb]], [s, 0, 0]);
      for (let x = x0 + .5; x <= x1; x += near ? 4.2 : 12) k.block('iron', [x, (yf - .45) / 2, z0 + .35], [near ? .18 : .5, yf - .45, near ? .18 : .5], { skip: 'bt' });
    }
    // ——— The two train sheds: iron columns, pitched roofs of zinc and glass, gabled ends.
    const under = near ? .28 : .5;
    const slopes = [[SHED_A, [27, 34.8, 43.2, 46.8, 57.5, 66]], [SHED_B, [66, 69.5, 77.5, 81]], [SHED_C, [81, 87]]];
    const hAt = (line, z) => { for (let i = 1; i < line.length; i++) if (z <= line[i][0]) return line[i - 1][1] + (line[i][1] - line[i - 1][1]) * (z - line[i - 1][0]) / (line[i][0] - line[i - 1][0]); return line.at(-1)[1]; };
    for (const [line, cuts] of slopes) for (let i = 0; i + 1 < cuts.length; i++) {
      const a = cuts[i], b = cuts[i + 1], ya = hAt(line, a), yb = hAt(line, b), lantern = line === SHED_A && a === 43.2;
      // zinc by the eaves, glass toward the ridge
      const glazed = !lantern && ((line === SHED_A && (a === 34.8 || a === 46.8)) || (line === SHED_B && a === 69.5));
      if (!lantern) k.quad(glazed ? 'glazing' : 'zinc', [WEST, ya, a], [EAST, ya, a], [EAST, yb, b], [WEST, yb, b], [0, 1, 0]);
      k.quad('zinc', [WEST, ya - under, a], [EAST, ya - under, a], [EAST, yb - under, b], [WEST, yb - under, b], [0, -1, 0]);
    }
    // Raised glazed lantern along the great ridge.
    {
      const y0 = hAt(SHED_A, 43.2), y1 = hAt(SHED_A, 46.8), top = 21.1;
      for (const [x, s] of [[WEST + 1, -1], [EAST - 1, 1]]) k.poly('iron', [[x, y0, 43.2], [x, top, 43.6], [x, top, 46.4], [x, y1, 46.8], [x, 20.4, 45]], [s, 0, 0]);
      k.quad('glazing', [WEST + 1, top, 43.6], [EAST - 1, top, 43.6], [EAST - 1, top, 46.4], [WEST + 1, top, 46.4], [0, 1, 0]);
      k.quad('zinc', [WEST + 1, y0, 43.2], [EAST - 1, y0, 43.2], [EAST - 1, top, 43.6], [WEST + 1, top, 43.6], [0, 0, -1]);
      k.quad('zinc', [WEST + 1, y1, 46.8], [EAST - 1, y1, 46.8], [EAST - 1, top, 46.4], [WEST + 1, top, 46.4], [0, 0, 1]);
      for (const [x, s] of [[WEST, -1], [EAST, 1]]) k.quad('zinc', [x, y0, 43.2], [x, y1, 46.8], [x + (s < 0 ? 1 : -1), y1, 46.8], [x + (s < 0 ? 1 : -1), y0, 43.2], [0, 1, 0]);
      for (const [x] of [[WEST], [EAST]]) k.quad('zinc', [x, y0, 43.2], [x, 20.4, 45], [x + (x < 0 ? 1 : -1), 20.4, 45], [x + (x < 0 ? 1 : -1), y0, 43.2], [0, 1, 0]);
    }
    // Standing seams over the iron trusses.
    if (near) for (let x = WEST + 6; x < EAST - 2; x += 9) for (const line of [SHED_A, SHED_B]) for (let i = 1; i < line.length; i++) {
      const [a, ya] = line[i - 1], [b, yb] = line[i], inner = line === SHED_A ? [[a === 27 ? 27 : 46.8, a === 27 ? 43.2 : 66]] : [[a, b]];
      for (const [p, q] of inner) k.quad('iron', [x - .15, hAt(line, p) + .3, p], [x + .15, hAt(line, p) + .3, p], [x + .15, hAt(line, q) + .3, q], [x - .15, hAt(line, q) + .3, q], [0, 1, 0]);
    }
    // Columns and eaves girders.
    const colPitch = near ? 11.5 : 23;
    for (const z of [27.6, 66, 81, 86.6]) {
      const top = (z < 28 ? 12.2 : z > 86 ? 6.3 : 10) - under;
      for (let x = WEST + .5; x <= EAST - .4; x += colPitch) k.block('iron', [x, top / 2, z], [near ? .42 : .9, top, near ? .42 : .9], { skip: 'bt' });
      if (z > 30 && z < 86) for (const s of [-1, 1]) k.quad('iron', [WEST, top - 1.1, z + s * .12], [EAST, top - 1.1, z + s * .12], [EAST, top - .15, z + s * .12], [WEST, top - .15, z + s * .12], [0, 0, s]);
    }
    // Glazed gable screens at both ends, with the iron arch-trusses.
    for (const [x, s] of [[WEST, -1], [EAST, 1]]) for (const line of [SHED_A, SHED_B]) {
      const base = line === SHED_A ? 10 : 9.4, z0 = line[0][0], z1 = line.at(-1)[0];
      const tri = [[x - s * .7, base, z0 + .3], [x - s * .7, base, z1 - .3], ...line.slice().reverse().map(([z, y]) => [x - s * .7, y - under - .05, Math.max(z0 + .3, Math.min(z1 - .3, z))])];
      const flatTri = tri.filter((p, i) => !i || Math.hypot(p[1] - tri[i - 1][1], p[2] - tri[i - 1][2]) > .1);
      k.poly('glass', flatTri, [s, 0, 0]);
      const bar = (za, ya, zb, yb, w) => k.quad('iron', [x, ya - w, za], [x, yb - w, zb], [x, yb + w, zb], [x, ya + w, za], [s, 0, 0]);
      for (let i = 1; i < line.length; i++) bar(line[i - 1][0], line[i - 1][1] - .35, line[i][0], line[i][1] - .35, near ? .45 : .6);
      bar(z0, base, z1, base, near ? .5 : .65);
      for (let z = z0 + (near ? 4.5 : 9); z < z1 - 2; z += near ? 4.5 : 9) { const top = hAt(line, z) - .7; k.quad('iron', [x, base + .5, z - .15], [x, base + .5, z + .15], [x, top, z + .15], [x, top, z - .15], [s, 0, 0]); }
      for (const z of [z0 + .3, (z0 + z1) / 2, z1 - .3]) k.block('iron', [x - s * .2, base / 2, z], [near ? .5 : 1, base, near ? .5 : 1], { skip: 'bt' });
    }
    // Platforms and tracks beneath.
    for (const [a, b] of [[30, 34.5], [43, 49], [56.5, 62], [70, 76], [82.5, 85.5]]) k.block('paving', [(WEST + EAST) / 2, .45, (a + b) / 2], [EAST - WEST + 10, .7, b - a], { skip: 'b' });
    for (const z of [37.5, 40.5, 52, 54.5, 64.5, 68, 78.5]) k.quad('rail', [WEST - 8, .14, z - .7], [EAST + 8, .14, z - .7], [EAST + 8, .14, z + .7], [WEST - 8, .14, z + .7], [0, 1, 0]);
    // ——— Low platform canopies beyond the sheds, and the roof at the east end of the station.
    const canopy = (x0, x1, z0, z1, y) => {
      k.block('zinc', [(x0 + x1) / 2, y, (z0 + z1) / 2], [x1 - x0, .35, z1 - z0], { skip: '' });
      for (let x = x0 + 3; x < x1 - 1; x += near ? 11 : 22) k.block('iron', [x, (y - .17) / 2, (z0 + z1) / 2], [near ? .3 : .8, y - .17, near ? .3 : .8], { skip: 'bt' });
    };
    canopy(125, 201, 12.5, 16.5, 4.8); canopy(119.5, 193, 23.5, 31, 4.9); canopy(-109, -15, 99.4, 102.8, 4.7); canopy(113.4, 119, 0, 27, 4.6);
  });
  return k.finish();
}
