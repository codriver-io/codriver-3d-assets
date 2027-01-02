# Aéroport Nice-Côte d’Azur, Terminal 1

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Nice, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

Terminal 1 of Nice’s airport beside the Promenade des Anglais: a hall 138 m long under two concave white slatted roofs that sweep up to a glazed crest, slate-blue steel arms that hook down over the road and the airside walkway, the older beige airport building with its small former tower, and the control tower, a white ribbed shaft inside eight free-standing columns with a flared dark glass cab.

- [Aéroport de Nice-Côte d’Azur, Wikipedia (French)](https://fr.wikipedia.org/wiki/Aéroport_de_Nice-Côte_d'Azur)
- [OSM mapped outline (way 1230154054)](https://www.openstreetmap.org/way/1230154054)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lotnisko Nicea - panoramio (3).jpg — MSzybalski — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lotnisko_Nicea_-_panoramio_(3).jpg)
- [Nice Airport Terminal 1, October 2020.jpg — Olivier Cleynen — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nice_Airport_Terminal_1,_October_2020.jpg)
- [Nice cote azur terminal 1.jpg — Kevinbeets1995 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nice_cote_azur_terminal_1.jpg)
- [Terminal 1 Nice Côte d'Azur Airport in 2014.jpg — Mike_fleming — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Terminal_1_Nice_C%C3%B4te_d'Azur_Airport_in_2014.jpg)
- [Nice tour de controle.JPG — Abxbay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Nice_tour_de_controle.JPG)
- [1991-09-11 Frankreich Nizza Flughafen f.jpg — Lothar Weber — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:1991-09-11_Frankreich_Nizza_Flughafen_f.jpg)
- [NCE Terminal 1, March 2021.jpg — Olivier Cleynen — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:NCE_Terminal_1,_March_2021.jpg)
- [Lotnisko Nicea - panoramio (2).jpg — MSzybalski — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lotnisko_Nicea_-_panoramio_(2).jpg)
- [Airport, Nice, Provence-Alpes-Côte d'Azur, France - panoramio.jpg — M.Strīķis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Airport,_Nice,_Provence-Alpes-C%C3%B4te_d'Azur,_France_-_panoramio.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.2133105,43.6651269]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall | 138 × 91 m, eaves 17 and 15 m, crest 26 m | LiDAR and orthophoto |
| Control tower | 14.4 m across the columns, roof 40 m | LiDAR and OSM way 672133163 |
| Old airport building | 40 × 13 m, 17 m high; former tower 24 m | LiDAR and OSM |
| West halls | 136 m long, 12.1 m high | LiDAR |
| Arms | 8 frames, 19.5 m apart | Orthophoto; height estimated |
| Axis | long side at 81.5° | Orthophoto and OSM |

Replaced provider ways: 1230154054, 1230156464, 1230154055, 672133163, 1229256665, 1229256664, 1229256663, 1229256174, 1229256242, 1229444838, 1229444839, 1229444837. 

## Modelling choices and limits

The hall follows the measured section across the building, stepped like its rows of slats. The arms and the white louvred box over the road are set out on the aerial photo, with heights estimated from photographs because the survey passes through the open lattice. The rooflights of the west halls stand slightly above their roof.

Terminal 2, the tram stop, the long low pier west of the terminal, the office block north of the tower, the boarding bridges, all lettering and the aerials on the tower are left out. The west halls, the annex and the interior of the glazed ends are simplified. The road side stands about 2 m above the apron on site; the model uses one ground plane between the two.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-nice-cote-d-azur`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-nice-cote-d-azur/aeroport-nice-cote-d-azur.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-nice-cote-d-azur --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 22521 | 13 | 292508 |
| far | 8559 | 8 | 108136 |

**Cityscape: verified. Full 3D world: verified.**
