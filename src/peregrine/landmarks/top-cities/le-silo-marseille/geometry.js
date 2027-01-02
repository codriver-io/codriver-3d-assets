// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays } from './le-silo-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +Z along the quay to the south end, +X the motorway side, y = 0 at the quay.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'wall', frame: 'red', deck: 'steel' } }), { near } = k;
  const win = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, depth: .35, side: 'trim', mull: 1, bar: .07, ...o });
  /** Steel member between two points: an upright or leaning square bar. */
  const bar = (mat, a, b, t) => { const d = b.map((v, i) => v - a[i]), L = Math.hypot(...d), u = d.map((v) => v / L), s = Math.abs(u[1]) > .95 ? [1, 0, 0] : [-u[2] / Math.hypot(u[0], u[2]), 0, u[0] / Math.hypot(u[0], u[2])], w = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]], P = (p, m, n) => p.map((v, i) => v + (s[i] * m + w[i] * n) * t / 2); for (const [m, n] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = m ? [[m, -1], [m, 1]] : [[-1, n], [1, n]]; k.quad(mat, P(a, ...c[0]), P(b, ...c[0]), P(b, ...c[1]), P(a, ...c[1]), s.map((v, i) => v * m + w[i] * n)); } };
  const X = 13, N = -51.4, S = 52, P = 12.8, R = 3.45, CX = 9.65, CS = 47.85, pitch = 6.17, B = 9.6;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Podium: two rows of quay arches on the long sides, four louvred bays under the south end.
    const quay = (L) => bays(Math.round(L / 3.08), .4, L - .4, {}).flatMap(({ u }, i) => [win(u, 2.1, 8.3, 11.3, { arch: .55 }), win(u, 2.1, 5.2, 7.5), ...(near && i % 2 ? [win(u, 2.1, .1, 3.3)] : [])]);
    const land = (L) => bays(Math.round(L / 6.17), .4, L - .4, {}).map(({ u }, i) => win(u, i % 3 ? 2.2 : 4.2, 6.2, 10.6));
    const lou = (L) => bays(4, .6, L - .6, {}).map(({ u }) => ({ u, w: 5.3, y0: 6.5, y1: 11.3, depth: .4, side: 'trim', glass: 'steel' }));
    k.wall('wall', [-X, S], [-X, N], 0, P, quay(S - N)); k.wall('wall', [X, N], [X, S], 0, P, land(S - N)); k.wall('wall', [X, S], [-X, S], 0, P, lou(2 * X)); k.wall('wall', [-X, N], [X, N], 0, P, bays(4, 1.5, 24.5, {}).map(({ u }) => win(u, 2.4, 6.2, 10.4)));
    k.flat('roof', rect(2 * X, S - N, 0, (S + N) / 2), P); k.band('trim', rect(2 * X, S - N, 0, (S + N) / 2), 12.15, 12.65, .35, { under: true });
    // Upper block above the grain cells.
    const NB = -42.5, SB = 48.2, up = (from, to) => { const o = []; for (let i = 0; i < 6; i++) { const z = CS - (i + .5) * pitch, u = (z - from) * Math.sign(to - from); if (u > 1.4) o.push(win(u, 1.75, 29, 32.4)); } return o; };
    k.wall('wall', [-B, SB], [-B, NB], P, 34, up(SB, NB)); k.wall('wall', [B, NB], [B, SB], P, 34, up(NB, SB)); k.wall('wall', [B, SB], [-B, SB], P, 34, bays(3, 0, 2 * B, {}).map(({ u }) => win(u, 2.8, 29, 32.4)));
    k.flat('roof', rect(2 * B, SB - NB, 0, (SB + NB) / 2), 33.5); { const r = rect(2 * B, SB - NB, 0, (SB + NB) / 2); k.band('trim', r, 33.15, 34, .28, { under: true }); for (const s of [-1, 1]) k.quad('trim', [s * (B - .02), 33.5, NB], [s * (B - .02), 33.5, SB], [s * (B - .02), 34, SB], [s * (B - .02), 34, NB], [-s, 0, 0]); k.quad('trim', [-B, 33.5, SB - .02], [B, 33.5, SB - .02], [B, 34, SB - .02], [-B, 34, SB - .02], [0, 0, -1]); }
    // Cells: half-round faceted shafts with a splayed foot, a cornice and a conical cap against the block.
    const cell = (cx, cz, a0, a1, n, glazed, apex) => {
      const pt = (r, i) => { const t = (a0 + ((a1 - a0) * i) / n) * Math.PI / 180; return [cx + r * Math.cos(t), cz + r * Math.sin(t)]; };
      for (let i = 0; i < n; i++) {
        const a = pt(R, i), b = pt(R, i + 1), L = Math.hypot(b[0] - a[0], b[1] - a[1]), fa = pt(R + .35, i), fb = pt(R + .35, i + 1), m = pt(1, i + .5), out = [m[0] - cx, 0, m[1] - cz], lit = glazed && i > 0 && i < n - 1, nn = n === 3 ? 5 : 9, part = L * (1 - n / nn);
        k.wall('wall', a, b, 14.9, 26.5, lit ? [0, 1, 2, 3].map((f) => win(L / 2, near ? Math.min(1.2, L - .22) : L - .3, 15.3 + f * 2.85, 17.25 + f * 2.85, { mull: 0, depth: .3 })) : glazed && !near ? [0, 1, 2, 3].map((f) => win(i ? part / 2 + .08 : L - part / 2 - .08, part - .16, 15.3 + f * 2.85, 17.25 + f * 2.85, { mull: 0 })) : []);
        k.quad('wall', [fa[0], P, fa[1]], [fb[0], P, fb[1]], [b[0], 14.9, b[1]], [a[0], 14.9, a[1]], out);
        const ca = pt(R + .3, i), cb = pt(R + .3, i + 1); k.quad('trim', [ca[0], 26.35, ca[1]], [cb[0], 26.35, cb[1]], [cb[0], 26.85, cb[1]], [ca[0], 26.85, ca[1]], out); k.quad('trim', [a[0], 26.35, a[1]], [b[0], 26.35, b[1]], [cb[0], 26.35, cb[1]], [ca[0], 26.35, ca[1]], [0, -1, 0]); k.poly('trim', [[ca[0], 26.85, ca[1]], [cb[0], 26.85, cb[1]], [apex[0], 28.7, apex[1]]], [out[0], 1.5, out[2]]);
        if (near && !lit && i > 0) { const q = pt(R + .1, i); k.block('trim', [q[0], 20.7, q[1]], [.22, 11.6, .22], { skip: 'tb', r: (a0 + ((a1 - a0) * i) / n) * Math.PI / 180 }); }
      }
    };
    const f = near ? 5 : 3, W = 63;
    for (let i = 1; i < 15; i++) { const z = CS - i * pitch; if (z > -4) cell(-CX, z, 180 - W, 180 + W, f, i < 6, [-B, z]); cell(CX, z, -W, W, f, i < 6, [B, z]); }
    for (const z of [-28, -34.1, -39.9]) cell(-CX, z, 180 - W, 180 + W, f, false, [-B, z]);
    for (const x of [-CX / 3, CX / 3]) cell(x, CS, 90 - 68, 90 + 68, f, true, [x, SB]);
    cell(-CX, CS, 90 - 68, 180 + W, near ? 9 : 6, true, [-B, SB]); cell(CX, CS, -W, 90 + 68, near ? 9 : 6, true, [B, SB]);
    // Elevator towers: a full-width one at the north end, a deep one on the quay side.
    const rows = [[34.2, 36.9], [30.6, 33.2], [26.6, 29.4], [22.6, 25.4], [18.4, 21.4], [14.3, 17.3]];
    const tower = (x0, x1, z0, z1, top, sides) => {
      const r = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), H = top - 7.7; sides.forEach(([a, b, o]) => k.wall('wall', a, b, P, top, o));
      k.flat('roof', r, top - .3); k.band('trim', r, H, H + .7, .85, { under: true }); if (near) k.band('trim', r, H + .7, H + 1.1, .45); k.band('trim', r, top - .9, top + .05, .28, { under: true, lid: false }); r.forEach((p, i) => { const q = r[(i + 1) % 4], c = [(x0 + x1) / 2 - (p[0] + q[0]) / 2, 0, (z0 + z1) / 2 - (p[1] + q[1]) / 2]; k.quad('trim', [p[0], top - .3, p[1]], [q[0], top - .3, q[1]], [q[0], top + .05, q[1]], [p[0], top + .05, p[1]], c); });
    };
    const col = (us, w, lift = 0, dark = 2) => us.flatMap((u) => rows.map(([a, b], i) => win(u, w, a + lift, b + lift, { mull: near ? 2 : 0, ...(i < dark ? { glass: 'steel', mull: 0 } : {}) })));
    const NT = -42.5, arch = (u, y, w) => win(u, w, y, y + 2.6, { arch: true, glass: 'steel', mull: 0 });
    tower(-X + .3, X - .3, N, NT, 47.6, [[[-X + .3, NT], [-X + .3, N], [...col([4.4], 2), arch(4.4, 41.6, 1.7)]], [[X - .3, N], [X - .3, NT], [...col([4.4], 2.6), arch(4.4, 41.6, 2.2)]], [[-X + .3, N], [X - .3, N], col([3.4, 9.2, 15.8, 22], 2.4)], [[X - .3, NT], [-X + .3, NT], [win(20.5, 2, 34.6, 36.8), win(17, 2, 34.6, 36.8)]]]);
    const w0 = -14, w1 = -5.2, z0 = -24.7, z1 = -4.6; tower(w0, w1, z0, z1, 46.4, [[[w0, z1], [w0, z0], [...col([6.2, 13.9], 1.9, -1.2, 0).filter((o) => o.y0 < 31), ...[6.2, 13.9].flatMap((u) => [win(u, 1.9, 33.4, 35.2, { glass: 'steel', mull: 0 }), arch(u, 35.9, 1.9)])]], [[w1, z0], [w1, z1], [win(5, 1.7, 35, 37), win(10, 1.7, 35, 37), win(15, 1.7, 35, 37)]], [[w0, z0], [w1, z0], [win(4.4, 1.7, 41, 43.4)]], [[w1, z1], [w0, z1], [arch(4.4, 35.9, 2.4), win(4.4, 2.6, 41, 43.6, { mull: 1 })]]]);
    for (const z of [z0 + 4, z1 - 4]) if (near) k.block('trim', [w0 - .12, 25.6, z], [.24, 25, .6], { skip: 'eb' });
    // Roof plant: dark louvred box and the low lift housing.
    k.block('steel', [-.5, 35.3, 29], [11, 3.6, 29]); k.block('roof', [-.2, 34.1, 4.6], [6, 1.2, 18.6]);
    // Public deck along the motorway side and round the south end, with its red fascia and rail.
    const D = [[X, -42.3], [18.7, -42.3], [18.3, 1.8], [18.3, 16.3], [17.9, 56], [-X, 55.6], [-X, S], [X, S]];
    k.prism('deck', D, 5.05, 5.6, { bottom: true }); for (const [a, b] of [[D[1], D[2]], [D[3], D[4]], [D[4], D[5]], [D[5], D[6]]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => { k.block('red', [L / 2, 5.45, -.12], [L, .75, .24], { skip: '' }); k.block('red', [L / 2, 6.72, 0], [L, .1, .1], { skip: '' }); if (near) { k.block('red', [L / 2, 6.3, 0], [L, .06, .06], { skip: '' }); for (let i = 0; i <= L / 2.4; i++) k.block('red', [i * 2.4, 6.2, 0], [.08, 1, .08], { skip: 'tb' }); } }); }
    for (const [x, z] of [[17.4, -36], [17.4, -26], [17.4, -16], [17.4, -6], [17.2, 22], [17.2, 32], [17.2, 42], [17, 54.6], [6, 54.6], [-4, 54.6], [-12, 54.6]]) k.block('steel', [x, 2.55, z], [.5, 5.1, .5], { skip: 'tb' });
    // Entrance block: boxes of corrugated sheet in an ochre and red frame.
    const box = (mat, x0, x1, y0, y1, a, b, frame) => { k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (a + b) / 2], [x1 - x0, y1 - y0, b - a], { skip: '' }); if (frame) { for (const x of [x0, x1]) for (const z of [a, b]) k.block(frame, [x, (y0 + y1) / 2, z], [.4, y1 - y0 + .4, .4], { skip: '' }); for (const y of near ? [y0, y1] : frame === 'ochre' ? [y1] : []) { for (const z of [a, b]) k.block(frame, [(x0 + x1) / 2, y, z], [x1 - x0, .4, .4], { skip: 'ew' }); for (const x of [x0, x1]) k.block(frame, [x, y, (a + b) / 2], [.4, .4, b - a], { skip: 'ns' }); } } };
    box('steel', X, 20.6, 15.8, 23, 1.9, 16.2, 'ochre'); box('red', 20.6, 30.2, 15.8, 22.4, 1.9, 16.2, 'ochre'); box('steel', 24, 30.2, 5.6, 10.6, 2, 15.95, 'red'); box('red', 24, 30.2, 0, 5.6, 2, 15.95, 'red'); box('steel', 18.3, 24, 0, 5.4, 2.4, 15.8);
    for (const x of [18.6, 24, 30.2]) for (const z of [1.9, 9, 15.95]) k.block('frame', [x, 10.6, z], [.7, 10.4, .7], { skip: 'tb' }); if (near) for (const z of [1.9, 16.2]) for (const [a, b] of [[18.6, 24], [24, 30.2]]) { bar('frame', [a, 10.7, z], [b, 15.7, z], .28); bar('frame', [b, 10.7, z], [a, 15.7, z], .28); } if (near) for (let i = 0; i < 3; i++) box('glass', 18.9, 23.7, 6 + i * 3.2, 6.25 + i * 3.2, 3, 15);
    box('red', 23.6, 30.1, 0, 10.8, 17, 26.7, 'frame'); box('steel', 18.3, 23.6, 5.7, 9, 21.4, 26.4); box('red', 25.4, 30.5, 0, 10.8, -35.6, -29.5, 'frame'); box('steel', 18.7, 25.4, 0, 8.9, -35, -30.1);
    // Two red truss footbridges falling from the deck to the street.
    for (const [a, b, y0, y1, ramp] of [[[15.6, 56], [26, 91.7], 5.6, 3.1, 30], [[16.3, -42.2], [27.7, -87.2], 5.6, .5, 4]]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => {
        const y = (u) => y0 + ((y1 - y0) * u) / L, h = 3.9, w = 2.1, n = near ? Math.round(L / 3) : 5; k.quad('deck', [0, y0, -w], [L, y1, -w], [L, y1, w], [0, y0, w], [0, 1, 0]); k.quad('red', [0, y0 - .5, -w], [L, y1 - .5, -w], [L, y1 - .5, w], [0, y0 - .5, w], [0, -1, 0]);
        for (const s of [-1, 1]) { k.quad('red', [0, y0 - .5, s * (w + .02)], [L, y1 - .5, s * (w + .02)], [L, y1 + 1, s * (w + .02)], [0, y0 + 1, s * (w + .02)], [0, 0, s]); k.quad('red', [0, y0, s * (w - .1)], [L, y1, s * (w - .1)], [L, y1 + 1, s * (w - .1)], [0, y0 + 1, s * (w - .1)], [0, 0, -s]); bar('red', [0, y0 + h, s * w], [L, y1 + h, s * w], .32); for (let i = 0; i <= n; i++) { const u = (L * i) / n; bar('red', [u, y(u), s * w], [u, y(u) + h, s * w], .24); if (i < n) { const v = (L * (i + 1)) / n; bar('red', [u, y(u) + h, s * w], [v, y(v) + .2, s * w], .2); } } }
        for (let i = 0; i <= n; i++) { const u = (L * i) / n; k.block('red', [u, y(u) + h, 0], [.24, .24, 2 * w], { skip: 'ns' }); }
        const e = L + ramp; k.quad('deck', [L, y1, -w], [e, .02, -w], [e, .02, w], [L, y1, w], [0, 1, 0]); for (const s of [-1, 1]) { k.quad('trim', [L, 0, s * (w + .3)], [e, 0, s * (w + .3)], [e, .7, s * (w + .3)], [L, y1 + .9, s * (w + .3)], [0, 0, s]); k.quad('trim', [L, y1, s * w], [e, 0, s * w], [e, .7, s * w], [L, y1 + .9, s * w], [0, 0, -s]); k.quad('trim', [L, y1 + .9, s * w], [e, .7, s * w], [e, .7, s * (w + .3)], [L, y1 + .9, s * (w + .3)], [0, 1, 0]); k.quad('trim', [e, 0, s * w], [e, 0, s * (w + .3)], [e, .7, s * (w + .3)], [e, .7, s * w], [1, 0, 0]); } k.quad('trim', [L, 0, -w - .3], [L, 0, w + .3], [L, y1, w + .3], [L, y1, -w - .3], [-1, 0, 0]);
        if (y0 - y(L / 2) < 2) k.block('steel', [L * .55, y(L * .55) / 2 - .25, 0], [.6, y(L * .55) - .5, 3], { skip: 'tb' });
      });
    }
    // Red escape stairs and service balconies on the quay side.
    for (const [za, zb, ya] of [[-47, -36, 13.6], [-22, -9, 14.4], [-13, 0, 13.6]]) { const p = -X - 1.6, m = (za + zb) / 2; for (const s of [-.6, .6]) bar('red', [p + s, ya - .2, za], [p + s, .1, zb], .35); if (near) { for (const s of [-.6, .6]) bar('red', [p + s, ya + .9, za], [p + s, 1.2, zb], .1); for (let i = 1; i < 12; i++) k.block('red', [p, ya - .2 - (ya - .3) * i / 12, za + (zb - za) * i / 12], [1.2, .1, .5], { skip: '' }); } else for (const s of [-1, 1]) k.quad('red', [p - .6, ya - .1, za], [p + .6, ya - .1, za], [p + .6, .2, zb], [p - .6, .2, zb], [0, s, s * .8]); k.block('red', [-X - 1.1, ya - .2, za - 1], [2.3, .3, 2.4], { skip: '' }); k.block('red', [p, ya / 4, m + (zb - za) / 4], [.3, ya / 2 - .6, .3], { skip: 'tb' }); }
    if (near) for (const [x, y, z] of [[-X - .5, 22.5, -30], [-X - .5, 17.5, -36], [-X - .5, 20.4, 4.8], [X + .5, 23.4, -20], [X + .5, 19, -32], [X + .5, 21, -8]]) { k.block('red', [x, y, z], [1.3, .2, 1.8], { skip: '' }); k.block('red', [x + Math.sign(x) * .6, y + .55, z], [.08, 1, 1.8], { skip: '' }); }
    for (const [x, s] of [[-X + .3, -1], [X - .3, 1]]) k.block('red', [x + s * 2.2, 30.4, -47], [4.4, .5, 1.6], { skip: '' });
  });
  return k.finish();
}
