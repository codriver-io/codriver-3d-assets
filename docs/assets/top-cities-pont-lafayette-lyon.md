# Pont Lafayette

Original procedural exterior, Lyon, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The steel arch bridge of 1888 to 1890 over the Rhône, in line with the cours Lafayette. The model shows its three flat arches of violet-grey steel with their close rows of posts, the pale blue cast railings, and the two stone piers whose rounded heads carry reclining allegories of the Rhône and the Saône in niches, under small balconies with flagpoles.

- [Wikipedia: Pont Lafayette (Lyon)](https://fr.wikipedia.org/wiki/Pont_Lafayette_%28Lyon%29)
- [OSM mapped position](https://www.openstreetmap.org/#map=17/45.76356/4.83984)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont-R08-Lafayet-02.JPG — Basilio — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont-R08-Lafayet-02.JPG)
- [Pont-R08-Lafayet-04.JPG — Basilio — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont-R08-Lafayet-04.JPG)
- [Pont-R08-Lafayet-10.JPG — Basilio — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont-R08-Lafayet-10.JPG)
- [Pont Lafayette (Lyon) en 2008.jpg — Michiel1972 — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lafayette_%28Lyon%29_en_2008.jpg)
- [Lyon pont Lafayette.JPG — Frachet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_pont_Lafayette.JPG)
- [Lyon pont Lafayette2.JPG — Frachet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_pont_Lafayette2.JPG)
- [Lafayette bridge - Lyon, France - panoramio.jpg — Sergey Ashmarin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lafayette_bridge_-_Lyon,_France_-_panoramio.jpg)
- [Garde-corps du pont Lafayette (Lyon), détail.jpg — TCY — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Garde-corps_du_pont_Lafayette_%28Lyon%29,_d%C3%A9tail.jpg)
- [Lyon 2e - Pont Lafayette - Depuis la rive droite du Rhône, en aval.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_2e_-_Pont_Lafayette_-_Depuis_la_rive_droite_du_Rh%C3%B4ne,_en_aval.jpg)
- [Chaussée du pont Lafayette (Lyon, 2026).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chauss%C3%A9e_du_pont_Lafayette_%28Lyon,_2026%29.jpg)
- [Pont Lafayette - Lyon II (FR69) - 2026-08-23 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lafayette_-_Lyon_II_%28FR69%29_-_2026-08-23_-_1.jpg)
- [Pont Lafayette - Lyon II (FR69) - 2026-08-23 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lafayette_-_Lyon_II_%28FR69%29_-_2026-08-23_-_3.jpg)
- [Lyon 3e - Pont Lafayette - Emblème de la ville 1888-1890 (avril 2019).jpg — Sebleouf — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_3e_-_Pont_Lafayette_-_Embl%C3%A8me_de_la_ville_1888-1890_%28avril_2019%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.839842, 45.763556]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 185 m between the abutments | air photograph; Wikipedia gives 205 m with the approaches |
| Spans | 45, 65.7 and 61.5 m clear | piers read from the air photograph; Wikipedia gives a span of 67 m |
| Width | 21.2 m | measured on LiDAR and the air photograph; Wikipedia gives 22 m |
| Deck height | 7.7 m above the river at the quays, 8.5 m in the middle | measured on LiDAR |
| Arches, posts, pier heads |  | proportions estimated from photographs |

Replaced provider ways: none. The bridge has no building outline.

## Modelling choices and limits

The Rhône lies 7.6 m below. Set-out frame: u runs along the axis from (-100.1, 1.1), z across it.

The sculpted groups are reduced to a seated figure and an animal in rounded masses; the coats of arms, the flags and the trolleybus wires are left out. The number of inner ribs is estimated.

## Road fitting

185 m from street to street; the road rises to 0.9 m over the line between its two ends, 1.8 % at the steepest. The structure reaches 9.7 m below the streets, and 11.4 m above them with its lamps and railings. Axis, carriageways and road height: `pont-lafayette-lyon-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets. The map draws the two directions as one-way roads 3 m either side of the axis; the ends take their height from those.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-lafayette-lyon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-lafayette-lyon/pont-lafayette-lyon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-lafayette-lyon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19,362 | 14 | 250,744 |
| far | 4,804 | 10 | 78,480 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**
