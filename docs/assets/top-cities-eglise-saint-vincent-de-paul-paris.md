# Église Saint-Vincent-de-Paul

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

A temple between two towers above the place Franz-Liszt (Lepère and Hittorff, 1824–1844): a six-column Ionic porch with a carved gable, painted panels round the door, a gallery with the four evangelists, and two square towers with a clock and a calendar dial.

Jean-Baptiste Lepère (1761–1844) and Jacques Ignace Hittorff (1792–1867), built 1824–1844.

- [Église Saint-Vincent-de-Paul de Paris, Wikipedia (dates, architects)](https://fr.wikipedia.org/wiki/%C3%89glise_Saint-Vincent-de-Paul_de_Paris)
- [OSM mapped outline (63197162)](https://www.openstreetmap.org/way/63197162)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [StVincentdePaul vue.jpg — CarlottaOlmez — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:StVincentdePaul_vue.jpg)
- [Projet pour la façade de l'églie Saint-Vincent-de-Paul, place Franz Liszt, 10 ème arrondissement, Paris. D.13651.jpg — Hittorff, Jacques-Ignace (Cologne, 20–08–1793 - Paris, en 1867), architecte — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Projet_pour_la_fa%C3%A7ade_de_l%27%C3%A9glie_Saint-Vincent-de-Paul,_place_Franz_Liszt,_10_%C3%A8me_arrondissement,_Paris._D.13651.jpg)
- [P1290709 Paris X eglise St-Vincent-de-Paul rwk.jpg — Mbzt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:P1290709_Paris_X_eglise_St-Vincent-de-Paul_rwk.jpg)
- [EgliseSVPfaçadeSudNuit.JPG — Benchaum — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:EgliseSVPfa%C3%A7adeSudNuit.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.35183,48.879]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 91 × 36 m | OSM way and LiDAR |
| Towers | 43.6 m | LiDAR |
| Nave ridge | 31 m | LiDAR |
| Porch | columns about 11 m high, gable to 20.2 m | LiDAR and photographs |

Replaced provider ways: 63197162. 

## Modelling choices and limits

The platform is held at the level of the church; the ground falls away in front of it, so the steps end at the platform and the square keeps its own stairs.

The curved ramps and stairs of the square below the platform stay with the base map. The enamel panels are plain blue fields.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks eglise-saint-vincent-de-paul-paris`
- Focused test: `node --test src/peregrine/landmarks/top-cities/eglise-saint-vincent-de-paul-paris/eglise-saint-vincent-de-paul-paris.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids eglise-saint-vincent-de-paul-paris --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9969 | 13 | 152160 |
| far | 2722 | 8 | 48100 |

**Cityscape: verified. Full 3D world: verified.**
