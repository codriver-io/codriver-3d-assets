# Les Champs Libres

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Rennes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The library, museum and science centre in one: a long slab of pink granite lifted over a glazed ground floor, with a faceted glass library widening upwards under a white lid, a grey metal dome and a dark zinc museum wing breaking out of it.

**Architect:** Christian de Portzamparc, 2006.

- [Les Champs libres (Wikipédia)](https://fr.wikipedia.org/wiki/Les_Champs_libres)
- [OSM mapped outline (way 596133725)](https://www.openstreetmap.org/way/596133725)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Wikipédia dans Rennes - Les Champs Libres - vue de loin.jpg — Vale353 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Wikip%C3%A9dia_dans_Rennes_-_Les_Champs_Libres_-_vue_de_loin.jpg)
- [Wikipédia dans Rennes - Les Champs Libres - vue proche.jpg — Vale353 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Wikip%C3%A9dia_dans_Rennes_-_Les_Champs_Libres_-_vue_proche.jpg)
- [Esplanade des champs libres , le soir. - panoramio.jpg — chisloup — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Esplanade_des_champs_libres_%2C_le_soir._-_panoramio.jpg)
- [L'immeuble de la secu et le dome des champs libres a rennes - panoramio.jpg — chisloup — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:L'immeuble_de_la_secu_et_le_dome_des_champs_libres_a_rennes_-_panoramio.jpg)
- [Les Champs libres, entrée de l'auditorium Selaouva.jpg — Laemito — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Les_Champs_libres%2C_entr%C3%A9e_de_l'auditorium_Selaouva.jpg)
- [Rennes - cours des Alliés 20230701-01.jpg — Pymouss — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_-_cours_des_Alli%C3%A9s_20230701-01.jpg)
- [Champs Libres entrée.jpg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Champs_Libres_entr%C3%A9e.jpg)
- [Rue Saint-Sauveur (Rennes) 03.jpg — John Samuel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rue_Saint-Sauveur_%28Rennes%29_03.jpg)
- [EdS.jpg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:EdS.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.67472, 48.10513]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Slab | 107.7 by 53.3 m | OSM way 596133725 |
| Slab top | 14.2 m | LiDAR 13.5 to 14.5 m |
| Library lid | 29.7 to 31.8 m | LiDAR 29.7 to 32 m |
| Dome | 28.8 m, 23 m across | LiDAR 28.8 m |
| Museum wing | 18.9 and 21.6 m | LiDAR 18.8 and 21.8 m |

Replaced provider ways: 596133725.

## Modelling choices and limits

The cuts in the granite are reduced to a regular pattern of joints. The south side towards the garden is hidden by trees in the photographs: its windows are a plausible arrangement. The outdoor steps up to the garden at the south-west are not modelled. The entrance pavilion is newer than the survey and its height is read from a photograph.

Lettering, banners, exhibition posters and the furniture seen through the glass are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks les-champs-libres-rennes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/les-champs-libres-rennes/les-champs-libres-rennes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids les-champs-libres-rennes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4657 | 10 | 84836 |
| far | 1573 | 7 | 36036 |

**Cityscape: verified. Full 3D world: verified.**
