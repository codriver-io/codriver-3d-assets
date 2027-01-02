// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont de l'Europe, Strasbourg-Kehl (1960): a two-span haunched steel box-girder
// road bridge over the Rhine. Local frame: +X along the deck towards Kehl
// (turned TURN from east towards south), +Z towards the upstream side, y=0 at
// the Strasbourg bank (137.6 m NGF); the river stands about 2.1 m lower.
// Road surface height and width are what a later road layer has to follow.
import { masonry } from './pont-de-leurope-strasbourg-parts.js';
import { SPEC, PALETTES } from './config.js';
import { PROFILE, TURN, ZC, HALF, ROAD, XP, WEST, EAST, SW, SE, LENGTH, deckY, roadEdgesAt, TURNING } from './pont-de-leurope-strasbourg-profile.js';

export const X0 = -83, X1 = 162.4;            // girder ends
const BED = -.4;
/** Box-girder depth below the road: 2.5 m at the ends, 4.9 m over the pier. */
export const depth = (x) => 2.5 + 2.4 * Math.max(0, 1 - Math.abs(x - XP) / (XP - X0)) ** 2.2;
const BOX = [ZC - 4.575, ZC + 4.575];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { cap: 'stone', flange: 'steel', joint: 'stone' } }, (y) => (y < 0 ? 0 : 1)), near = k.near, q = k.quad;
  const step = near ? 4 : 12;
  const stations = (a, b) => { const out = new Set([a, b]); for (let x = a + step; x < b - 1; x += step) out.add(x); if (a < XP && b > XP) out.add(XP); return [...out].sort((u, v) => u - v); };
  const UP = [0, 1, 0], DOWN = [0, -1, 0], S = [0, 0, 1], N = [0, 0, -1];
  // A strip between two lines of constant z, following the road surface.
  const strip = (mat, xs, z0, z1, dy, hint = UP) => { for (let i = 1; i < xs.length; i++) { const a = xs[i - 1], b = xs[i]; q(mat, [a, deckY(a) + dy, z0], [b, deckY(b) + dy, z0], [b, deckY(b) + dy, z1], [a, deckY(a) + dy, z1], hint); } };
  const riser = (mat, xs, z, y0, y1, hint) => { for (let i = 1; i < xs.length; i++) { const a = xs[i - 1], b = xs[i]; q(mat, [a, deckY(a) + y0, z], [b, deckY(b) + y0, z], [b, deckY(b) + y1, z], [a, deckY(a) + y1, z], hint); } };

  k.within({ r: TURN }, () => {
    const all = stations(WEST, EAST);
    // Carriageway, raised pavements with their kerbs, fascia and the closed slab underside.
    strip('asphalt', all, ZC - ROAD, ZC + ROAD, 0);
    for (const s of [-1, 1]) {
      const kerb = ZC + s * ROAD, edge = ZC + s * HALF;
      strip('walk', all, Math.min(kerb, edge), Math.max(kerb, edge), .18);
      riser('walk', all, kerb, 0, .18, s > 0 ? N : S);
      riser('concrete', all, edge, -.45, .18, s > 0 ? S : N);
    }
    strip('concrete', all, ZC - HALF, ZC + HALF, -.45, DOWN);
    // Two steel boxes, 3 m wide, with the haunch over the river pier.
    const gx = stations(X0, X1);
    for (const zc of BOX) {
      const z0 = zc - 1.5, z1 = zc + 1.5;
      for (let i = 1; i < gx.length; i++) {
        const a = gx[i - 1], b = gx[i], ya = deckY(a) - depth(a), yb = deckY(b) - depth(b), ta = deckY(a) - .45, tb = deckY(b) - .45;
        q('steel', [a, ya, z0], [b, yb, z0], [b, tb, z0], [a, ta, z0], N);
        q('steel', [a, ya, z1], [b, yb, z1], [b, tb, z1], [a, ta, z1], S);
        q('steel', [a, ya, z0], [b, yb, z0], [b, yb, z1], [a, ya, z1], DOWN);
        if (near) for (const [z, h] of [[z0 - .12, N], [z1 + .12, S]]) { // bottom flange plate
          q('flange', [a, ya, z], [b, yb, z], [b, yb + .12, z], [a, ya + .12, z], h);
          q('flange', [a, ya + .12, z], [b, yb + .12, z], [b, yb + .12, z - h[2] * .12], [a, ya + .12, z - h[2] * .12], UP);
          q('flange', [a, ya, z], [b, yb, z], [b, yb, z - h[2] * .12], [a, ya, z - h[2] * .12], DOWN);
        }
      }
      for (const [x, h] of [[X0, [-1, 0, 0]], [X1, [1, 0, 0]]]) q('steel', [x, deckY(x) - depth(x), z0], [x, deckY(x) - depth(x), z1], [x, deckY(x) - .45, z1], [x, deckY(x) - .45, z0], h);
    }
    if (near) {
      // Web stiffeners on the outer faces, floor beams between the boxes, cantilever brackets.
      for (let x = X0 + 6.1; x < X1 - 2; x += 6.135) {
        const top = deckY(x) - .45, low = deckY(x) - depth(x) + .12;
        for (const [zc, s] of [[BOX[0], -1], [BOX[1], 1]]) {
          const face = zc + s * 1.5, out = face + s * .11;
          k.block('steel', [x, (low + top) / 2, (face + out) / 2], [.14, top - low, .11], { skip: s > 0 ? 'nbt' : 'sbt' });
          const tip = ZC + s * (HALF - .35);
          for (const [dx, h] of [[-.09, [-1, 0, 0]], [.09, [1, 0, 0]]]) k.poly('steel', [[x + dx, top, face], [x + dx, top, tip], [x + dx, top - .18, tip], [x + dx, top - .95, face]], h);
          q('steel', [x - .09, top - .95, face], [x + .09, top - .95, face], [x + .09, top - .18, tip], [x - .09, top - .18, tip], [0, -1, s]);
        }
        k.block('steel', [x, top - .5, ZC], [.18, 1, BOX[1] - BOX[0] - 3], { skip: 'nst' });
      }
    }
    // River pier: coursed stone, pointed to the current, a projecting cap and four bearings.
    const under = deckY(XP) - depth(XP), cap = under - .35;
    const hex = (hx, hz) => [[XP - hx, ZC - hz], [XP, ZC - hz - 2.6], [XP + hx, ZC - hz], [XP + hx, ZC + hz], [XP, ZC + hz + 2.6], [XP - hx, ZC + hz]];
    k.loft('stone', hex(3.9, 7.6), BED, hex(3.9, 7.6), .6); k.loft('stone', hex(3.9, 7.6), .6, hex(3.3, 7.2), cap - .7);
    k.prism('cap', hex(3.6, 7.45), cap - .7, cap, { bottom: true });
    if (near) for (let y = 1.4; y < cap - 1.2; y += 1.15) { const t = (y - .6) / (cap - 1.3), hx = 3.9 - .6 * t + .03, hz = 7.6 - .4 * t + .03, r = hex(hx, hz); r.forEach((p, i) => { const n = r[(i + 1) % r.length]; q('joint', [p[0], y, p[1]], [n[0], y, n[1]], [n[0], y + .09, n[1]], [p[0], y + .09, p[1]], [(p[0] + n[0]) / 2 - XP, 0, (p[1] + n[1]) / 2 - ZC]); }); }
    for (const zc of BOX) for (const dx of [-1.5, 1.5]) k.block('flange', [XP + dx, (cap + under) / 2 + .02, zc], [.9, under - cap + .08, 1.6], { skip: '' });
    // Bank abutments: stone blocks from the river bank up to the deck, with the
    // girders resting on a set-back bearing shelf.
    for (const [a, b, face, s] of [[WEST, X0 + 1.6, X0 + 1.6, 1], [X1 - 1.6, EAST, X1 - 1.6, -1]]) {
      const end = s > 0 ? X0 : X1, shelf = deckY(end) - depth(end), back = s > 0 ? a : b;
      const hz = HALF - 1.1, ring = (u, v) => [[u, ZC - hz], [v, ZC - hz], [v, ZC + hz], [u, ZC + hz]];
      k.prism('stone', ring(Math.min(a, b), Math.max(a, b)), BED, shelf - .06, { bottom: true });
      k.prism('stone', ring(Math.min(back, end - s * .25), Math.max(back, end - s * .25)), shelf - .06, deckY(end) - .44, { top: false });
      if (near) for (let y = 1; y < shelf - .4; y += 1.15) for (const z of [ZC - hz - .03, ZC + hz + .03]) q('joint', [a, y, z], [b, y, z], [b, y + .09, z], [a, y + .09, z], z < ZC ? N : S);
      if (near) for (let y = 1; y < shelf - .4; y += 1.15) q('joint', [face + s * .03, y, ZC - hz], [face + s * .03, y, ZC + hz], [face + s * .03, y + .09, ZC + hz], [face + s * .03, y + .09, ZC - hz], [s, 0, 0]);
    }
    // Railings: a flat handrail on posts, with upright bars between.
    const rx = stations(WEST + .2, EAST - .2);
    for (const s of [-1, 1]) {
      const z = ZC + s * (HALF - .12);
      for (const [y0, y1, w] of [[1.22, 1.32, .09], [.3, .37, .05]]) {
        if (!near && y1 < 1) continue;
        riser('rail', rx, z - w / 2, y0, y1, N); riser('rail', rx, z + w / 2, y0, y1, S);
        strip('rail', rx, z - w / 2, z + w / 2, y1);
        if (near) strip('rail', rx, z - w / 2, z + w / 2, y0, DOWN);
      }
      if (near) {
        for (let x = WEST + .5; x < EAST - .3; x += 2.4) k.block('rail', [x, deckY(x) + .75, z], [.1, 1.16, .14], { skip: 'bt' });
        for (let x = WEST + .5; x < EAST - .5; x += 2.4) for (let j = 1; j < 6; j++) { const u = x + j * .4; if (u > EAST - .3) break; for (const d of [-.02, .02]) q('rail', [u - .025, deckY(u) + .37, z + d], [u + .025, deckY(u) + .37, z + d], [u + .025, deckY(u) + 1.22, z + d], [u - .025, deckY(u) + 1.22, z + d], [0, 0, d]); }
      } else {
        for (let x = WEST + 4; x < EAST - 2; x += 8) k.block('rail', [x, deckY(x) + .75, z], [.35, 1.14, .12], { skip: 'bt' });
      }
    }
    // Swan-neck street lamps on the kerbs, 38 m apart.
    for (let x = -64; x < 150; x += 38.4) for (const s of [-1, 1]) {
      const z = ZC + s * (ROAD + .45), y = deckY(x) + .15, r = near ? .13 : .2;
      k.tube('pole', [x, y, z], [x, y + 7.2, z], r, r * .75, near ? 6 : 3);
      const arc = near ? [[0, 7.2], [.2, 8.2], [.75, 8.85], [1.55, 9.15], [2.3, 9.1]] : [[0, 7.2], [.7, 8.8], [2.3, 9.1]];
      for (let i = 1; i < arc.length; i++) k.tube('pole', [x, y + arc[i - 1][1], z - s * arc[i - 1][0]], [x, y + arc[i][1], z - s * arc[i][0]], r * .65, r * .6, near ? 6 : 3);
      k.block('lamp', [x, y + 9.02, z - s * 2.55], [.45, .2, .85], { skip: '' });
    }
    // Lane lines (a road layer may replace them), and the yellow passage diamonds.
    if (near) {
      const paint = (z, w, a, b) => strip('paint', stations(a, b), z - w / 2, z + w / 2, .03);
      for (const s of [-1, 1]) {
        paint(ZC + s * .18, .14, WEST, EAST);
        paint(ZC + s * (ROAD - .3), .14, WEST, EAST);
        for (let x = WEST + 2; x < EAST - 4; x += 9) paint(ZC + s * 3.05, .14, x, x + 3);
      }
    }
    for (const x of [-22, -18.6, 98, 101.4]) for (const [zc, s] of [[BOX[0], -1], [BOX[1], 1]]) {
      const z = zc + s * (near ? 1.66 : 2.02), y = deckY(x) - depth(x) * .58;
      k.poly('mark', [[x, y - .8, z], [x + .7, y, z], [x, y + .8, z], [x - .7, y, z]], [0, 0, s]);
    }
  });

  // ---- The streets up to the deck, between retaining walls: one carriageway from Strasbourg, two in Kehl that part round a verge.
  const rows = (a, b, step) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };
  const at = (s, d, dy) => { const p = PROFILE.bridgePoint(s, d); return [p.x, Math.max(BED, p.y + dy), p.z]; };
  const side = (s, e) => { const p = PROFILE.bridgePoint(s); return [-p.tz * e, 0, p.tx * e]; };
  for (const [a, b] of [[0, SW], [SE, LENGTH]]) {
    const ss = a ? [...new Set([...rows(a, b, near ? 5 : 11).filter((s) => Math.min(...TURNING.map((t) => Math.abs(s - t))) > 1.5), ...TURNING])].sort((u, v) => u - v) : rows(a, b, near ? 5 : 11), out = HALF - ROAD;
    // Lines across the road at a station: outer edge, kerb, carriageways, verge.
    const lines = (s) => { const [l, r] = roadEdgesAt(s), w = a ? out - 1.4 * Math.min(1, (s - SE) / 40) : out; return [l[0] - w, l[0], l[1], r[0], r[1], r[1] + w]; };
    for (let i = 1; i < ss.length; i++) {
      const [s, t] = [ss[i - 1], ss[i]], p = lines(s), q = lines(t), band = (mat, j, dy) => k.quad(mat, at(s, p[j], dy), at(t, q[j], dy), at(t, q[j + 1], dy), at(s, p[j + 1], dy), [0, 1, 0]), face = (mat, j, y0, y1, e) => k.quad(mat, at(s, p[j], y0), at(t, q[j], y0), at(t, q[j], y1), at(s, p[j], y1), side(s, e));
      band('walk', 0, .18); band('asphalt', 1, 0); band('asphalt', 3, 0); band('walk', 4, .18);
      if (a && !(s >= TURNING[0] && t <= TURNING[1])) { band('verge', 2, .14); face('walk', 2, 0, .14, -1); face('walk', 3, 0, .14, 1); } else band('asphalt', 2, 0);
      face('walk', 1, 0, .18, 1); face('walk', 4, 0, .18, -1);
      for (const [j, e] of [[0, -1], [5, 1]]) {
        k.quad('stone', at(s, p[j], -99), at(t, q[j], -99), at(t, q[j], .18), at(s, p[j], .18), side(s, e));
        if (PROFILE.deckHeight(a ? t : s) < 1) continue;
        const z = (l) => l[j] - e * .12; // handrail on posts
        for (const [y0, y1] of near ? [[1.22, 1.32], [.3, .37]] : [[1.1, 1.32]]) for (const f of [-1, 1]) k.quad('rail', at(s, z(p) + f * .045, y0), at(t, z(q) + f * .045, y0), at(t, z(q) + f * .045, y1), at(s, z(p) + f * .045, y1), side(s, f));
        k.quad('rail', at(s, z(p) - .045, 1.32), at(t, z(q) - .045, 1.32), at(t, z(q) + .045, 1.32), at(s, z(p) + .045, 1.32), [0, 1, 0]);
        if (near) for (const u of [s, (s + t) / 2]) { const c = lines(u), o = PROFILE.bridgePoint(u, c[j] - e * .12); k.within({ x: o.x, z: o.z, r: Math.atan2(o.tz, o.tx) }, () => k.block('rail', [0, o.y + .75, 0], [.1, 1.16, .14], { skip: 'bt' })); }
      }
      if (near && !a) for (const e of [-.18, .18]) k.quad('paint', at(s, e - .07, .03), at(t, e - .07, .03), at(t, e + .07, .03), at(s, e + .07, .03), [0, 1, 0]);
    }
  }
  return k.finish();
}
