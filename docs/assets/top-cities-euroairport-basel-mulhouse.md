# EuroAirport

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Saint-Louis, Haut-Rhin, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The passenger terminal of the binational EuroAirport: a long glazed hall under a thin overhanging roof on tree-shaped columns, the older core with the control tower, and a Y-shaped pier joined at a round dome.

**Architect:** Terminal opened 1970; Y pier from 1999, north and south extensions 2002–2005. The architects could not be established from the sources consulted.

- [EuroAirport, Wikipedia](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_B%C3%A2le-Mulhouse-Fribourg)
- [OSM mapped outline (way 481916833)](https://www.openstreetmap.org/way/481916833)
- [OSM mapped outline (way 481916860)](https://www.openstreetmap.org/way/481916860)
- [OSM mapped outline (way 482924036)](https://www.openstreetmap.org/way/482924036)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aéroport Bâle-Mulhouse.jpg — Fanny Schertzer — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_B%C3%A2le-Mulhouse.jpg)
- [Aéroport Bâle-Mulhouse 2.jpg — Fanny Schertzer — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_B%C3%A2le-Mulhouse_2.jpg)
- [Basle Mulhouse Freiburg - panoramio.jpg — x30ffx — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basle_Mulhouse_Freiburg_-_panoramio.jpg)
- [German Navy Dornier 228 at Basle Airport in March 1987.jpg — Eduard Marmet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:German_Navy_Dornier_228_at_Basle_Airport_in_March_1987.jpg)
- [British Airways Concorde G-BOAC.jpg — Eduard Marmet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:British_Airways_Concorde_G-BOAC.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.5304,47.599]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Terminal hall | about 182 × 79 m, roof 19 m above the apron | OSM way 481916833; LiDAR HD on ground 268.1 m |
| Control tower | cab roof 43.5 m, top 45 m (mast to 51.5 m estimated) | LiDAR HD |
| Old core | roof 16 m, court 12.3 m | LiDAR HD |
| Pier | concourse 9 m, spine 9.6 m, side wings 4.6 m | LiDAR HD; OSM ways 1121220892/3 |
| Dome | 16 m radius, 16.4 m high | BD ORTHO, LiDAR HD |
| Road side | ground about 5 m below the apron | LiDAR HD ground model |

Replaced mapped objects: way 481916833, way 481916860, way 482924036, way 1121220892, way 1121220893. The departures viaduct (way 482924039), car parks, hangars and aircraft stands are left to the base map.

## Modelling choices and limits

y=0 is the apron; a terrain pad holds the land under the terminal and pier at that level and lets it fall to the road outside. The road front shows its glass from apron level up.

The lower arrivals storey on the road side is hidden below the pad. Column spacing, louvres, entrance canopies, gate stubs and the facade grids are estimated from photographs. The pier outline is simplified from the mapped one. No lettering.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks euroairport-basel-mulhouse`
- Focused test: `node --test src/peregrine/landmarks/top-cities/euroairport-basel-mulhouse/euroairport-basel-mulhouse.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids euroairport-basel-mulhouse --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14897 | 13 | 211496 |
| far | 5133 | 7 | 79632 |

**Cityscape: not tested. Full 3D world: not tested.**
