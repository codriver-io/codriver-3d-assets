# Henri Coandă Airport terminal

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Otopeni, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Bucharest's main airport at Otopeni: the arrivals hall under ten white scallop-like shells, the stepped control tower, the blue departures building with its crossed braces, and the long pier under a waving silver roof.

Architect: Arrivals hall and first tower: Cezar Lazarescu (d. 1986), 1968-1970; later extensions 1994-2012, architects not found.

- [Bucharest Henri Coandă International Airport](https://en.wikipedia.org/wiki/Henri_Coand%C4%83_International_Airport)
- [OSM mapped outline (relation 16476195)](https://www.openstreetmap.org/relation/16476195)
- [20140703 Henri Coandă International Airport 03.jpg — Mark Ahsmann — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20140703_Henri_Coand%C4%83_International_Airport_03.jpg)
- [Aerial view - Henri Coanda Airport - Bucharest.jpg — Zeugma fr (talk) (Antoine FLEURY-GOBERT) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_view_-_Henri_Coanda_Airport_-_Bucharest.jpg)
- [Apusapus20mare.jpg — Ksn15 at English Wikipedia — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Apusapus20mare.jpg)
- [Bucarest Coanda OTP LROP Roumanie banner.jpg — File:20180412-150452-henri-coanda-airport-april-2018.jpg : R — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Bucarest_Coanda_OTP_LROP_Roumanie_banner.jpg)
- [CC0; comparison only](https://commons.wikimedia.org/wiki/File:CC0)
- [Bucharest - Henri Coandă new terminal (8260965719).jpg — Curimedia — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Bucharest_-_Henri_Coand%C4%83_new_terminal_(8260965719).jpg)
- [Bucharest - Henri Coandă plattform (8262034270).jpg — Curimedia — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Bucharest_-_Henri_Coand%C4%83_plattform_(8262034270).jpg)
- [Exterior20mare.jpg — Ksn15 at en.wikipedia — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Exterior20mare.jpg)
- [HENRI COANDA INT.AIRPORT,OTOPENI.BUCHAREST - panoramio.jpg — Kayhan ERTUGRUL — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:HENRI_COANDA_INT.AIRPORT%2COTOPENI.BUCHAREST_-_panoramio.jpg)
- [Henri-coanda-airport-bucharest-30-september-2016.jpg — Ian Mulvany — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Henri-coanda-airport-bucharest-30-september-2016.jpg)
- [Henri-coanda-international-airport-romania-march-2013.jpg — Cristian Bortes — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Henri-coanda-international-airport-romania-march-2013.jpg)
- [Henri Coandă International Airport, March 2013.jpg — Cristian Bortes — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Henri_Coand%C4%83_International_Airport%2C_March_2013.jpg)
- [OTP airport.JPG — Crispas — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:OTP_airport.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [26.077, 44.571]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Arrivals hall | 66 x 89 m, ten shells of 8.9 m, crowns 17.7 to 19.4 m | OSM mapped outline; heights estimated from photographs |
| Control tower | roof 29.1 m, mast 33 m | estimated from three photographs scaled on the 12.8 m mapped cab; OSM says 25 m |
| Departures | 86 x 195 m, blue box 16.2 m, office front 13.8 m | mapped outline; heights estimated |
| Pier | 298 m long, roof wave 12.8 to 18.4 m | mapped outline; OSM height 20 m, photographs suggest less |
| Link | 125 m long, 7.4 m high | mapped outline; height estimated |

Replaced provider objects: relation/16476195, relation/16476196. The model owns the two mapped terminal outlines (relations 16476195 and 16476196), pier and annexes included.

## Modelling choices and limits



There is no open height survey here: the plan is the mapped outline and the heights are estimated from photographs scaled on it. The upper-level road, the car park, the station and the aircraft stay with the map; the moving boarding bridges, lettering and logos are left out. The rear of the departures building and the annexes are plain because no open photograph shows them well.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroportul-henri-coanda`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroportul-henri-coanda/aeroportul-henri-coanda.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroportul-henri-coanda --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15679 | 10 | 211024 |
| far | 3675 | 5 | 51964 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
