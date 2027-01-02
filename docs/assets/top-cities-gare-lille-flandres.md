# Gare de Lille-Flandres

Original procedural exterior, Lille, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Lille-Flandres station: the 1867 stone front brought from the old Paris Gare du Nord, with its clock aedicule, nine arched entrances and pedimented end pavilions, and the glazed iron train hall behind.

Architect: Front: Jacques Ignace Hittorff (died 1867) for the old Paris Gare du Nord, re-erected and heightened in Lille by Sidney Dunnett (death year unknown), 1867. Train hall architect not found.

- [Gare de Lille-Flandres](https://fr.wikipedia.org/wiki/Gare_de_Lille-Flandres)
- [OSM mapped outline (way 32259089)](https://www.openstreetmap.org/way/32259089)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare de Lille-Flandres (2026-08-02).jpg — Sneeuwvlakte — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Lille-Flandres_(2026-08-02).jpg)
- [Lille Gare de Lille Flandres 01.jpg — Ad Meskens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille_Gare_de_Lille_Flandres_01.jpg)
- [Lille - Braderie de Lille de 2012 (02).JPG — Jérémy-Günther-Heinz Jähnick — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille_-_Braderie_de_Lille_de_2012_(02).JPG)
- [Lille - Gare de Lille-Flandres (38).JPG — Jérémy-Günther-Heinz Jähnick — GFDL 1.2; comparison only](https://commons.wikimedia.org/wiki/File:Lille_-_Gare_de_Lille-Flandres_(38).JPG)
- [Lille La Gare LL.jpg — Unknown authorUnknown author — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Lille_La_Gare_LL.jpg)
- [101. LILLE - La Gare - E. C..jpg — AnonymousUnknown author — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:101._LILLE_-_La_Gare_-_E._C..jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.0712, 50.636]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Stone front | 62 m wide: centre 31 m with five bays, two link bays and two pavilions | mapped outline, IGN LiDAR HD, bay count from photographs |
| Centre block | cornice 20 m, balustrade 21.3 m, clock pediment 26.6 m | estimated from photographs, checked against IGN LiDAR HD (block about 21 m, aedicule 26 m) |
| Train hall | 153 x 66 m, eave 16.7 m, ridge 27 m, lantern 28.7 m | measured: IGN LiDAR HD profiles and mapped outline (way 292082792) |
| Side buildings | 10.2 m north range, mansard block on the south to 21.4 m | mapped outlines, IGN LiDAR HD |
| Brick range | 150 x 18 m, about 16 m | mapped outline (way 292151152), IGN LiDAR HD |

Replaced provider objects: way/32259089, way/292151152, way/292082792, way/292151166, way/292082797, way/292151150, way/292082793, way/292151151. The model owns the mapped station outline (way 32259089) with its parts, and the brick range (way 292151152).

## Modelling choices and limits



Tracks, platforms and platform canopies are left out, as are the station name lettering and shop signs (a plain dark frieze stands for the name). Relief (keystones, roundels, capitals) is simplified. The station buildings behind the front and along the sides are plain volumes; the booking hall roof behind the front is simplified.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-lille-flandres`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-lille-flandres/gare-lille-flandres.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-lille-flandres --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 20553 | 12 | 261332 |
| far | 5169 | 8 | 74380 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
