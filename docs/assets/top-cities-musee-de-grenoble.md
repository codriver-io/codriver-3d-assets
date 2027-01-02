# Musée de Grenoble

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Grenoble, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The art museum of Grenoble, opened in 1994. The model shows its white stone galleries under rows of glass rooflights, the tall glazed hall that runs through the building, the long curved wall along the Isère, the entrance front with its thin projecting roof, the glazed restaurant above the steps, and the medieval Tour de l'Isle on the quay.

Architect: Groupe 6 (Antoine Félix-Faure, Olivier Félix-Faure, Philippe Macary), opened in 1994.

- [Wikipedia: Musée de Grenoble](https://fr.wikipedia.org/wiki/Mus%C3%A9e_de_Grenoble)
- [OSM mapped outline (5107373, 223403614)](https://www.openstreetmap.org/way/5107373)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Grenoble - Musee.jpg — Christophe.Finot — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_-_Musee.jpg)
- [GRENOBLE25.JPG — simdaperce — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:GRENOBLE25.JPG)
- [GRENOBLE28.JPG — simdaperce — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:GRENOBLE28.JPG)
- [Musée de Grenoble 01.jpg — simdaperce — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_de_Grenoble_01.jpg)
- [Musee Grenoble.JPG — Milky — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Musee_Grenoble.JPG)
- [Mur d'enceinte 1888 - Musée de Grenoble.JPG — Milky — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Mur_d%27enceinte_1888_-_Mus%C3%A9e_de_Grenoble.JPG)
- [Museum of Grenoble - Musée de Grenoble.jpg — Sami Mlouhi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Museum_of_Grenoble_-_Mus%C3%A9e_de_Grenoble.jpg)
- [At Grenoble 2025 143.jpg — Photograph by Mike Peel (www.mikepeel.net). — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:At_Grenoble_2025_143.jpg)
- [At Grenoble 2025 145.jpg — Photograph by Mike Peel (www.mikepeel.net). — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:At_Grenoble_2025_145.jpg)
- [At Grenoble 2025 384.jpg — Photograph by Mike Peel (www.mikepeel.net). — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:At_Grenoble_2025_384.jpg)
- [At Grenoble 2025 386.jpg — Photograph by Mike Peel (www.mikepeel.net). — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:At_Grenoble_2025_386.jpg)
- [At Grenoble 2025 388.jpg — Photograph by Mike Peel (www.mikepeel.net). — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:At_Grenoble_2025_388.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.7324, 45.1945]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole building | about 140 m long, 137 m deep | OpenStreetMap outline, checked on the air photograph |
| Great hall | 14 m, rooflights 16.9 m above the square | measured on LiDAR |
| Street hall | 19.6 m | measured on LiDAR |
| Entrance block | 17.2 m | measured on LiDAR |
| River wing | 13.4 m | measured on LiDAR |
| Tour de l'Isle | 9 x 11.4 m, tiled roof 21.9 m | measured on LiDAR |
| Windows, panels and terraces |  | scaled from photographs, terrace levels from LiDAR |

Replaced provider ways: 5107373, 223403614. 

## Modelling choices and limits

The ground falls from the quay to the park by about three metres. The model stands level at the height of the square by the entrance. The Tour de l'Isle belongs to the museum and is part of the model.

The sides towards the park and the sports ground appear in no photograph, so their windows are plain strips. The Calder sculpture on the square, banners and lettering are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks musee-de-grenoble`
- Focused test: `node --test src/peregrine/landmarks/top-cities/musee-de-grenoble/musee-de-grenoble.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids musee-de-grenoble --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15,323 | 14 | 222,712 |
| far | 1,513 | 8 | 34,376 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
