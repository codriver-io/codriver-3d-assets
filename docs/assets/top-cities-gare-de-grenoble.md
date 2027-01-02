# Gare de Grenoble

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Grenoble, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The station rebuilt for the 1968 Winter Olympics: a glass box 153 m long behind thin upright fins, closed at the south end by a concrete wall that keeps the marks of its boards and carries a large bronze clock. The model includes the white canopy on the square and the three nearest platform roofs.

Architect: not identified in the sources read; built for the 1968 Olympics, renovated in the 2010s, so probably a recent architect

- [Gare de Grenoble](https://fr.wikipedia.org/wiki/Gare_de_Grenoble)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Gare_de_Grenoble)
- [IGN LiDAR HD and BD ORTHO](https://geoservices.ign.fr)
- [OSM mapped outline (1304708472, 195339412, 270662940, 270662938, 270662939)](https://www.openstreetmap.org/way/1304708472)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare_de_Grenoble_by_M._Riegler.JPG — Matthieu Riegler English : This photo has been taken by Matthieu Riegler (User:Kyro) and released under the li — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Grenoble_by_M._Riegler.JPG)
- [Gare_ferroviaire_Grenoble.JPG — Rémih — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_ferroviaire_Grenoble.JPG)
- [Gare_de_Grenoble_2008.jpg — Kyro — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Grenoble_2008.jpg)
- [Gare_ferroviaire_-_Grenoble.JPG — Milky — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_ferroviaire_-_Grenoble.JPG)
- [Station_Grenoble_2014_01.JPG — Smiley.toerist — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Station_Grenoble_2014_01.JPG)
- [格勒诺布尔站.jpg — AirScott — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%E6%A0%BC%E5%8B%92%E8%AF%BA%E5%B8%83%E5%B0%94%E7%AB%99.jpg)
- [Gare_de_Grenoble_1.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Grenoble_1.jpg)
- [Gare_de_Grenoble_été2017_1.jpg — Patafisik — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Grenoble_%C3%A9t%C3%A92017_1.jpg)
- [Gare_de_grenoble_entrée_Europol.jpg — exilexi — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_grenoble_entr%C3%A9e_Europol.jpg)
- [Entree-sud-gare-de-grenoble.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Entree-sud-gare-de-grenoble.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.7147, 45.1912]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main building | 153.3 × 17.7 m, roof at 10.3 m | mapped outline, height measured on LiDAR |
| Canopy | underside about 3.5 m, top 4.1 m | measured on LiDAR |
| Platform roofs | 3.7 m high, 7-8 m wide | measured on LiDAR |
| Fins | 60 bays of 2.4 m | width estimated from photographs |
| Clock wall | 9.5 m wide | from the end of the mapped canopy, checked on photographs |

Replaced provider ways: 1304708472, 195339412, 270662940, 270662938, 270662939. The main building, the canopy along the square and three platform roofs (5 OSM ways). The Europole entrance and the bus station are left to the base map.

## Modelling choices and limits

y=0 is the level of the square.

Calder's steel sculpture on the square is left out: it is a protected work of art. The glass bays of the track side repeat the front, they were not seen on a photograph. Shop signs and lettering are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-grenoble`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-grenoble/gare-de-grenoble.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-grenoble --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2598 | 11 | 53152 |
| far | 800 | 6 | 21828 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
