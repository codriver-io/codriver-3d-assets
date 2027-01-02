# Groupama Stadium

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Décines-Charpieu (Lyon), France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The home of Olympique Lyonnais, opened in January 2016 with about 59,000 seats under a broad white roof of folded panels. The model shows the roof with its rising and falling edge, the translucent strip round the opening, the thin masts and leaning concrete fins, the glass fronts on the raised terrace and the blue, red and white stands.

Architect: Populous (with Intens-Cité), 2016

- [Groupama Stadium](https://fr.wikipedia.org/wiki/Groupama_Stadium)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Parc_Olympique_Lyonnais)
- [IGN LiDAR HD and BD ORTHO](https://geoservices.ign.fr)
- [OSM mapped outline (848769475, 1415232742, 1415232743, 1415232744, 1415232745, 848769478, 848769480, 1415232739, 1415232741)](https://www.openstreetmap.org/way/848769475)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Groupama_Stadium_1.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Groupama_Stadium_1.jpg)
- [Groupama_Stadium_12.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Groupama_Stadium_12.jpg)
- [Groupama_Stadium_3.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Groupama_Stadium_3.jpg)
- [Groupama_Stadium_500.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Groupama_Stadium_500.jpg)
- [Groupama_Stadium_504.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Groupama_Stadium_504.jpg)
- [Groupama_Stadium_OL.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Groupama_Stadium_OL.jpg)
- [Groupama_Stadium.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Groupama_Stadium.jpg)
- [Olympique_Lyonnais_Parc_OL.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Olympique_Lyonnais_Parc_OL.jpg)
- [Parc_OL_1.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Parc_OL_1.jpg)
- [Parc_OL_Entrance.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Parc_OL_Entrance.jpg)
- [Parc_OL_Groupama_Stadium.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Parc_OL_Groupama_Stadium.jpg)
- [Groupama_Stadium,_Lyon,_sans_la_pelouse_(juin_2024).jpg — Sebleouf — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Groupama_Stadium%2C_Lyon%2C_sans_la_pelouse_%28juin_2024%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.98187, 45.76525]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof outline | fourteen corners, 271 × 312 m | measured on LiDAR and BD ORTHO |
| Roof edge | 29.8 to 35.7 m, high and low in turn | measured on LiDAR |
| Roof crest and inner rim | 45.4 m and 38.4 m | measured on LiDAR |
| Opening | 87 × 125 m, rounded | measured on LiDAR |
| Raised terrace | 6.4 m over the pitch, about 279 × 326 m | measured on LiDAR |
| Masts, fins, glass fronts | number, size and place | estimated from photographs |
| Stands | two tiers with a band of boxes | estimated from photographs |

Replaced provider ways: 848769475, 1415232742, 1415232743, 1415232744, 1415232745, 848769478, 848769480, 1415232739, 1415232741. The kiosks on the terrace (9 OSM ways) and the area under the roof edge, which has no building outline on the map: that ring was traced on BD ORTHO and LiDAR. The rim of the raised terrace is owned too, so no map tree stands on it.

## Modelling choices and limits

y=0 is the pitch and the streets round the terrace.

The squares on the north and south, which stand at the terrace's level, are not modelled: the terrace ends in a wall there. Masts, fins and glass fronts are laid out evenly from photographs of the south side. Roof trusses, screens, lettering and sculptures are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks groupama-stadium`
- Focused test: `node --test src/peregrine/landmarks/top-cities/groupama-stadium/groupama-stadium.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids groupama-stadium --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8208 | 14 | 126024 |
| far | 2370 | 8 | 47124 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
