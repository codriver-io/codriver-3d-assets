# Stade Marcel-Michelin

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Clermont-Ferrand, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The home ground of the rugby club ASM Clermont Auvergne, opened in 1911 and rebuilt stand by stand. The model shows the straight east and west stands, the curved north stand and the curved south building with its glazed boxes, their roofs, rows of seats and stair bays, the white tubular frames outside, the pitch with its goals and four floodlight masts.

- [Wikipedia: Stade Marcel-Michelin](https://fr.wikipedia.org/wiki/Stade_Marcel-Michelin)
- [OpenStreetMap relations of the four stands (3087001, 3087002, 3087003, 3087157)](https://www.openstreetmap.org/relation/3087001)
- [OSM mapped outline (r3087001, r3087002, r3087003, r3087157)](https://www.openstreetmap.org/way/27609853)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Stade Michelin.jpg — Own work — CC BY-SA 2.0 fr; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Michelin.jpg)
- [TribuneAuvergne.jpg — Telemaque MySon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:TribuneAuvergne.jpg)
- [Michelin Stade 5231.JPG — Clem Rutter, Rochester, Kent. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Michelin_Stade_5231.JPG)
- [Stade Marcel Michelin.jpg — Thalia Gylonno — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Marcel_Michelin.jpg)
- [Stade Marcel Michelin 2.jpg — Thalia Gylonno — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Marcel_Michelin_2.jpg)
- [HoteAcceuilStadeMichelin.jpg — Telemaque MySon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:HoteAcceuilStadeMichelin.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.106133, 45.789363]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole ground | about 137 x 175 m, turned 13.2 degrees | measured on OpenStreetMap outlines and LiDAR |
| Roofs | east 21.4 m, west 21.0 m, north 20.1 m, south 19.5 m | measured on LiDAR |
| Low roofs at the ends of the west stand | 17.9 m | measured on LiDAR |
| East frames | five pairs, 21.9 m apart | measured on aerial photograph |
| Lawn | 72.5 x 115 m | measured on aerial photograph |
| Floodlight masts | 39 m, give or take 3 m | estimated from a photograph; absent from the LiDAR |
| Tiers, fascias and walls under the roofs |  | estimated from photographs against the measured roofs |

Replaced provider ways: r3087001, r3087002, r3087003, r3087157. The four stand outlines are replaced; the reception building south of the ground stays with the map.

## Modelling choices and limits

Seat rows are drawn as steps in one colour per tier, without aisles. Advertising, screens, club badges, lettering and people are left out.

The outside of the west stand and of the south building is in no photograph found, so their walls are guesses in the style of the rest. The architects of the stands were not found.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks stade-marcel-michelin`
- Focused test: `node --test src/peregrine/landmarks/top-cities/stade-marcel-michelin/stade-marcel-michelin.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids stade-marcel-michelin --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13,432 | 12 | 198,772 |
| far | 4,312 | 8 | 75,764 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
