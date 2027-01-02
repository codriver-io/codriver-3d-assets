# BMO Field

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toronto, Canada, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Toronto's soccer and football stadium at Exhibition Place, opened in 2007 and rebuilt in 2014 to 2016: red stands on three sides under canopies hung from white bowstring trusses, open towards the city at the north end.

Architect: Brisbin Brook Beynon Architects (2007) and Gensler (expansion of 2014 to 2016), both recent. The owner decides about rights before publication.

- [BMO Field (Wikipedia)](https://en.wikipedia.org/wiki/BMO_Field)
- [OSM mapped outline (way 971664909)](https://www.openstreetmap.org/way/971664909)
- [OSM mapped outline (way 971275701)](https://www.openstreetmap.org/way/971275701)
- [OSM mapped outline (way 971275703)](https://www.openstreetmap.org/way/971275703)
- [OSM mapped outline (way 971275702)](https://www.openstreetmap.org/way/971275702)
- [OSM mapped outline (way 971275707)](https://www.openstreetmap.org/way/971275707)
- [OSM mapped outline (way 971275700)](https://www.openstreetmap.org/way/971275700)
- [Natural Resources Canada HRDEM (1 m surface and terrain models) (Open Government Licence - Canada) and City of Toronto orthophotos (Open Government Licence - Toronto): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [BMO Field, Toronto, Ontario (29358641183).jpg — Ken Lund from Reno, Nevada, USA — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:BMO_Field%2C_Toronto%2C_Ontario_%2829358641183%29.jpg)
- [BMO Field, Toronto, Ontario (29901777851).jpg — Ken Lund from Reno, Nevada, USA — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:BMO_Field%2C_Toronto%2C_Ontario_%2829901777851%29.jpg)
- [Bmo Field 2016 East Stand.jpg — Abazz — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bmo_Field_2016_East_Stand.jpg)
- [BMO Field exterior, Toronto.JPG — Pjposullivan — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:BMO_Field_exterior%2C_Toronto.JPG)
- [BMO Field from Pan Am Park, Toronto.JPG — Pjposullivan — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:BMO_Field_from_Pan_Am_Park%2C_Toronto.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.41861, 43.63333]. Rigid local ground plane y=0 at the pitch; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| East and west canopies | 60 m and 46 m deep, 132 m long, 36.3 m high, outer edge 38.4 to 38.9 m | OSM parts; HRDEM 36 to 39 m |
| Bowstring trusses | 42.5 m at the ends, 47.3 m in the middle | HRDEM 43 to 47 m |
| South canopy and truss | 23.2 m and 32 m | HRDEM 23 m and 31.9 m at least |
| Screen | about 24 m | HRDEM 24 m |
| Pitch | 105 m by 68 m | standard size, checked on the orthophoto |

Replaced provider outlines: 971664909, 971275701, 971275703, 971275702, 971275707, 971275700, 971275699. 

## Modelling choices and limits

The seats are drawn as raked planes with aisles. Sponsor names and club badges are left out, on the screen too. The temporary stands of the 2026 World Cup are left out.

The backs of the stands are known from photographs of the west side only; the east side repeats them. Heights inside the stands are estimated from photograph 3.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks bmo-field`
- Focused test: `node --test src/peregrine/landmarks/top-cities/bmo-field/bmo-field.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids bmo-field --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6858 | 13 | 133052 |
| far | 1188 | 8 | 33892 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
