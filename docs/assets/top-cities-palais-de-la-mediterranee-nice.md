# Palais de la Méditerranée

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, promenade des Anglais, Nice, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The white art deco front of the promenade des Anglais: five arches with bowl-shaped balconies under a colonnade that is open to the sky behind it, between two pavilions carrying sculptured pylons, with a modern hotel round a raised court.

Architect: Charles and Marcel Dalmas, 1928–1929 (Charles died 1938; the date for Marcel is not verified), reliefs by Antoine Sartorio (died 1988); hotel behind the listed fronts, 2004. Second architect, sculptor and the hotel of 2004 are recent; the owner decides before publishing.

- [French Ministry of Culture: Palais de la Méditerranée](https://www.culture.gouv.fr/regions/drac-provence-alpes-cote-d-azur/politique-et-actions-culturelles/architecture-contemporaine-remarquable-en-paca/le-label-architecture-contemporaine-remarquable-en-provence-alpes-cote-d-azur/label-acr-alpes-maritimes/nice/nice-palais-de-la-mediterranee)
- [Mérimée PA00080807](https://pop.culture.gouv.fr/notice/merimee/PA00080807)
- [OSM mapped outline (way 140218184)](https://www.openstreetmap.org/way/140218184)
- [OSM mapped outline (way 140218404)](https://www.openstreetmap.org/way/140218404)
- [OSM mapped outline (way 140218654)](https://www.openstreetmap.org/way/140218654)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Palais de la Méditerranée (Nice).jpg — Florent Pécassou — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_de_la_M%C3%A9diterran%C3%A9e_(Nice).jpg)
- [Nice-CP-anté40-27.jpg — Auteur anonyme - éditeur Giletta — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Nice-CP-ant%C3%A940-27.jpg)
- [Palais de la Méditerranée (Nice) vue en mars 2022.JPG — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_de_la_M%C3%A9diterran%C3%A9e_(Nice)_vue_en_mars_2022.JPG)
- [CASINO (7475443758).jpg — Metro Centric — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:CASINO_(7475443758).jpg)
- [CASINO (7475444636).jpg — Metro Centric — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:CASINO_(7475444636).jpg)
- [Casino dans le Palais de la Méditerranée (Nice) en mars 2022.JPG — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Casino_dans_le_Palais_de_la_M%C3%A9diterran%C3%A9e_(Nice)_en_mars_2022.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.263,43.6953]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Sea front | 64 m wide, turned -7° | IGN LiDAR HD |
| Cornice, parapet, pylons | 22.6 m, 26.8 m, 31.8 m | IGN LiDAR HD sections |
| Arches | 5.2 m wide, 6.67 m apart | Scaled on a frontal photograph |
| Front court | 30.5 × 15.7 m, floor at 10.4 m | IGN LiDAR HD |
| Hotel roof | 31 m | IGN LiDAR HD |

Replaced provider ways: 140218184, 140218404, 140218654. 

## Modelling choices and limits

The front is set out from two almost frontal photographs scaled by the distance between the pylons. The return front on rue du Congrès has four bays like the pavilions, estimated from the aerial picture. Rear windows are regular.

The reliefs of sea horses and women, the heads and the ironwork are plain silhouettes. Lettering, awnings, the figure on the balcony and terrace furniture are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-de-la-mediterranee-nice`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-de-la-mediterranee-nice/palais-de-la-mediterranee-nice.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-de-la-mediterranee-nice --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13,588 | 8 | 178,188 |
| far | 5,337 | 4 | 64,948 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
