// Château de Saint-Germain-en-Laye, Saint-Germain-en-Laye. Dimensions and their evidence: docs/3d-top-cities-chateau-de-saint-germain-en-laye.md
export const SPEC = {
  "id": "chateau-de-saint-germain-en-laye",
  "name": "Château de Saint-Germain-en-Laye",
  "kind": "building",
  "ready": true,
  "origin": [
    2.0961,
    48.898
  ],
  "height": 39,
  "padM": 70,
  "frontageBearing": 278,
  "terrainPad": {"rings":[[[2.0956013,48.8974709],[2.095837,48.8974913],[2.0961342,48.8975388],[2.0962982,48.8976134],[2.0963904,48.8976405],[2.0964314,48.8976676],[2.0965236,48.8976948],[2.0965646,48.8977219],[2.0966569,48.897749],[2.0966978,48.8977762],[2.0968618,48.8978304],[2.0969028,48.8978576],[2.0968823,48.8983256],[2.0968413,48.8983391],[2.0966773,48.8983052],[2.0966056,48.8982984],[2.0965236,48.8982645],[2.0963801,48.8982374],[2.0962572,48.8982374],[2.0962367,48.8982238],[2.0961957,48.8982238],[2.0961752,48.8982035],[2.0961137,48.8981831],[2.095796,48.8981289],[2.0957345,48.8981085],[2.0955398,48.8981085],[2.0954885,48.8980882],[2.0954373,48.8979932],[2.0953348,48.8975116],[2.095386,48.8974913]]],"refs":[[2.09533,48.897882],[2.095368,48.89806]],"datum":"median","featherM":20}
};
export const PALETTES = {
  "light": {
    "stone": "#c8b796",
    "trim": "#d8caab",
    "brick": "#a4523c",
    "lead": "#7f8b90",
    "zinc": "#a9b4b8",
    "slate": "#555d64",
    "door": "#8f3d35",
    "glass": "#4a555b",
    "void": "#38322b",
    "white": "#e6e0cf"
  },
  "dark": {
    "stone": "#706553",
    "trim": "#796f5e",
    "brick": "#5c2d21",
    "lead": "#474c4f",
    "zinc": "#5f6365",
    "slate": "#303337",
    "door": "#50221d",
    "glass": "#b98f56",
    "void": "#6f5232",
    "white": "#817b72"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the street and parterre level, about 4 m above the bottom of the dry moat; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The royal château where Louis XIV was born, now the National Archaeology Museum: five unequal ranges round a pentagonal court, a plain lower storey carrying a corbelled wall-walk, two storeys of brick-dressed arched windows between buttresses, terrace roofs lined with balusters and vases, tall brick chimneys, round corner turrets, the old keep with its clock lantern and the Gothic Sainte-Chapelle. The dry moat is left out, so the walls start at street level. Salamander medallions, statues, iron tie rods and the gate’s carved arms are reduced to plain bosses. Cityscape: verified. Full 3D world: verified."
};
