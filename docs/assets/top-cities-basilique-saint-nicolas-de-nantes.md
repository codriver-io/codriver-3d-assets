# Basilique Saint-Nicolas de Nantes

Original procedural exterior, Nantes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The neo-Gothic church of white stone: one tall tower over the south door, an octagonal lantern with corner turrets and an 85 m stone spire, a buttressed nave and transept, a slim blue flèche and a ring of chapels under pointed slate roofs.

**Architect:** Jean-Baptiste Lassus, 1844 to 1869.

- [Basilique Saint-Nicolas de Nantes (Wikipédia)](https://fr.wikipedia.org/wiki/Basilique_Saint-Nicolas_de_Nantes)
- [OSM mapped outline (way 308785798)](https://www.openstreetmap.org/way/308785798)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Basilique Saint Nicolas de Nantes - façade.jpg — Irma conseil — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Nicolas_de_Nantes_-_fa%C3%A7ade.jpg)
- [Basilique Saint-Nicolas à Nantes.jpg — AnnaNantes — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Nicolas_%C3%A0_Nantes.jpg)
- [Basilique Saint-Nicolas de Nantes - Chevet.jpg — Rehtse — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Nicolas_de_Nantes_-_Chevet.jpg)
- [Basilique Saint-Nicolas de Nantes - Chevet 03.jpg — François de Dijon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Nicolas_de_Nantes_-_Chevet_03.jpg)
- [Basilique Saint Nicolas - Nantes (FR44) - 2022-09-19 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Nicolas_-_Nantes_%28FR44%29_-_2022-09-19_-_1.jpg)
- [Basilique Saint-Nicolas 1.jpg — Guiguilacagouille — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Nicolas_1.jpg)
- [Basilica of Saint Nicholas Nantes steeple.jpg — Adam Bishop — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilica_of_Saint_Nicholas_Nantes_steeple.jpg)
- [Basilique Saint Nicolas de Nantes côté des chapelles absidiales.jpg — Irma conseil — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Nicolas_de_Nantes_c%C3%B4t%C3%A9_des_chapelles_absidiales.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.55778, 47.21553]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 81 m | OSM way 308785798 |
| Spire | 85 m, cross 87 m | published height 85 m; LiDAR 73 m on its flank |
| Tower cornice | 44 m | LiDAR 43 m |
| Roof ridge | 34.6 m | LiDAR 34.5 m |
| Aisles | 12.4 to 15.4 m | LiDAR 12 to 15.5 m |
| Chapels | 11.4 to 15.8 m | LiDAR 10.5 to 15.2 m |

Replaced provider ways: 308785798.

## Modelling choices and limits

The transept fronts are hidden by narrow streets in the photographs; their rose and lancets are a plausible arrangement. The height of the flèche is read from photographs.

Statues, crockets, gargoyles, the clock of the portal and lamps are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-saint-nicolas-de-nantes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-saint-nicolas-de-nantes/basilique-saint-nicolas-de-nantes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-saint-nicolas-de-nantes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14942 | 11 | 208008 |
| far | 5146 | 8 | 80776 |

**Cityscape: verified. Full 3D world: verified.**
