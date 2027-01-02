# Église du Val-de-Grâce

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The church of the former Val-de-Grâce abbey (1645-1667; François Mansart, Jacques Lemercier, Pierre Le Muet, Gabriel Le Duc): a two-storey Baroque west front with a portico of paired Corinthian columns, two pediments and great side volutes, a slate-roofed nave with curved buttresses, and a tall ribbed lead dome on a sixteen-sided drum with four small domed turrets and a columned lantern.

- [Wikipédia: Église Notre-Dame-du-Val-de-Grâce](https://fr.wikipedia.org/wiki/Église_Notre-Dame-du-Val-de-Grâce)
- [Wikimedia Commons: photographs of the Val-de-Grâce (comparison only)](https://commons.wikimedia.org/wiki/Category:Église_du_Val-de-Grâce)
- [OSM mapped outline (way 59846865)](https://www.openstreetmap.org/way/59846865)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Église du Val-de-Grâce, Paris-2161.jpg — Raimond Spekking — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%C3%89glise_du_Val-de-Gr%C3%A2ce,_Paris-2161.jpg)
- [Val de grace church facade.jpg — NonOmnisMoriar — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Val_de_grace_church_facade.jpg)
- [Paris Val-de-Grâce Kirche Kuppel 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Val-de-Gr%C3%A2ce_Kirche_Kuppel_1.jpg)
- [Eglise du Val de Grâce.JPG — Pline — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_du_Val_de_Gr%C3%A2ce.JPG)
- [Exterior of Église du Val-de-Grâce 006.jpg — Moonik — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Exterior_of_%C3%89glise_du_Val-de-Gr%C3%A2ce_006.jpg)
- [Eglise du Val-de-Grâce, Paris 5e, West View 140209 1.jpg — DXR — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_du_Val-de-Gr%C3%A2ce,_Paris_5e,_West_View_140209_1.jpg)
- [Paris, Église du Val-de-Grâce 02.jpg — Parsifall — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris,_%C3%89glise_du_Val-de-Gr%C3%A2ce_02.jpg)
- [Église du Val-de-Grâce.JPG — LPLT — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:%C3%89glise_du_Val-de-Gr%C3%A2ce.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.34186, 48.84055]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Cross on the lantern | 62 m | IGN LiDAR HD (and OSM part height) |
| Dome: springing 41 m, lantern balcony 53 m, radius 10.2 m | 41-53 m | IGN LiDAR HD radial heights |
| Drum: sixteen buttress pilasters, radius to 12.3 m | 27.5-41 m | OSM outline; heights from LiDAR and photographs |
| Corner turrets | 36.5 m domes | OSM parts and LiDAR |
| Nave ridge / crossing block | 28.5 m / 27.5 m | IGN LiDAR HD |
| West front pediments | 19 m and 30.5 m | LiDAR top; setting-out measured on a frontal photograph |
| Rear chapel dome | 26 m | IGN LiDAR HD |

Replaced provider ways: 59846865. The church way and its mapped parts, the side buildings included in that way; the abbey wings in front and the cloisters are left to the map.

## Modelling choices and limits

Sixteen drum bays follow the mapped drum outline and the photographs; the drum windows are rectangular under pediments, as photographed.

Sculpture is suggested by simple figures and bosses; the inscription is not written. The trefoil plan of the choir is inside the square crossing block and is not shown outside; the side buildings of the mapped outline are plain walls, roofs and window rows. Steps are straight.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks eglise-du-val-de-grace`
- Focused test: `node --test src/peregrine/landmarks/top-cities/eglise-du-val-de-grace/eglise-du-val-de-grace.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids eglise-du-val-de-grace --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 25638 | 10 | 356800 |
| far | 7052 | 6 | 103360 |

**Cityscape: verified. Full 3D world: verified.**
