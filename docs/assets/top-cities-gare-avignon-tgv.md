# Gare d’Avignon TGV

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Quartier de Courtine, Avignon, Vaucluse, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The long glass and concrete hall of the high-speed station, a pointed vault like an upturned hull: pale concrete panels and deep recesses towards the south, glass under fixed blades towards the tracks, with the low northern building across the line.

Architect: AREP: Jean-Marie Duthilleul (reported to have died in November 2026) and Jean-François Blassel, 2001 (Structurae). Recent work: rights to be decided by the owner before publishing.

- [Wikipedia: Gare d’Avignon TGV](https://fr.wikipedia.org/wiki/Gare_d%27Avignon_TGV)
- [OSM mapped outline (way 83779626)](https://www.openstreetmap.org/way/83779626)
- [OSM mapped outline (way 311800104)](https://www.openstreetmap.org/way/311800104)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare d'Avignon TGV 2013-05-10.jpg — Caroline Léna Becker — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Avignon_TGV_2013-05-10.jpg)
- [Avignon TGV train station sky view.jpg — MattMoissa — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Avignon_TGV_train_station_sky_view.jpg)
- [TGV Avignon Sud.JPG — Véronique PAGNIER — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:TGV_Avignon_Sud.JPG)
- [Gare TGV Avignon (passerelle piéton).jpg — User:Jeanlouiszimmermann — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_TGV_Avignon_(passerelle_pi%C3%A9ton).jpg)
- [Avignon TGV train station - France - panoramio.jpg — Sergey Ashmarin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Avignon_TGV_train_station_-_France_-_panoramio.jpg)
- [Avignon TGV Station 亞維農高鐵站 - panoramio.jpg — lienyuan lee — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Avignon_TGV_Station_%E4%BA%9E%E7%B6%AD%E8%BE%B2%E9%AB%98%E9%90%B5%E7%AB%99_-_panoramio.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.786064,43.921742]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall | 338 m long, up to 18 m wide, 14.9 m high at the ridge | OSM way 83779626; IGN LiDAR HD |
| Platforms | 4.8 m above the southern forecourt | IGN LiDAR HD |
| Southern bays | 34 bays of 9.34 m | steps of the mapped outline |
| Northern roof | 199 by 6 m, 7.6 m high | OSM way 311800104; IGN LiDAR HD |

Replaced provider ways: 83779626, 311800104. 

## Modelling choices and limits

The two flanks of the vault follow curves fitted to the LiDAR sections. How far up the southern recesses run, and the glazed doors in the middle bays, are read from one photograph. The entrance front of the northern building is simplified.

Tracks, masts, car parks and lettering are left out. On the flat map the platform stands on a plain wall 4.8 m high, because the embankment of the line is not part of the map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-avignon-tgv`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-avignon-tgv/gare-avignon-tgv.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-avignon-tgv --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7958 | 11 | 134716 |
| far | 2442 | 8 | 51560 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
