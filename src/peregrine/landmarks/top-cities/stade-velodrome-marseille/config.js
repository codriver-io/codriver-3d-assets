// Stade Vélodrome, Marseille. Dimensions and their evidence: docs/3d-top-cities-stade-velodrome-marseille.md
export const SPEC = {
  "id": "stade-velodrome-marseille",
  "name": "Stade Vélodrome",
  "kind": "building",
  "ready": true,
  "origin": [
    5.3959,
    43.26984492
  ],
  "height": 63.5,
  "padM": 60,
  "nearM": 800,
  "rangeM": 3000,
  "frontageBearing": 158,
  "axisDeg": 67.5,
  "roof": [
    [
      44.5,
      122,
      62,
      61,
      59.5,
      57.5,
      56.5,
      55
    ],
    [
      47,
      123,
      61,
      59.5,
      56.5,
      53,
      51,
      49.5
    ],
    [
      49,
      124.5,
      59.5,
      57,
      51.5,
      47,
      44.5,
      41.5
    ],
    [
      52.5,
      126,
      57.5,
      53,
      46,
      40,
      36.5,
      32
    ],
    [
      56,
      127.5,
      54.5,
      48,
      41,
      33.5,
      28.5,
      25.5
    ],
    [
      59.5,
      128,
      51,
      44.5,
      38,
      32,
      28.5,
      25.5
    ],
    [
      62.5,
      128.5,
      47,
      43,
      38,
      34,
      31.5,
      29
    ],
    [
      64.5,
      128.5,
      44,
      41.5,
      39,
      37,
      35.5,
      33.5
    ],
    [
      65,
      129,
      42,
      41.5,
      40,
      38.5,
      37.5,
      36.5
    ],
    [
      65.5,
      129,
      41.5,
      41,
      40,
      39,
      38,
      36.5
    ],
    [
      65,
      129,
      42,
      41.5,
      40,
      38.5,
      37.5,
      36
    ],
    [
      64,
      129,
      44,
      41.5,
      39,
      37,
      35.5,
      33.5
    ],
    [
      63,
      129,
      47,
      42.5,
      38,
      34,
      31.5,
      29
    ],
    [
      60,
      129,
      51,
      44.5,
      38,
      32,
      28.5,
      26
    ],
    [
      56,
      128.5,
      54.5,
      48,
      41,
      33,
      28,
      25
    ],
    [
      52.5,
      127.5,
      57.5,
      53,
      45.5,
      39.5,
      35,
      30.5
    ],
    [
      49,
      125.5,
      59.5,
      56.5,
      52,
      47,
      44,
      41
    ],
    [
      46.5,
      123,
      61,
      59,
      56.5,
      53,
      51,
      49.5
    ],
    [
      45,
      121.5,
      62,
      61,
      59,
      57.5,
      56.5,
      55.5
    ],
    [
      43,
      121,
      63,
      62,
      61,
      59.5,
      59,
      58
    ],
    [
      42,
      120.5,
      63.5,
      62.5,
      61.5,
      60.5,
      60,
      59.5
    ],
    [
      42,
      120,
      63.5,
      63,
      61.5,
      60.5,
      60,
      60
    ],
    [
      42,
      120.5,
      63.5,
      62.5,
      61.5,
      60.5,
      60,
      60
    ],
    [
      43,
      121,
      63,
      62,
      61,
      60,
      59,
      58
    ]
  ]
};
export const PALETTES = {
  "light": {
    "membrane": "#f5f7f6",
    "membrane2": "#e6ebea",
    "skin": "#f0f2f1",
    "seam": "#cfd4d4",
    "steel": "#5f676b",
    "soffit": "#aab0b0",
    "louvre": "#3c4347",
    "fin": "#a9aeac",
    "blue": "#3f7fae",
    "concrete": "#b3afa6",
    "stair": "#c2beb4",
    "seat": "#d9dcda",
    "seatBlue": "#5b9fc9",
    "grass": "#5e8a4a",
    "grass2": "#699655",
    "track": "#7f8a72",
    "white": "#eceee9"
  },
  "dark": {
    "membrane": "#9ba5ad",
    "membrane2": "#8f99a1",
    "skin": "#87919a",
    "seam": "#78818a",
    "steel": "#343b41",
    "soffit": "#5d666c",
    "louvre": "#22282d",
    "fin": "#5a6268",
    "blue": "#4d9fd4",
    "concrete": "#5e5e5b",
    "stair": "#686762",
    "seat": "#7c848a",
    "seatBlue": "#3a7096",
    "grass": "#36532f",
    "grass2": "#3e5e36",
    "track": "#485042",
    "white": "#a9aeac"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Marseille’s stadium under its 2014 roof: a white pleated membrane that rises in two great crests east and west and dips between them, a white skin folding over the rim and lifting into arches above dark louvred stands, blue and white seats, and the pitch open to the sky. The lettering in the seats, screens and the shops in the podium are left out. The roof lattice is one layer of bars. The pitch lies about 2 m below the street in reality and is drawn at street level so that the ground does not cover it. The western forecourt stands about 5 m higher than the eastern one; the podium covers that difference. Cityscape: verified. Full 3D world: verified."
};
