# Pont de la Caille

Original procedural exterior, Allonzier-la-Caille, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The suspension bridge opened on 11 July 1839 over the gorge of the Usses, named after King Charles-Albert of Sardinia: two gates of paired round towers with battlements, cables slung over 193 m and a light timber deck about 147 m above the stream. The model includes both gates, the iron stairs round two of the towers, the white lattice parapets, every hanger bundle, and the two stone blocks that hold the cables on the north side.

Architect: engineers Émile Fulrand Belin and Paul-Léon Lehaître, 1839

- [Pont de la Caille](https://fr.wikipedia.org/wiki/Pont_de_la_Caille)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Pont_de_la_Caille)
- [OSM mapped outline (1184434618)](https://www.openstreetmap.org/way/1184434618)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pontdelacaille1.jpg — Richard Gertis — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Pontdelacaille1.jpg)
- [North_gate_@_Pont_Charles_Albert_@_Ponts_de_la_Caille_(25958953237).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:North_gate_%40_Pont_Charles_Albert_%40_Ponts_de_la_Caille_%2825958953237%29.jpg)
- [2017.01.28.-02-Cruseilles_und_Allonzier-la-Caille--Pont_de_la_Caille.jpg — Andreas Eichler — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2017.01.28.-02-Cruseilles_und_Allonzier-la-Caille--Pont_de_la_Caille.jpg)
- [2017.01.28.-06-Cruseilles_und_Allonzier-la-Caille--Pont_de_la_Caille.jpg — Andreas Eichler — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2017.01.28.-06-Cruseilles_und_Allonzier-la-Caille--Pont_de_la_Caille.jpg)
- [Allonzier-la-Caille_Pont_de_la_Caille_&_Pont_de_Caquot_1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Allonzier-la-Caille_Pont_de_la_Caille_%26_Pont_de_Caquot_1.jpg)
- [Allonzier-la-Caille_Pont_de_la_Caille_01.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Allonzier-la-Caille_Pont_de_la_Caille_01.jpg)
- [Allonzier-la-Caille_Pont_de_la_Caille_05.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Allonzier-la-Caille_Pont_de_la_Caille_05.jpg)
- [Allonzier-la-Caille_Pont_de_la_Caille_09.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Allonzier-la-Caille_Pont_de_la_Caille_09.jpg)
- [Allonzier-la-Caille_Pont_de_la_Caille_13.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Allonzier-la-Caille_Pont_de_la_Caille_13.jpg)
- [Allonzier-la-Caille_Pont_de_la_Caille_17.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Allonzier-la-Caille_Pont_de_la_Caille_17.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.111284, 46.011755]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length between tower axes | 193 m | mapped line, published 192 m |
| Deck | 6.6 m wide, crest 0.65 m above its ends | mapped outline, camber measured on LiDAR |
| Towers | 4.9 m wide, 10.5 m apart between axes | mapped outlines, checked on the orthophoto |
| Tower height | 25.6 m to the top of the battlements | estimated from photographs, scaled on the spacing of the towers |
| Arch | 5.5 m wide, 10.6 m high | estimated from photographs |
| Anchor blocks | 4.7 to 5.4 m square, 6.4 m high, 40 m behind the north gate | measured on LiDAR |

Replaced provider ways: 1184434618. The mapped outline of the bridge.

## Modelling choices and limits

y=0 is the ground at both gates; the deck starts 0.35 m above it so that its edge beams stay visible on the flat map. The cables are drawn as three ropes a side instead of twelve a group.

On the south side the back stays run into the rock across the road; a small piece of rock face, simplified, holds them on the flat map. The road bridge beside it (Pont Caquot, 1928) is left to the base map. The footings of the towers below the ground of the gates are not modelled. The bridge is closed for works until June 2027 according to OpenStreetMap; it is shown in its usual state.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-de-la-caille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-de-la-caille/pont-de-la-caille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-de-la-caille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19601 | 9 | 273568 |
| far | 3673 | 6 | 62432 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
