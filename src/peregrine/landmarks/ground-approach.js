/**
 * OpenStreetMap often tags only the span over the water as a bridge: the rest of
 * a long viaduct, or the ramp behind its abutment, is an ordinary road there, and
 * bridge-roads.js leaves ordinary ground-level roads alone (they may be a street
 * that passes below). `withGroundApproaches` names the stations where the mapped
 * road IS the model's own road, so its pavement and lane paint rise onto the deck.
 *
 * @param {object} profile  a bridge profile (createBridgeProfile)
 * @param {[number, number][]} ranges  stations [from, to] in metres, ends included
 * @param {number} [reach]  metres either side of the line, the model's half width unless a slip
 *   road runs beside the ramp at street level: then only as far as the model's own carriageways
 * @returns {object} the profile with `groundApproachAt(x, z)`
 */
export function withGroundApproaches(profile, ranges, reach = profile.halfWidth) {
  const length = profile.BRIDGE_LENGTH;
  // A range that stops a fraction of a metre short of the end would leave the whole last stretch of the
  // road on the ground (a lane triangle is claimed only with all three corners), and say nothing.
  for (const [from, to] of ranges) {
    if (!(from < to)) throw new Error(`ground approach [${from}, ${to}] is empty`);
    if ((from > 0 && from < 5) || (to < length && to > length - 5)) throw new Error(`ground approach [${from}, ${to}] stops just short of an end (0 or ${length})`);
  }
  return {
    ...profile,
    groundApproachAt(x, z) {
      const q = profile.projectBridge(x, z);
      if (!q || q.beyond || Math.abs(q.lateral) > reach) return null;
      return ranges.some(([from, to]) => q.s >= from && q.s <= to) ? { tx: q.tx, tz: q.tz, halfWidth: reach } : null;
    },
  };
}

/** A line beside the road given as [[station, lateral], …], straight between the points and level past them. */
export function edgeLine(points) {
  return (s) => {
    if (s <= points[0][0]) return points[0][1];
    for (let i = 1; i < points.length; i++) {
      const [a, p] = points[i - 1], [b, q] = points[i];
      if (s <= b) return p + (q - p) * (s - a) / (b - a);
    }
    return points.at(-1)[1];
  };
}

/**
 * A rigid bridge whose parapets were set out on the mapped lanes themselves, slip roads included: nothing is
 * remapped when the lane tiles arrive, and a car reads the deck anywhere on its carriageways.
 *
 * @param {object} profile  a bridge profile with its own deckHeight
 * @param {(s: number) => [number, number][]} spansAt  the carriageways at a station, left and right edge of each
 */
export function withRoadSpan(profile, spansAt) {
  return {
    ...profile,
    roadEdges: (s) => spansAt(s),
    fittedLateral: (_s, d) => d,
    bridgeRoadHeight(lng, lat, heading, approaches) {
      const p = profile.bridgeLocal(lng, lat), q = profile.projectBridge(p.x, p.z);
      if (!q || q.beyond) return null;
      if (!spansAt(q.s).some(([l, r]) => q.lateral >= l - .6 && q.lateral <= r + .6)) return null;
      if (Number.isFinite(heading)) { const h = heading * Math.PI / 180; if (Math.abs(Math.sin(h) * q.tx - Math.cos(h) * q.tz) < .8) return null; }
      return profile.deckHeight(q.s, approaches);
    },
  };
}
