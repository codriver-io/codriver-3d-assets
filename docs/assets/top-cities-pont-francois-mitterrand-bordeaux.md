# Pont François-Mitterrand

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Bègles / Bouliac (Bordeaux), France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The Bordeaux ring road’s southern crossing of the Garonne, opened in December 1993 as the Pont d’Arcins: twin concrete box girders in shallow arches, 642 m long, on flared piers, with green railings.

**Architect:** Architect not named in the sources read; built 1992–1993 (recent, rights to check).

- [Pont François-Mitterrand, Wikipedia](https://fr.wikipedia.org/wiki/Pont_Fran%25C3%25A7ois-Mitterrand_(Bordeaux))
- [Structurae, pont François-Mitterrand (variable-depth prestressed concrete box girders, 1993)](https://structurae.net/fr/ouvrages/pont-francois-mitterrand)
- [Préfecture de Nouvelle-Aquitaine, press kit on the Arcins footbridge, 19 December 2025 (642 m, two decks of about 15 m, six piers)](https://www.prefectures-regions.gouv.fr/irecontenu/telechargement/122413/908287/file/2025-12-19-DP%20PasserelleArcins.pdf)
- [OSM mapped outline (way 458700724)](https://www.openstreetmap.org/way/458700724)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont François-Mitterrand, Bordeaux1.JPG — Glabb — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Fran%C3%A7ois-Mitterrand,_Bordeaux1.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.527684,44.807489]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 642 m | published press kit; OSM bridge outline |
| Decks | two of 15 m, 1 m apart | press kit; IGN LiDAR HD cross-section 31 m |
| Road height | 10.8 m over the bank at the crown | LiDAR HD profile |
| Piers | six pairs at 104 m, side spans 61 m and 61 m | number published; spacing inferred from the length and the photograph |
| Girder depth | 5.4 m at the piers, 2.5 m at mid-span | estimated from the photograph |

Replaced mapped objects: way 458700724. Approach viaducts, slip roads, sign gantries and the footbridge being built under the deck are left out.

## Modelling choices and limits

One straight axis, laid midway between the mapped carriageways, fits the mapped outline within about two metres until the last few metres of the west bank, where the road begins to curve.

Pier spacing, girder depth, pier shape and lamp positions are estimated. The roadway is drawn as one surface over both girders, with the lanes the map has (four and three) and the barrier on their common edge, 1.75 m off the middle; in reality a narrow gap parts the two decks.

## Road fitting

650 m from street to street; the road rises to 9.7 m over the line between its two ends, 6.0 % at the steepest. The structure reaches 19.9 m below the streets, and 21.1 m above them with its lamps and railings. Axis, carriageways and road height: `pont-francois-mitterrand-bordeaux-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-francois-mitterrand-bordeaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-francois-mitterrand-bordeaux/pont-francois-mitterrand-bordeaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-francois-mitterrand-bordeaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15,834 | 8 | 490,304 |
| far | 5,372 | 4 | 179,476 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**
