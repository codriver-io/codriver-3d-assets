# Gare Jean-Talon (Park Avenue station)

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Canadian Pacific's former Park Avenue station of 1931, a limestone front with four fluted columns in antis between end pavilions, tall dark glazed bays and a set-back attic with three arched windows.

Architect and year: Colin M. Drewitt (1931), for the Canadian Pacific Railway.

- [Gare Jean-Talon (Park Avenue station) (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_Jean-Talon)
- [Parc station (Montreal), English Wikipedia](https://en.wikipedia.org/wiki/Parc_station_(Montreal))
- [OSM mapped outline (way 46867741)](https://www.openstreetmap.org/way/46867741)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Gare Jean-Talon 03.jpg — Bohemian Baltimore — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Jean-Talon_03.jpg)
- [Gare Jean-Talon 02.jpg — Bohemian Baltimore — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Jean-Talon_02.jpg)
- [Gare Jean-Talon 01.jpg — Bohemian Baltimore — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Jean-Talon_01.jpg)
- [Gare Jean-Talon 04.jpg — Bohemian Baltimore — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Jean-Talon_04.jpg)
- [Park Avenue Station (378624351).jpg — Sandra Cohen-Rose and Colin Rose from Montreal, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Park_Avenue_Station_(378624351).jpg)
- [Park Avenue Station (378625462).jpg — Sandra Cohen-Rose and Colin Rose from Montreal, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Park_Avenue_Station_(378625462).jpg)
- [Park Avenue Station (378627255).jpg — Sandra Cohen-Rose and Colin Rose from Montreal, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Park_Avenue_Station_(378627255).jpg)
- [Park Avenue Station (378630932).jpg — Sandra Cohen-Rose and Colin Rose from Montreal, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Park_Avenue_Station_(378630932).jpg)
- [Canadian Pacific Railway Park Ave. Station (1895937048).jpg — Sandra Cohen-Rose and Colin Rose from Montreal, Canada — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Canadian_Pacific_Railway_Park_Ave._Station_(1895937048).jpg)
- [Canadian Pacific Railway Park Ave. Station (1895933956).jpg — Sandra Cohen-Rose and Colin Rose from Montreal, Canada — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Canadian_Pacific_Railway_Park_Ave._Station_(1895933956).jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.62379, 45.53053]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main block | about 39.4 × 31 m | OSM w46867741; aerial |
| Attic parapet | 17.8 m, stepped centre 18.8 m | LiDAR 17-18 m |
| Corner pavilions | 14.6 m | LiDAR 14 m |
| Portico and cornice | 12.1 m, parapet 13.2 m | photo proportion; LiDAR 11 m roof |
| Low side wings | 4.5 to 6 m | LiDAR |
| Columns | four, about 1.2 m across and 9 m tall, between two antae | photographs |

Replaced provider objects: 46867741.

## Modelling choices and limits

One rigid frame turned so that the front faces compass 113°. Fluted columns as star-section shafts in front of a recessed wall with real window openings; bracketed cornice; four corner pavilions; attic with three segmental-arched windows and a stepped parapet; low wings and the rear annex inside the same OSM outline.

The rear and side faces were not photographed: their windows are guessed from the front. The lettering on the frieze, the tenant banners, the carved heads and medallions are only suggested or left out. The metro entrance, its glass corridor and the neighbouring taller buildings (including the glazed block seen beyond the north wing) are not part of the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-jean-talon-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-jean-talon-montreal/gare-jean-talon-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-jean-talon-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3908 | 6 | 60008 |
| far | 1958 | 6 | 34204 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
