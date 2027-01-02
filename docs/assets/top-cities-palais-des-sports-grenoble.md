# Palais des sports de Grenoble

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Grenoble, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The ice stadium of the 1968 Winter Olympics: two thin concrete barrel vaults of unequal height that cross, stand on four points and reach far out over leaning brown walls with white fins. The model shows both shells with their measured curves, the strip of glass between them, the four feet and the walls.

Architect: Robert Demartini and Pierre Junillon, engineer Nicolas Esquillan, 1967

- [Palais des sports de Grenoble](https://fr.wikipedia.org/wiki/Palais_des_sports_de_Grenoble)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Palais_des_Sports_de_Grenoble)
- [IGN LiDAR HD and BD ORTHO](https://geoservices.ign.fr)
- [OSM mapped outline (22981584, 1029003778)](https://www.openstreetmap.org/way/22981584)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Allee_parc_Paul-Mistral_-_Grenoble.JPG — Milky — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Allee_parc_Paul-Mistral_-_Grenoble.JPG)
- [Palais_des_sports_de_Grenoble_pendant_le_forum_des_associations_2024_2.jpg — Exilexi — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_des_sports_de_Grenoble_pendant_le_forum_des_associations_2024_2.jpg)
- [Palais_des_sports_de_Grenoble_pendant_le_forum_des_associations_2024_3.jpg — Exilexi — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_des_sports_de_Grenoble_pendant_le_forum_des_associations_2024_3.jpg)
- [Palais_des_sports_de_Grenoble_pendant_le_forum_des_associations_2024.jpg — Exilexi — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_des_sports_de_Grenoble_pendant_le_forum_des_associations_2024.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.740723, 45.185586]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| High vault | crown 26.85 m, 155 m from tip to tip | measured on LiDAR, plan from the mapped outline |
| Low vault | crown 21.6 m, 155 m from tip to tip | measured on LiDAR, plan from the mapped outline |
| Curve of both shells | ten and eight measured points | measured on LiDAR |
| Setback and lean of the walls | 9.5 m at the top, 15 m at the foot | estimated from photographs |
| Fins | one every 3.5 m or so | estimated from photographs |

Replaced provider ways: 22981584, 1029003778. The stadium and its small entrance annexe (2 OSM ways).

## Modelling choices and limits

y=0 is the level of the forecourt.

The shells are smooth: the marks of the formwork and the roof lights are left out. The shape of the feet below 5 m is estimated. Banners and signs are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-des-sports-grenoble`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-des-sports-grenoble/palais-des-sports-grenoble.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-des-sports-grenoble --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3804 | 8 | 69208 |
| far | 1466 | 6 | 33748 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
