# Pont de la Guillotière

Original procedural exterior, Lyon, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The oldest crossing of the Rhône in Lyon, in its present form of 1953 to 1958: a wide, very flat road bridge of three spans between the Presqu’île and the Guillotière district. The model shows the pale blue-green haunched girders, the two low stone piers with pointed ends, the railings and the tall lamp masts.

- [Wikipedia: Pont de la Guillotière](https://fr.wikipedia.org/wiki/Pont_de_la_Guilloti%C3%A8re)
- [OSM mapped position](https://www.openstreetmap.org/#map=17/45.75670/4.83825)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont-R10-Guillot-01.JPG — Basilio — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont-R10-Guillot-01.JPG)
- [Pont-R10-Guillot-02.JPG — Basilio — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont-R10-Guillot-02.JPG)
- [Lyon Pont de la Guillotière.JPG — Frachet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Pont_de_la_Guilloti%C3%A8re.JPG)
- [Lyon pt de la guill.JPG — Frachet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_pt_de_la_guill.JPG)
- [Lyon - Pont de la Guillotière.jpg — E. de Rolland & D. Clouzet — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_-_Pont_de_la_Guilloti%C3%A8re.jpg)
- [Lyon - Rhône - Pont de la Guillotière.jpg — JethroCabaret — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_-_Rh%C3%B4ne_-_Pont_de_la_Guilloti%C3%A8re.jpg)
- [Lyon 7e - Berges du Rhône - Pont de la Guillotière et Hôtel-Dieu.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_7e_-_Berges_du_Rh%C3%B4ne_-_Pont_de_la_Guilloti%C3%A8re_et_H%C3%B4tel-Dieu.jpg)
- [Lyon 7e - Berge Karen Blixen - Vue sur l'Hôtel-Dieu et le pont de la Guillotière.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_7e_-_Berge_Karen_Blixen_-_Vue_sur_l%27H%C3%B4tel-Dieu_et_le_pont_de_la_Guilloti%C3%A8re.jpg)
- [Lyon 7e - Berge Karen Blixen, pont de la Guillotière et petite réserve naturelle.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_7e_-_Berge_Karen_Blixen,_pont_de_la_Guilloti%C3%A8re_et_petite_r%C3%A9serve_naturelle.jpg)
- [La Part-Dieu @ Pont de l'Université @ Lyon (35580181063).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:La_Part-Dieu_@_Pont_de_l%27Universit%C3%A9_@_Lyon_%2835580181063%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.8382495, 45.7566977]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Deck | 205 m between the quays, 30.4 m wide, axis turned 23.2° | measured on LiDAR and the air photograph; Wikipedia gives 258 m with the approaches and 30 m |
| Spans | 58.5, 88 and 58.5 m | pier noses read from the air photograph |
| Deck height | 9 m above the river at the quays, 10.1 m in the middle | measured on LiDAR |
| Girders | 2 m deep, 4.5 m over the piers | estimated from photographs |
| Lamp masts | positions read from the air photograph, height 8.6 m | height estimated |

Replaced provider ways: none. The bridge has no building outline.

## Modelling choices and limits

The river lies 9 m below. Set-out frame: u runs along the axis from (-95, -54.9), z across it.

The number of girders and the shape of their brackets are estimated; the splayed corners at the quays are not modelled.

## Road fitting

205 m from street to street; the road rises to 1.1 m over the line between its two ends, 2.0 % at the steepest. The structure reaches 11.1 m below the streets, and 9.9 m above them with its lamps and railings. Axis, carriageways and road height: `pont-de-la-guillotiere-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-de-la-guillotiere`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-de-la-guillotiere/pont-de-la-guillotiere.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-de-la-guillotiere --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7,946 | 10 | 116,160 |
| far | 2,044 | 9 | 43,144 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**
