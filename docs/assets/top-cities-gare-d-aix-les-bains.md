# Aix-les-Bains station

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Aix-les-Bains, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The main station of Aix-les-Bains, opened in 1866, enlarged several times and given a new glazed front in 2008. The model shows the long single-storey wings with arched windows and tiled roofs, the two-storey hipped pavilions, the steel and glass hall front with its white fascia and thin canopy, the round clock on the roof and the platform roof along the building.

- [Wikipedia: Gare d'Aix-les-Bains-Le Revard](https://fr.wikipedia.org/wiki/Gare_d%27Aix-les-Bains-Le_Revard)
- [OSM mapped outline (71302957, 71303000)](https://www.openstreetmap.org/way/71302957)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare d'Aix-les-Bains.JPG — Florian Pépellin (Floflo) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Aix-les-Bains.JPG)
- [Gare d'Aix-les-Bains2.JPG — G CHP — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Aix-les-Bains2.JPG)
- [Entrée sud Gare Aix-les-Bains.JPG — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_sud_Gare_Aix-les-Bains.JPG)
- [Gare d'Aix-les-Bains-Le Revard - côté nord.JPG — Mathis73 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Aix-les-Bains-Le_Revard_-_c%C3%B4t%C3%A9_nord.JPG)
- [Gare d'Aix les Bains-Le Revard.JPG — Florian Fèvre — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Aix_les_Bains-Le_Revard.JPG)
- [Gare d'Aix-les-Bains-Le Revard-2014.jpg — AirScott — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Aix-les-Bains-Le_Revard-2014.jpg)
- [Gare d'Aix les Bains-Le Revard 2017-08-27.jpg — Jvillafruela — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Aix_les_Bains-Le_Revard_2017-08-27.jpg)
- [Gare d'Aix-les-Bains en 2017.jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Aix-les-Bains_en_2017.jpg)
- [Gare SNCF Aix-le-Bains - Le Revard (50975924508).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_SNCF_Aix-le-Bains_-_Le_Revard_%2850975924508%29.jpg)
- [Aix-les-Bains train station @ Hike to Croix du Nivolet (36183290351).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_train_station_@_Hike_to_Croix_du_Nivolet_%2836183290351%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.909121, 45.688074]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Building | about 150 x 14 m | OpenStreetMap outline |
| Wings | eaves 5.1 to 5.5 m, ridge 8.0 to 8.3 m | measured on LiDAR |
| Pavilions | eaves 8.8 to 9.2 m, ridge 11.4 to 11.8 m | measured on LiDAR |
| Hall canopy and platform roof | 4.2 m | measured on LiDAR |
| Hall front, windows and clock |  | scaled from photographs |

Replaced provider ways: 71302957, 71303000. 

## Modelling choices and limits

y=0 is the square. The platform roof is drawn along the building only; it runs on beyond both ends in reality. The architect was not found in the sources read.

The southern pavilion and the annex behind it are not in the photographs: their windows repeat the northern pavilion under measured roofs. Tracks, the other platforms, lettering and operator signs are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-d-aix-les-bains`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-d-aix-les-bains/gare-d-aix-les-bains.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-d-aix-les-bains --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 17,250 | 9 | 222,268 |
| far | 2,724 | 7 | 41,476 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
