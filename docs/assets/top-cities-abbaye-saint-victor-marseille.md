# Abbaye Saint-Victor

Original procedural exterior, place Saint-Victor, Marseille, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

A fortified medieval abbey church: two square crenellated towers with paired belfry windows, a battered foot, a windowless choir ringed by tower-like buttresses, and plain stone vault roofs behind.

Architect: Unknown builders, 11th to 14th century. 

- [Wikipedia: Abbaye Saint-Victor de Marseille](https://fr.wikipedia.org/wiki/Abbaye_Saint-Victor_de_Marseille)
- [OSM mapped outline (way 70047654)](https://www.openstreetmap.org/way/70047654)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Marseille-Saint-Victor-bjs180810-01.jpg — Bjs — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille-Saint-Victor-bjs180810-01.jpg)
- [St-Victor entrée.jpg — Abderitestatos — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:St-Victor_entr%C3%A9e.jpg)
- [Abbaye Saint-Victor (Marseille).jpg — Hagen de Merak — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Abbaye_Saint-Victor_(Marseille).jpg)
- [StVictor2.jpg — Malbet — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:StVictor2.jpg)
- [Saint-Victor le 7-01-2009.jpg — Robert Valette — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Victor_le_7-01-2009.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.3655446,43.2904749]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Bell tower | 11.3 × 9 m, 24.6 m to the walk, 25.9 m with merlons | IGN LiDAR HD, 3 m sections |
| Entrance tower | 9.9 × 11 m, 21.8 m, 23 m with merlons | IGN LiDAR HD |
| Choir | walls 18.9 m, 20.1 m with merlons | IGN LiDAR HD; OSM way 70047654 |
| Nave | 35 × 24 m, vault ridge 16.1 m | IGN LiDAR HD |

Replaced provider ways: 70047654. 

## Modelling choices and limits

The varied stone is suggested with a scatter of flat paler and darker blocks, set by a fixed rule; window positions on the north side follow the photograph.

The street climbs about 4 m from the port side to the south side; the model stands at the level of the entrance square, so the south side is about 4 m taller than what is seen there. The crypts, the bells’ frame and the door sculpture are left out or reduced to plain blocks.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks abbaye-saint-victor-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/abbaye-saint-victor-marseille/abbaye-saint-victor-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids abbaye-saint-victor-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2969 | 10 | 56424 |
| far | 1715 | 6 | 33784 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
