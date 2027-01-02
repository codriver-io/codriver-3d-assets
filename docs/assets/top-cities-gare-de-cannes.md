# Gare de Cannes

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, place de la Gare, Cannes, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The renewed station of the festival city: a long white frame with a glass wall hanging over a recessed glazed hall, an open terrace at its east end, and a white portal beam over the terrace that leads up to the road above the tracks.

Architect: Station of 1975 (architect not found), front and forecourt rebuilt by 2014, credited to AREP (not confirmed). Recent work of a living practice: the owner decides on rights before publishing.

- [Wikipedia: Gare de Cannes](https://fr.wikipedia.org/wiki/Gare_de_Cannes)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare de Cannes.jpg — Tiia Monto — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Cannes.jpg)
- [Accès supérieur au bâtiment voyageurs de la gare de Cannes.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Acc%C3%A8s_sup%C3%A9rieur_au_b%C3%A2timent_voyageurs_de_la_gare_de_Cannes.jpg)
- [Bus Palmbus sortant de la gare routière de Cannes.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bus_Palmbus_sortant_de_la_gare_routi%C3%A8re_de_Cannes.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.019718,43.554123]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main box | 78.8 × 15.8 m, roof 9.35 m (drawn at 10.15 m) | IGN LiDAR HD sections |
| Overhang | about 5 m deep, underside 4.5 m | Scaled on a photograph |
| Car park parapet behind | 10.8 m | IGN LiDAR HD |
| East terrace and beam | 32.8 m long, 4.5 m and 9.6 m | IGN LiDAR HD |

Replaced provider ways: none. 

## Modelling choices and limits

The real front bends very slightly along its length; the model is straight. The west half of the front is shown fully glazed and the east third as the open terrace seen in the photographs.

The tracks run under the expressway behind the building and are not modelled. The roof is drawn 0.8 m too high, because the map has a 10 m block over the tracks that would otherwise lie on it. The station name, operator marks and the sign tower are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-cannes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-cannes/gare-de-cannes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-cannes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 983 | 9 | 28,148 |
| far | 441 | 7 | 18,376 |

**Cityscape: tested, pass: the roof is drawn 80 cm high to clear the map's block over the tracks. Full 3D world: tested, pass: the roof is drawn 80 cm high to clear the map's block over the tracks.**
