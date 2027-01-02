# Fontaine des Éléphants

Original procedural exterior, Chambéry, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The monument of 1838 to General de Boigne, known as the Quatre sans cul: the fore parts of four cast-iron elephants come out of a cross-shaped stone tower over an octagonal basin. The model shows the elephants with their ears, tusks and hanging trunks, the iron trophies, the palm-trunk column and the bronze statue on top, 17.65 m above the square.

Architect: Pierre-Victor Sappey, sculptor, 1838

- [Fontaine des Éléphants](https://fr.wikipedia.org/wiki/Fontaine_des_%C3%89l%C3%A9phants)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Fontaine_des_%C3%89l%C3%A9phants_%28Chamb%C3%A9ry%29)
- [OSM mapped position](https://www.openstreetmap.org/#map=19/45.56657/5.92290)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Fontaine_des_éléphants_(été_2015).jpg — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_des_%C3%A9l%C3%A9phants_%28%C3%A9t%C3%A9_2015%29.jpg)
- [Chambery_-_Fontaine_aux_Elephants_1.jpg — author on the file page — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chambery_-_Fontaine_aux_Elephants_1.jpg)
- [Chambery_-_Fontaine_aux_Elephants_4.jpg — author on the file page — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chambery_-_Fontaine_aux_Elephants_4.jpg)
- [Chambéry_(Savoie)_-_Fontaine_des_éléphants_(ou_«_les_quatre_sans_culs_»)_-_51502583018.jpg — Patrick — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Chamb%C3%A9ry_%28Savoie%29_-_Fontaine_des_%C3%A9l%C3%A9phants_%28ou_%C2%AB_les_quatre_sans_culs_%C2%BB%29_-_51502583018.jpg)
- [Chambéry_Place_des_Éléphants.JPG — Torsade de Pointes — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Chamb%C3%A9ry_Place_des_%C3%89l%C3%A9phants.JPG)
- [Elephant_fountain_in_Chambery_(1).jpg — Krzysztof Golik — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Elephant_fountain_in_Chambery_%281%29.jpg)
- [Fontaine_des_Eléphants_(Chambéry).JPG — Pierre73 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_des_El%C3%A9phants_%28Chamb%C3%A9ry%29.JPG)
- [Fontaine_des_éléphants_(été_2015).JPG — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_des_%C3%A9l%C3%A9phants_%28%C3%A9t%C3%A9_2015%29.JPG)
- [Fontaine_des_éléphants_de_Chambéry_en_octobre_2020.JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_des_%C3%A9l%C3%A9phants_de_Chamb%C3%A9ry_en_octobre_2020.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.92288, 45.56658]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Total height | 17.65 m | published (Wikipedia) |
| Statue | 2.82 m | published (Wikipedia) |
| Round podium | 13 m across, 0.2 m high | measured on BD ORTHO and LiDAR |
| Octagonal basin | 6.7 m across the flats, rim at 1 m | measured on LiDAR, checked on photographs |
| Elephants | 3 m to the crown | estimated from photographs against the podium and the total height |
| Tower | cornice at 6.5 m | estimated from photographs |
| Column | 0.55 to 0.75 m radius, capital at 14.2 m | estimated from photographs |
| Orientation | one elephant faces down rue de Boigne, axis 36 degrees north of east | from photographs along the street and the mapped street fronts |

Replaced provider ways: none. The monument stands free: no mapped building is replaced.

## Modelling choices and limits

The origin is the dossier's; the monument's centre is 1.7 m east and 1.05 m north of it, as on the orthophoto. The statue looks down rue de Boigne.

The LiDAR survey was flown while the monument was dismantled for its restoration, so nothing above the plinth could be measured. The trophies are a repeated group of cuirass, helmet, shields, lances and flags, not copies of the real panoplies; the four elephants are identical; the bronze reliefs and the inscription are plain dark panels; the Greek fret of the basin is reduced to sunk panels; the water jets are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks fontaine-des-elephants`
- Focused test: `node --test src/peregrine/landmarks/top-cities/fontaine-des-elephants/fontaine-des-elephants.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids fontaine-des-elephants --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11387 | 8 | 191444 |
| far | 3342 | 5 | 61064 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
