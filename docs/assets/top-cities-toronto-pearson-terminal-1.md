# Toronto Pearson Airport Terminal 1

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Mississauga, Canada, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Toronto Pearson Terminal 1: the great hall as a slice of a ring under one shallow curved metal roof, eleven glazed strips fanned across it, tall glass towards the kerb with tall white props that lean slightly inwards, arched glazed ends, the round apron control tower with its two-storey drum and flared cab behind, and the curving concourse with its long piers.

Architect: Skidmore, Owings & Merrill, Moshe Safdie (born 1938, living) and Adamson Associates, 2004; living. The owner decides about rights before publication.

- [Toronto Pearson International Airport (Wikipedia)](https://en.wikipedia.org/wiki/Toronto_Pearson_International_Airport)
- [OSM mapped outline (way 59439578)](https://www.openstreetmap.org/way/59439578)
- [Natural Resources Canada HRDEM (1 m surface and terrain models) (Open Government Licence - Canada) and City of Toronto orthophotos (Open Government Licence - Toronto): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Toronto Pearson Airport - Terminal 1.JPG — Qyd — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Toronto_Pearson_Airport_-_Terminal_1.JPG)
- [Toronto-pearson aerial (cropped).JPG — Qyd — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Toronto-pearson_aerial_%28cropped%29.JPG)
- [Terminal 1 (4395427754).jpg — Tino Rossini from Toronto, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Terminal_1_%284395427754%29.jpg)
- [TorontoAirPort1 (2411410613).jpg — rdoroshenko — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:TorontoAirPort1_%282411410613%29.jpg)
- [Terminal 1 at Pearson Airport, November 16 2025.jpg — Dillan Payne — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Terminal_1_at_Pearson_Airport%2C_November_16_2025.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.6122, 43.6813]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall roof | 204.4 m above sea level at the crest, 34.4 m over the apron | HRDEM surface at nine radii |
| Hall plan | Kerb-side arc of 193.9 m radius, 82 m deep, 95 degrees | Circle fitted through 28 mapped points (residual under 0.6 m) |
| Eave at the kerb | 27 m | HRDEM |
| Concourse and piers | 20.4 m | HRDEM |
| Low east pier | 7.6 m | HRDEM |
| Control tower | 69 m over the apron | HRDEM; drum, neck and cab proportions from photographs |
| Roof lights | 11, about 8.55 degrees apart | Orthophoto |

Replaced provider outlines: 59439578. The parking garage, the people-mover station and the service building to the north-west keep their mapped outlines.

## Modelling choices and limits

The hall is set out by angle and radius from the fitted circle; its roof follows the measured section. Piers are one flat level with a raised metal roof along the middle; boarding corridors are plain boxes on one leg.

Signs, airline names, aircraft and loading bridges are left out. The raised departures road, its kerb canopies, the two footbridges, the parking garage and the people-mover station stay as mapped. Ground level is taken at the apron; the landside road lies about 5 m lower in reality. The round ends of the south pier are simplified and their height is assumed, because the surface model has a gap there.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks toronto-pearson-terminal-1`
- Focused test: `node --test src/peregrine/landmarks/top-cities/toronto-pearson-terminal-1/toronto-pearson-terminal-1.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids toronto-pearson-terminal-1 --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 31756 | 9 | 369384 |
| far | 5496 | 6 | 70240 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
