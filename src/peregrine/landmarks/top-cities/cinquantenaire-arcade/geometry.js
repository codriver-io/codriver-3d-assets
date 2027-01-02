import { masonry, rect, bays, outward, offset } from './cinquantenaire-arcade-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: centre of the middle bay; local X runs through the arches (-X = park, west), local Z along the monument.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'column', rough: 'vault', mosaic: 'wall' } }), { near } = k, T = Math.PI / 2;
  const steps = near ? 16 : 8, SPR = SPEC.spring, R = SPEC.archW / 2, B = SPEC.bay;
  const W = 7.1, PED = 7.3, COL = 23.4, J = B + R, ENT = 28.6, ATT = 32.6;

  // --- Bronze: limbs are tubes swept along a line of points.
  const sub = (a, b) => a.map((v, i) => v - b[i]), len = (a) => Math.hypot(...a), unit = (a) => { const l = len(a) || 1; return a.map((v) => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  function tube(mat, pts, r, seg = near ? 7 : 4, squash = 1) {
    let side = null;
    const rings = pts.map((p, i) => {
      const t = unit(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)])); let u = side || (Math.abs(t[0]) < .8 ? [1, 0, 0] : [0, 1, 0]);
      const d = u[0] * t[0] + u[1] * t[1] + u[2] * t[2]; u = unit(u.map((v, j) => v - t[j] * d)); side = u; const w = cross(t, u);
      return Array.from({ length: seg }, (_, s) => { const a = s / seg * 2 * Math.PI, n = [0, 1, 2].map((j) => u[j] * Math.cos(a) * squash + w[j] * Math.sin(a)); return [p.map((v, j) => v + n[j] * r[i]), n]; });
    });
    for (let i = 0; i < rings.length - 1; i++) for (let s = 0; s < seg; s++) { const e = (s + 1) % seg, q = [rings[i][s], rings[i][e], rings[i + 1][e], rings[i + 1][s]]; k.smooth(mat, q.map((v) => v[0]), q.map((v) => v[1])); }
    k.poly(mat, rings[0].map((v) => v[0]), sub(pts[0], pts[1])); k.poly(mat, rings.at(-1).map((v) => v[0]), sub(pts.at(-1), pts.at(-2)));
  }
  /** Flat shield-like plate: convex outline in the plane of a -Z facing wall, `d` deep. */
  const plate = (mat, pts, z, d) => { const mx = pts.reduce((a, q) => a + q[0], 0) / pts.length, my = pts.reduce((a, q) => a + q[1], 0) / pts.length; k.poly(mat, pts.map(([x, y]) => [x, y, z - d]), [0, 0, -1]); if (near) pts.forEach(([x, y], i) => { const [X, Y] = pts[(i + 1) % pts.length]; k.quad(mat, [x, y, z - d], [X, Y, z - d], [X, Y, z], [x, y, z], [(x + X) / 2 - mx, (y + Y) / 2 - my, 0]); }); };
  /** Leaf scroll in relief: a wave with a leaf in every bend, along x or (upright) along y. */
  const scroll = (cx, cy, z, L, amp, waves, upright = false) => { const at = (t) => [(t - .5) * L, Math.sin(t * waves * 2 * Math.PI) * amp], put = ([a, b]) => (upright ? [cx + b, cy + a, z] : [cx + a, cy + b, z]), n = waves * 6; tube('trim', Array.from({ length: n + 1 }, (_, i) => put(at(i / n))), Array.from({ length: n + 1 }, () => .1), 4); for (let i = 0; i < waves * 2; i++) { const t = (i + .5) / (waves * 2), [a, b] = at(t), w = L / waves / 4 * .8, e = b > 0 ? -1 : 1, q = [[a - w, b + e * amp * .7], [a, b + e * amp * .35], [a + w, b + e * amp * .7], [a, b + e * amp * 1.75]]; k.poly('trim', q.map((c) => { const [x, y] = put(c); return [x, y, z - .1]; }), [0, 0, -1]); } };
  /** Robed standing figure of height h facing -Z; `arm` raises the right arm. */
  const standing = (x, y, z, h, arm = 0) => k.within({ x, y, z }, () => {
    k.lathe('bronze', 0, 0, [[.2, 0], [.16, .2], [.13, .45], [.15, .58], [.17, .72], [.1, .8], [.045, .84], [.05, .87]].map(([a, b]) => [a * h, b * h]), near ? 8 : 5);
    k.lathe('bronze', 0, 0, [[.03, .84], [.075, .9], [.07, .96], [0, 1.01]].map(([a, b]) => [a * h, b * h]), near ? 7 : 4);
    if (near || arm) for (const s of [-1, 1]) { const up = arm && s > 0; tube('bronze', (up ? [[s * .14, .76, 0], [s * .27, .92, -.05], [s * .3, 1.12, -.08]] : [[s * .15, .76, 0], [s * .24, .56, -.02], [s * .14, .46, -.16]]).map((p) => p.map((v) => v * h)), [.055, .045, .03].map((v) => v * h), near ? 5 : 3); }
  });
  /** Seated figure facing -Z on its own throne. */
  const seated = (y, h) => k.within({ y }, () => {
    k.block('bronze', [0, .2 * h, .16 * h], [.5 * h, .4 * h, .42 * h]); if (near) k.block('bronze', [0, .52 * h, .34 * h], [.46 * h, .3 * h, .07 * h]);
    k.lathe('bronze', 0, .08 * h, [[.17, .38], [.16, .5], [.18, .68], [.1, .78], [.045, .82]].map(([a, b]) => [a * h, b * h]), near ? 8 : 5); k.lathe('bronze', 0, .05 * h, [[.03, .82], [.085, .88], [.075, .95], [0, 1]].map(([a, b]) => [a * h, b * h]), near ? 7 : 4);
    for (const s of [-1, 1]) { tube('bronze', [[s * .1, .44, .06], [s * .13, .43, -.2], [s * .13, .2, -.27], [s * .13, 0, -.28]].map((p) => p.map((v) => v * h)), [.11, .11, .1, .1].map((v) => v * h), near ? 6 : 4); if (near) tube('bronze', [[s * .17, .7, .06], [s * .3, .54, .02], [s * .24, .48, -.18]].map((p) => p.map((v) => v * h)), [.06, .055, .04].map((v) => v * h), 5); }
    if (near) tube('bronze', [[.3 * h, 0, -.24 * h], [.27 * h, 1.12 * h, -.16 * h]], [.022 * h, .022 * h], 4);
  });
  /** Striding horse facing -Z, `s` times life size, head turned by `turn`. */
  const horse = (x, y, z, s, r, lift) => k.within({ x, y, z, r }, () => {
    const q = (p) => p.map((v) => v * s), t = (p, w, n) => tube('bronze', p.map(q), w.map((v) => v * s * 1.1), n ?? (near ? 7 : 5));
    t([[0, 1.32, 1.12], [0, 1.4, .95], [0, 1.38, .5], [0, 1.36, 0], [0, 1.42, -.5], [0, 1.5, -.85], [0, 1.5, -1]], [.16, .34, .4, .38, .4, .34, .18]);
    t([[0, 1.55, -.72], [0, 1.95, -1.02], [0, 2.3, -1.2], [0, 2.4, -1.22]], [.32, .24, .17, .1]); t([[0, 2.36, -1.12], [0, 2.3, -1.4], [0, 2.08, -1.72], [0, 2.02, -1.8]], [.13, .16, .1, .07], near ? 6 : 4);
    for (const e of [-1, 1]) { const up = e * lift > 0; t(up ? [[e * .2, 1.3, -.75], [e * .2, 1.1, -1.25], [e * .2, .75, -1.12]] : [[e * .2, 1.25, -.7], [e * .2, .7, -.82], [e * .2, 0, -.95]], [.17, .1, .07], near ? 5 : 3); t(up ? [[e * .2, 1.25, .85], [e * .2, .65, .75], [e * .2, 0, .98]] : [[e * .2, 1.25, .9], [e * .2, .65, 1.1], [e * .2, 0, 1.45]], [.24, .11, .08], near ? 5 : 3); }
    if (near) { t([[0, 1.5, 1.2], [0, 1.4, 1.5], [0, .8, 1.62]], [.09, .13, .04], 5); t([[0, 2.42, -1.1], [0, 2.1, -.85], [0, 1.75, -.62]], [.06, .12, .06], 5); }
  });

  /** Column with moulded base and Ionic capital. */
  const column = (mat, x, z, r, y0, y1, turn = 0) => k.within({ x, z, r: turn }, () => {
    if (near) { k.block('trim', [0, y0 + r * .2, 0], [r * 2.7, r * .4, r * 2.7]); k.lathe(mat, 0, 0, [[r * 1.3, y0 + r * .4], [r * 1.3, y0 + r * .65], [r * 1.05, y0 + r * .85], [r, y0 + r * 1.1], [r * .97, y0 + (y1 - y0) * .4], [r * .85, y1 - r * 1.05]], r > .7 ? 14 : 10); k.block('trim', [0, y1 - r * .72, 0], [r * 2.75, r * .66, r * 1.75], { skip: '' }); k.block('trim', [0, y1 - r * .2, 0], [r * 2.3, r * .4, r * 2.3], { skip: 't' }); for (const s of [-1, 1]) k.block('trim', [s * r * 1.12, y1 - r * 1.06, 0], [r * .72, r * .7, r * 1.95], { skip: 't' }); }
    else { k.lathe(mat, 0, 0, [[r, y0], [r * .86, y1 - r]], 6); k.block(mat, [0, y1 - r * .5, 0], [r * 2.6, r, r * 2.2], { skip: 't' }); }
  });

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // --- The three passages, vault and jambs, and the two crossing passages through the inner piers.
    for (const c of [-B, 0, B]) k.within({ z: c }, () => {
      const at = (t) => [Math.cos(t) * R, SPR + Math.sin(t) * R];
      for (let i = 0; i < steps; i++) { const [z0, y0] = at(i / steps * Math.PI), [z1, y1] = at((i + 1) / steps * Math.PI), m = (i + .5) / steps * Math.PI, h = [0, -Math.sin(m), -Math.cos(m)]; k.quad('stone', [-W, y0, z0], [W, y0, z0], [W, y1, z1], [-W, y1, z1], h); }
      const n = near ? 9 : 5, rows = near ? 7 : 4, gap = near ? .3 : .45; // coffers
      for (let j = 0; j < n; j++) for (let i = 0; i < rows; i++) { const r = R - .12, a0 = (i + .5 / (near ? 3.4 : 3)) / rows * Math.PI, a1 = (i + 1 - .5 / (near ? 3.4 : 3)) / rows * Math.PI, x0 = -W + .3 + j * (2 * W - .6) / n + gap, x1 = -W + .3 + (j + 1) * (2 * W - .6) / n - gap, q = (x, t) => [x, SPR + Math.sin(t) * r, Math.cos(t) * r], m = (a0 + a1) / 2; k.quad('vault', q(x0, a0), q(x1, a0), q(x1, a1), q(x0, a1), [0, -Math.sin(m), -Math.cos(m)]); }
    });
    const jamb = (a, c, list) => k.wall('stone', a, c, 0, SPR, list), pass = { u: W, w: 6.6, y0: 0, y1: 11.6, arch: true, glass: null, depth: 6.3, steps: near ? 10 : 6 };
    for (const s of [0, Math.PI]) k.within({ r: s }, () => {
      const a = R, c = B - R, e = B + R; jamb([-W, a], [W, a], [pass]); jamb([W, c], [-W, c], [{ ...pass, depth: 0 }]);
      const door = { u: W, w: 3, y0: 0, y1: 6.2, arch: true, depth: .6, glass: 'rough' }, tab = { u: W, w: 4.4, y0: 9.4, y1: 14, depth: .4, glass: 'rough' };
      jamb([-W, e], [W, e], [door, tab]); if (near) k.surround('trim', [-W, e], [W, e], [door, tab], .4, .25, { jambs: true });
      // Imposts under the vaults, and plinths of the two half piers.
      for (const z of [a - .15, c + .15, e - .15]) k.block('trim', [0, SPR - .4, z], [2 * W + .5, .8, .5], { skip: '' });
      for (const x of [-1, 1]) k.block('stone', [x * 6.15, .7, (a + c) / 2], [6.1, 1.4, c - a + .6]);
    });

    // --- Both fronts. Local frame of a front: outside is -Z, X runs along the monument.
    for (const f of [1, -1]) k.within({ r: f * T }, () => {
      const arches = [-B, 0, B].map((c) => ({ u: 21.4 + c, w: 2 * R, y0: PED, y1: SPR + R, arch: true, glass: null, depth: 0, steps }));
      k.wall('stone', [-21.4, -W], [21.4, -W], PED, COL, arches);
      for (const c of [-B, 0, B]) {
        k.archivolt('trim', [-21.4, -W], [21.4, -W], 21.4 + c, SPR, R + .02, .85, .3, { steps }); k.block('trim', [c, 22.7, -W - .35], [1.5, 1.5, .8], { skip: 's' });
        if (near) for (const e of [-1, 1]) { const g = (q) => q.map(([x, y, d]) => [c + e * x, y, -W - d]); tube('trim', g([[3.5, 22.5, .2], [4, 22.05, .25], [4.6, 21.3, .25], [5, 20.3, .2], [5.3, 19.1, .12]]), [.26, .4, .38, .27, .12], 6); tube('trim', g([[3.05, 22.75, .22], [3.4, 22.6, .24]]), [.2, .22], 6); tube('trim', g([[4.05, 22.25, .1], [4.7, 22.6, .12], [5.3, 22.3, .06]]), [.3, .4, .08], 5, .6); tube('trim', g([[3.9, 22.1, .3], [3.3, 22, .3], [2.7, 22.6, .2]]), [.14, .12, .07], 4); }
      }
      const pair = (z, x, y0, y1) => column('column', z, -x, .9, y0, y1);
      for (const s of [-1, 1]) {
        const m = s * 7.55; k.block('stone', [m, PED / 2, -7.95], [5.5, PED, 1.7], { skip: 'sb' }); k.block('trim', [m, 7.1, -7.95], [6.1, .7, 2.2], { skip: '' }); if (near) k.block('trim', [m, 2.6, -7.95], [5.8, .4, 2], { skip: 's' });
        for (const e of [-1.45, 1.45]) pair(m + e, 7.95, 7.45, COL);
        // End pier: one column on the recessed plane, two on the projecting block, a carved strip between them.
        pair(s * 20.65, 7.95, 7.45, COL); for (const z of [22.75, 28.05]) pair(s * z, 9.1, 7.45, COL);
        const z0 = s * 21.4, z1 = s * 29.4; k.quad('stone', [z0, PED, -8.2], [z1, PED, -8.2], [z1, COL, -8.2], [z0, COL, -8.2], [0, 0, -1]); k.quad('stone', [z0, PED, -8.2], [z0, PED, -W], [z0, COL, -W], [z0, COL, -8.2], [-s, 0, 0]);
        k.block('trim', [s * 25.4, 16.6, -8.35], [1.7, 9.6, .3], { skip: 's' }); if (near) scroll(s * 25.4, 16.6, -8.56, 8.8, .42, 3, true);
        // Provinces: seated bronzes on round pedestals.
        for (const [z, x] of [[7.55, 7.9], [25.4, 9.2]]) { k.lathe('trim', s * z, -x, [[2.3, 0], [2.3, .7], [1.95, 1], [1.85, 2.3], [2.1, 2.6], [2.1, 2.9], [0, 2.9]], near ? 16 : 8, { crisp: true }); k.within({ x: s * z, z: -x - 1.05 }, () => seated(2.88, 3.5)); }
        // Frieze reliefs over the columns, and the attic bronzes above them.
        for (const [z, x, w] of [[7.55, 8.5, 4.8], [25.4, 9.8, 7]]) { k.block('trim', [s * z, 25.85, -x - .1], [w, 1.5, .24], { skip: 's' }); if (near) scroll(s * z, 25.85, -x - .28, w - .5, .32, w > 5 ? 3 : 2); }
        for (const e of [-1.45, 1.45]) { k.block('trim', [s * 7.55 + e, 30.45, -7], [2, 4.9, 1.6], { skip: 'b' }); standing(s * 7.55 + e, 32.88, -7, 3.6); }
        if (near) for (let i = 0; i < 4; i++) { const u = s * (11.8 + i * 3.1); k.block('trim', [u + s * 1.5, 30.4, -6.5], [.3, 2.6, .24], { skip: 's' }); tube('trim', [[u - 1.2, 31.4, -6.5], [u - .7, 30.7, -6.6], [u, 30.4, -6.64], [u + .7, 30.7, -6.6], [u + 1.2, 31.4, -6.5]], [.1, .2, .26, .2, .1], 5); }
      }
    });
    const outline = (a, b) => { const q = [[a, 21.3], [b, 21.3], [b, 29.5]]; const e = [...q, ...q.map(([x, z]) => [-x, z]).reverse()]; return [...e, ...e.map(([x, z]) => [-x, -z])]; };
    for (const s of [0, Math.PI]) k.within({ r: s }, () => {
      const o = [[8.8, J], [8.8, 21.3], [10.1, 21.3], [10.1, 29.5], [-10.1, 29.5], [-10.1, 21.3], [-8.8, 21.3], [-8.8, J]];
      for (let i = 0; i < 7; i++) { const a = o[i], c = o[i + 1]; k.quad('stone', [a[0], 0, a[1]], [c[0], 0, c[1]], [c[0], PED, c[1]], [a[0], PED, a[1]], [c[1] - a[1], 0, a[0] - c[0]]); }
      for (const x of [-1, 1]) k.quad('stone', [x * 8.8, 0, J], [x * W, 0, J], [x * W, PED, J], [x * 8.8, PED, J], [0, 0, -1]);
      k.band('stone', o, 0, 1.4, .3); k.band('trim', o, 6.75, 7.45, .3, { lid: true, under: true }); if (near) k.band('trim', o, 2.4, 2.8, .15);
      k.quad('stone', [-8.2, PED, 29.4], [8.2, PED, 29.4], [8.2, COL, 29.4], [-8.2, COL, 29.4], [0, 0, 1]);
    });

    // --- Entablature, attic, corner blocks.
    const E = outline(8.5, 9.8), A = rect(12.8, 55.2);
    k.prism('stone', E, COL, 27, { bottom: true, top: false }); k.band('trim', E, 24.6, 24.95, .2); k.band('trim', E, 27, 27.5, .45, { under: true }); k.band('trim', E, 27.5, 28.2, 1.15, { under: true, lid: true });
    if (near) for (const f of [1, -1]) k.within({ r: f * T }, () => { for (let i = 0; i < 46; i++) { const u = -28.8 + i * 1.28, x = Math.abs(u) > 21 ? 9.8 : 8.5; if (Math.abs(Math.abs(u) - 21.2) < .5) continue; k.block('stone', [u, 27.22, -x - .7], [.5, .5, .5], { skip: 's' }); } });
    k.walls('stone', A, 28.2, 32); k.band('trim', A, 28.2, 28.9, .3); k.band('trim', A, 32, 32.6, .35, { lid: true, under: true });
    for (const s of [-1, 1]) for (const x of [-1, 1]) k.within({ x: x * 6.2, z: s * 26 }, () => {
      k.block('stone', [0, 30.5, 0], [4, 4.6, 4.6], { skip: 'bt' }); k.loft('stone', rect(4, 4.6), 32.8, rect(2.4, 2.6), 34); k.block('stone', [0, 34.5, 0], [2.4, 1, 2.6]); k.block('trim', [0, 35.2, 0], [2.9, .4, 3.1], { skip: '' }); k.lathe('trim', 0, 0, [[1.15, 35.4], [.95, 35.9], [.4, 36.2], [0, 36.25]], near ? 10 : 6);
    });
    // Central block with its scrolls, west cartouche and east tablet.
    const C = rect(10.6, 13.4); k.walls('stone', C, 32.6, 38); if (near) k.band('trim', C, 33.6, 34, .2); k.band('trim', C, 38, 38.7, .5, { lid: true, under: true }); k.prism('stone', rect(9.8, 12.4), 38.7, 39.6);
    for (const s of [-1, 1]) { const p = [[6.7, 32.6], [10.4, 32.6], [10.2, 33.4], [9, 33.7], [7.9, 34.5], [7.2, 35.6], [6.7, 36.9]].map(([z, y]) => [s * z, y]); for (const x of [-1, 1]) k.poly('stone', p.map(([z, y]) => [x * 4.4, y, z]), [x, 0, 0]); for (let i = 1; i < 6; i++) { const [a, b] = [p[i], p[i + 1]]; k.quad('trim', [-4.4, a[1], a[0]], [4.4, a[1], a[0]], [4.4, b[1], b[0]], [-4.4, b[1], b[0]], [0, 1, s]); } }
    k.block('trim', [5.42, 35.9, 0], [.24, 3, 11], { skip: 'w' });
    k.within({ r: -T }, () => { // arms of Belgium: crowned gold shield on a bronze mantle, furled banners either side
      const z = -5.3, both = (q, e) => q.map(([x, y]) => [e * x, y]);
      for (const e of [-1, 1]) { plate('bronze', both([[1.2, 35.9], [3.5, 37.3], [4, 36.7], [3.3, 35.7], [1.4, 35]], e), z, .3); plate('bronze', both([[1.2, 35], [3.2, 34.9], [3.6, 34.2], [2.7, 33.8], [1, 34.2]], e), z, .24); if (near) tube('bronze', [[e * .6, 34.6, z - .35], [e * 4.1, 37.5, z - .35]], [.08, .08], 4); }
      plate('bronze', [[-1.1, 37.1], [1.1, 37.1], [1.8, 36.4], [1.8, 35.1], [1.2, 34], [0, 33.3], [-1.2, 34], [-1.8, 35.1], [-1.8, 36.4]], z, .45); plate('gold', [[-.9, 36.6], [.9, 36.6], [.9, 35.4], [.55, 34.7], [0, 34.2], [-.55, 34.7], [-.9, 35.4]], z - .45, .16);
      k.lathe('gold', 0, z - .2, near ? [[.5, 36.95], [.55, 37.25], [.72, 37.5], [.5, 37.85], [.1, 38], [.12, 38.2], [0, 38.3]] : [[.5, 36.95], [.7, 37.5], [0, 38.2]], near ? 10 : 5); });

    // --- Quadriga, heading west: four horses fanned out, chariot, Brabant raising the flag, two companions.
    k.within({ y: 39.6, r: -T }, () => {
      [[-4.95, -.3, -1], [-1.8, -.08, 1], [1.8, .08, -1], [4.95, .3, 1]].forEach(([x, r, l], i) => horse(x, 0, i % 3 ? -1.6 : -1, 2.02, r, l));
      k.block('bronze', [0, .3, .3], [9.8, .6, 8.2], { skip: 'b' });
      k.lathe('bronze', 0, 2.5, [[.7, .6], [1.1, 1.1], [1.35, 2.2], [1.55, 2.9], [1.3, 2.9], [0, 2.4]], near ? 12 : 6);
      for (const s of [-1, 1]) { const n = near ? 12 : 6, c = Array.from({ length: n + 1 }, (_, i) => { const a = i / n * 2 * Math.PI; return [s * 1.7, 1.7 + 1.1 * Math.cos(a), 2.5 + 1.1 * Math.sin(a)]; }); tube('bronze', c, c.map(() => .15), near ? 5 : 3); for (let i = 0; i < (near ? 3 : 1); i++) { const a = i * Math.PI / 3; tube('bronze', [[s * 1.7, 1.7 + Math.cos(a), 2.5 + Math.sin(a)], [s * 1.7, 1.7 - Math.cos(a), 2.5 - Math.sin(a)]], [.09, .09], 4); } }
      if (near) { tube('bronze', [[-1.7, 1.7, 2.5], [1.7, 1.7, 2.5]], [.2, .2], 6); tube('bronze', [[0, 1.6, 1.6], [0, 2.1, -1.2]], [.12, .1], 5); }
      standing(0, 2.4, 2.5, 3.85, 1); for (const s of [-1, 1]) standing(s * 3.1, .6, 2, 3.6);
      tube('bronze', [[1.14, 3.4, 2.4], [1.16, 7.3, 2.2]], [.1, .08], 4); tube('bronze', [[1.16, 7.1, 2.2], [1.16, 6.7, 3], [1.16, 5.7, 3.9], [1.16, 4.6, 4.2]], [.4, .7, .65, .22], near ? 8 : 5, .3);
    });

    // --- The two curved colonnades: rough base, windows, open loggia before a mosaic wall, balustrade.
    const Q = SPEC.colonnade, N = 18, NA = 15, t0 = Math.asin(3.45 / Q.r);
    const P = (i, d, S) => { let x, z; if (i <= 0) { z = 29.38; x = Q.centre[0] + Math.sqrt((Q.r + d) ** 2 - (z - Q.centre[1]) ** 2); } else if (i <= NA) { const t = t0 + (T - t0) * i / NA; x = Q.centre[0] + (Q.r + d) * Math.cos(t); z = Q.centre[1] + (Q.r + d) * Math.sin(t); } else { x = Q.centre[0] + (Q.end - Q.centre[0]) * (i - NA) / (N - NA); z = Q.centre[1] + Q.r + d; } return [x, z * S]; };
    for (const S of [1, -1]) for (let i = 0; i < N; i++) {
      const p = (d, y, e = 0) => { const [x, z] = P(i + e, d, S); return [x, y, z]; }, a = P(i, 0, S), b = P(i, 1, S), c = P(i + 1, 0, S), e1 = P(i + 1, 1, S), out = [b[0] - a[0] + e1[0] - c[0], 0, b[1] - a[1] + e1[1] - c[1]], inn = out.map((v) => -v), up = [0, 1, 0], down = [0, -1, 0];
      const face = (mat, d, y0, y1, h = inn) => k.quad(mat, p(d, y0), p(d, y0, 1), p(d, y1, 1), p(d, y1), h), deck = (mat, d0, d1, y, h) => k.quad(mat, p(d0, y), p(d0, y, 1), p(d1, y, 1), p(d1, y), h);
      const wall = (mat, d, y0, y1, list, inner = true) => { let q = P(i, d, S), r = P(i + 1, d, S); if ((S > 0) !== inner) [q, r] = [r, q]; const L = Math.hypot(q[0] - r[0], q[1] - r[1]); [q, r] = [r, q]; const o = list(L); k.wall(mat, q, r, y0, y1, o); return [q, r, o]; };
      face('rough', 0, 0, 3); deck('rough', 0, .3, 3, up);
      const w = wall('stone', .3, 3, 7.6, (L) => [{ u: L / 2, w: 1.45, y0: 4.2, y1: 6.5, depth: .35 }]); if (near) k.surround('trim', ...w, .22, .14, { jambs: true });
      face('trim', -.1, 7.6, 8.3); deck('trim', -.1, .3, 7.6, down); deck('trim', -.1, 4.6, 8.3, up);
      face('wall', 4.6, 8.3, 13); face('mosaic', 4.6, 13, 15.9); if (near) { deck('trim', 4.3, 4.6, 13.12, up); face('trim', 4.3, 12.8, 13.12); deck('trim', 4.3, 4.6, 12.8, down); for (let j = 0; j < 5; j++) { const h = 1.75 + .25 * Math.sin(i * 2.3 + j * 1.9), e = .2 + j * .15, w = .07 + .012 * Math.sin(i + j * 2.7), v = (x, y) => p(4.4, 13.3 + y * h, e + x * w), m = ['wall', 'column', 'gold', 'wall', 'trim'][(i * 2 + j) % 5]; k.poly(m, [v(-1, 0), v(1, 0), v(.75, .5), v(.85, .74), v(.4, .84), v(-.4, .84), v(-.85, .74), v(-.75, .5)], inn); k.poly('wall', [0, 1, 2, 3, 4, 5].map((q) => v(Math.cos(q * T * 2 / 3) * .4, .93 + Math.sin(q * T * 2 / 3) * .085)), inn); } } face('stone', 4.6, 15.9, 16.6); deck('stone', .25, 4.6, 16.6, down);
      face('stone', .25, 16.6, 19); face('trim', -.5, 19, 19.7); deck('trim', -.5, .25, 19, down); deck('trim', -.5, .5, 19.7, up); if (near) { face('trim', .1, 17.5, 17.8); deck('trim', .1, .25, 17.8, up); deck('trim', .1, .25, 17.5, down); }
      face('roof', .5, 19.7, 20); deck('roof', .5, 10.6, 20, up); face('trim', 10.9, 19.1, 20.2, out); deck('trim', 10.5, 10.9, 19.1, down); deck('trim', 10.6, 10.9, 20.2, up); face('trim', 10.6, 20, 20.2);
      wall('stone', 10.5, 0, 19.1, (L) => (near && i % 2 ? [-1, 1].map((q) => ({ u: L / 2 + q * .5, w: .55, y0: 17.6, y1: 18.15, depth: .3 })) : near && i > 0 && i < 4 ? [{ u: L / 2, w: 1.3, y0: 4, y1: 7.4, arch: true, depth: .4 }] : []), false);
      face('trim', 10.65, 14.2, 14.8, out); deck('trim', 10.5, 10.65, 14.8, up); deck('trim', 10.5, 10.65, 14.2, down); face('trim', 10.65, 0, 1.6, out); deck('trim', 10.5, 10.65, 1.6, up);
      // Columns, pilasters, balustrade.
      const turn = (j) => { const [x, z] = P(j, 0, S), [X, Z] = P(j, 1, S); return Math.atan2(X - x, -(Z - z)); };
      if (i) { const [x, z] = P(i, .82, S); column('column', x, z, .53, 8.3, 16.6, turn(i)); if (near) { const [u, v] = P(i, 4.5, S); k.block('stone', [u, 12.45, v], [.9, 8.3, .3], { skip: 'tb', r: turn(i) }); } }
      { const [x, z] = P(i, .05, S); if (i) k.block('trim', [x, 20.5, z], [.8, 1.6, .5], { r: turn(i) }); }
      if (near) { face('trim', -.12, 20.95, 21.25); face('trim', .22, 20.95, 21.25, out); deck('trim', -.12, .22, 21.25, up); deck('trim', -.12, .22, 20.95, down); face('trim', -.12, 19.7, 19.95); face('trim', .22, 19.7, 19.95, out); deck('trim', -.12, .22, 19.95, up); for (let j = 1; j < 7; j++) { const g = P(i, .05, S), h = P(i + 1, .05, S), t = j / 7; k.lathe('trim', g[0] + (h[0] - g[0]) * t, g[1] + (h[1] - g[1]) * t, [[.1, 19.95], [.15, 20.3], [.08, 20.95]], 4); } }
      else { face('column', -.12, 20.6, 21.25); face('column', .22, 20.6, 21.25, out); deck('column', -.12, .22, 21.25, up); deck('column', -.12, .22, 20.6, down); }
    }
    for (const S of [1, -1]) { const e = (d, y) => { const [x, z] = P(N, d, S); return [x, y, z]; }; k.quad('stone', e(0, 0), e(10.5, 0), e(10.5, 20), e(0, 20), [-1, 0, 0]); k.quad('stone', e(.3, 8.3), e(4.6, 8.3), e(4.6, 16.6), e(.3, 16.6), [1, 0, 0]); { const [x, z] = P(N, .1, S); k.block('stone', [x + .35, 14.6, z + S * .3], [1, 13.5, 1]); } }
    // --- North pavilion and the curved hall behind the colonnade: one mapped building with the arch, so they come with it.
    // Local frame: centre of the pavilion, X along it (the great glass gable looks west, to the park). Four corner towers, a barrel roof between them.
    k.within({ x: -95.2, z: -88.6 }, () => {
      const HX = 41.8, HZ = 26.6, tx = 26, tz = 14, wx = 38.2, wz = 23.6, F1 = 8.3, C = 21.6, n = near ? 14 : 8, crown = (z) => 34 - .0405 * z * z;
      const ring = outward([[-HX, -HZ], [-tx, -HZ], [-tx, -wz], [tx, -wz], [tx, -HZ], [HX, -HZ], [HX, -tz], [wx, -tz], [wx, tz], [HX, tz], [HX, HZ], [tx, HZ], [tx, wz], [-tx, wz], [-tx, HZ], [-HX, HZ], [-HX, tz], [-wx, tz], [-wx, -tz], [-HX, -tz]]);
      k.walls('rough', ring, 0, 3); k.walls('stone', ring, 3, F1, (i, L) => (L < 6 || (L > 26 && L < 30) ? [] : L > 30 ? bays(near ? 14 : 7, 2, L - 2, { w: near ? 1.6 : 3, y0: 4.2, y1: 6.5, depth: .35 }) : bays(2, L / 2 - 2, L / 2 + 2, { w: 1.2, y0: 4.2, y1: 6.5, depth: .35 })));
      k.band('trim', ring, 7.6, F1, .4, { under: true }); k.flat('trim', offset(ring, .4), F1);
      for (const x of [-1, 1]) for (const z of [-1, 1]) k.within({ x: x * 34, z: z * 20.3 }, () => {
        const t = rect(14.8, 11.6); k.walls('stone', t, F1, C, (i, L) => [{ u: L / 2, w: 2.7, y0: 10.4, y1: 18.6, arch: true, depth: .6, mull: near ? 1 : 0, bar: .16, steps: near ? 8 : 4 }]);
        if (near) { k.band('trim', t, F1, 9.3, .25, { lid: true }); k.band('trim', t, 20.2, 20.6, .15, { under: true, lid: true }); }
        k.band('trim', t, C, 22.6, .75, { under: true }); k.flat('trim', offset(t, .75), 22.6); k.loft('roof', rect(14, 10.8), 22.6, rect(12.6, 9.4), 24); k.flat('roof', rect(12.6, 9.4), 24);
      });
      for (const r of [0, Math.PI]) k.within({ r }, () => { // long sides: white wall, glass band between piers, aisle roof
        k.wall('stone', [-26.6, -22.6], [26.6, -22.6], F1, 13.2); k.quad('trim', [-26.6, 13.2, -22.6], [26.6, 13.2, -22.6], [26.6, 13.2, -21.9], [-26.6, 13.2, -21.9], [0, 1, 0]); k.quad('glass', [-26.6, 13.2, -21.9], [26.6, 13.2, -21.9], [26.6, 18.5, -21.9], [-26.6, 18.5, -21.9], [0, 0, -1]);
        for (let i = 0; i < 7; i++) { const x = (i - 3) * 6.65; k.block('stone', [x, 13.6, -22.7], [1.3, 10.6, 1.7], { skip: 'sbt' }); k.block('trim', [x, 19.2, -22.8], [1.8, .9, 2.2], { skip: 's' }); if (near) k.lathe('trim', x, -22.8, [[.5, 19.6], [.35, 20.1], [0, 20.7]], 5); }
        k.quad('roof', [-26.6, 18.5, -22.2], [26.6, 18.5, -22.2], [26.6, crown(17.5), -17.5], [-26.6, crown(17.5), -17.5], [0, 1, -1]); k.quad('trim', [-26.6, 18.1, -22.2], [26.6, 18.1, -22.2], [26.6, 18.5, -22.2], [-26.6, 18.5, -22.2], [0, 0, -1]);
      });
      const arc = Array.from({ length: n + 1 }, (_, i) => { const z = -17.5 + 35 * i / n; return [z, crown(z)]; }), G = -37.6, E = 38;
      for (let i = 0; i < n; i++) { const [a, b] = arc[i], [c, d] = arc[i + 1], m = (z) => [0, 1, .081 * z]; k.smooth('roof', [[G - 1.2, b, a], [E, b, a], [E, d, c], [G - 1.2, d, c]], [m(a), m(a), m(c), m(c)]); }
      k.block('roof', [-1, 34.3, 0], [62, 1, 3.4], { skip: 'b' }); k.poly('stone', [[E, F1, -17.5], ...arc.map(([z, y]) => [E, y, z]), [E, F1, 17.5]], [1, 0, 0]);
      // the glass gable, its iron rim and fan
      const inner = arc.map(([z, y]) => [z * .92, Math.max(F1, y - 1.7)]); k.poly('glass', [[G, F1, -16.1], ...inner.map(([z, y]) => [G, y, z]), [G, F1, 16.1]], [-1, 0, 0]);
      const o = [[-17.5, F1], ...arc, [17.5, F1]], q = [[-16.1, F1], ...inner, [16.1, F1]]; for (let i = 0; i < o.length - 1; i++) { const X = G - 1.2; k.quad('roof', [X, o[i][1], o[i][0]], [X, o[i + 1][1], o[i + 1][0]], [X, q[i + 1][1], q[i + 1][0]], [X, q[i][1], q[i][0]], [-1, 0, 0]); k.quad('roof', [X, q[i][1], q[i][0]], [X, q[i + 1][1], q[i + 1][0]], [G, q[i + 1][1], q[i + 1][0]], [G, q[i][1], q[i][0]], [0, -1, -q[i][0]]); }
      const spokes = near ? 11 : 5; for (let i = 1; i < spokes; i++) { const t = Math.PI * i / spokes, at = (R) => [G - .3, 10 + Math.sin(t) * R * 1.32, Math.cos(t) * R], e = near ? .16 : .3, w = [0, Math.cos(t) * e, -Math.sin(t) * e], a = at(4), b = at(15.2), v = (P, s) => P.map((c, j) => c + w[j] * s); k.quad('roof', v(a, -1), v(b, -1), v(b, 1), v(a, 1), [-1, 0, 0]); }
      if (near) for (const R of [4, 8, 11.6]) for (let i = 0; i < 12; i++) { const p = (t, r) => [G - .36, 10 + Math.sin(t) * r * 1.32, Math.cos(t) * r], a = Math.PI * i / 12, b = Math.PI * (i + 1) / 12; k.quad('roof', p(a, R - .2), p(b, R - .2), p(b, R + .2), p(a, R + .2), [-1, 0, 0]); }
      // porch: four columns and a flat entablature over the steps
      k.block('stone', [-40.6, 9.4, 0], [4.8, 2.2, 17], { skip: '', cap: 'trim' }); k.block('rough', [-40.8, .8, 0], [5, 1.6, 17], { cap: 'trim' }); for (const z of [-6.6, -2.4, 2.4, 6.6]) column('column', -42, z, .62, 1.6, F1, T); 
      // the mapped landing in front of the porch, and its one flight of steps
      k.block('rough', [-46.9, .8, 0], [7.2, 1.6, 16.4], { skip: 'b', cap: 'trim' });
      for (let i = 0, m = near ? 5 : 2; i < m; i++) { const h = 1.6 - 1.6 * (i + 1) / (m + 1), d = 2.3 / m; k.block('trim', [-50.5 - d * (i + .5), h / 2, 0], [d, h, 16.4], { skip: 'b' }); }
      k.quad('glass', [-wx - .12, 1.6, -5.4], [-wx - .12, 1.6, 5.4], [-wx - .12, 7.4, 5.4], [-wx - .12, 7.4, -5.4], [-1, 0, 0]);
    });
    { // the curved hall: flat roof, raised clerestory following the colonnade
      const arcAt = (r, a, b, m) => Array.from({ length: m + 1 }, (_, i) => { const t = a + (b - a) * i / m; return [Q.centre[0] + r * Math.cos(t), -Q.centre[1] - r * Math.sin(t)]; }), m = near ? 12 : 6;
      const hall = outward([...arcAt(Q.r + 10.95, T, .14, m), [16, -43.4], [26.7, -52.6], [34.8, -52.6], [35.2, -76.9], [28.6, -76.9], [28.6, -75.7], [15.1, -75.5], [7, -83.7], [-4.3, -91.9], [-8.3, -94.1], [-8.5, -103.4], [-44.3, -103.7], [-44.1, -113.4], [-53, -113.4], [-53, -73.8]]);
      k.walls('stone', hall, 0, 9.4, near ? (i, L) => (L > 8 ? bays(Math.floor(L / 4), 1, L - 1, { w: 1.6, y0: 4, y1: 7.4, depth: .3 }) : []) : null); k.band('trim', hall, 8.9, 9.4, .25, { under: true }); k.flat('roof', offset(hall, .25), 9.4);
      const up = outward([...arcAt(54, T - .02, .32, m), ...arcAt(66, .32, T - .02, m)]); k.walls('glass', up, 9.4, 11.2); k.band('trim', up, 11.2, 11.6, .3, { under: true }); k.flat('roof', offset(up, .3), 11.6);
    }
  });
  return k.finish();
}
