# Stade Bollaert-Delelis

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lens, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The Stade Bollaert-Delelis in Lens: four separate stands under pale sloping roofs, hung from four great white lattice trusses that cross at tall corner masts.

Architect: Built from 1932 under the mine company's engineer Auguste Hanicotte (death year not found); rebuilt for Euro 2016 by Cardete Huet Architectes with Pierre Ferret (probably living).

- [Stade Bollaert-Delelis](https://fr.wikipedia.org/wiki/Stade_Bollaert-Delelis)
- [OSM mapped outline (way 106165923)](https://www.openstreetmap.org/way/106165923)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Buvette à Lens.jpg — Giåm — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Buvette_%C3%A0_Lens.jpg)
- [Lens - AC Ajaccio (11-08-2015) 42.JPG — Supporterhéninois — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lens_-_AC_Ajaccio_(11-08-2015)_42.JPG)
- [Lens - AC Ajaccio (11-08-2015) 97.JPG — Supporterhéninois — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lens_-_AC_Ajaccio_(11-08-2015)_97.JPG)
- [Maquette Stade Bollaert-Delelis 2015.jpg — Supporterhéninois — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Maquette_Stade_Bollaert-Delelis_2015.jpg)
- [Stade Bollaert-Delelis travaux mai 2015.jpg — Supporterhéninois — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Bollaert-Delelis_travaux_mai_2015.jpg)
- [Tribune Lepagnot - stade Bollaert.jpg — JME91800 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tribune_Lepagnot_-_stade_Bollaert.jpg)
- [Bollaert et ses alentours.jpg — Jean-François Garbez — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Bollaert_et_ses_alentours.jpg)
- [Entrée tribune Lepagnot Bollaert.jpg — Supporterhéninois — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_tribune_Lepagnot_Bollaert.jpg)
- [Le Louvre-Lens - Bollaert J1.jpg — Jamain — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Louvre-Lens_-_Bollaert_J1.jpg)
- [Stade Bollaert-Delelis janvier 2016 1.jpg — Supporterhéninois — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Bollaert-Delelis_janvier_2016_1.jpg)
- [Stade Bollaert-Delelis janvier 2016 2.jpg — Supporterhéninois — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Bollaert-Delelis_janvier_2016_2.jpg)
- [Stade Bollaert Delelis 11 19.jpg — Adrelaxen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Bollaert_Delelis_11_19.jpg)
- [Tribune Delacourt.jpg — Giåm — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Tribune_Delacourt.jpg)
- [Tribune Trannin Bollaert-Delelis janvier 2016.jpg — Supporterhéninois — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Tribune_Trannin_Bollaert-Delelis_janvier_2016.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.815, 50.43278]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole stadium | 246 x 189 m | OSM mapped outlines |
| Roofs | 31.9 to 34.4 m at the pitch, 24.8 to 30.4 m at the back | IGN LiDAR HD profiles |
| Trusses | top 43.4 m, bottom about 35.6 m, axes 156 x 106 m | IGN LiDAR HD |
| Masts | 73 m | highest LiDAR return 72.9 m; a photograph from the spoil tip gives about 66 m |

Replaced provider objects: way/106165923, way/106129121, way/106132974, way/106159360, way/1217172908. The model owns the four stands (ways 106165923, 106129121, 106132974, 106159360) and the reception building (way 1217172908).

## Modelling choices and limits



The roofs, trusses and masts were read from the IGN LiDAR surface; the stands' insides and outer walls follow photographs and the club's display model. Club names, crests, advertising boards and the giant screens are left out, the seats are plain grey rows with yellow aisles, and the pitch is drawn at street level, though the real one lies a little lower. The stands' outer walls are simplified: no open photograph shows the north and east sides close up.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks stade-bollaert-delelis`
- Focused test: `node --test src/peregrine/landmarks/top-cities/stade-bollaert-delelis/stade-bollaert-delelis.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids stade-bollaert-delelis --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8028 | 12 | 132624 |
| far | 1766 | 7 | 38416 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
