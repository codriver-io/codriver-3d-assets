// Road bridges of the paris-monuments batch, drawn with the masonry kit (authoring only, like the kit).
// Frame of a bridge: X along the road, Z across, y = 0 on the low quays, `skew` = metres of X per metre of Z.
export function roadBridge(k, { x0, x1, sides: [zn, zs], road: [rn, rs], deck, water = -2.6, skew = 0, stone = 'stone', soffit = 'shade', rail }) {
  const { near } = k, Q = (x, y, z) => [x + skew * z, y, z], L = x1 - x0, N = near ? 28 : 8, xs = Array.from({ length: N + 1 }, (_, i) => x0 + L * i / N), foot = water - .35;
  const each = (fn) => { for (let i = 0; i < N; i++) fn(xs[i], xs[i + 1], i); };
  const strip = (mat, z, y, w, Y, hint) => each((a, b) => k.quad(mat, Q(a, deck(a) + y, z), Q(b, deck(b) + y, z), Q(b, deck(b) + Y, w), Q(a, deck(a) + Y, w), hint));
  /** Carriageway, raised pavements with kerbs. */
  function surface() {
    strip('asphalt', rn, 0, rs, 0, [0, 1, 0]);
    for (const [r, z, s] of [[rn, zn, -1], [rs, zs, 1]]) { strip('walk', r, .16, z, .16, [0, 1, 0]); strip('walk', r, 0, r, .16, [0, 0, -s]); }
  }
  /** Moulding and parapet along both edges. `solid`: stone wall; otherwise posts and bars. */
  function edges(o = {}) {
    const { cornice = .55, by = .4, h = 1.05, t = .4, mat = rail || stone, open = false, pitch = 2, trim = 'trim' } = o;
    for (const [z, s] of [[zn, -1], [zs, 1]]) {
      const out = z + s * by, y = .16; strip(trim, z, y, out, y, [0, 1, 0]); strip(trim, out, y - cornice, out, y, [0, 0, s]); strip(trim, z, y - cornice, out, y - cornice, [0, -1, 0]);
      const o1 = z - s * .02, i1 = z - s * t;
      if (!open) { strip(mat, o1, y, o1, y + h, [0, 0, s]); strip(mat, i1, y, i1, y + h, [0, 0, -s]); strip(trim, i1, y + h, o1, y + h, [0, 1, 0]); continue; }
      const bar = (lo, hi, w) => { const a = z - s * (t / 2 - w / 2), b = z - s * (t / 2 + w / 2); strip(mat, a, lo, a, hi, [0, 0, s]); strip(mat, b, lo, b, hi, [0, 0, -s]); strip(mat, a, hi, b, hi, [0, 1, 0]); };
      bar(y + h - .16, y + h, near ? .22 : .3); if (near) bar(y, y + .18, .26); const n = Math.round(L / (near ? pitch : pitch * 5)); for (let i = 0; i <= n; i++) { const x = x0 + L * i / n; post(mat, x, z - s * t / 2, near ? .13 : .35, deck(x) + y, deck(x) + y + h); if (near && o.bars && i < n) for (let j = 1; j < o.bars; j++) { const q = x + L / n * j / o.bars; post(mat, q, z - s * t / 2, .06, deck(q) + y, deck(q) + y + h - .1); } }
    }
  }
  const post = (mat, x, z, w, y0, y1, opt = { skip: 'bt' }) => { const [X, , Z] = Q(x, 0, z); k.block(mat, [X, (y0 + y1) / 2, Z], [w, y1 - y0, w], opt); };
  /** Points of an arch from a to b: half ellipse, or a flat segment. */
  const curve = (s, n) => Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * i / n, m = (s.a + s.b) / 2, h = (s.b - s.a) / 2; if (!s.flat) return [m - h * Math.cos(t), s.spring + (s.crown - s.spring) * Math.sin(t) ** (s.power || 1)]; const u = -1 + 2 * i / n; return [m + h * u, s.spring + (s.crown - s.spring) * (1 - u * u)]; });
  /** Masonry arch: faces up to the road, barrel underneath and a proud ring of voussoirs. */
  function vault(s) {
    const p = curve(s, near ? 20 : 8);
    for (let i = 1; i < p.length; i++) {
      const [a, b] = [p[i - 1], p[i]]; for (const [z, g] of [[zn, -1], [zs, 1]]) k.quad(stone, Q(a[0], a[1], z), Q(b[0], b[1], z), Q(b[0], deck(b[0]) + .1, z), Q(a[0], deck(a[0]) + .1, z), [0, 0, g]);
      k.quad(soffit, Q(a[0], a[1], zn), Q(b[0], b[1], zn), Q(b[0], b[1], zs), Q(a[0], a[1], zs), [(s.a + s.b) / 2 - (a[0] + b[0]) / 2, -4, 0]);
    }
    if (!near || !s.ring) return; const w = s.ring, by = s.proud || .22, v = p.map(([x, y], i) => { const [q, r] = [p[Math.max(0, i - 1)], p[Math.min(p.length - 1, i + 1)]], d = Math.hypot(r[0] - q[0], r[1] - q[1]); return [x - (r[1] - q[1]) / d * w, Math.min(y + (r[0] - q[0]) / d * w, deck(x) - .45)]; });
    for (let i = 1; i < p.length; i++) for (const [z, g] of [[zn, -1], [zs, 1]]) { const o = z + g * by, [a, b, c, d] = [p[i - 1], p[i], v[i], v[i - 1]]; k.quad(i % 2 ? 'ring' : 'trim', Q(...a, o), Q(...b, o), Q(...c, o), Q(...d, o), [0, 0, g]); k.quad('ring', Q(...d, z), Q(...c, z), Q(...c, o), Q(...d, o), [d[0] - a[0], d[1] - a[1], 0]); k.quad('ring', Q(...a, z), Q(...b, z), Q(...b, o), Q(...a, o), [a[0] - d[0], a[1] - d[1], 0]); }
  }
  /** Solid between two openings, from the river bed to the road; `lo`/`hi` = heights of the springs on both sides. */
  function pier(a, b, o = {}) {
    const lo = o.lo ?? 0, hi = o.hi ?? lo, base = o.foot ?? foot;
    for (const [z, g] of [[zn, -1], [zs, 1]]) k.quad(stone, Q(a, base, z), Q(b, base, z), Q(b, deck(b) + .1, z), Q(a, deck(a) + .1, z), [0, 0, g]);
    if (o.west !== false) k.quad(soffit, Q(a, base, zn), Q(a, base, zs), Q(a, lo, zs), Q(a, lo, zn), [-1, 0, 0]); if (o.east !== false) k.quad(soffit, Q(b, base, zn), Q(b, base, zs), Q(b, hi, zs), Q(b, hi, zn), [1, 0, 0]);
    const w = b - a, m = (a + b) / 2, top = o.top ?? lo + .6;
    if (o.nose) for (const [z, g] of [[zn, -1], [zs, 1]]) k.within({ x: Q(m, 0, z)[0], z, r: g < 0 ? 0 : Math.PI }, () => {
      const l = o.nose, n = o.round ? near ? 9 : 5 : 2, sh = skew * (g < 0 ? 1 : 1), ring = Array.from({ length: n + 1 }, (_, i) => { if (!o.round) return [[-w / 2, 0], [-sh * l, -l], [w / 2, 0]][i]; const t = Math.PI * i / n; return [-Math.cos(t) * w / 2 - sh * l * Math.sin(t), -Math.sin(t) * l]; }), cap = near && o.cap !== false ? ring.map(([x, q]) => [x * 1.08, q * 1.08]) : ring;
      for (let i = 0; i < n; i++) { const [p, q] = [ring[i], ring[i + 1]], h = [p[1] - q[1] ? (q[1] - p[1]) : 0, .01, -(q[0] - p[0])]; k.quad(stone, [p[0], base, p[1]], [q[0], base, q[1]], [q[0], top, q[1]], [p[0], top, p[1]], h);
        const [c, d] = [cap[i], cap[i + 1]]; if (cap !== ring) { k.quad('trim', [c[0], top, c[1]], [d[0], top, d[1]], [d[0], top + .3, d[1]], [c[0], top + .3, c[1]], h); k.poly('trim', [[p[0], top, p[1]], [q[0], top, q[1]], [d[0], top, d[1]], [c[0], top, c[1]]], [0, -1, 0]); }
        const y = cap !== ring ? top + .3 : top; k.poly(o.capMat || 'trim', [[c[0], y, c[1]], [d[0], y, d[1]], [0, y + (o.rise ?? 1.6), 0]], [h[0], 3, h[2]]); }
    });
  }
  /** Close the masonry at one end of the bridge. */
  const end = (x, s, y0 = 0) => k.quad(stone, Q(x, y0, zn), Q(x, y0, zs), Q(x, deck(x) + .1, zs), Q(x, deck(x) + .1, zn), [s, 0, 0]);
  /** Metal arch ribs with posts up to the deck; the outer ribs carry the face mouldings. */
  function ribs(s, { mat = 'iron', count = 5, w = .5, h = .9, posts = 12, girder = .7, ties = 7 } = {}) {
    const M = near ? 20 : 10, p = curve({ ...s, flat: true }, M), zz = near ? Array.from({ length: count }, (_, i) => zn + .35 + (zs - zn - .7) * i / (count - 1)) : [zn + .35, zs - .35];
    for (const z of zz) {
      const outer = z === zz[0] || z === zz.at(-1), W = (outer ? w : w * .7) / 2;
      for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / d * h / 2, ny = (b[0] - a[0]) / d * h / 2; for (const g of [-1, 1]) { k.quad(mat, Q(a[0] - nx, a[1] - ny, z + g * W), Q(b[0] - nx, b[1] - ny, z + g * W), Q(b[0] + nx, b[1] + ny, z + g * W), Q(a[0] + nx, a[1] + ny, z + g * W), [0, 0, g]); k.quad(mat, Q(a[0] + g * nx, a[1] + g * ny, z - W), Q(b[0] + g * nx, b[1] + g * ny, z - W), Q(b[0] + g * nx, b[1] + g * ny, z + W), Q(a[0] + g * nx, a[1] + g * ny, z + W), [g * nx, g * ny, 0]); } }
      const n = near ? posts : Math.round(posts / 3), X = Q(0, 0, z)[0]; for (let i = 0; i <= n; i++) { const x = s.a + .3 + (s.b - s.a - .6) * i / n, u = (2 * x - s.a - s.b) / (s.b - s.a), y = s.spring + (s.crown - s.spring) * (1 - u * u) + h * .4, t = deck(x) - girder - .1; if (t - y > .35) k.block(mat, [X + x, (y + t) / 2, z], [near ? .24 : .4, t - y, W * 1.5], { skip: 'bt' }); }
    }
    // Deck girders and plates between the masonry ends, and cross ties between the ribs.
    const G = near ? 12 : 4; for (let i = 0; i < G; i++) { const a = s.a + (s.b - s.a) * i / G, b = s.a + (s.b - s.a) * (i + 1) / G; for (const [z, g] of [[zn, -1], [zs, 1]]) k.quad(mat, Q(a, deck(a) - girder, z), Q(b, deck(b) - girder, z), Q(b, deck(b) - .35, z), Q(a, deck(a) - .35, z), [0, 0, g]); k.quad(soffit, Q(a, deck(a) - girder, zn), Q(b, deck(b) - girder, zn), Q(b, deck(b) - girder, zs), Q(a, deck(a) - girder, zs), [0, -1, 0]); }
    if (near) for (let i = 1; i < ties; i++) { const u = -1 + 2 * i / ties, x = (s.a + s.b) / 2 + (s.b - s.a) / 2 * u, y = s.spring + (s.crown - s.spring) * (1 - u * u); for (let j = 1; j < zz.length; j++) k.limb(mat, Q(x, y, zz[j - 1]), Q(x, y, zz[j]), .14, .14, 4); }
  }
  /** Street lamp on the parapet or the pavement. */
  function lamp(x, z, h, o = {}) { const [X, , Z] = Q(x, 0, z), y = deck(x) + (o.y ?? .16); k.lathe('lampIron', X, Z, near ? [[.22, y], [.16, y + .8], [.07, y + 1.1], [.06, y + h]] : [[.12, y], [.1, y + h]], near ? 6 : 3); k.lathe('lamp', X, Z, near ? [[.12, y + h], [.26, y + h + .5], [.2, y + h + .75], [0, y + h + .95]] : [[.25, y + h], [0, y + h + .9]], near ? 6 : 4); }
  return { Q, surface, edges, vault, pier, end, ribs, lamp, post, strip, curve };
}
