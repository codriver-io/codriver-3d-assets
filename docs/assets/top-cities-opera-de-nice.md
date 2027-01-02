# Opéra de Nice

Original procedural exterior, rue Saint-François-de-Paule, Nice, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

White and rose opera house between the old town and the sea: six rose columns and an open loggia with four statues between two pavilions with round-headed crests, a rounded corner, a shallow dome over the hall and a gabled stage tower towards the quay.

Architect: François Aune, 1882–1885 (historical). 

- [Wikipedia: Opéra de Nice](https://fr.wikipedia.org/wiki/Op%C3%A9ra_de_Nice)
- [OSM mapped outline (way 137418626)](https://www.openstreetmap.org/way/137418626)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Opéra de Nice (façade nord).jpg — Qjafcc — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Op%C3%A9ra_de_Nice_(fa%C3%A7ade_nord).jpg)
- [Opéra de Nice IMG 1254.jpg — Alexander Migl — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Op%C3%A9ra_de_Nice_IMG_1254.jpg)
- [Gmach Opery w Nicei.jpg — Taktoperz77 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gmach_Opery_w_Nicei.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.272514,43.695458]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 32 to 40 × 54.6 m, turned -3° | IGN LiDAR HD |
| Pavilion eaves, crest | 22.3 m, about 26 m | IGN LiDAR HD and photograph |
| Hall dome | 26 m across, lantern 31–32 m | IGN LiDAR HD |
| Stage | 21.9 × 20.3 m, eaves 29.1 m, ridge 32.5 m | IGN LiDAR HD sections |

Replaced provider ways: 137418626. 

## Modelling choices and limits

Both fronts are set out on frontal photographs scaled by the measured width. The side fronts are seen only at a sharp angle: their windows are regular and estimated.

Statues, medallions and the carved crests are plain silhouettes. Lettering, flags, posters and lamps are left out. The quay is 1.4 m higher than the entrance, so in the 3D world the foot of the sea front is covered.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks opera-de-nice`
- Focused test: `node --test src/peregrine/landmarks/top-cities/opera-de-nice/opera-de-nice.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids opera-de-nice --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8,533 | 10 | 126,436 |
| far | 3,615 | 7 | 56,548 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
