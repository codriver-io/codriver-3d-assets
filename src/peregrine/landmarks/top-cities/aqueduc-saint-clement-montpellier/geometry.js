import { masonry, circle, outward, offset } from './aqueduc-saint-clement-montpellier-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X runs east along the main 550 m alignment (s = 0 at its western bend), Z across it.
// y = 0 is the lowest street under the arches. The deck keeps one level from end to end.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { cap: 'stone' } }), { near } = k;
  const DECK = 23.1, LEDGE = 12.1, PITCH = 12.15, EAST = 500.4, BIG = 50, WEST = EAST - BIG * PITCH, BEND = 0;
  const lowZ = 2.05, upZ = 1.5, p3 = PITCH / 3;
  const axis = (deg, x, z, fn) => k.within({ x, z, r: deg * Math.PI / 180 }, fn);
  const storey = (x0, x1, y0, y1, z, list, side = 'soffit') => { for (const s of [0, 1]) k.within(s ? { x: x0 + x1, r: Math.PI } : {}, () => k.wall('stone', [x0, -z], [x1, -z], y0, y1, list.map((o) => ({ ...o, u: s ? x1 - o.x : o.x - x0 })), { depth: s ? 0 : 2 * z, side })); };
  const slab = (mat, a, b, y, h, z, skip = '') => k.block(mat, [(a + b) / 2, y + h / 2, 0], [b - a, h, 2 * z], { skip });

  /** A run of big bays with three small arches over each. `x0` is the western pier centre. */
  const run = (x0, n, west, east) => {
    const big = Array.from({ length: n }, (_, i) => ({ x: x0 + (i + .5) * PITCH, w: 8, y0: 0, y1: 10.4, arch: true, glass: null, steps: near ? 10 : 5 }));
    const small = Array.from({ length: 3 * n }, (_, i) => ({ x: x0 + (i + .5) * p3, w: 2.78, y0: LEDGE + .45, y1: 20.7, arch: true, glass: null, steps: near ? 6 : 3 }));
    storey(west, east, 0, LEDGE, lowZ, big); storey(west, east, LEDGE + .45, DECK - 1.35, upZ, small);
    slab('trim', west, east, LEDGE, .45, lowZ + .3, 'ew');
    top(west, east);
    if (near) for (let i = 0; i <= n; i++) for (const s of [-1, 1]) { const x = x0 + i * PITCH; if (x < west + 2 || x > east - 2) continue; k.block('trim', [x, 3.1, s * (lowZ + .3)], [4.15, 6.2, .6], { skip: s < 0 ? 's' : 'n' }); }
    if (near) for (const o of big) for (const s of [0, 1]) k.within(s ? { x: 2 * o.x, r: Math.PI } : {}, () => k.archivolt('trim', [o.x - 5, -lowZ], [o.x + 5, -lowZ], 5, 6.4, 4, .75, .14, { steps: 10 }));
  };
  const top = (a, b) => { slab('trim', a, b, DECK - 1.35, .4, upZ + .35, 'ew'); slab('stone', a, b, DECK - .95, .45, upZ + .05, 'ewb'); slab('cap', a, b, DECK - .5, .5, .85, 'ewb'); };

  k.within({ x: SPEC.bend[0], z: SPEC.bend[1] }, () => {
    axis(SPEC.eastDeg, 0, 0, () => {
      const first = Math.ceil((BEND - WEST) / PITCH); // bays east of the bend
      run(WEST + first * PITCH, BIG - first, BEND, EAST);
      // The bridge of 1765 over the first terrace of the Peyrou: three wide arches under one entablature.
      const X0 = EAST, X1 = 547.5, w = (X1 - X0 - 3) / 3;
      storey(X0, X1, 0, DECK - 1.6, 2, [0, 1, 2].map((i) => ({ x: X0 + 2 + (i + .5) * w, w: w - 2.4, y0: 0, y1: 19.9, arch: true, glass: null, steps: near ? 14 : 7 })));
      k.quad('stone', [X0, 0, -2], [X0, 0, 2], [X0, DECK - 1.6, 2], [X0, DECK - 1.6, -2], [-1, 0, 0]);
      slab('trim', X0 - .3, X1, DECK - 1.6, .6, 2.45, 'e'); slab('cap', X0, X1, DECK - 1, .3, 2.1, 'eb'); for (const s of [-1, 1]) k.block('trim', [(X0 + X1) / 2, DECK - .15, s * 1.8], [X1 - X0, 1.1, .45], { skip: 'eb' });
      if (near) for (const s of [0, 1]) for (let i = 0; i < 3; i++) k.within(s ? { x: 2 * (X0 + 2 + (i + .5) * w), r: Math.PI } : {}, () => { const x = X0 + 2 + (i + .5) * w; k.archivolt('trim', [x - 9, -2], [x + 9, -2], 9, 19.9 - (w - 2.4) / 2, (w - 2.4) / 2, .8, .16, { steps: 14 }); });
      tower(X1);
    });
    axis(SPEC.westDeg, 0, 0, () => {
      // West of the bend X runs negative. Nine more bays, 24 small arches on a continuous wall, then a raked end into the hill.
      const n = 9, x1 = -.4, x0 = x1 - n * PITCH; run(x0, n, x0 - 2, BEND);
      const w1 = x0 - 2, w0 = w1 - 24 * p3 - 1, small = Array.from({ length: 24 }, (_, i) => ({ x: w1 - (i + .5) * p3, w: 2.78, y0: LEDGE + .55 + i * .16, y1: 20.7, arch: true, glass: null, steps: near ? 6 : 3 }));
      storey(w0, w1, 0, LEDGE, lowZ, []); slab('trim', w0, w1, LEDGE, .45, lowZ + .3, 'e');
      for (let x = w1 - 3 * p3; x > w0; x -= PITCH) for (const s of [-1, 1]) k.block('stone', [x, LEDGE / 2, s * (lowZ + .3)], [2.4, LEDGE, .6], { skip: s < 0 ? 'sbt' : 'nbt' }); // pier strips keep the beat of the arches
      storey(w0, w1, LEDGE + .45, DECK - 1.35, upZ, small); top(w0, w1);
      // Raked end: the conduit goes underground into the hill here.
      const rake = [[w0, 0], [w0, DECK], [w0 - 2.5, DECK], [w0 - 25, 0]]; for (const s of [-1, 1]) k.poly('stone', rake.map(([x, y]) => [x, y, s * lowZ]), [0, 0, s]);
      k.quad('trim', [w0 - 2.5, DECK, -lowZ], [w0 - 2.5, DECK, lowZ], [w0 - 25, 0, lowZ], [w0 - 25, 0, -lowZ], [-1, 1, 0]); k.quad('trim', [w0, DECK, -lowZ], [w0, DECK, lowZ], [w0 - 2.5, DECK, lowZ], [w0 - 2.5, DECK, -lowZ], [0, 1, 0]); k.quad('stone', [w0, LEDGE, -lowZ], [w0, LEDGE, lowZ], [w0, DECK, lowZ], [w0, DECK, -lowZ], [1, 0, 0]);
    });
    // The pier in the elbow, slightly stouter, takes the ends of both alignments.
    const elbow = (z, y0, y1) => k.prism('stone', outward([[-1.3, -z], [1.3, -z], [1.7, z], [-.6, z]]), y0, y1, { cap: near ? 'trim' : 'stone' });
    elbow(2.7, 0, LEDGE + .6); elbow(2.05, LEDGE + .6, DECK + .15);
  });

  /** Château d'eau: six-sided pavilion on a rockwork base inside a crescent of stairs. */
  function tower(x) {
    const GROUND = 13, FLOOR = 23, BASE = 25.2, EAVE = 36.1, [cx, cz] = SPEC.tower;
    // Crescent of stairs: a half ring whose ends step down to the upper terrace.
    k.within({ x: cx + 8.6, z: cz + .8 }, () => {
      const n = near ? 20 : 10, at = (i, rx, rz) => { const t = Math.PI * (.5 + i / n); return [rx * Math.cos(t), rz * Math.sin(t)]; };
      const level = (e) => { const f = Math.min(e, n - e) / n; return FLOOR - Math.max(0, (.26 - f) / .26) * 3.6; };
      for (let i = 0; i < n; i++) {
        const h = level(i), g = level(i + 1), a = at(i, 21.6, 23), c = at(i + 1, 21.6, 23), d = at(i + 1, 12, 14), e = at(i, 12, 14), a1 = at(i, 21, 22.4), c1 = at(i + 1, 21, 22.4), m = [a[0] + c[0], 0, a[1] + c[1]], inw = [-m[0], 0, -m[2]], v = ([px, pz], y) => [px, y, pz];
        { const w = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('stone', a, c, 0, GROUND, [{ u: w / 2, w: w * .62, y0: 1.2, y1: GROUND - 1.6, arch: true, depth: .7, glass: 'rock', side: 'trim', keepDepth: true, steps: near ? 8 : 4 }]); } k.quad('stone', v(a, GROUND + .5), v(c, GROUND + .5), v(c, g + 1), v(a, h + 1), m);
        const ao = at(i, 22, 23.4), co = at(i + 1, 22, 23.4); k.quad('trim', v(ao, GROUND), v(co, GROUND), v(co, GROUND + .5), v(ao, GROUND + .5), m); k.quad('trim', v(a, GROUND + .5), v(c, GROUND + .5), v(co, GROUND + .5), v(ao, GROUND + .5), [0, 1, 0]); if (near) k.quad('trim', v(a, GROUND), v(c, GROUND), v(co, GROUND), v(ao, GROUND), [0, -1, 0]); k.quad('trim', v(a, h + 1), v(c, g + 1), v(c1, g + 1), v(a1, h + 1), [0, 1, 0]); k.quad('trim', v(a1, h), v(c1, g), v(c1, g + 1), v(a1, h + 1), inw);
        k.quad('stone', v(e, 0), v(d, 0), v(d, g), v(e, h), inw); k.quad('paving', v(a1, h), v(c1, g), v(d, g), v(e, h), [0, 1, 0]);
        for (const [j, p, q, p1] of [[i - 1, a, e, a1], [i + 1, c, d, c1]]) { if (j >= 0 && j < n) continue; const s2 = j < i ? -1 : 1, y = j < i ? h : g, tan = [-(p[1]) * s2, 0, p[0] * s2]; k.quad('stone', v(p, 0), v(p1, 0), v(p1, y + 1), v(p, y + 1), tan); const w = Math.hypot(q[0] - p1[0], q[1] - p1[1]), swap = (q[1] - p1[1]) * tan[0] - (q[0] - p1[0]) * tan[2] < 0; k.wall('stone', swap ? q : p1, swap ? p1 : q, 0, y, [.28, .72].map((f) => ({ u: w * f, w: w * .32, y0: 1.2, y1: GROUND + 1.4, arch: true, depth: .7, glass: 'rock', side: 'trim', keepDepth: true, steps: near ? 8 : 4 }))); }
      }
    });
    k.within({ x: cx, z: cz }, () => {
      // Rockwork base of the pavilion, standing in the basin.
      const drum = outward(circle(11.4, 10, .9, 0, .15)); k.walls('stone', drum, 0, 16.4, (i, len) => [{ u: len / 2, w: 3.6, y0: 1.4, y1: 14.2, arch: true, depth: .8, glass: 'rock', side: 'trim', keepDepth: true, steps: near ? 8 : 4 }]);
      k.band('trim', drum, 16.4, 17.2, .45, { lid: true }); k.loft('rock', circle(11.6, 10, .9, 0, .15), 17.2, circle(10.2, 10, .6, 0, .1), FLOOR - 1.2); k.flat('rock', outward(circle(10.2, 10, .6, 0, .1)), FLOOR - 1.2);
      // Hexagon with three wide faces between canted corners, straight from the mapped outline.
      const hex = outward(SPEC.hex.map(([a, c]) => [a, c]));
      k.prism('trim', offset(hex, .55), FLOOR - 1.2, BASE);
      const L = hex.map((p, i) => { const q = hex[(i + 1) % hex.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); });
      const body = offset(hex, -.8);
      const door = (len) => (len > 4 ? [{ u: len / 2, w: 3.3, y0: BASE, y1: BASE + 7.1, arch: true, depth: .8, glass: null, side: 'trim', steps: near ? 10 : 5 }] : []);
      k.walls('stone', body, BASE, EAVE - 2.1, (i, len) => door(len));
      // Inner face of the same open arches: the sky shows right through.
      const room = offset(outward(body), -.8); room.forEach((p, i) => { const q = room[(i + 1) % room.length], len = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('inner', q, p, BASE, EAVE - 2.1, L[i] > 5 ? door(5).map((o) => ({ ...o, u: len / 2, depth: 0 })) : []); });
      if (near) body.forEach((p, i) => { const q = body[(i + 1) % body.length]; if (L[i] > 5) k.archivolt('trim', p, q, Math.hypot(q[0] - p[0], q[1] - p[1]) / 2, BASE + 5.45, 1.65, .4, .15, { steps: 10 }); });
      // Corinthian columns, in pairs at the ends of the three wide faces.
      hex.forEach((p, i) => { const q = hex[(i + 1) % hex.length]; if (L[i] < 7) return; for (const t of [.9, 2, L[i] - 2, L[i] - .9]) { if (!near && (t === 2 || t === L[i] - 2)) continue; const f = t / L[i], nx = (q[1] - p[1]) / L[i], nz = -(q[0] - p[0]) / L[i]; k.column('trim', p[0] + (q[0] - p[0]) * f - nx * .25, p[1] + (q[1] - p[1]) * f - nz * .25, .55, BASE, EAVE - 2.1, { seg: 8, keep: true, cap: 1 }); } });
      k.prism('trim', offset(hex, .25), EAVE - 2.1, EAVE - .9, { bottom: true });
      k.prism('trim', offset(hex, .95), EAVE - .9, EAVE - .35, { bottom: true }); k.prism('stone', offset(hex, .1), EAVE - .35, EAVE + .5, { top: false });
      const lid = offset(hex, .1), c = lid.reduce((s, p) => [s[0] + p[0] / lid.length, s[1] + p[1] / lid.length], [0, 0]); k.spire('lead', lid, EAVE + .5, EAVE + 1.7, c);
    });
  }
  return k.finish();
}
