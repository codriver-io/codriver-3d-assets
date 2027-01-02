# Palais Longchamp

Original procedural exterior, boulevard Jardin zoologique, Marseille, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

A Second Empire water palace: a triumphal arch over a rock cascade, two quarter-circle colonnades and end pavilions, and the two museums on either side.

Architect: Henri-Jacques Espérandieu, 1862–1869 (died 1874). 

- [Wikipedia: Palais Longchamp](https://fr.wikipedia.org/wiki/Palais_Longchamp)
- [OSM mapped outline (way 68979506)](https://www.openstreetmap.org/way/68979506)
- [OSM mapped outline (way 68977626)](https://www.openstreetmap.org/way/68977626)
- [OSM mapped outline (way 68980528)](https://www.openstreetmap.org/way/68980528)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Palais Longchamp - Marseille - France — pepsiline — pdm 1.0; comparison only](https://www.flickr.com/photos/28709821@N00/4664092610)
- [Palais Longchamp 2.jpg — kallerna — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Longchamp_2.jpg)
- [01Marsele 9.jpg — Orgio89 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:01Marsele_9.jpg)
- [20211113.Marseille.Palais Longchamp.-011.jpg — Bybbisch94, Christian Gebhardt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20211113.Marseille.Palais_Longchamp.-011.jpg)
- [20211113.Marseille.Palais Longchamp.-013.jpg — Bybbisch94, Christian Gebhardt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20211113.Marseille.Palais_Longchamp.-013.jpg)
- [20211113.Marseille.Palais Longchamp.-014.jpg — Bybbisch94, Christian Gebhardt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20211113.Marseille.Palais_Longchamp.-014.jpg)
- [20211113.Marseille.Palais Longchamp.-017.jpg — Bybbisch94, Christian Gebhardt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20211113.Marseille.Palais_Longchamp.-017.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.3945,43.3043]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Water tower | 15.4 × 9.7 m, cornice 23.6 m, crown 34.6 m | IGN LiDAR HD, 1.5 m sections |
| Colonnades | radii 14.6 and 19.5 m, top 16.2 m | OSM way 68979506; LiDAR HD |
| Museums | about 63 × 28 m each, 19.4 m to the cornice, 22.7 m to the ridge | OSM ways 68976388 and 68977335; LiDAR HD |
| Pavilions | 6.6 × 10 m, crown 26.5 m | LiDAR HD; proportions on photographs |

Replaced provider ways: 68979506, 68977626, 68980528, 68976388, 68977335. 

## Modelling choices and limits

Both museums share one mirrored plan, shifted 5 m along the axis on the south side as mapped. Column count per colonnade is set to twelve bays, estimated on photographs.

The garden falls about 12 m from the park behind to the basin in front; the model stands on one level, the museum forecourt, so the lower cascade, basin and lawns are left out. The pool at the foot of the rock is drawn at that level. Statues and reliefs are plain turned figures; inscriptions are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-longchamp`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-longchamp/palais-longchamp.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-longchamp --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 30990 | 10 | 406000 |
| far | 7757 | 7 | 105912 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
