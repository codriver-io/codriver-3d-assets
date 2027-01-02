# Palais de Tokyo

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The twin museum palace built for the 1937 International Exposition (Dondel, Aubert, Viard and Dastugue): a tall portico of plain columns round an open court, steps and carved walls down to an esplanade with a long pool, and two curved wings towards the Seine. The west wing is the Palais de Tokyo, the east wing the Musée d'Art Moderne de Paris.

Jean-Claude Dondel (1904–1989), André Aubert (1905–1987), Paul Viard (1880–1943) and Marcel Dastugue (1881–1970), built 1934–1937. Two of them died less than 70 years ago: rights to be decided by the owner. The reliefs are by Alfred Janniot (1889–1969) and are not reproduced.

- [Palais de Tokyo, Wikipedia (dates, architects)](https://fr.wikipedia.org/wiki/Palais_de_Tokyo)
- [OSM mapped outline (79219351, 79219308)](https://www.openstreetmap.org/way/79219351)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Port de La Bourdonnais à Paris le 4 février 2015 - 19.jpg — Lionel Allorge — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Port_de_La_Bourdonnais_%C3%A0_Paris_le_4_f%C3%A9vrier_2015_-_19.jpg)
- [Avenue de New York, Palais de Tokyo. Fortepan 101699.jpg — FOTO:Fortepan — ID 101699: Adományozó/Donor: Sugár Ferenc. archive copy at the Wayback Mac — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Avenue_de_New_York,_Palais_de_Tokyo._Fortepan_101699.jpg)
- [The Eiffel Tower over a Pond.jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:The_Eiffel_Tower_over_a_Pond.jpg)
- [Panorama at the Palais de Tokyo 2.jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Panorama_at_the_Palais_de_Tokyo_2.jpg)
- [Palais de Tokyo @ Paris (8436934087).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_de_Tokyo_@_Paris_(8436934087).jpg)
- [At Paris 2009 18.jpg — Photograph by Mike Peel (www.mikepeel.net). — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:At_Paris_2009_18.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.2972,48.8643]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 164 × 120 m, both wings | OSM ways |
| Portico | 22 m above the esplanade | LiDAR |
| River wings | about 17 m | LiDAR |
| Court | 3.5 m above the esplanade | LiDAR |

Replaced provider ways: 79219351, 79219308. 

## Modelling choices and limits

Both wings are modelled as one landmark because they share the portico. From avenue du Président Wilson the lower five metres are plain base in Cityscape; in Full 3D world the slope hides them.

The carved walls are suggested with plain mounds, not copied. The statues are reduced to a few silhouettes. Terrace furniture is left out. The ground falls from avenue du Président Wilson to the river; the model has one level, the esplanade, and in Full 3D world it stands at the middle of the slope.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-de-tokyo`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-de-tokyo/palais-de-tokyo.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-de-tokyo --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4017 | 12 | 72936 |
| far | 1906 | 7 | 35752 |

**Cityscape: verified. Full 3D world: verified.**
