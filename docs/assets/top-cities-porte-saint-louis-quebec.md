# Porte Saint-Louis

Original procedural exterior, Québec, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

City gate of 1880 in the ramparts of Old Québec: a wide flat arch over the street with battlements, a tall square tower with a green copper roof on one side, and a round turret with a pointed roof towards the old town.

- [Ramparts of Quebec City, Wikipedia](https://en.wikipedia.org/wiki/Ramparts_of_Quebec_City)
- [Fortifications of Québec National Historic Site, Parks Canada](https://parks.canada.ca/lhn-nhs/qc/fortifications)
- [OSM mapped outline (way 1553495952)](https://www.openstreetmap.org/way/1553495952)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Porte Saint-Louis, Quebec - 2017-04-12.jpg — DXR — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Saint-Louis,_Quebec_-_2017-04-12.jpg)
- [Porte Saint-Louis Ville de Québec.jpg — Marc-Lautenbacher — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Saint-Louis_Ville_de_Qu%C3%A9bec.jpg)
- [Fortifications of Québec National Historic Site of Canada, Porte Saint-Louis 02.jpg — Marc-Lautenbacher — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fortifications_of_Qu%C3%A9bec_National_Historic_Site_of_Canada,_Porte_Saint-Louis_02.jpg)
- [Porte Saint-Louis in Old Quebec (extérieur).jpg — Dpalma01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Saint-Louis_in_Old_Quebec_%28ext%C3%A9rieur%29.jpg)
- [Porte Saint-Louis @ Fortification @ Québec (29879663214).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Saint-Louis_%40_Fortification_%40_Qu%C3%A9bec_%2829879663214%29.jpg)
- [Porte Saint-Louis, Québec vue d'ensemble, face est 11-d.na.civile-75-4949.jpg — Noppen, Luc, 1949- — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Saint-Louis,_Qu%C3%A9bec_vue_d'ensemble,_face_est_11-d.na.civile-75-4949.jpg)
- [Porte Saint-Louis Quebec 24.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Saint-Louis_Quebec_24.jpg)
- [Porte Saint-Louis Quebec 05.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Saint-Louis_Quebec_05.jpg)
- [Porte Saint-Louis, Québec 11-d.na.civile-82-4316.jpg — Groupe de recherche en art du Québec — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Saint-Louis,_Qu%C3%A9bec_11-d.na.civile-82-4316.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-71.2113, 46.8094]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Road arch | 10.6 m wide, 7 m high, 7.3 m deep | photograph scaled on the map outline |
| Walkway | 8.5 m above the street | LiDAR |
| Tower | 5.4 m square, eave 15.3 m, roof 20.8 m | LiDAR, photograph |
| Tip | 24.2 m | photograph |
| Turret | 2.9 m across, roof tip 15.3 m | LiDAR 14.8 m, photograph |

Replaced provider ways: 1553495952. 

## Modelling choices and limits

A tree hides part of the tower in the laser survey, so its plan was set from the open cells and two photographs. Cars pass through the arch, and the vault is open from side to side.

Only short lengths of the ramparts are modelled. The slope of the street (0.8 m through the gate) is left out, so the arch stands on level ground. The rough stone is one plain tone with dressed corners.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks porte-saint-louis-quebec`
- Focused test: `node --test src/peregrine/landmarks/top-cities/porte-saint-louis-quebec/porte-saint-louis-quebec.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids porte-saint-louis-quebec --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3,041 | 7 | 55,424 |
| far | 1,014 | 4 | 22,752 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
