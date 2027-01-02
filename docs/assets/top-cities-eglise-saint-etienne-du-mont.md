# Église Saint-Étienne-du-Mont

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The church beside the Panthéon where Saint Geneviève is honoured (1494–1624): a front of three gables one above the other, a columned Renaissance porch, a rose, a tall pointed gable, and a slim bell tower with a round stair turret and a small domed lantern.

Stephen Viart and others, 1494–1624; front restored by Victor Baltard (1805–1874).

- [Église Saint-Étienne-du-Mont de Paris, Wikipedia (dates, parts)](https://fr.wikipedia.org/wiki/%C3%89glise_Saint-%C3%89tienne-du-Mont_de_Paris)
- [OSM mapped outline (55343672)](https://www.openstreetmap.org/way/55343672)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Church STEtienneDuMont.jpg — Pufacz — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Church_STEtienneDuMont.jpg)
- [L' église Saint-Étienne-du-Mont à Paris.JPG — Jean-Pierre Bazard Jpbazard — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:L%27_%C3%A9glise_Saint-%C3%89tienne-du-Mont_%C3%A0_Paris.JPG)
- [Fachada Saint Étienne du Mont 03.JPG — Miguel Hermoso Cuesta — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fachada_Saint_%C3%89tienne_du_Mont_03.JPG)
- [Fachada Saint Étienne du Mont 05.JPG — Miguel Hermoso Cuesta — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fachada_Saint_%C3%89tienne_du_Mont_05.JPG)
- [Eglise Saint Etienne du Mont et Collège Départemental Henri IV - panoramio.jpg — Infernal Quack (Shif… — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_Saint_Etienne_du_Mont_et_Coll%C3%A8ge_D%C3%A9partemental_Henri_IV_-_panoramio.jpg)
- [Paroisse Saint-Etienne-du-Mont @ Montagne Sainte-Geneviève @ Paris (22754150278).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paroisse_Saint-Etienne-du-Mont_@_Montagne_Sainte-Genevi%C3%A8ve_@_Paris_(22754150278).jpg)
- [Church of St Etienne-du-Mont, Clovis bell tower - Paris, France - panoramio.jpg — Sergey Ashmarin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Church_of_St_Etienne-du-Mont,_Clovis_bell_tower_-_Paris,_France_-_panoramio.jpg)
- [Paris Saint-Étienne-du-Mont Fassade 2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Saint-%C3%89tienne-du-Mont_Fassade_2.jpg)
- [Paris Saint-Étienne-du-Mont Fassade Giebel.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Saint-%C3%89tienne-du-Mont_Fassade_Giebel.jpg)
- [Paris-Église Saint-Étienne-du-Mont-2025-01.jpg — MHM55 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris-%C3%89glise_Saint-%C3%89tienne-du-Mont-2025-01.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.34806,48.84653]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 69 × 31 m | OSM way and LiDAR |
| Front gable | about 37 m | LiDAR and photographs |
| Nave ridge | 33 m; choir 31 m | LiDAR |
| Bell tower | 46 m to the parapet, 54.7 m with the cross | LiDAR and photographs |

Replaced provider ways: 55343672. 

## Modelling choices and limits

The front stands eight degrees off the line of the nave, as it really does, so it faces the square like the real one.

Carved friezes and tracery are reduced to relief panels and spokes. The rood screen and the rest of the inside are not modelled. The presbytery behind and the Clovis tower stay with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks eglise-saint-etienne-du-mont`
- Focused test: `node --test src/peregrine/landmarks/top-cities/eglise-saint-etienne-du-mont/eglise-saint-etienne-du-mont.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids eglise-saint-etienne-du-mont --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12948 | 11 | 185188 |
| far | 3188 | 6 | 50088 |

**Cityscape: verified. Full 3D world: verified.**
