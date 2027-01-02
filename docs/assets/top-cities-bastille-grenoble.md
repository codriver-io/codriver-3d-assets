# Fort de la Bastille

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Grenoble, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The top of the fort above Grenoble, built from 1823 to 1848 under General Haxo: the long block of vaulted casemates under its grass roof, the gate and its gallery, the two bastions on the ditch, and the terrace that looks over the city. The model includes the restaurant, the upper cable-car station with five of its round cabins at the dock, and the two radio masts.

Architect: General François Nicolas Benoît Haxo, 1823-1848; the cable-car station and the restaurant are later, their architects were not identified in the sources read

- [Fort de la Bastille](https://fr.wikipedia.org/wiki/Bastille_%28Grenoble%29)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Bastille_%28Grenoble%29)
- [OSM mapped outline (66621162, 66619998, 66621243, 66620681, 66620290, 66619276, 66619444)](https://www.openstreetmap.org/way/66621162)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Terrasse_Bastille_-_Grenoble.JPG — Milky — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Terrasse_Bastille_-_Grenoble.JPG)
- [Bastille_(Grenoble),_view_from_bottom.jpg — author on the file page — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Bastille_%28Grenoble%29%2C_view_from_bottom.jpg)
- [Bastille_de_Grenoble-1.JPG — Tatiana Decrocq — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bastille_de_Grenoble-1.JPG)
- [Bastille_remparts.JPG — User:Gemini1980 — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Bastille_remparts.JPG)
- [Fort_de_la_Bastille_-_Grenoble.JPG — Milky — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Fort_de_la_Bastille_-_Grenoble.JPG)
- [Fortifications_Bastille_-_Grenoble.JPG — Milky — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fortifications_Bastille_-_Grenoble.JPG)
- [Fortifications_de_la_Bastille.jpg — Boumlik Messaïli — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fortifications_de_la_Bastille.jpg)
- [Grenoble_-_Bastille_(11731799335).jpg — Martin Kirchgessner — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_-_Bastille_%2811731799335%29.jpg)
- [Grenoble_-_la_Bastille_et_les_remparts_vus_du_béal_de_la_Femme_sans_Tête_-_btv1b10125050b.jpg — Ferrand, Henri (1853-1926). Photographe — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_-_la_Bastille_et_les_remparts_vus_du_b%C3%A9al_de_la_Femme_sans_T%C3%AAte_-_btv1b10125050b.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.7247, 45.1988]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Casemate block | 125 × 28 m, front 16 to 21 m, roof up to 23.6 m above the ditch | mapped outline, nine sections measured on LiDAR |
| Terrace | 11.6 m above the road at the gate | measured on LiDAR |
| Bastions | 10.6 and 12.6 m high | measured on LiDAR |
| Restaurant | 54 × 9.7 m, roof 5.7 m above the terrace | mapped outline, LiDAR |
| Cable-car station | 7.8 × 24 m, roof 14 to 15.8 m | mapped outline, LiDAR |
| Masts | 27 and 17 m above the roof | estimated from photographs |
| West gable | leans in 1.7 m from foot to top, peak at 20 m | measured on LiDAR |

Replaced provider ways: 66621162, 66619998, 66621243, 66620681, 66620290, 66619276, 66619444. The casemate block, the station, the restaurant and its annexes (7 OSM ways). The walls and stairs lower on the hill and the museum buildings are left to the base map.

## Modelling choices and limits

y=0 is the road at the gate, which is also the floor of the ditch behind the fort (about 456.5 m above sea level). On the flat map the whole upper fort therefore stands on level ground.

The number and spacing of the vaults on the terrace follow one oblique photograph and are partly estimated. The side towards the plateau was not seen on a photograph and is left plain. The cabins are docked outside the station; the cables down to the city are left out. The heights of the masts are estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks bastille-grenoble`
- Focused test: `node --test src/peregrine/landmarks/top-cities/bastille-grenoble/bastille-grenoble.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids bastille-grenoble --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7018 | 13 | 118152 |
| far | 2216 | 8 | 46952 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
