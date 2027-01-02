# Mons belfry

Original procedural exterior, Mons, Belgium, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The Baroque belfry of Mons: a square sandstone and blue stone tower in three storeys, with a clock on every side, four slate bulbs at the corners and a tall central bulb carrying an open lantern.

**Architect:** Louis Ledoux, then Vincent Anthony, 1661 to 1672.

- [Mons belfry, Wikipedia](https://en.wikipedia.org/wiki/Belfry_of_Mons)
- [Wikipedia: Belfry of Mons](https://en.wikipedia.org/wiki/Belfry_of_Mons)
- [UNESCO: Belfries of Belgium and France](https://whc.unesco.org/en/list/943/)
- [OSM mapped outline (way 1342250159)](https://www.openstreetmap.org/way/1342250159)
- [Service public de Wallonie, MNS/MNT 2021-2022 and Orthophotos (CC BY 4.0): heights and setting-out](https://geoportail.wallonie.be/)
- [050424 Mons (21).JPG — Jean-Pol GRANDMONT — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:050424_Mons_(21).JPG)
- [Beffroi de la ville de Mons.jpg — Clemdd — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi_de_la_ville_de_Mons.jpg)
- [Beffroi de la ville de Mons, Belgique.JPG — Emilie Rousset — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi_de_la_ville_de_Mons,_Belgique.JPG)
- [0 Mons - Toit et campanile du beffroi (1).JPG — Jean-Pol GRANDMONT — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:0_Mons_-_Toit_et_campanile_du_beffroi_(1).JPG)
- [0 Mons - Beffroi (1).JPG — Jean-Pol GRANDMONT — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:0_Mons_-_Beffroi_(1).JPG)
- [Beffroi de Mons 01.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi_de_Mons_01.jpg)
- [2017 Belfry of Mons (Hainaut).jpg — Chris06 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2017_Belfry_of_Mons_(Hainaut).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.949967,50.454093]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 14.6 m square | OSM way 1342250159 |
| Height | 87 m above the lower ground on the east side | OSM height tag |
| Main eaves | about 61.5 m above the same ground | Walloon height model |
| Storeys | cornices at about 34 and 51 m | proportions in photographs |

Replaced mapped objects: way 1342250159. 

## Modelling choices and limits

The model stands on the lower ground on the east side. The castle hill reaches 14 m up its west side, so its plain lower part is only seen from the east in Full 3D world, and from every side in flat Cityscape.

The two lower cornice heights are measured from photographs, not published. All four sides are drawn alike.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks beffroi-de-mons`
- Focused test: `node --test src/peregrine/landmarks/top-cities/beffroi-de-mons/beffroi-de-mons.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids beffroi-de-mons --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8,764 | 7 | 128,420 |
| far | 1,610 | 5 | 30,716 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
