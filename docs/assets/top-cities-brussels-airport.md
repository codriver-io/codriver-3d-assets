# Brussels Airport (Zaventem)

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Zaventem, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

The Brussels Airport departures terminal at Zaventem: a glass front with an older stone wing beside it, 200 m together, over an elevated drop-off deck on round columns, a long projecting canopy hung with repeated white inclined struts from dark brackets, white entrance pods, a glazed ridge roof behind and the octagonal stone-and-blue-glass pavilion at the north end.

- [Brussels Airport (Wikipedia)](https://en.wikipedia.org/wiki/Brussels_Airport)
- [OSM mapped outline (way 234282757)](https://www.openstreetmap.org/way/234282757)
- [OSM mapped outline (way 1060215815)](https://www.openstreetmap.org/way/1060215815)
- [OSM mapped outline (way 1024851708)](https://www.openstreetmap.org/way/1024851708)
- [OSM mapped outline (way 1066580012)](https://www.openstreetmap.org/way/1066580012)
- [Digitaal Hoogtemodel Vlaanderen II (1 m surface and terrain models) and orthophotos, Digitaal Vlaanderen, model licence for free reuse (Modellicentie voor gratis hergebruik): heights and setting-out](https://www.vlaanderen.be/digitaal-vlaanderen/onze-diensten-en-platformen/digitaal-hoogtemodel-vlaanderen)
- [20180406 zaventem061.jpg — Jean Housen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20180406_zaventem061.jpg)
- [20180406 zaventem081.jpg — Jean Housen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20180406_zaventem081.jpg)
- [20180406 zaventem097.jpg — Jean Housen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20180406_zaventem097.jpg)
- [Zaventem333.JPG — Iijjccoo — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Zaventem333.JPG)
- [Brussels Airport.jpg — https://www.flickr.com/photos/-jvl- — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Brussels_Airport.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.483, 50.898]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main hall roof | 21 m above ground | DHMV II surface minus terrain |
| Rear spine block | 30 m | DHMV II |
| Octagonal pavilion | 31 m across, top 28.4 m | Mapped outline and DHMV II |
| Departures deck | 9.5 m above ground | DHMV II on the road in front |
| Departures front | about 200 m, facing west-south-west | Mapped outline and canopy way |
| Canopy | 9 to 13 m deep, about 14 to 16 m high | Mapped canopy way; height from photographs |
| Glazed ridge roof | 99 x 15 m | Mapped glass roof part and orthophoto |

Replaced provider outlines: 234282757, 1060215815, 1024851708, 1066580012. Piers A and B, the Connector, the car parks, the hotel and the offices keep their mapped outlines.

## Modelling choices and limits

Roofs are flat blocks set out from the measured heights inside the mapped outline; step walls carry ribbon windows. The deck is limited to the 13 m strip against the front (walkway and drop-off), so ground-level roads on the map are not covered. South of the glass hall the front is the older stone one with its long window band, from photos 1 and 4; the present canopy runs in front of both, as on the current orthophoto.

Lettering, logos, signs and advertising are left out, the sign on the stone wing included. The deck stops at the kerb, because the departures road itself is drawn by the map and a model deck would cover it and the car on it. The control tower (about a kilometre away), the piers and the connector are left to the map. Window rhythm on the side and back walls is schematic.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks brussels-airport`
- Focused test: `node --test src/peregrine/landmarks/top-cities/brussels-airport/brussels-airport.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids brussels-airport --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 24150 | 10 | 296576 |
| far | 4496 | 7 | 57116 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
