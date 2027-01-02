# Pont Wilson

Original procedural exterior, Lyon, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The white stone-faced arch bridge of 1918 over the Rhône, rebuilt in 1948 after the war. The model shows its four flat river arches with voussoir rings, the small round arches that open the spandrels beside each pier, the paired columns standing on rounded cutwaters, the massive bank pier with its extra arch over the quay, and the stone balustrade on a corbelled cornice.

- [Wikipedia: Pont Wilson (Lyon)](https://fr.wikipedia.org/wiki/Pont_Wilson_%28Lyon%29)
- [OSM mapped position](https://www.openstreetmap.org/#map=17/45.76007/4.83931)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont-R09-Wilson-02.JPG — Basilio — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont-R09-Wilson-02.JPG)
- [Pont-R09-Wilson-04.JPG — Basilio — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont-R09-Wilson-04.JPG)
- [Pont-R09-Wilson-06.JPG — Basilio — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont-R09-Wilson-06.JPG)
- [Lyon pont Wilson1.JPG — Frachet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_pont_Wilson1.JPG)
- [Lyon pont Wilson12.JPG — Frachet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_pont_Wilson12.JPG)
- [Wilson Bridge, Lyon.jpg — Loris — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Wilson_Bridge,_Lyon.jpg)
- [Pont Wilson (Lyon, 2026).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Wilson_%28Lyon,_2026%29.jpg)
- [Pont Wilson - Lyon III (FR69) - 2026-08-23 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Wilson_-_Lyon_III_%28FR69%29_-_2026-08-23_-_1.jpg)
- [Pont Wilson (Lyon, 2026, 2).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Wilson_%28Lyon,_2026,_2%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.839306, 45.760068]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 199 m between the abutments | air photograph; Wikipedia gives 245 m with the approaches |
| River spans | 28, 44.5, 50 and 43.6 m clear | piers read from the air photograph and LiDAR |
| Bank arch | 12.4 m clear | air photograph; rise estimated from photographs |
| Width | 20.6 m over the cornice | measured on LiDAR; Wikipedia gives 20 m |
| Deck height | 7.9 m above the river at the quays, 9.9 m in the middle | measured on LiDAR |
| Rings, spandrel arches, columns |  | proportions estimated from photographs |

Replaced provider ways: none. The bridge has no building outline.

## Modelling choices and limits

The Rhône lies 7.8 m below. Set-out frame: u runs along the axis from (-94.8, -7.3), z across it, turned 4.2 degrees.

The column capitals are plain, the balusters are square, and the floodlights on the cutwaters are left out. The first arch by the Presqu’île is partly hidden by the quay in the photographs, so its spandrels are assumed to match the others.

## Road fitting

199 m from street to street; the road rises to 1.9 m over the line between its two ends, 3.5 % at the steepest. The structure reaches 10.3 m below the streets, and 11.0 m above them with its lamps and railings. Axis, carriageways and road height: `pont-wilson-lyon-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-wilson-lyon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-wilson-lyon/pont-wilson-lyon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-wilson-lyon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18,076 | 10 | 242,324 |
| far | 4,972 | 8 | 82,340 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**
