// Road fitting for bridges authored before they were fitted: their geometry is set out on a
// straight (or given) axis over the low quay or the bank, and here the carriageway is brought to
// the level of the streets it joins. Following the accepted flush bridges (Pont Royal, Pont de
// l'Alma): y = 0 is the street at both ends, the deck starts DECK_M above it, and everything else
// hangs below. Flat Cityscape ground writes no depth, so what is under the ground is dropped there,
// per pixel, and shown in Full 3D world, where the land writes depth and the deck rides from one
// bank's ground to the other's.
import { createBridgeProfile } from './bridge-profile.js';
import { lngToMercX, latToMercY, mercXToLng, mercYToLat, mercStretch } from '../facade/geo.js';

/** The deck stands this much over the street at both ends, clear of the ordinary road's ribbon. */
export const DECK_M = 0.10;
const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

/** [lng, lat] of a point of the model (x east, z south, metres from the origin). */
export function modelLngLat(spec, x, z) {
  const k = mercStretch(spec.origin[1]);
  return [mercXToLng(lngToMercX(spec.origin[0]) + x * k), mercYToLat(latToMercY(spec.origin[1]) - z * k)];
}

/** Model point of a set-out frame: u along the axis, v to its right (as the kits' `within` turns it). */
export const axisFrame = ({ x, z, deg }) => {
  const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180);
  return (u, v = 0) => ({ x: x + u * c - v * s, z: z + u * s + v * c });
};

/**
 * The profile of a street bridge.
 *   line      the axis of the carriageway in model metres, [{ x, z }, ...], from one street to the other
 *   half      half the structure's width (ownership of the map's roads, pins on the parapet)
 *   road      [[left, right], ...] carriageway edges either side of the axis; `roadAt(s)` where they vary
 *   authored  (s) => the road height the geometry was drawn with
 *   top       (s, length) => the road's height over the line joining both street ends; absent, the
 *             authored road less the line between its two end heights (its own hump)
 *   rampM     a tall bridge: what the streets' own heights add dies out over this length; absent, it
 *             runs straight from one end to the other
 *   controls  extra stations where the deck takes the ground in Full 3D world (an island)
 *   fixedApproaches [start, end]  an end's height over the street where it is known (bridge-surface.js)
 *   footY     authored height at or below which a vertex is a foot, sunk `sinkM` more
 */
export function streetBridge(spec, palettes, { line, half, road, roadAt, railGap = 0, authored, top, rampM = 0, controls = [], footY = -Infinity, sinkM = 0, ...extra }) {
  const BASE = createBridgeProfile({
    ...spec, width: 2 * half, roadEdges: road, ...(roadAt ? { roadEdgesAt: roadAt } : {}), railGap, palette: palettes.light,
    centerline: line.map((p) => modelLngLat(spec, p.x, p.z)),
    terrainPolicy: 'bank-fit', clipStandardEnds: true, lateralBankFit: { blendM: 16 },
    groundControls: ({ length }) => [0, ...controls, length].map((s) => ({ s, sampleS: s })),
    profile: ({ length }) => [[0, 'start'], [length, 'end']],
  });
  const L = BASE.BRIDGE_LENGTH, clamp = (s) => Math.max(0, Math.min(L, s));
  const a0 = authored(0), a1 = authored(L);
  const rise = top ? (s) => top(s, L) : (s) => DECK_M + authored(s) - a0 - (a1 - a0) * s / L;
  function deckHeight(station, ends = [0, 0]) {
    const s = clamp(station);
    return rise(s) + (rampM ? ends[0] * (1 - smooth(s / rampM)) + ends[1] * (1 - smooth((L - s) / rampM)) : ends[0] + (ends[1] - ends[0]) * s / L);
  }
  const bridgePoint = (s, d = 0, y = null) => BASE.bridgePoint(s, d, y ?? deckHeight(s));
  function bridgeRoadHeight(lng, lat, heading, ends, joins, sections) {
    if (BASE.bridgeRoadHeight(lng, lat, heading, ends, joins, sections) === null) return null;
    const q = BASE.bridgeLocal(lng, lat);
    return deckHeight(BASE.projectBridge(q.x, q.z).s, ends);
  }
  // Masonry and girders are rigid: a (possibly partial) live pavement never widens them.
  // joinDatum: where the lane details draw the road on a datum of their own (the straight bank-to-bank
  // line of a long chain), the deck's end takes it too, so the two roads meet (bridge-surface.js).
  const PROFILE = { ...BASE, joinDatum: true, ...extra, deckHeight, bridgePoint, bridgeRoadHeight, fittedLateral: (s, d) => d };
  /** What brings an authored height at (x, z) to the street's. */
  const streetShift = (x, z) => { const { s } = BASE.projectBridge(x, z); return deckHeight(s) - authored(s); };
  /** Bring a finished authoring model from its own heights to the street's (authoring only). */
  function toStreet(model) {
    model.traverse((mesh) => {
      if (!mesh.isMesh) return;
      const p = mesh.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i);
        p.setY(i, y + streetShift(p.getX(i), p.getZ(i)) - (y <= footY ? sinkM : 0));
      }
      p.needsUpdate = true; mesh.geometry.computeBoundingBox(); mesh.geometry.computeBoundingSphere();
    });
    return model;
  }
  return { PROFILE, toStreet, streetShift };
}
