// Viaduc de Caronte, Martigues. Dimensions and their evidence: docs/3d-top-cities-viaduc-de-caronte.md
export const SPEC = {
  "id": "viaduc-de-caronte",
  "name": "Viaduc de Caronte",
  "kind": "bridge",
  "ready": true,
  "origin": [
    5.02514,
    43.40011
  ],
  "height": 33.9,
  "padM": 600,
  "nearM": 1500,
  "rangeM": 5000,
  "frontageBearing": 264,
  "centre": [
    -32.56,
    -284.86
  ],
  "axisDeg": 83.75,
  "footprintless": true,
  "terrainPad": {"rings":[[[5.0247633,43.4032403],[5.0247794,43.4031331],[5.0245582,43.4031155],[5.024542,43.4032227]],[[5.024836,43.4027581],[5.0248602,43.4025973],[5.0246389,43.4025797],[5.0246147,43.4027405]],[[5.0249167,43.4022223],[5.0249329,43.4021151],[5.0247116,43.4020975],[5.0246955,43.4022047]]],"refs":[[5.0247374,43.4026689],[5.0245899,43.4026571]],"datum":"median","featherM":3}
};
export const PALETTES = {
  "light": {
    "stone": "#d7d0c1",
    "trim": "#e1dbcd",
    "dark": "#4a463f",
    "steel": "#64747f",
    "swing": "#625f5b",
    "deck": "#9d958a",
    "rail": "#746558",
    "glass": "#5d6a70",
    "grass": "#8b8f63"
  },
  "dark": {
    "stone": "#60605c",
    "trim": "#686867",
    "dark": "#232221",
    "steel": "#2f3943",
    "swing": "#2e2f30",
    "deck": "#4a4949",
    "rail": "#37312f",
    "glass": "#cda25e",
    "grass": "#414634"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Railway viaduct over the canal de Caronte: a 114 m swing span of two steel trusses that rise over a round stone pier, between ten blue-grey lattice deck spans on tapered stone piers and two masonry abutments, 947 m from bank to bank. Rail only: no road surface, no signals, masts or trains. The swing span is shown closed. The model is one rigid level just above sea level; the banks of the abutments are short earth slopes. Cityscape: tested, pass with one weak point: the map's own railway deck shows under the viaduct. Full 3D world: tested, pass with one weak point: the map's own railway deck shows under the viaduct."
};
