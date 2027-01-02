// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Passerelle des Deux Rives / Mimram footbridge, Strasbourg-Kehl (2004). Two decks
// over the Rhine: one arched in elevation and straight in plan, one curved in plan
// and rising gently, joined by a platform in mid-river and hung by two fans of
// cables from a slender A-shaped mast near each bank.
// Local frame: +X along the arched deck towards Kehl (turned TURN from east
// towards south), +Z upstream, y=0 at the Strasbourg bank (138.3 m NGF); the
// river stands about 2.6 m lower.
import { masonry } from './passerelle-deux-rives-strasbourg-parts.js';
import { SPEC, PALETTES } from './config.js';

export const TURN = -13.96 * Math.PI / 180;
export const MASTS = [-88, 92], MAST_V = 7, HEAD = 40, BED = -2.8;
const lerp = (knots) => (u) => { let i = 1; while (i < knots.length - 1 && u > knots[i][0]) i++; const [a, b] = [knots[i - 1], knots[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (u - a[0]) / (b[0] - a[0]))); };
// The curved deck: plan offset from the arched one and height (OSM centreline; LiDAR HD).
export const curvedV = lerp([[-196, -.2], [-145.4, -.2], [-134.2, 3.6], [-117, 7.6], [-100, 11.3], [-59, 16.9], [-30, 19.3], [-3.6, 20.4], [9, 20.5], [30, 19.9], [48, 18.8], [79, 15.3], [112.6, 9.7], [140.5, 2.8], [150, .2], [196, 0]]);
export const curvedY = lerp([[-196, 3.4], [-173, 4.2], [-145, 5.4], [-118, 7.1], [-90, 8.5], [-60, 9.8], [-30, 10.7], [0, 11.1], [30, 10.8], [60, 9.9], [80, 9], [100, 8], [125, 6.2], [150, 4.3], [175, 2.6], [196, 1.6]]);
/** The arched deck: a parabola from the foot of one stair to the other. */
export const ARCH = [-137, 136];
export const archY = (u) => Math.max(.3, 11.4 - 5.9e-4 * (u - 2) ** 2);
const WA = 4.4, WB = 3.8;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { plank: 'deck', step: 'steel', trim: 'steel' } }), near = k.near, q = k.quad;
  const UP = [0, 1, 0], DOWN = [0, -1, 0];
  const range = (a, b, step) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };
  // Deck ribbon along u with plan offset v(u): walking surface, steel edge girders, closed soffit, railings.
  function deck(v, y, a, b, w, step, stairs) {
    const us = range(a, b, step);
    const at = (u) => { const e = .5, dv = (v(Math.min(b, u + e)) - v(Math.max(a, u - e))) / (2 * e), l = Math.hypot(1, dv); return { u, v: v(u), y: y(u), nx: -dv / l, nz: 1 / l }; };
    const s = us.map(at), P = (p, side, dy, out = 0) => [p.u + p.nx * side * (w / 2 + out), p.y + dy, p.v + p.nz * side * (w / 2 + out)];
    for (let i = 1; i < s.length; i++) {
      const p = s[i - 1], c = s[i];
      q('deck', P(p, -1, 0), P(c, -1, 0), P(c, 1, 0), P(p, 1, 0), UP);
      q('steel', P(p, -1, -.62, -.5), P(c, -1, -.62, -.5), P(c, 1, -.62, -.5), P(p, 1, -.62, -.5), DOWN);
      for (const side of [-1, 1]) {
        const h = [p.nx * side, 0, p.nz * side];
        q('steel', P(p, side, -.32), P(c, side, -.32), P(c, side, 0), P(p, side, 0), h);
        q('steel', P(p, side, -.62, -.5), P(c, side, -.62, -.5), P(c, side, -.32), P(p, side, -.32), [h[0], -1, h[2]]);
      }
    }
    for (const [p, dir] of [[s[0], -1], [s.at(-1), 1]]) k.poly('steel', [P(p, -1, 0), P(p, 1, 0), P(p, 1, -.32), P(p, 1, -.62, -.5), P(p, -1, -.62, -.5), P(p, -1, -.32)], [dir, 0, 0]);
    // Railings: inclined posts, a broad silver handrail, two thin wires.
    for (const side of [-1, 1]) {
      const post = near ? range(a + .2, b - .2, 2.4) : range(a + .2, b - .2, 9.6);
      for (const u of post) { const p = at(u); k.bar('trim', P(p, side, -.05, -.06), P(p, side, 1.14, .08), near ? .09 : .22, near ? .07 : .2); }
      const line = near ? s : us.filter((_, i) => i % 2 === 0 || i === us.length - 1).map(at);
      for (let i = 1; i < line.length; i++) {
        const p = line[i - 1], c = line[i], h = [p.nx * side, 0, p.nz * side];
        q('rail', P(p, side, 1.16, -.02), P(c, side, 1.16, -.02), P(c, side, 1.16, .26), P(p, side, 1.16, .26), UP);
        for (const [out, o] of [[.26, 1], [-.02, -1]]) q('rail', P(p, side, 1.04, out), P(c, side, 1.04, out), P(c, side, 1.16, out), P(p, side, 1.16, out), h.map((n) => n * o));
        if (near) { q('rail', P(p, side, 1.04, -.02), P(c, side, 1.04, -.02), P(c, side, 1.04, .26), P(p, side, 1.04, .26), DOWN); for (const dy of [.34, .68]) for (const o of [1, -1]) q('trim', P(p, side, dy, .05 + o * .02), P(c, side, dy, .05 + o * .02), P(c, side, dy + .06, .05 + o * .02), P(p, side, dy + .06, .05 + o * .02), h.map((n) => n * o)); }
      }
      if (near) for (const u of range(a + 4, b - 4, 12)) { const p = at(u); k.block('lamp', P(p, side, .98, .12), [.24, .12, .14], { skip: '' }); }
    }
    // Stair treads where the arch is too steep to walk as a ramp.
    if (near && stairs) for (const [u0, u1] of stairs) for (const u of range(u0, u1, 1.3)) { const p = at(u); k.block('step', [u, p.y + .05, p.v], [.34, .14, w - .3], { skip: 'b' }); }
  }
  k.within({ r: TURN }, () => {
    deck(curvedV, curvedY, -196, 196, WA, near ? 4 : 9.8);
    deck(() => 0, archY, ARCH[0], ARCH[1], WB, near ? 3.9 : 9.75, [[ARCH[0] + 1, -98], [103, ARCH[1] - 1]]);
    // Mid-river meeting platform between the two decks.
    const py = 11.12, ring = [[-4.5, WB / 2 - .1], [9.5, WB / 2 - .1], [9.5, curvedV(9) - WA / 2 + .1], [-4.5, curvedV(-4) - WA / 2 + .1]];
    k.flat('plank', ring, py + .02); k.flat('steel', ring, py - .55, false);
    for (const u of [-4.5, 9.5]) { q('steel', [u, py - .55, ring[0][1]], [u, py - .55, ring[2][1]], [u, py + .02, ring[2][1]], [u, py + .02, ring[0][1]], [u < 0 ? -1 : 1, 0, 0]); k.block('rail', [u, py + 1.1, (ring[0][1] + ring[2][1]) / 2], [.2, .12, ring[2][1] - ring[0][1]], { skip: '' }); for (const z of range(ring[0][1] + .2, ring[2][1] - .2, near ? 2.3 : 7)) k.block('trim', [u, py + .55, z], [.1, 1.05, .1], { skip: 'bt' }); }
    // Transverse beams tying the two decks, where the cables take hold.
    const struts = [];
    for (let u = -76; u <= 80; u += 8) if (u < -8 || u > 12) struts.push(u);
    for (const u of struts) {
      const y = Math.min(archY(u), curvedY(u)) - .48, v1 = curvedV(u);
      k.bar('steel', [u, archY(u) - .48, -WB / 2], [u, curvedY(u) - .48, v1 + WA / 2], .34, .46, true);
      if (near) k.bar('steel', [u, y - .05, v1 * .5], [u + 4, Math.min(archY(u + 4), curvedY(u + 4)) - .5, WB / 2 - .5], .14, .14);
    }
    // Masts: two white tapered legs on a pointed river pier, meeting at the head.
    for (const [i, m] of MASTS.entries()) {
      const side = i ? -1 : 1;
      const eye = (hu, hv) => [[m - hu, MAST_V - hv * .45], [m, MAST_V - hv], [m + hu, MAST_V - hv * .45], [m + hu, MAST_V + hv * .45], [m, MAST_V + hv], [m - hu, MAST_V + hv * .45]];
      k.loft('pier', eye(3.4, 10.4), BED, eye(2.8, 9.4), 1.3);
      k.flat('pier', eye(2.8, 9.4), 1.3); k.flat('pier', eye(3.4, 10.4), BED, false);
      for (const s of [-1, 1]) {
        const foot = [m, 1.2, MAST_V + s * 3.3], waist = [m, 17, MAST_V + s * 2.35], head = [m, HEAD - 2.5, MAST_V + s * .34], n = near ? 10 : 5;
        k.tube('mast', foot, waist, 1.05, .95, n); k.tube('mast', waist, head, .95, .5, n);
        k.tube('mast', head, [m, HEAD + .2, MAST_V], .5, .24, n);
        k.tube('steel', foot, [m, 1.9, MAST_V + s * 3.21], 1.3, 1.24, n);
      }
      k.tube('mast', [m, 17, MAST_V - 2.35], [m, 17, MAST_V + 2.35], .26, .26, near ? 8 : 4);
      k.block('mast', [m, HEAD - 2.3, MAST_V], [.7, 1.2, 1.1], { skip: '' });
      k.tube('mast', [m, HEAD, MAST_V], [m, HEAD + 2.2, MAST_V], .18, .02, near ? 8 : 4);
      // Cable fans: towards mid-river onto the tie beams, and back towards the bank.
      const cable = (to, j) => { if (!near && j % 2) return; k.tube('cable', [m, HEAD - 1.2 - (j % 8) * .42, MAST_V], to, near ? .09 : .17, near ? .09 : .17, near ? 4 : 3); };
      const main = struts.filter((u) => (u - m) * side > 0 && Math.abs(u - m) < 87);
      main.forEach((u, j) => { cable([u, archY(u) - .25, WB / 2 - .1], j); cable([u, curvedY(u) - .25, curvedV(u) - WA / 2 + .1], j); });
      for (let j = 0; j < 7; j++) { const u = m - side * (10 + j * 6.4); cable([u, archY(u) - .2, WB / 2 - .1], j); cable([u, curvedY(u) - .2, curvedV(u) - WA / 2 + .1], j); }
      // Back-stay anchor beams between the decks on the bank side.
      for (let j = 0; j < 7; j += 2) { const u = m - side * (10 + j * 6.4); k.bar('steel', [u, archY(u) - .5, 0], [u, curvedY(u) - .5, curvedV(u)], .28, .38, true); }
    }
    // Slender inclined props under the bank spans, and the abutments.
    const prop = (u, v, y, w) => { if (y < 1.7) return; for (const s of [-1, 1]) k.tube('steel', [u, -.3, v + s * .25], [u + s * 2.6, y - .6, v + s * w * .3], .26, .2, near ? 8 : 4); k.block('pier', [u, .15, v], [2, .7, 2], { skip: 'b' }); };
    for (const u of [-168, -144, -120, 120, 144, 168]) prop(u, curvedV(u), curvedY(u), WA);
    for (const u of [-112, 112]) prop(u, 0, archY(u), WB);
    for (const [u, v, y, w] of [[-195, curvedV(-195), curvedY(-195), WA], [195, curvedV(195), curvedY(195), WA]]) k.block('pier', [u, (y - .6) / 2 - .1, v], [3, y - .4, w + .6], { skip: 'b' });
    for (const u of ARCH) k.block('pier', [u, 0, 0], [3.4, .7, WB + 1], { skip: 'b' });
  });
  return k.finish();
}
