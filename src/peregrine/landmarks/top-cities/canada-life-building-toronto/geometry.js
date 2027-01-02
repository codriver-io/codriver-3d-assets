// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Canada Life Building, Toronto: a limestone office block of 1931 stepping up from two end wings and a colonnade
// to a square belfry with an open steel weather beacon on top.
import { masonry, rect, bays, beam, outward } from './canada-life-building-toronto-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Plan in metres round the tower axis: x to University Avenue, z to the south. */
const WEST = -18, WING = 14.2, MID = 13.6, BACK = -5, NORTH = [-47, -28], SOUTH = [28, 47.5], BAR = [-9.6, 10];
const H = { base: 14.6, wing: 39.4, mid: 51.9, bar: 57.9, stage: 65, belfry: 76.4, top: 82.6 }, AXIS = { x: 2, z: .2 };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', spandrel: 'glass', sash: 'glass', lead: 'steel' } }), { near } = k;
  const len = (a, c) => Math.hypot(c[0] - a[0], c[1] - a[1]), local = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(len(a, c)));
  const grid = (us, w, list) => us.flatMap((u) => list.map(([y0, y1]) => ({ u, w, y0, y1, depth: .35 })));
  const cross = (list) => { if (near) for (const o of list) { k.quad('sash', [o.u - .06, o.y0, .2], [o.u + .06, o.y0, .2], [o.u + .06, o.y1, .2], [o.u - .06, o.y1, .2], [0, 0, -1]); const y = (o.y0 + o.y1) / 2; k.quad('sash', [o.u - o.w / 2, y - .06, .18], [o.u + o.w / 2, y - .06, .18], [o.u + o.w / 2, y + .06, .18], [o.u - o.w / 2, y + .06, .18], [0, 0, -1]); } };
  const face = (a, c, y0, y1, list = []) => { k.wall('stone', a, c, y0, y1, list); local(a, c, () => cross(list)); };
  const LOWS = [[1.4, 4.4], [6, 9.2], [10.9, 13.3]], UPS = [[16.6, 19.6], [21.4, 24.4], [26.2, 29.2], [31, 33.6]];
  /** A finished street wall of an end wing: channelled base, plain piers, cornice and tall parapet. */
  const street = (a, c, us, ends = []) => {
    const list = grid([...us, ...ends], 1.75, [...LOWS, ...UPS]); face(a, c, 0, H.wing, list);
    if (!near) return;
    k.courses('trim', a, c, .6, 10.2, list.filter((o) => o.y0 < 10), { pitch: 1.2, h: .9, by: .1, rim: .5 });
    local(a, c, (L) => {
      for (const [y, h, d] of [[14.4, .7, .4], [15.1, .3, .22], [34.6, .5, .25], [35.1, .8, .7], [38.9, .5, .3]]) k.block('trim', [L / 2, y + h / 2, -d / 2], [L + 2 * d, h, d], { skip: 's' });
      const w = us[1] - us[0]; for (let i = 0; i <= us.length; i++) { const u = us[0] + (i - .5) * w; k.block('stone', [u, 24.6, -.11], [w - 2.5, 18.6, .22], { skip: 'sb' }); }
      for (const u of us) k.block('trim', [u, 30.2, -.13], [2.2, .5, .26], { skip: 's' });
    });
  };
  k.within({ x: -53, z: 13, r: -17.3 * Math.PI / 180 }, () => {
    // ---- End wings on Queen Street and on the south side.
    for (const [[z0, z1], s] of [[NORTH, -1], [SOUTH, 1]]) {
      const w = WING - WEST, d = z1 - z0, seven = [1, 2, 3, 4, 5].map((i) => w / 2 + (i - 3) * 3.7), out = [w / 2 - 12.9, w / 2 + 12.9], three = [d / 2 - 3.7, d / 2, d / 2 + 3.7];
      const ne = [WING, z0], nw = [WEST, z0], se = [WING, z1], sw = [WEST, z1];
      if (s < 0) street(nw, ne, seven, out); else street(se, sw, seven, out);
      street(ne, se, three); street(sw, nw, three);
      const court = grid([2.6, 5.4], 1.6, [...LOWS, ...UPS]); // short walls towards the light court, on either side of the narrow stair block
      if (s < 0) { face([-11, z1], [WEST, z1], 0, H.wing, court.map((o) => ({ ...o, u: 7 - o.u }))); k.wall('stone', [MID + .6, z1], [BACK, z1], H.base, H.wing); k.wall('stone', [MID + .6, z1], [MID, z1], 0, H.base); } else { face([WEST, z0], [-11, z0], 0, H.wing, court); k.wall('stone', [BACK, z0], [MID + .6, z0], H.base, H.wing); k.wall('stone', [MID, z0], [MID + .6, z0], 0, H.base); }
      k.flat('roof', rect(w, d, (WEST + WING) / 2, (z0 + z1) / 2), H.wing - 1); const rim = rect(w, d, (WEST + WING) / 2, (z0 + z1) / 2), inn = rect(w - 1, d - 1, (WEST + WING) / 2, (z0 + z1) / 2);
      k.flat('trim', rim, H.wing, true, [[...inn].reverse()]); k.walls('stone', [...inn].reverse(), H.wing - 1, H.wing, null, { keep: true });
      if (near) { k.block('stone', [-4, H.wing + .2, (z0 + z1) / 2], [5, 2.4, 9]); k.block('steel', [6, H.wing - .1, (z0 + z1) / 2 + 2], [4.4, 1.8, 3]); }
      // narrow stair block in the angle of the court
      const [y0, y1] = s < 0 ? [z1, z1 + 3.4] : [z0 - 3.4, z0], q = rect(BACK + 11, y1 - y0, (BACK - 11) / 2, (y0 + y1) / 2); k.prism('stone', q, 0, H.wing - 1.6, { cap: 'roof' });
    }

    // ---- Middle of the avenue front: fifteen bays, a colonnade at the foot, tall window strips, a balcony storey and a deep cornice.
    const N = 15, P = 3.62, L = SOUTH[0] - NORTH[1], us = Array.from({ length: N }, (_, i) => L / 2 + (i - 7) * P), a = [MID, NORTH[1]], c = [MID, SOUTH[0]], inPorch = (u) => Math.abs(u - L / 2) < 17;
    const strips = us.map((u) => ({ u, w: 1.75, y0: 20.9, y1: 34.8, depth: .5, keepDepth: true })), top = grid(us, 1.7, [[36.2, 38.4], [41.6, 43.9], [45.2, 47.3]]);
    const foot = [...grid(us.filter((u) => !inPorch(u)), 1.75, LOWS), ...us.filter(inPorch).map((u) => ({ u, w: 2, y0: 6.6, y1: 15.6, depth: .5 })), ...grid(us.filter((u) => !inPorch(u)), 1.75, [[16.6, 19.2]])];
    k.wall('stone', a, c, 0, H.mid, [...foot, ...strips, ...top]);
    if (near) {
      local(a, c, () => {
        cross([...foot, ...top]);
        for (const o of strips) { for (const y of [25, 29.7]) k.block('spandrel', [o.u, y + .55, .4], [1.7, 1.3, .16], { skip: 's' }); k.quad('sash', [o.u - .07, 20.9, .34], [o.u + .07, 20.9, .34], [o.u + .07, 34.8, .34], [o.u - .07, 34.8, .34], [0, 0, -1]); }
        for (let i = 0; i <= N; i++) { const u = L / 2 + (i - 7.5) * P; k.block('stone', [u, 27.9, -.13], [1.3, 14.4, .26], { skip: 'sb' }); k.block('trim', [u, 37.2, -.13], [1.5, 2.6, .26], { skip: 's' }); }
        for (const [y, h, d] of [[19.7, .6, .35], [35, .35, .3], [38.7, .5, .7], [48.3, .4, .3], [48.7, .8, .8], [51.4, .5, .3]]) k.block('trim', [L / 2, y + h / 2, -d / 2], [L, h, d], { skip: 'sew' });
        k.block('trim', [L / 2, 39.95, -.6], [L, .3, .2], { skip: 'ew' }); for (let i = 0; i < 2 * N; i++) k.block('trim', [L / 2 + (i - N + .5) * P / 2, 39.5, -.6], [.5, .6, .16], { skip: 'bt' });
        for (const u of us) { k.block('trim', [u, 41.1, -.28], [2.3, .7, .56], { skip: 's' }); k.block('trim', [u, 44.3, -.15], [2.2, .35, .3], { skip: 's' }); }
      });
      k.courses('trim', a, [MID, -17.9], .6, 10.2, foot.filter((o) => o.u < 10 && o.y0 < 10), { pitch: 1.2, h: .9, by: .1, rim: .5 }); k.courses('trim', [MID, 18.7], c, .6, 10.2, foot.filter((o) => o.u > L - 9.3 && o.y0 < 10).map((o) => ({ ...o, u: o.u - (18.7 - NORTH[1]) })), { pitch: 1.2, h: .9, by: .1, rim: .5 });
    } else local(a, c, () => { for (const [y, h, d] of [[38.7, 1.5, .7], [48.5, 1, .8]]) k.block('stone', [L / 2, y + h / 2, -d / 2], [L, h, d], { skip: 'sew' }); });
    // side and court walls of the middle block, above and between the lower parts
    const back = [[2.4, 5.2], [6.4, 9.2], [10.6, 13.4], [14.8, 17.6], [19, 21.8], [23.2, 26], [27.4, 30.2], [31.6, 34.4], [35.8, 38.4], [40.2, 42.8], [44.6, 47.2]], bay = (l) => bays(4, .4, l - .4, {}).map((o) => o.u);
    { const p = [BACK, BAR[0]], q = [BACK, NORTH[1]]; face(p, q, 0, H.mid, grid(bay(len(p, q) - 3.4), 1.6, back)); const p2 = [BACK, SOUTH[0]], q2 = [BACK, BAR[1]]; face(p2, q2, 0, H.mid, grid(bay(len(p2, q2) - 3.4).map((u) => u + 3.4), 1.6, back)); }
    const five = [1, 2, 3, 4, 5].map((i) => 18.6 / 2 + (i - 3) * 3.4), upper = [[41.6, 43.9], [45.2, 47.3]];
    face([BACK, NORTH[1]], [MID, NORTH[1]], H.wing - 1, H.mid, grid(five, 1.7, upper)); face([MID, SOUTH[0]], [BACK, SOUTH[0]], H.wing - 1, H.mid, grid(five, 1.7, upper));
    if (near) for (const [p, q] of [[[BACK, NORTH[1]], [MID, NORTH[1]]], [[MID, SOUTH[0]], [BACK, SOUTH[0]]]]) local(p, q, (l) => { for (const [y, h, d] of [[48.3, .4, .3], [48.7, .8, .8], [51.4, .5, .3]]) k.block('trim', [l / 2, y + h / 2, -d / 2], [l + 2 * d, h, d], { skip: 's' }); });
    k.flat('roof', rect(MID - BACK, L, (MID + BACK) / 2, 0), H.mid);

    // ---- Colonnade: ten columns on the ground storey, entablature and balustrade.
    { const z = .4, d = 18.3, x1 = 17.1, p = [x1, z - d], q = [x1, z + d], doors = [-1, 0, 1].map((i) => ({ u: d + i * 5.4, w: 2.4, y0: 0, y1: 4.2, depth: 1, glass: 'spandrel', keepDepth: true })), wins = [-15, -11.2, 11.2, 15].map((v) => ({ u: d + v, w: 1.8, y0: 1.4, y1: 4.2, depth: .4 }));
      k.wall('stone', p, q, 0, 5.8, [...doors, ...wins]); k.wall('stone', [MID, z - d], p, 0, 5.8); k.wall('stone', q, [MID, z + d], 0, 5.8); k.flat('trim', rect(x1 - MID, 2 * d, (x1 + MID) / 2, z), 5.8);
      for (let i = 0; i < 10; i++) k.column('stone', 16, z + (i - 4.5) * 3.62, .78, 5.8, 17.2, { seg: 12, base: .5, cap: .7 });
      for (const [y, h, g] of [[17.2, 1.3, 0], [18.5, .7, .45]]) k.block('trim', [(x1 + MID) / 2 + g / 2, y + h / 2, z], [x1 - MID + g, h, 2 * d + 2 * g], { skip: 'w' });
      if (near) { k.block('trim', [x1 - .1, 20.15, z], [.35, .25, 2 * d], { skip: '' }); for (let i = 0; i <= 40; i++) k.block('trim', [x1 - .1, 19.6, z - d + .15 + i * (2 * d - .3) / 40], [i % 4 ? .18 : .4, .85, i % 4 ? .18 : .7], { skip: 'bt' }); k.block('stone', [x1 + .7, .25, z], [1.4, .5, 17]); for (let i = -1; i <= 1; i++) k.archivolt('trim', p, q, d + i * 5.4, 4.2, 1.2, .4, .18, { rise: .7 }); }
    }

    // ---- Cross bar through the middle: full height towards the lane, two storeys above the roofs elsewhere.
    { const z0 = BAR[0], z1 = BAR[1], w = BACK - WEST, d = z1 - z0, x1 = MID - .7;
      const ws = [2.4, 6.4, 10.4], hi = [[53.4, 55.4]], rowsW = grid([4, 9.8, 15.6], 1.7, [...back, [49, 51.4], ...hi]);
      face([WEST, z0], [BACK, z0], 0, H.bar, grid(ws, 1.7, [...back, ...hi])); face([BACK, z1], [WEST, z1], 0, H.bar, grid(ws.map((u) => w - u), 1.7, [...back, ...hi])); face([WEST, z1], [WEST, z0], 0, H.bar, rowsW);
      face([BACK, z0], [x1, z0], H.mid, H.bar, grid([3, 7, 11, 15], 1.7, hi)); face([x1, z0], [x1, z1], H.mid, H.bar, grid([2.6, 6.2, 9.8, 13.4, 17], 1.7, hi)); face([x1, z1], [BACK, z1], H.mid, H.bar, grid([3, 7, 11, 15], 1.7, hi));
      const ring = rect(x1 - WEST, d, (x1 + WEST) / 2, (z0 + z1) / 2); k.flat('roof', ring, H.bar); if (near) { k.band('trim', ring, 56.2, 56.9, .55); k.band('trim', ring, 57.4, 57.9, .25); k.block('stone', [-13.5, H.bar + 1.3, 0], [5, 2.6, 9]); }
    }

    // ---- Tower: stepped stage, belfry with three arches a side, sloping crown, balustrade, open steel beacon.
    k.within(AXIS, () => {
      const sq = (w) => rect(w, w), each = (w, y0, y1, list) => { const r = outward(sq(w)); r.forEach((p, i) => face(p, r[(i + 1) % 4], y0, y1, list(w))); };
      each(15.4, H.bar, H.stage, (w) => grid([w / 2 - 4, w / 2, w / 2 + 4], 1.6, [[60.8, 63]])); k.flat('trim', sq(15.4), H.stage); if (near) k.band('trim', sq(15.4), 64.2, 64.7, .2);
      k.loft('stone', outward(sq(14)), H.stage, outward(sq(13.2)), 66.8); k.flat('trim', sq(13.2), 66.8);
      each(11.8, 66.8, H.belfry, (w) => [w / 2 - 3.1, w / 2, w / 2 + 3.1].map((u) => ({ u, w: 1.7, y0: 69, y1: 74.4, arch: true, depth: .6, keepDepth: true })));
      const cor = outward(sq(13.4)); k.walls('trim', cor, H.belfry, 77.3); k.flat('trim', cor, 77.3); k.flat('trim', cor, H.belfry, false, [[...outward(sq(11.8))].reverse()]);
      if (near) { const r = outward(sq(11.8)); r.forEach((p, i) => local(p, r[(i + 1) % 4], (l) => { for (const u of [1.2, l / 2 - 1.55, l / 2 + 1.55, l - 1.2]) k.block('trim', [u, 71.8, -.12], [.7, 7.2, .24], { skip: 's' }); k.block('trim', [l / 2, 68.4, -.2], [l + .4, .5, .4], { skip: 's' }); k.block('trim', [l / 2, 75.6, -.15], [l + .3, .4, .3], { skip: 's' }); for (let j = 0; j < 14; j++) k.block('trim', [(j + .5) * l / 14, 76.1, -.4], [.35, .45, .8], { skip: 's' }); })); }
      k.loft('stone', outward(sq(11)), 77.3, outward(sq(9.6)), 81.4); k.prism('trim', sq(10), 81.4, H.top);
      if (near) { for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => { k.block('trim', [0, 84.1, -4.8], [9.9, .2, .25], { skip: '' }); for (let i = 0; i < 12; i++) k.block('trim', [-4.8 + i * .85, 83.3, -4.8], [i % 4 ? .16 : .4, 1.4, i % 4 ? .16 : .4], { skip: 'bt' }); }); }
      k.loft('lead', outward(sq(7)), H.top, outward(sq(4.6)), 85.8); k.flat('lead', sq(4.6), 85.8);
      const y0 = 85.8, y1 = 96, h0 = 1.25, h1 = .6;
      if (near) { for (const [a2, b2] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) beam(k, 'steel', [a2 * h0, y0, b2 * h0], [a2 * h1, y1, b2 * h1], .2, .2);
        for (let i = 1; i <= 11; i++) { const f = i / 11, h = h0 + (h1 - h0) * f, y = y0 + (y1 - y0) * f - .1; for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => { k.block('steel', [0, y, -h], [2 * h + .34, .16, .16], { skip: '' }); if (i < 11) { const g = h0 + (h1 - h0) * (i + 1) / 11; beam(k, 'steel', [-h, y, -h], [g, y + (y1 - y0) / 11, -g], .1, .1); } }); }
      } else k.loft('steel', outward(sq(2 * h0)), y0, outward(sq(2 * h1)), y1);
      k.block('beacon', [0, 96.75, 0], [1.6, 1.5, 1.6], { skip: '' });
    });
  });
  return k.finish();
}
