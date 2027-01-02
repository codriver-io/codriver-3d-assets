# Galeries Lafayette Haussmann

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The flagship department store on boulevard Haussmann (Georges Chedanne and Ferdinand Chanut, from 1907): long stone fronts with balconies over a red awning, bright glazed floors stepped back above them, and the great glass dome of 1912 sunk in the roof terrace.

Georges Chedanne (1861–1940) and Ferdinand Chanut (1872–1961), 1907–1912; upper floors 1930s–1950s. Chanut died less than 70 years ago: rights to be decided by the owner.

- [Galeries Lafayette Haussmann, Wikipedia (dates, architects, dome)](https://fr.wikipedia.org/wiki/Galeries_Lafayette_Haussmann)
- [OSM mapped outline (69224062)](https://www.openstreetmap.org/way/69224062)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Paris desde Lafayette (4412329478).jpg — Cabruta08 — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_desde_Lafayette_(4412329478).jpg)
- [France - Paris, La Opera, Galleries Lafayette - panoramio.jpg — randreu — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:France_-_Paris,_La_Opera,_Galleries_Lafayette_-_panoramio.jpg)
- [Magasin Galeries Lafayette (Paris) (2).jpg — Gzen92 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Magasin_Galeries_Lafayette_(Paris)_(2).jpg)
- [Gallerie Lafayette Parigi.jpg — Dennmes3 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gallerie_Lafayette_Parigi.jpg)
- [Galeries Lafayette (51723271767).jpg — Miguel Mendez — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Galeries_Lafayette_(51723271767).jpg)
- [Paris, Galeries Lafayette Haussmann.jpg — Dr. Thomas Liptak — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris,_Galeries_Lafayette_Haussmann.jpg)
- [People at the top of Galeries Lafayette.jpg — Tangopaso — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:People_at_the_top_of_Galeries_Lafayette.jpg)
- [Louvre - Laffayette Haussmann 29.jpg — Álvaro de la Paz Franco — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Louvre_-_Laffayette_Haussmann_29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.332,48.8737]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 140 × 100 m | OSM way |
| Cornice | about 22 m | LiDAR and photographs |
| Terrace | about 36.2 m | LiDAR |
| Dome | 31 m across, crown about 41 m | OSM building part and LiDAR |

Replaced provider ways: 69224062. 

## Modelling choices and limits

The dome is seen from above through the well in the terrace, which is how the map camera meets it; from the street the balconies, awning and glazed top floors carry the look.

Signs, posters and lettering are left out. Roof plant is simplified. The men’s and home stores across the street stay with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks galeries-lafayette-haussmann`
- Focused test: `node --test src/peregrine/landmarks/top-cities/galeries-lafayette-haussmann/galeries-lafayette-haussmann.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids galeries-lafayette-haussmann --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16990 | 13 | 230016 |
| far | 4448 | 7 | 58868 |

**Cityscape: verified. Full 3D world: verified.**
