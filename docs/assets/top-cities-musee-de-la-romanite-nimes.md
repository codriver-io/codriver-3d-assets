# Musée de la Romanité

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, 16 boulevard des Arènes, Nîmes, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Contemporary museum facing the Roman amphitheatre: a square block wrapped in a rippling veil of pale glass tiles, parted by long lens-shaped openings, above a glazed ground floor; a hollowed garden on the roof and a glass-topped annexe behind an old stone street front, which runs on as a low tiled wing.

Architect: Elizabeth de Portzamparc (living), 2018. Recent work by a living architect: the owner decides before publishing.

- [LightZoom Lumière: Musée de la Romanité, un drapé de verre plissé](https://www.lightzoomlumiere.fr/realisation/musee-de-la-romanite-un-drape-de-verre-plisse-a-nimes/)
- [World Architects: Musée de la Romanité](https://www.world-architects.com/pl/architecture-news/works/musee-de-la-romanite)
- [OSM mapped outline (way 40253584)](https://www.openstreetmap.org/way/40253584)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Jardin du Musée de la Romanité.jpg — Muroma — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Jardin_du_Mus%C3%A9e_de_la_Romanit%C3%A9.jpg)
- [Toit-terrasse du Musée de la Romanité (vue sur les Arènes).jpg — Odile Pascal — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Toit-terrasse_du_Mus%C3%A9e_de_la_Romanit%C3%A9_(vue_sur_les_Ar%C3%A8nes).jpg)
- [Jardin du Musée de la Romanité (vestige du rempart romain).jpg — Stéphane Ramillon - Ville de Nîmes — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Jardin_du_Mus%C3%A9e_de_la_Romanit%C3%A9_(vestige_du_rempart_romain).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.359365,43.833798]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main block | 52.4 × 50.6 m, turned 41° | IGN LiDAR HD and OpenStreetMap way 40253584 |
| Roof and veil | roof 17.3 m, glass edge about 18.2 m; veil starts about 4.2 m up | IGN LiDAR HD; published cross-sections and photographs |
| Roof garden | hollow down to about 14.7 m, oval 24 × 14 m | IGN LiDAR HD |
| Annexe | 20 × 39 m, glass box 14.8 m, street front 11.8 m | IGN LiDAR HD |
| Old street wing | 10.6 × 44 m, eaves 11.8 m, ridge 13.1 m, tile roof | IGN LiDAR HD; BD ORTHO; OpenStreetMap way 41799383 |

Replaced provider ways: 40253584, 41799383, 41799384. 

## Modelling choices and limits

Free photographs of the outside are few (no freedom of panorama for commercial use in France); the openings were placed from the architect’s published photographs and sections, which were only looked at and are not copied. The side on rue Ducros is estimated.

The 6,700 or so glass strips are drawn as larger tiles in three tones. The sign, the planted garden with its Roman wall and the passage through the building are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks musee-de-la-romanite-nimes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/musee-de-la-romanite-nimes/musee-de-la-romanite-nimes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids musee-de-la-romanite-nimes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9,162 | 12 | 144,432 |
| far | 2,082 | 6 | 37,624 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
