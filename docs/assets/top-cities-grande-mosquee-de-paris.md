# Grande Mosquée de Paris

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The Moorish mosque of the Latin Quarter (1922–1926): a square minaret with tiled panels, a prayer hall under a green octagonal roof, an arcaded patio with white awnings, a garden court with water channels, and the baths with their small domes.

Maurice Tranchant de Lunel (d. 1932), Robert Fournez, Maurice Mantout and Charles Heubès, 1922–1926. The death dates of the last three are not confirmed.

- [Grande Mosquée de Paris, Wikipedia (dates, minaret of 33 m)](https://fr.wikipedia.org/wiki/Grande_Mosqu%C3%A9e_de_Paris)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Paris Mosque - DPLA - 0569686131191d17dfabbcc52e0f89a9.jpg — Department of State. Agency for International Development. 1961-10/1/1979 — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Mosque_-_DPLA_-_0569686131191d17dfabbcc52e0f89a9.jpg)
- [Mosque @ Paris (15354840596).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Mosque_@_Paris_(15354840596).jpg)
- [Minaret Grande Mosquée Paris - Paris V (FR75) - 2022-01-15 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Minaret_Grande_Mosqu%C3%A9e_Paris_-_Paris_V_(FR75)_-_2022-01-15_-_1.jpg)
- [Mosque, Paris.jpg — 1wkmdn — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Mosque,_Paris.jpg)
- [Grande Mosquée Paris - Paris V (FR75) - 2021-07-27 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_Mosqu%C3%A9e_Paris_-_Paris_V_(FR75)_-_2021-07-27_-_2.jpg)
- [Grande Mosquée Paris - Paris V (FR75) - 2021-07-27 - 5.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_Mosqu%C3%A9e_Paris_-_Paris_V_(FR75)_-_2021-07-27_-_5.jpg)
- [Paris Grand Mosque, 3 June 2015.jpg — Francisco Anzola — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Grand_Mosque,_3_June_2015.jpg)
- [Mosquée de Paris, Rue Geoffroy-Saint-Hilaire, 20 September 2015.jpg — Pergl Pergl from On the move — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Mosqu%C3%A9e_de_Paris,_Rue_Geoffroy-Saint-Hilaire,_20_September_2015.jpg)
- [Entrance of Mosquée de Paris, 13 December 2015.jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Entrance_of_Mosqu%C3%A9e_de_Paris,_13_December_2015.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3551,48.84205]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Minaret | 5.7 m square, 27 m to the merlons, 33.3 m in all | OSM 27 and 33; published 33 m |
| Prayer hall | 12.6 m walls, green roof to 21.2 m | LiDAR 13 and 21 |
| Patio | 20.6 × 29 m, walls 10.6 m, awnings 13 m | LiDAR |
| Garden court | galleries of 7.9 m | LiDAR 8.2–8.8 |
| Baths | 6.6 m, dome 10 m | LiDAR 6.5–8.8 |

Ground owned by the model: garden court, patio, prayer hall and baths: none. 

## Modelling choices and limits

The courts are open, with their own paving, beds and water, because they are what the mosque shows from above.

Tile and stucco patterns are reduced to a plain lattice; no writing is shown. The street trees stay with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks grande-mosquee-de-paris`
- Focused test: `node --test src/peregrine/landmarks/top-cities/grande-mosquee-de-paris/grande-mosquee-de-paris.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids grande-mosquee-de-paris --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18097 | 14 | 252520 |
| far | 4854 | 7 | 64920 |

**Cityscape: verified. Full 3D world: verified.**
