import { masonry, outward, offset } from './arbre-blanc-montpellier-parts.js';
import { SPEC, PALETTES } from './config.js';

const hash = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
/** Closed Catmull-Rom curve through the mapped corners: the tower's kidney plan has no straight side. */
function curve(points, n) {
  const m = points.length, at = (t) => { const i = Math.floor(t), f = t - i, p = [-1, 0, 1, 2].map((d) => points[(i + d + m) % m]); return [0, 1].map((c) => .5 * (2 * p[1][c] + (p[2][c] - p[0][c]) * f + (2 * p[0][c] - 5 * p[1][c] + 4 * p[2][c] - p[3][c]) * f * f + (3 * p[1][c] - p[0][c] - 3 * p[2][c] + p[3][c]) * f ** 3)); };
  const fine = Array.from({ length: m * 24 }, (_, i) => at(i / 24)), run = [0]; fine.forEach((p, i) => { const q = fine[(i + 1) % fine.length]; run.push(run[i] + Math.hypot(q[0] - p[0], q[1] - p[1])); });
  return Array.from({ length: n }, (_, k) => { const s = (k / n) * run.at(-1), i = run.findIndex((v, j) => j && v > s) - 1, f = (s - run[i]) / (run[i + 1] - run[i]), p = fine[i], q = fine[(i + 1) % fine.length]; return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; });
}

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k;
  const GROUND = 5, FLOOR = 3.1, LEVELS = 16, ROOF = GROUND + FLOOR * LEVELS, SETBACK = 13, SECOND = 15, seg = near ? 56 : 40;
  const full = outward(curve(SPEC.plan, seg)), high = offset(full, -2.9), head = offset(high, -2.5), n = seg, ringOf = (f) => (f < SETBACK ? full : f < SECOND ? high : head);
  const edge = (i, ring = full) => { const p = ring[(i + n) % n], q = ring[(i + 1 + n) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]); return { p, q, L, nrm: [(q[1] - p[1]) / L, -(q[0] - p[0]) / L] }; };

  // Glazed base, then sixteen white floors pierced by tall windows in an irregular beat, a third of them lit at night; the last three step back twice.
  offset(full, -1.1).forEach((p, i, r) => { const q = r[(i + 1) % n], lit = hash(i * 17 + 5) > .62; k.wall(lit ? 'lit' : 'glass', p, q, 0, GROUND - .5); }); k.flat('white', full, GROUND - .5, false);
  if (near) for (let i = 0; i < n; i += 5) k.block('white', [full[i][0] * .955, (GROUND - .5) / 2, full[i][1] * .955], [.55, GROUND - .5, .55], { skip: 'bt' });
  for (let f = 0; f < LEVELS; f++) {
    const ring = ringOf(f), y = f ? GROUND + f * FLOOR : GROUND - .5, top = GROUND + (f + 1) * FLOOR, sill = GROUND + f * FLOOR + .25, head = top - .55;
    for (let i = 0; i < n; i++) {
      const { p, q, nrm } = edge(i, ring), glazed = hash(f * 61 + i * 7) > .68, hint = [nrm[0], 0, nrm[1]], v = (a, yy) => [a[0], yy, a[1]], face = (mat, y0, y1) => k.quad(mat, v(p, y0), v(q, y0), v(q, y1), v(p, y1), hint);
      if (!glazed) face('white', y, top); else { face('white', y, sill); face(hash(f * 13 + i * 29) < .3 ? 'lit' : 'glass', sill, head); face('white', head, top); }
    }
  }
  const crown = (ring, y) => { const rim = offset(ring, -.35); k.walls('white', ring, y, y + .9, null, { keep: true }); k.walls('white', [...rim].reverse(), y, y + .9, null, { keep: true }); k.flat('white', ring, y + .9, true, [[...rim].reverse()]); return rim; };
  k.flat('deck', full, GROUND + SETBACK * FLOOR, true, [[...high].reverse()]); k.flat('deck', high, GROUND + SECOND * FLOOR, true, [[...head].reverse()]); k.flat('deck', crown(head, ROOF), ROOF);

  /** Slatted pergola in a -Z facing frame, rising by `lift` toward its outer end. */
  const slats = (w, d, y, lift, count = 6) => { if (near) for (const s of [-1, 1]) for (const e of [-1, 1]) k.quad('white', [s * w / 2 + e * .06, y - .16, 0], [s * w / 2 + e * .06, y + .16, 0], [s * w / 2 + e * .06, y + lift + .16, -d], [s * w / 2 + e * .06, y + lift - .16, -d], [e, 0, 0]); if (near) for (let q = 0; q < count; q++) k.block('white', [0, y + lift * (q + .5) / count, -(q + .5) * d / count], [w, .16, d / count * .72], { skip: '' }); else for (const up of [1, -1]) k.quad('white', [-w / 2, y + up * .06, 0], [w / 2, y + up * .06, 0], [w / 2, y + lift + up * .06, -d], [-w / 2, y + lift + up * .06, -d], [0, up, up * lift / d]); };

  // Balconies: cantilevered 4 to 7.5 m, no two floors alike, fanned along the curve like foliage.
  const total = SPEC.balconies, perFloor = total / LEVELS; let made = 0;
  const perimeter = full.reduce((s, _, i) => s + edge(i).L, 0);
  const pointAt = (s, ring) => { let i = 0; s = ((s % perimeter) + perimeter) % perimeter; s *= ring.reduce((t, _, j) => t + edge(j, ring).L, 0) / perimeter; while (s > edge(i, ring).L) { s -= edge(i, ring).L; i++; } const e = edge(i, ring), f = s / e.L; return { x: e.p[0] + (e.q[0] - e.p[0]) * f, z: e.p[1] + (e.q[1] - e.p[1]) * f, nrm: e.nrm }; };
  for (let f = 0; f < LEVELS; f++) {
    const count = Math.round((f + 1) * perFloor) - made; made += count;
    for (let j = 0; j < count; j++) {
      const id = f * 17 + j, s = ((j + .5 + (f % 2 ? .5 : 0) + (hash(id) - .5) * .32) / count) * perimeter, at = pointAt(s, ringOf(f));
      const w = 4.4 + hash(id + 300) * 2, swell = Math.sin(Math.PI * Math.min(1, (f + 2) / 14.5) * .86), out = (3.4 + 4.7 * swell) * (.8 + .28 * hash(id + 700)), y = GROUND + f * FLOOR + .04 + hash(id + 90) * .12;
      const r = Math.atan2(at.nrm[1], at.nrm[0]) + Math.PI / 2 + (hash(id + 500) - .5) * .3;
      // Frame: -Z points away from the tower.
      k.within({ x: at.x, z: at.z, r }, () => {
        const z0 = 1.1, z1 = -out, t = .26;
        k.block('white', [0, y - t / 2, (z0 + z1) / 2], [w, t, z0 - z1], { skip: 's', cap: 'deck' });
        const rail = y + 1.05, x = w / 2 - .05;
        const pane = (a, c, nx, nz) => { for (const g of near ? [1, -1] : [1]) k.quad('rail', [a[0], y, a[1]], [c[0], y, c[1]], [c[0], rail, c[1]], [a[0], rail, a[1]], [nx * g, 0, nz * g]); };
        pane([-x, z1 + .05], [x, z1 + .05], 0, -1); pane([-x, z1 + .05], [-x, -.3], -1, 0); pane([x, z1 + .05], [x, -.3], 1, 0);
        // Every third balcony carries a slatted pergola on two posts.
        if (id % 3 === 0 && f < SETBACK - 1) { const top = y + 2.3; k.within({ z: -out * .3 }, () => slats(w, out * .62, top, .55)); if (near) for (const px of [-1, 1]) k.block('white', [px * (w / 2 - .12), (y + top) / 2 + .1, -out * .8], [.12, top - y + .2, .12], { skip: 'bt' }); }
      });
    }
  }
  // The crown domes: pergolas tilt up and out round both setbacks, and one covers the roof terrace beside the lift core.
  const fan = (ring, count, deck, y, d, lift, turn) => { for (let j = 0; j < count; j++) { const at = pointAt((j + turn + (hash(j + 40 * count) - .5) * .4) / count * perimeter, ring); k.within({ x: at.x, z: at.z, r: Math.atan2(at.nrm[1], at.nrm[0]) + Math.PI / 2 }, () => { slats(3.9 + hash(j + 9) * 1.1, d * (.88 + .24 * hash(j + 77)), y, lift, 8); for (const px of [-1, 1]) k.block('white', [px * 1.7, (deck + y) / 2, .1], [.14, y - deck, .14], { skip: 'bt' }); }); } };
  fan(high, 16, GROUND + SETBACK * FLOOR, GROUND + SETBACK * FLOOR + 1.9, 7, 3.6, .5); fan(head, 12, GROUND + SECOND * FLOOR, GROUND + SECOND * FLOOR + 1, 6.2, 3.6, .2);
  k.block('panel', [-1, ROOF + .6, -2], [5, 1.2, 5]); k.within({ x: 0, z: 6 }, () => slats(9, 10, SPEC.height - .35, .3, 12));
  if (near) for (const x of [-4.2, 4.2]) for (const z of [-3.7, 1, 5.7]) k.block('white', [x, (ROOF + SPEC.height - .1) / 2, z], [.16, SPEC.height - .1 - ROOF, .16], { skip: 'bt' });
  return k.finish();
}
