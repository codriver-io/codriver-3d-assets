# Beffroi et hôtel de ville de Douai

Original procedural exterior, Douai, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Douai's grey stone belfry with its paired louvred openings, four round corner turrets and dark gabled crown under the gilded lion, rising between the two Gothic halls of the town hall; the brick and pale stone courtyard front and its many-sided pavilion stand behind.

Architect: Belfry begun 1380, crown rebuilt 1475; town hall enlarged in the 19th century (architect not checked).

- [Beffroi de Douai](https://fr.wikipedia.org/wiki/Beffroi_de_Douai)
- [OSM mapped outline (way 61491490)](https://www.openstreetmap.org/way/61491490)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Beffroi de Douai - panoramio.jpg — Un Photographe Anony… — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi_de_Douai_-_panoramio.jpg)
- [Douai - Beffroi (01).JPG — Jérémy-Günther-Heinz Jähnick — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Douai_-_Beffroi_(01).JPG)
- [Douai - Beffroi - 10.jpg — This illustration was made by Peter Potrowl. Please credit t — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Douai_-_Beffroi_-_10.jpg)
- [Douai - Beffroi - 2.jpg — This illustration was made by Peter Potrowl. Please credit t — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Douai_-_Beffroi_-_2.jpg)
- [Le beffroi de Douai et la cour d'honneur de l'hôtel de ville.jpg — JackyM59 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_beffroi_de_Douai_et_la_cour_d'honneur_de_l'h%C3%B4tel_de_ville.jpg)
- [Beffroi Douai XIX.jpeg — Léopold Robin — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi_Douai_XIX.jpeg)
- [Douai - hôtel de Ville et beffroi 01.JPG — Remi Mathis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Douai_-_h%C3%B4tel_de_Ville_et_beffroi_01.JPG)
- [Douai - hôtel de Ville et beffroi 02.JPG — Remi Mathis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Douai_-_h%C3%B4tel_de_Ville_et_beffroi_02.JPG)
- [Douai - hôtel de Ville et beffroi 06.JPG — Remi Mathis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Douai_-_h%C3%B4tel_de_Ville_et_beffroi_06.JPG)
- [Douai - hôtel de Ville et beffroi 07.JPG — Remi Mathis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Douai_-_h%C3%B4tel_de_Ville_et_beffroi_07.JPG)
- [Douai HdV beffroi.jpg — Velvet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Douai_HdV_beffroi.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.080644, 50.367961]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole block | about 79 x 55 m | OSM mapped outline |
| Tower | 8.4 m square, 11.1 m with its buttresses | OSM mapped outline |
| Tower heights | corner turrets' eaves 38.5 m, crown 54 m, vane 60 m | camera fit on a frontal photograph; 61 m published |
| Street halls | ridge 20.2 m, parapet 16 m | IGN LiDAR HD profiles |
| Courtyard pavilion | 11.4 m wide, roof 24 m | OSM outline and IGN LiDAR HD |

Replaced provider objects: way/61491490. The model owns the town hall's mapped outline (way 61491490).

## Modelling choices and limits



The town hall's roofs were read from the IGN LiDAR surface. That survey has no returns on the tower, so its heights come from two photographs: a camera fit on the courtyard front gives about 58 m to the vane, the published figure is 61 m, and the model stands at 60 m. The crown's pierced gables, gilded suns and vanes are thinned out, the carved tracery is suggested, and the coats of arms are plain discs.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks beffroi-douai`
- Focused test: `node --test src/peregrine/landmarks/top-cities/beffroi-douai/beffroi-douai.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids beffroi-douai --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13988 | 9 | 209436 |
| far | 3326 | 6 | 52408 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
