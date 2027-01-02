# Pont Saint-Jean

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Bordeaux, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The low concrete road bridge that has linked the Saint-Jean station quarter to the right bank since 1965: a six-lane deck on three prestressed ribs, carried by groups of three round columns.

**Architect:** Designer not named in the sources read; opened 4 April 1965. If a designer is identified they are likely to be recent (rights to check).

- [Pont Saint-Jean, Wikipedia](https://fr.wikipedia.org/wiki/Pont_Saint-Jean_(Bordeaux))
- [Sixense, inspection du pont Saint-Jean à Bordeaux (474 m, 1965, prestressed concrete deck)](https://www.sixense-group.com/newsroom/inspection-du-pont-saint-jean-a-bordeaux-expertise-materiaux)
- [Structurae, passerelle Eiffel (neighbouring bridge: spans 57 + 5 x 77 + 57 m)](https://structurae.net/fr/ouvrages/passerelle-eiffel)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Bordeaux - Pont Saint-Jean -1.JPG — Jacques MOSSOT — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_-_Pont_Saint-Jean_-1.JPG)
- [Bordeaux - Pont Saint-Jean -2.JPG — Jacques MOSSOT — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_-_Pont_Saint-Jean_-2.JPG)
- [Bordeaux -pont St Jean et passerelle Eiffel vus depuis la flèche Saint-Michel.JPG — Langladure — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_-pont_St_Jean_et_passerelle_Eiffel_vus_depuis_la_fl%C3%A8che_Saint-Michel.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.5538,44.832637]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 474 m | published (Sixense, Wikipedia) |
| Deck width | 26.5 m | IGN LiDAR HD cross-section |
| Road height | 8.45 m over the quay at the crown, 6.3–6.9 m at the ends; 1.6 m more over the river | LiDAR HD profile |
| Spans | five of 77 m and two of 44.5 m | inferred: four piers visible in a photograph at the rhythm of the neighbouring railway bridge, whose 77 m spans are published |
| Ribs and columns | three ribs 3.4 m wide; three columns 2.5 m across per pier | type published (three ribs); sizes estimated from photographs |

Replaced mapped objects: none. The approach roads, the quay ramps and the railway bridge upstream are left to the base map.

## Modelling choices and limits

The deck is a gentle parabola fitted to the surveyed profile. The wide downstream pavement and the two strips between the lanes follow the aerial image.

Pier positions are inferred, not surveyed. Rib depth, column size, lamp positions and railing pattern are estimated.

## Road fitting

480 m from street to street; the road rises to 6.5 m over the line between its two ends, 5.3 % at the steepest. The structure reaches 17.8 m below the streets, and 16.4 m above them with its lamps and railings. Axis, carriageways and road height: `pont-saint-jean-bordeaux-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-saint-jean-bordeaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-saint-jean-bordeaux/pont-saint-jean-bordeaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-saint-jean-bordeaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9,722 | 8 | 314,972 |
| far | 3,872 | 4 | 134,440 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**
