# Annecy station

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Annecy, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The railway station of Annecy, rebuilt as an interchange opened in December 2012. The model shows its thin white roof, which rises like a wave over the glazed hall and runs on as a low canopy to both sides, the slim grey columns, the oval drum of tinted glass between tall metal fins with folded tips, the low service building and the canopy of the first platform.

- [Wikipedia: Gare d'Annecy](https://fr.wikipedia.org/wiki/Gare_d%27Annecy)
- [Structurae: gare d’Annecy (opening dates of 2012)](https://structurae.net/fr/ouvrages/gare-dannecy)
- [OSM mapped outline (256214337, 256214336, 591508913, 591899566, 256214295, 591899567, 591899511, 591899531)](https://www.openstreetmap.org/way/256214337)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Entrée gare d'Annecy.jpg — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_gare_d%27Annecy.jpg)
- [AnnecyGare.JPG — Mhp1255 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:AnnecyGare.JPG)
- [Gare d'Annecy.jpg — AirScott — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Annecy.jpg)
- [Gare Annecy 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Annecy_2.jpg)
- [Gare Annecy 4.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Annecy_4.jpg)
- [Gare Annecy 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Annecy_3.jpg)
- [Bv-gare-annecy.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bv-gare-annecy.jpg)
- [Entree-nord-gare-annecy.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Entree-nord-gare-annecy.jpg)
- [Facade-gare-annecy1.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Facade-gare-annecy1.jpg)
- [Facade-gare-annecy2.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Facade-gare-annecy2.jpg)
- [Facade-gare-annecy3.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Facade-gare-annecy3.jpg)
- [Gare SNCF @ Annecy (51407771546).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_SNCF_@_Annecy_%2851407771546%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.1215305, 45.9021492]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall | 38 x 16 m, roof 6.1 to 8.8 m | OpenStreetMap outline and LiDAR every 4 m |
| Front roof and canopies | 165 m long, 4.5 m wide, down to 4.6 m | OpenStreetMap outline and LiDAR |
| Oval drum | 38.5 x 24 m, roof 9.6 m, fin tips about 11.5 m | OpenStreetMap outline and LiDAR |
| Low building | 4.6 m | measured on LiDAR |
| Platform canopy | 277 m, 3.9 m | OpenStreetMap outline and LiDAR |
| Panes, columns and fins |  | scaled from photographs |

Replaced provider ways: 256214337, 256214336, 591508913, 591899566, 256214295, 591899567, 591899511, 591899531. 

## Modelling choices and limits

The roof profile is the measured one, so the wave is highest over the west half of the hall and passes in front of the drum on its way down. Only the canopy of the first platform is kept, because it is one structure with the building; tracks and the other platforms stay with the map.

No source naming the architect of the 2012 building was found, so none is given. No photograph shows the platform side of the low building: its windows are a simple guess under a measured roof. Station name, railway logo, posters and street furniture are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-d-annecy`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-d-annecy/gare-d-annecy.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-d-annecy --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4,842 | 12 | 81,676 |
| far | 1,600 | 8 | 34,780 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
