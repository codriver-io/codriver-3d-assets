import { masonry } from './viaduc-d-austerlitz-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x along the river span (from the Austerlitz station bank to the Quai de la Rapée), y = 0 at street level.
const HALF = 70, W = 4.15, CROWN = 22, FOOT = .5;
// Deck centreline [x, z, rail level]: measured on LiDAR and the mapped tracks.
const LINE = [[-169, -2.6, 8.4], [-150, -2.1, 8.2], [-130, -1, 7.8], [-100, .1, 7.2], [-76, .1, 6.8], [-35, .1, 6.7], [0, .1, 6.7], [35, .1, 6.7], [68, .1, 6.6], [77.8, -.6, 6.5], [85.7, -2, 6.4], [93.2, -4.2, 6.2], [101, -7.4, 5.9], [108.5, -11.5, 5.6], [114.9, -16, 5.3], [119.8, -20.2, 5], [123.8, -24.2, 4.8], [128, -29.1, 4.5], [131, -33.2, 4.2], [134.4, -38.8, 3.9]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', rail: 'iron' } }), { near } = k;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  // Straight member of a rectangular section: w across (horizontal), d in depth.
  const bar = (mat, a, b, w, d) => { const t = unit(sub(b, a)), s = Math.abs(t[1]) > .97 ? [0, 0, 1] : unit(cross([0, 1, 0], t)), n = unit(cross(t, s)); const p = (o, i, j) => o.map((v, c) => v + s[c] * i * w / 2 + n[c] * j * d / 2); for (const [i, j, i2, j2, h] of [[-1, 1, 1, 1, n], [-1, -1, 1, -1, n.map((v) => -v)], [1, -1, 1, 1, s], [-1, -1, -1, 1, s.map((v) => -v)]]) k.quad(mat, p(a, i, j), p(b, i, j), p(b, i2, j2), p(a, i2, j2), h); };
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  const boss = (mat, x, y, z, ...rest) => k.within({ x, z, r: Math.PI }, () => k.boss(mat, 0, y, 0, ...rest));
  // Points of the deck, with the sideways direction at each station.
  const st = LINE.map(([x, z, y], i) => { const a = LINE[Math.max(0, i - 1)], b = LINE[Math.min(LINE.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return { x, z, y, nx: -(b[1] - a[1]) / l, nz: (b[0] - a[0]) / l }; });
  const off = (s, o, dy) => [s.x + s.nx * o, s.y + dy, s.z + s.nz * o];
  const ribbon = (mat, o0, o1, dy, up = 1) => { for (let i = 1; i < st.length; i++) k.quad(mat, off(st[i - 1], o0, dy), off(st[i], o0, dy), off(st[i], o1, dy), off(st[i - 1], o1, dy), [0, up, 0]); };
  const fascia = (mat, o, y0, y1) => { for (let i = 1; i < st.length; i++) k.quad(mat, off(st[i - 1], o, y0), off(st[i], o, y0), off(st[i], o, y1), off(st[i - 1], o, y1), [st[i].nx * Math.sign(o), 0, st[i].nz * Math.sign(o)]); };
  const arch = (u) => FOOT + (CROWN - FOOT) * (1 - (u / HALF) ** 2), depth = (u) => { const t = Math.abs(u) / HALF; return t > .8 ? 4.1 - (t - .8) / .2 * 2.9 : 2 + 2.1 * (t / .8) ** 1.6; };

  k.within({ x: .4, z: -.1, r: -41.6 * Math.PI / 180 }, () => {
    // ---- Deck: ballast trough, two tracks, lattice edge girders with a cast railing.
    ribbon('deck', -W, W, 0); ribbon('dark', -W, W, near ? -1.5 : -1.6, -1);
    for (const e of [-1, 1]) { fascia('iron', e * W, -1.6, .3); fascia('iron', e * (W - .28), 0, .3); if (near) { ribbon('rail', e * (W - .28), e * W, .3); } }
    if (near) {
      for (const c of [-1.75, 1.75]) for (const g of [-.72, .72]) { ribbon('rail', c + g - .07, c + g + .07, .16); }
      const step = 2.1; for (let i = 1; i < st.length; i++) { const a = st[i - 1], b = st[i], L = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(1, Math.round(L / step)); for (let j = 0; j < n; j++) { const at = (t, o, dy) => { const A = off(a, o, dy), B = off(b, o, dy); return A.map((v, c) => v + (B[c] - v) * t); }; const t0 = j / n, t1 = (j + 1) / n;
        for (const e of [-1, 1]) { const o = e * (W - .14); bar('rail', at(t0, o, .3), at(t0, o, 1.4), .16, .16); bar('iron', at(t0, o, .45), at(t1, o, 1.2), .09, .13); bar('iron', at(t0, o, 1.2), at(t1, o, .45), .09, .13); const p = e * (W + .16); bar('rail', at(t0, p, -1.45), at(t0, p, .25), .14, .22); bar('rail', at(t0, p, j % 2 ? -1.4 : .2), at(t1, p, j % 2 ? .2 : -1.4), .1, .16); }
        if (j % 2 === 0) bar('dark', at(t0, -W + .3, -1.75), at(t0, W - .3, -1.75), .3, .5); } }
    }
    for (const e of [-1, 1]) for (let i = 1; i < st.length; i++) { bar('rail', off(st[i - 1], e * (W - .14), 1.45), off(st[i], e * (W - .14), 1.45), .24, .16); if (near) for (const y of [-1.55, .28]) bar('rail', off(st[i - 1], e * (W + .16), y), off(st[i], e * (W + .16), y), .36, .16); }
    for (const [s, h] of [[st[0], -1], [st[st.length - 1], 1]]) k.quad('iron', off(s, -W, -1.6), off(s, W, -1.6), off(s, W, 0), off(s, -W, 0), [h, 0, 0]);

    // Edge girders under the deck, which carry the cross beams from end to end.
    for (const e of [-1, 1]) for (let i = 1; i < st.length; i++) bar('dark', off(st[i - 1], e * (W - .35), -1.78), off(st[i], e * (W - .35), -1.78), .34, .56);
    // Far: a coarse lattice keeps the railing open against the sky.
    if (!near) for (let i = 1; i < st.length; i++) { const a = st[i - 1], b = st[i], n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.z - a.z) / 4.4)); for (let j = 0; j < n; j++) for (const e of [-1, 1]) { const at = (t, dy) => { const A = off(a, e * (W - .14), dy), B = off(b, e * (W - .14), dy); return A.map((v, c) => v + (B[c] - v) * t); }; bar('iron', at(j / n, .25), at((j + 1) / n, 1.4), .24, .3); bar('iron', at(j / n, 1.4), at((j + 1) / n, .25), .24, .3); } }

    // ---- The two lattice arches of 1904: 140 m between the hinges, carried through the deck to the pier feet.
    const n = near ? 32 : 16, us = Array.from({ length: n + 1 }, (_, i) => -HALF + 2 * HALF * i / n), up = (u, z) => [u, arch(u), z], lo = (u, z) => [u, arch(u) - depth(u), z].map((v, c) => c === 1 ? Math.max(v, -.6) : v);
    for (const e of [-1, 1]) {
      const z = .1 + e * (W + .75);
      for (let i = 1; i <= n; i++) {
        const a = us[i - 1], b = us[i]; bar('iron', up(a, z), up(b, z), near ? .75 : .9, near ? .42 : .8); bar('iron', lo(a, z), lo(b, z), near ? .75 : .9, near ? .42 : .8);
        if (near) { bar('rail', up(a, z), lo(b, z), .26, .24); bar('rail', lo(a, z), up(b, z), .26, .24); } else bar('iron', i % 2 ? up(a, z) : lo(a, z), i % 2 ? lo(b, z) : up(b, z), .4, .5);
      }
      for (let i = 1; i < n; i++) if (near || i % 2 === 0) bar('iron', up(us[i], z), lo(us[i], z), .36, .34);
      // Hangers at every second node, from the lower chord to the deck girder.
      for (let i = 2; i < n; i += near ? 2 : 1) { const u = us[i], y = lo(u, z)[1]; if (y > 8.3) { bar('iron', [u, y, z], [u, 5.1, z], near ? .34 : .45, near ? .34 : .45); if (near) for (const s of [-.5, .5]) bar('rail', [u + s, y + .1, z], [u + s * .4, 8.4, z], .1, .12); } if (e > 0 && y > 8.3) k.block('dark', [u, 5.05, .1], [.45, .6, 2 * W + 2.1], {}); }
      for (const s of [-1, 1]) { k.block('stone', [s * 70.4, .1, z], [2.4, 2.6, 2.2], { skip: 'b' }); }
    }
    // Wind bracing between the arches, high enough for the trains to pass under it.
    const zz = [.1 - W - .75, .1 + W + .75], top = us.filter((u, i) => (near ? i % 2 === 0 : true) && lo(u, 0)[1] > 11.8);
    top.forEach((u, i) => { bar('iron', up(u, zz[0]), up(u, zz[1]), .34, .34); if (near) bar('iron', lo(u, zz[0]), lo(u, zz[1]), .3, .3); if (i) { const p = top[i - 1]; bar('rail', up(p, zz[0]), up(u, zz[1]), near ? .2 : .35, .2); if (near) bar('rail', up(p, zz[1]), up(u, zz[0]), .2, .2); } });

    // ---- Four stone pylons beside the deck, with cornice, attic and garland; tablets stay blank.
    for (const s of [-1, 1]) for (const e of [-1, 1]) k.within({ x: s * 76.4, z: .5 + e * 7.75 }, () => {
      box('stone', -5.2, 5.2, -2.75, 2.75, -2.6, 2.2); if (near) box('trim', -5.35, 5.35, -2.9, 2.9, 2.2, 2.7, ''); box('stone', -4.5, 4.5, -2.35, 2.35, near ? 2.7 : 2.2, 7.6, 'b');
      box('trim', -4.9, 4.9, -2.75, 2.75, 7.6, 8.3, ''); box('stone', -3.9, 3.9, -2, 2, 8.3, 10, 'b'); box('trim', -4.2, 4.2, -2.3, 2.3, 10, 10.4, '');
      k.within({ x: 0 }, () => { const q = (t, z) => [Math.cos(t) * 2.4, 10.4 + Math.sin(t) * 1.1, z], m = near ? 8 : 4, arc = (z) => Array.from({ length: m + 1 }, (_, i) => q(i / m * Math.PI, z)); for (const f of [-1, 1]) k.poly('stone', arc(f * 1.4), [0, 0, f]); for (let i = 0; i < m; i++) k.quad('stone', q(i / m * Math.PI, -1.4), q((i + 1) / m * Math.PI, -1.4), q((i + 1) / m * Math.PI, 1.4), q(i / m * Math.PI, 1.4), [Math.cos((i + .5) / m * Math.PI), Math.sin((i + .5) / m * Math.PI), 0]); });
      // Carved crest: scrolls stepping up to a mural crown.
      for (const o of [-1, 1]) { box('trim', o < 0 ? -3.9 : 2.3, o < 0 ? -2.3 : 3.9, -1.5, 1.5, 10.4, 10.9, 'b'); box('trim', o < 0 ? -3.1 : 1.9, o < 0 ? -1.9 : 3.1, -1.3, 1.3, 10.9, 11.3, 'b'); } box('trim', -1.25, 1.25, -1.05, 1.05, 11.3, 12.3, 'b'); for (const o of [-.95, 0, .95]) box('trim', o - .28, o + .28, -1.05, 1.05, 12.3, 12.75, 'b');
      if (near) for (const f of [-1, 1]) k.within({ r: f > 0 ? 0 : Math.PI }, () => { box('trim', -1.7, 1.7, 2.35, 2.5, 3.4, 5.9, 'n'); for (let i = 0; i < 13; i++) { const t = i / 12; boss('trim', -2.7 + t * 5.4, 7.2 - Math.sin(t * Math.PI) * .8, 2.35, .3, .24, .2, .5, 7); } for (const x of [-3.7, 3.7]) box('trim', x - .45, x + .45, 2.35, 2.6, 2.7, 7.6, 'nbt'); boss('trim', 0, 9.2, 2, 1.1, .62, .3, .6, 12); for (const x of [-2.1, 2.1]) boss('trim', x, 9, 2, .8, .32, .2, .5, 8); boss('trim', 0, 10.95, 1.4, 1.2, .42, .2, .5, 10); });
    });
    // Deck supports on land: paired iron columns with stone feet, and a stone abutment where the line meets the station bank.
    const bent = (x, z, r, y) => k.within({ x, z, r }, () => { for (const o of [-2.9, 2.9]) { k.block('stone', [0, -.7, o], [1.7, 3, 1.7], { skip: 'b' }); k.lathe('iron', 0, o, [[.55, .8], [.42, 1.3], [.36, y - 2.6], [.62, y - 1.95]], near ? 8 : 5); } k.block('iron', [0, y - 1.95, 0], [.9, .7, 7.6], {}); });
    bent(-152, -2.1, 0, 8.2); bent(-127, -.8, 0, 7.75); bent(-102, .1, 0, 7.25); bent(103.6, -8.7, -.5, 5.8); bent(119.8, -20.2, -.76, 5);
    k.within({ x: 134.9, z: -39.9, r: -1.03 }, () => { box('stone', -1.4, 3, -4.9, 4.9, -2.6, 3.9, 'b'); for (const e of [-1, 1]) box('trim', -1.6, 3.2, Math.min(e * 4.1, e * 5.1), Math.max(e * 4.1, e * 5.1), 3.9, 5.1, 'b'); });
  });
  return k.finish();
}
