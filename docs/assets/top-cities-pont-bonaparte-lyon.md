# Pont Bonaparte

Original procedural exterior, Lyon, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The bridge between Bellecour and the cathedral of Saint-Jean, rebuilt from 1946 to 1950 as three arches of reinforced concrete clad in Hauteville stone. The model shows the wide middle arch, the two smaller side arches, the tall pointed pier heads that rise through the parapet and the parapet on its row of small arches.

- [Wikipedia: Pont Bonaparte](https://fr.wikipedia.org/wiki/Pont_Bonaparte)
- [OSM mapped position](https://www.openstreetmap.org/#map=18/45.75947/4.82870)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont-S11-Bonaparte-01.JPG — Basilio — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Pont-S11-Bonaparte-01.JPG)
- [Pont-S11-Bonaparte-03.JPG — Basilio — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Pont-S11-Bonaparte-03.JPG)
- [Pont-S11-Bonaparte-05.JPG — Basilio — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Pont-S11-Bonaparte-05.JPG)
- [Pont-S11-Bonaparte-08.JPG — Basilio — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Pont-S11-Bonaparte-08.JPG)
- [Le pont Bonaparte (Lyon) depuis la passerelle du Palais de justice, en juin 2019.jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Le_pont_Bonaparte_%28Lyon%29_depuis_la_passerelle_du_Palais_de_justice,_en_juin_2019.jpg)
- [Lyon Pont Bonaparte 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Pont_Bonaparte_1.jpg)
- [Lyon Pont Bonaparte 3.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Pont_Bonaparte_3.jpg)
- [Lyon Pont Bonaparte 2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Pont_Bonaparte_2.jpg)
- [Lyon - Pont Bonaparte - Côté nord, depuis un bateau Navigône.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_-_Pont_Bonaparte_-_C%C3%B4t%C3%A9_nord,_depuis_un_bateau_Navig%C3%B4ne.jpg)
- [Lyon - Pont Bonaparte 6645.jpg — Phyrexian — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_-_Pont_Bonaparte_6645.jpg)
- [Piste cyclable du pont Bonaparte (Lyon, 2026).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Piste_cyclable_du_pont_Bonaparte_%28Lyon,_2026%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.828695, 45.759469]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 115.5 m between the quays | air photograph and LiDAR; Wikipedia gives 120 m |
| Spans | 19.4, 61 and 19.2 m clear | pier positions read from the air photograph; Wikipedia gives a main span of 63 m |
| Width | 22 m in the middle, 28.4 m over the side arches | measured on the air photograph and LiDAR; Wikipedia gives 22.5 m |
| Deck height | 7.8 m above the river at the quays, 9.35 m in the middle | measured on LiDAR |
| Arch rise, pier heads, masts | crown 1.6 m under the deck, masts 10.6 m | estimated from photographs |

Replaced provider ways: none. The bridge has no building outline.

## Modelling choices and limits

The Saône lies 7.7 m below. The slight skew of the piers (about 3°) is left out. Set-out frame: u runs along the axis from (-61.2, -26.1), z across it.

Arch rise, cornice and lamp masts are estimated from photographs; the curved corners at the quays are reduced to pedestals.

## Road fitting

116 m from street to street; the road rises to 1.6 m over the line between its two ends, 5.3 % at the steepest. The structure reaches 9.7 m below the streets, and 13.2 m above them with its lamps and railings. Axis, carriageways and road height: `pont-bonaparte-lyon-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-bonaparte-lyon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-bonaparte-lyon/pont-bonaparte-lyon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-bonaparte-lyon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7,508 | 10 | 120,704 |
| far | 1,308 | 8 | 33,812 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**
