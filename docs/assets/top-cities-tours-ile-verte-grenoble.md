# Tours de l’Île Verte

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Grenoble, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The three residential towers Vercors, Mont-Blanc and Belledonne, built from 1963 to 1967 and at 98 m the tallest inhabited towers of Europe when they opened. Each is a stepped lens in plan, covered by stacks of two-storey concrete boxes that shift by half a step from bay to bay.

Architect: Roger Anger (died 2008) and Pierre Puccinelli, 1963-1967

- [Tours de l’Île Verte](https://fr.wikipedia.org/wiki/%C3%8Ele_Verte_%28Grenoble%29)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Les_trois_tours_de_Grenoble)
- [IGN LiDAR HD and BD ORTHO](https://geoservices.ign.fr)
- [OSM mapped outline (33756314, 33756315, 33756316)](https://www.openstreetmap.org/way/33756314)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Building_in_Grenoble_photo1.jpg — Sami Mlouhi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Building_in_Grenoble_photo1.jpg)
- [Grenoble_Tours_de_l'Île_Verte_1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_Tours_de_l'%C3%8Ele_Verte_1.jpg)
- [Grenoble_Tours_de_l'Île_Verte_2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_Tours_de_l'%C3%8Ele_Verte_2.jpg)
- [Grenoble_Tours_de_l'Île_Verte_3.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_Tours_de_l'%C3%8Ele_Verte_3.jpg)
- [Grenoble_Tours_de_l'Île_Verte_4.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_Tours_de_l'%C3%8Ele_Verte_4.jpg)
- [Ile-Verte_depuis_la_Bastille.jpg — Patafisik — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ile-Verte_depuis_la_Bastille.jpg)
- [Tour_Vercors,_Grenoble,_2026.jpg — DimiTalen — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Vercors%2C_Grenoble%2C_2026.jpg)
- [Trois_tours_de_Grenoble.jpg — 3(MG)² — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Trois_tours_de_Grenoble.jpg)
- [Trois_tours_de_l'Île-Verte_à_Grenoble.jpg — Devlyn on Flickr — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Trois_tours_de_l'%C3%8Ele-Verte_%C3%A0_Grenoble.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.73762, 45.19262]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Parapet | 90.7 m above the street | measured on LiDAR |
| Lift house | 93.8 m | measured on LiDAR |
| Plan | 42 × 27 m stepped lens | measured on LiDAR and BD ORTHO |
| Height with aerials | 98 m | Wikipedia |
| Bays | 12 on each long side, 3 on each end, boxes of 6.4 m | estimated from photographs and BD ORTHO |

Replaced provider ways: 33756314, 33756315, 33756316. The three mapped towers (3 OSM ways). The outline in OpenStreetMap is the round base of the plan, wider than the tower itself.

## Modelling choices and limits

y=0 is the level of the Mont-Blanc tower's street side; each tower stands on its own measured ground level, within 1 m of it.

The three towers are drawn alike; the ground floor halls were not seen on a photograph and are plain. Balcony rails and blinds are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tours-ile-verte-grenoble`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tours-ile-verte-grenoble/tours-ile-verte-grenoble.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tours-ile-verte-grenoble --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 41691 | 6 | 470900 |
| far | 6141 | 4 | 65096 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
