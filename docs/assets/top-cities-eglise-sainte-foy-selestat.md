# Église Sainte-Foy

Original procedural exterior, Sélestat, Bas-Rhin, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The Romanesque priory church of Sainte-Foy in Sélestat, built between 1152 and 1190 in pink sandstone and granite: two west towers with four gables and rhombic stone helms, a porch with blind arches between them, a nave with aisles, and the octagonal lantern whose stone spire rises over the crossing.

**Architect:** Unknown (1152–1190); restored 1889–1893 by Charles Winkler, who raised the south tower and rebuilt both helms.

- [Église Sainte-Foy, Wikipedia](https://fr.wikipedia.org/wiki/%C3%89glise_Sainte-Foy_de_S%C3%A9lestat)
- [OSM mapped outline (way 30053058)](https://www.openstreetmap.org/way/30053058)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Eglise Sainte-Foy Selestat Vierungsturm.jpg — – Wladyslaw [Disk.]. Taxiarchos228 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_Sainte-Foy_Selestat_Vierungsturm.jpg)
- [Sainte Foy Selestat 2.jpg — Juliofsanguino — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Sainte_Foy_Selestat_2.jpg)
- [Beffroi ouvragé.jpg — Lidine Mia — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi_ouvrag%C3%A9.jpg)
- [Schlettstadt. St. Fides-Kirche erbaut 1150-1170 Eglise St. Foi bâtie de 1150 à 1170 - btv1b10216324b.jpg — Manias, Jules. Fonction indéterminée — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Schlettstadt._St._Fides-Kirche_erbaut_1150-1170_Eglise_St._Foi_b%C3%A2tie_de_1150_%C3%A0_1170_-_btv1b10216324b.jpg)
- [Saint Faith church in Selestat (3).jpg — Tournasol7 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint_Faith_church_in_Selestat_(3).jpg)
- [Saint Faith church in Selestat (17).jpg — Tournasol7 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint_Faith_church_in_Selestat_(17).jpg)
- [Saint Faith church in Selestat (19).jpg — Tournasol7 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint_Faith_church_in_Selestat_(19).jpg)
- [Décor sculpté sur le clocher de Sainte-Foy.jpg — Geraldine Duchemin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:D%C3%A9cor_sculpt%C3%A9_sur_le_clocher_de_Sainte-Foy.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.45608,48.25931]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | 45 × 16.6 m | OSM way 30053058 |
| West towers | 5.5 m square, cornice 26 m, stone roof 35.9 m | LiDAR HD: 34.3 and 35.2 m; photograph 12 |
| Lantern | octagon 9 m across, eave 26.8 m, spire 41.7 m | LiDAR 41.6 m |
| Nave ridge / eaves | 16 / 11.9 m | LiDAR |
| Aisles | eaves 6.6 m | LiDAR |

Replaced mapped objects: way 30053058. The church with its apses and sacristy.

## Modelling choices and limits

The carved capitals and string courses are plain bands. In the 2022 photograph the north tower has a white protective sheet on its helm; the model shows the stone roof of both towers.

Choir and apse windows are estimated from old views; no recent photograph of the east side was found.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks eglise-sainte-foy-selestat`
- Focused test: `node --test src/peregrine/landmarks/top-cities/eglise-sainte-foy-selestat/eglise-sainte-foy-selestat.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids eglise-sainte-foy-selestat --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9309 | 10 | 124120 |
| far | 1758 | 8 | 34032 |

**Cityscape: not tested. Full 3D world: not tested.**
