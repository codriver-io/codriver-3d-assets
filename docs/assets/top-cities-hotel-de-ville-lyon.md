# Hôtel de Ville de Lyon

Original procedural exterior, Lyon, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

Lyon's town hall between place des Terreaux and place de la Comédie, built by Simon Maupin in 1646-1672 and given its present front by Jules Hardouin-Mansart after the fire of 1674. The model shows the front with its two domed pavilions, the equestrian relief of Henri IV and the clock tower, the long slate-roofed wings, the two belvederes and the open courts.

- [Hôtel de Ville de Lyon](https://fr.wikipedia.org/wiki/H%C3%B4tel_de_ville_de_Lyon)
- [OSM mapped outline (10063012, 186866995, 186866996, 1572317658, 1572317668, 1572317669, 1572317660, 1572317670, 1572317661, 1572317662, 1572317672, 1572317673, 1572317671, 1572317667, 1572317651, 1572317650, 1572317659, 1572317648, 1572317649, 186872232)](https://www.openstreetmap.org/way/10063012)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Avant_de_l’hôtel_de_ville_(Lyon,_2026).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Avant_de_l%E2%80%99h%C3%B4tel_de_ville_%28Lyon%2C_2026%29.jpg)
- [City_Hall,_Lyon,_8_December_2015.jpg — SashiRolls — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:City_Hall%2C_Lyon%2C_8_December_2015.jpg)
- [Hotel_de_ville,_Lyon.jpg — Limfjord69 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel_de_ville%2C_Lyon.jpg)
- [Hôtel_Ville_-_Lyon_I_(FR69)_-_2026-08-23_-_1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Lyon_I_%28FR69%29_-_2026-08-23_-_1.jpg)
- [Les_deux_cours.JPG — ChatPardeur — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Les_deux_cours.JPG)
- [Lyon_Town_Hall.JPG — Lana Hussain — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Town_Hall.JPG)
- [PA00117820_(4).jpg — Larylou — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:PA00117820_%284%29.jpg)
- [City_Hall_-_Lyon,_France_-_panoramio.jpg — Sergey Ashmarin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:City_Hall_-_Lyon%2C_France_-_panoramio.jpg)
- [Façade_de_l'Hôtel_de_Ville_de_Lyon.JPG — Gonedelyon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_de_l'H%C3%B4tel_de_Ville_de_Lyon.JPG)
- [Façade_hôtel_de_ville_Lyon_2010.jpg — Bnix06 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_h%C3%B4tel_de_ville_Lyon_2010.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.8355, 45.7675]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 116 x 47.5 m, turned 8.3 degrees | mapped, confirmed on LiDAR |
| Front, cornice and balustrade | 24.4 m and 25.4 m | roof behind it measured on LiDAR at 25 m |
| Domed roofs of the front pavilions | 32 m | measured on LiDAR |
| Clock tower, dome and flagpole | 48.5 m and 52.9 m | measured on LiDAR |
| Long wings | eaves 18.2 m, ridge 25.2 m | measured on LiDAR |
| Belvederes | dome 30.4 m, lantern 37.3 m | measured on LiDAR |
| East pavilions | 30 m | measured on LiDAR |
| Raised court | 2.2 m above the square | measured on LiDAR |
| Arcade and east loggia | 9.9 m | measured on LiDAR |
| Storey heights, windows and mouldings | as modelled | estimated from photographs |

Replaced provider ways: 10063012, 186866995, 186866996, 1572317658, 1572317668, 1572317669, 1572317660, 1572317670, 1572317661, 1572317662, 1572317672, 1572317673, 1572317671, 1572317667, 1572317651, 1572317650, 1572317659, 1572317648, 1572317649, 186872232. The town hall with all its mapped parts and the two arcade roofs

## Modelling choices and limits

The two halves of the building differ by less than a metre and are drawn as mirror images. The relief of Henri IV is a plain silhouette of a horse and rider, not a copy of the sculpture.

Statues, trophies, garlands and the coats of arms are simple shapes. Window counts on the wings and court sides follow the photographed rhythm, not a survey. The curved court side of the arcade is drawn in three flats. The lower court has no floor of its own and shows the map's ground. Flags are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-de-ville-lyon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-de-ville-lyon/hotel-de-ville-lyon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-de-ville-lyon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18406 | 10 | 247568 |
| far | 3822 | 6 | 53688 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
