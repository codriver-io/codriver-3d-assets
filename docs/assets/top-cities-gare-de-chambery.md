# Gare de Chambéry – Challes-les-Eaux

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Chambéry, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The station as rebuilt in 2017-2019: a glass bar 75 m long whose upper front is fritted glass behind thin white mullions, then a taller glass hall under a wide roof lined with timber. The footbridge over the tracks runs through the hall and ends above the square in two steel arches on a concrete portal. The model includes the footbridge with its two stairs and the three curved platform roofs with their red steel.

Architect: the 2019 building: not named in the sources read, a recent building; the 1988 station it replaced was by Jean-Louis Chanéac (1931-1993) and Deyris

- [Gare de Chambéry – Challes-les-Eaux](https://fr.wikipedia.org/wiki/Gare_de_Chamb%C3%A9ry_-_Challes-les-Eaux)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Gare_de_Chamb%C3%A9ry_-_Challes-les-Eaux)
- [OSM mapped outline (628078376, 110583510, 110583427, 110583552)](https://www.openstreetmap.org/way/628078376)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Bv-chambery-challes-les-eaux.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bv-chambery-challes-les-eaux.jpg)
- [Gare_de_Chambéry_-_Challes-les-Eaux-2014.jpg — AirScott — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Chamb%C3%A9ry_-_Challes-les-Eaux-2014.jpg)
- [Gare_de_Chambéry_au_lever_du_jour_(hiver_2017).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Chamb%C3%A9ry_au_lever_du_jour_%28hiver_2017%29.JPG)
- [Gare_de_Chambéry_sous_la_neige_depuis_le_parking_Cassine_(février_2021).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Chamb%C3%A9ry_sous_la_neige_depuis_le_parking_Cassine_%28f%C3%A9vrier_2021%29.JPG)
- [Gare_de_Chambéry-Challes-les-Eaux.jpg — Baptiste Barbier-Kezel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Chamb%C3%A9ry-Challes-les-Eaux.jpg)
- [Gare_SNCF_de_Chambéry_-_Challes-les-Eaux_(50985543142).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_SNCF_de_Chamb%C3%A9ry_-_Challes-les-Eaux_%2850985543142%29.jpg)
- [Place_de_la_Gare_de_Chambéry_au_printemps_(mai_2022).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_de_la_Gare_de_Chamb%C3%A9ry_au_printemps_%28mai_2022%29.JPG)
- [Place_de_la_Gare_de_Chambéry_en_automne_(novembre_2026).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_de_la_Gare_de_Chamb%C3%A9ry_en_automne_%28novembre_2026%29.JPG)
- [Sortie_nord_de_la_gare_de_Chambéry_dans_le_brouillard_(2017).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Sortie_nord_de_la_gare_de_Chamb%C3%A9ry_dans_le_brouillard_%282017%29.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.9192, 45.5712]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Glass bar | 75 × 21.3 m, 12.9 m high | mapped outline, height measured on LiDAR |
| Hall | 66 × 23 m, roof edge 15.6 m | mapped outline and LiDAR |
| Roof overhang | 2.6 m to the north, up to 4.7 m to the square | measured on LiDAR |
| Footbridge | 59 m from the hall to the far side, deck 8.15 m, top 13.2 m | mapped line, LiDAR |
| Platform roofs | 4.1 m high, 5-6 m wide | mapped outlines, LiDAR |
| Offices to the north | 4.8 and 9 m high | measured on LiDAR |

Replaced provider ways: 628078376, 110583510, 110583427, 110583552. The station building and three platform roofs (4 OSM ways).

## Modelling choices and limits

y=0 is the level of the square, on the south-west side; the tracks are behind. In Full 3D world the terrain pad is one ring round the building and its platforms, and takes its level from three points on the square. The app's coarse terrain climbs about 4 m along the building, where the real ground is level within 1 m, so the hall door stands about 1.4 m below that terrain and the north end about 1 m above it.

The remaining white tiled offices north of the glass bar are simplified and partly guessed: no photograph shows them well. The bus station beside them is left to the base map. The sign, the logo and the other lettering are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-chambery`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-chambery/gare-de-chambery.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-chambery --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4707 | 14 | 87000 |
| far | 1593 | 8 | 36160 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
