# Hôtel-Dieu Saint-Jacques

Original procedural exterior, Toulouse, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The old hospital beside the Pont Neuf: a long brick river front bent in the middle under a small pediment and bell turret, two wings round the garden court, and the stump of the medieval Daurade bridge in the water.

Architect: no single architect recorded; built in the 17th and 18th centuries, river wing raised in 1864 to 1866.

- [Hôtel-Dieu Saint-Jacques, Wikipedia (French)](https://fr.wikipedia.org/wiki/H%C3%B4tel-Dieu_Saint-Jacques)
- [OSM mapped outline (way 22718253)](https://www.openstreetmap.org/way/22718253)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [At Toulouse 2007 135.jpg — Photograph by Mike Peel ( www.mikepeel.net ). — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:At_Toulouse_2007_135.jpg)
- [Toulouse Musée de l'Histore de la Médicine 2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse_Mus%C3%A9e_de_l'Histore_de_la_M%C3%A9dicine_2.jpg)
- [Façade et reflets de l'Hôtel-Dieu de Toulouse.jpg — Antoine Montulé — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_et_reflets_de_l'H%C3%B4tel-Dieu_de_Toulouse.jpg)
- [Hôtel-Dieu de Toulouse 1.JPG — FredTLS — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel-Dieu_de_Toulouse_1.JPG)
- [LABOUCHE 208 - TOULOUSE - Vue plongeante sur le Pont-Neuf et l'Hotel-Dieu.JPG — Scanné par Claude_villetaneuse — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:LABOUCHE_208_-_TOULOUSE_-_Vue_plongeante_sur_le_Pont-Neuf_et_l'Hotel-Dieu.JPG)
- [France Occitanie 31 Toulouse 08.jpg — Calips — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:France_Occitanie_31_Toulouse_08.jpg)
- [Puente Nuevo y hospital Dieu de Toulouse, Toulouse, Francia, 2023-01-06, DD 135-137 HDR.jpg — Diego Delso (1974&#8211;) — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Puente_Nuevo_y_hospital_Dieu_de_Toulouse,_Toulouse,_Francia,_2023-01-06,_DD_135-137_HDR.jpg)
- [Toulouse bâtiment 102.jpg — Chatsam — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse_b%C3%A2timent_102.jpg)
- [Hôtel Dieu de Toulouse - La cour intérieure.jpg — Didier Descouens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Dieu_de_Toulouse_-_La_cour_int%C3%A9rieure.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.4372,43.5996]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| River wing | 56 m and 60 m long, eaves 18.4 to 19.2 m, ridge 22 to 23 m | OSM way 22718253, LiDAR |
| West wing | 76 m long, eaves 20.6 m, ridge 24.2 m | OSM, LiDAR |
| Link range | eaves 15.5 m, ridge 17.6 m | LiDAR |
| North-west river wing | eaves 17.9 m, ridge 20 m | LiDAR |
| Bridge stump | deck 4.4 m | LiDAR |
| River front bays | eleven towards the Pont Neuf, twelve on the other side | photographs |
| Bell turret | about 27 m | photographs, estimated |

Replaced provider ways: 22718253. 

## Modelling choices and limits

Windows are true openings in their real rows and bays on the river front and the two court fronts.

The river lies 3.3 m below the court; on the flat map both are at one level, so the foot of the river wall is not shown. The garden, the quay wall and the gatehouse are left out. The facades of the western courts are estimated: no free photograph shows them.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-dieu-saint-jacques-toulouse`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-dieu-saint-jacques-toulouse/hotel-dieu-saint-jacques-toulouse.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-dieu-saint-jacques-toulouse --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 17654 | 8 | 218828 |
| far | 7580 | 5 | 77260 |

**Cityscape: verified. Full 3D world: verified.**
