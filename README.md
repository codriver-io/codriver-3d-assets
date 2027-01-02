# Codriver 3D assets

Public source: [codriver-io/codriver-3d-assets](https://github.com/codriver-io/codriver-3d-assets).

**Open models. Endless worlds.** We’re building the world’s largest open-source 3D model
library for applications, maps and games. The collection starts with real landmarks
from Montréal and the rest of Québec, Paris, Toronto, San Francisco, Calgary and 297 more cities: 1,081 landmarks and four
reusable bridge components, 2,178 self-contained GLB variants, and editable Three.js generators. Anyone can explore
it and help it grow, and reuse every model but the 180 [shown for viewing only](LICENSES.md#landmarks-shown-for-viewing-only).

**[Explore the public library](https://3d-assets.codriver.io/)** ·
**[How to contribute](CONTRIBUTING.md)** · **[Licensing](LICENSES.md)**

The library is public, without accounts or passwords. Orbit each model, compare
near/far detail, switch between procedural and exported geometry, and download
the GLBs (all but the landmarks shown for viewing only). Champlain also has its original pier, tower and driving views.

Montréal: Samuel-De Champlain, Victoria, Jacques-Cartier and Honoré-Mercier
bridges; Biosphère, Farine Five Roses, Orange Julep, Place Ville Marie and
L’Anneau, Habitat 67, Olympic Stadium and Montréal Tower, La Grande Roue,
Notre-Dame Basilica, Clock Tower, and Saint Joseph's Oratory.

Paris: Tour Eiffel, Arc de Triomphe, Notre-Dame de Paris, Sacré-Cœur, Dôme des
Invalides, Palais du Louvre, Palais Garnier, Grand Palais, Petit Palais,
Musée d’Orsay, Panthéon, Hôtel de Ville, Conciergerie, Madeleine and Institut
de France; Pont Alexandre III, Bir-Hakeim, Pont Neuf, Pont d’Iéna and Pont
de la Concorde. The Louvre model includes the historic palace and glass pyramid; the Eiffel
model represents the architectural structure without its illumination show.

Toronto: CN Tower, Rogers Centre, Toronto City Hall, Old City Hall, Casa Loma,
Royal Ontario Museum, Art Gallery of Ontario, First Canadian Place,
Toronto-Dominion Centre, Scotia Plaza, Union Station, Ontario Legislative
Building, Scotiabank Arena, Fairmont Royal York, the Gooderham (Flatiron)
Building, St. Lawrence Market, Cinesphere, Sharp Centre for Design, the Prince
Edward Viaduct and the Humber Bay Arch Bridge. Build them with
`pnpm build:toronto-landmarks`; each folder under
`src/peregrine/landmarks/toronto/` holds one landmark's generator and mapped footprint.

San Francisco: Golden Gate Bridge, the Bay Bridge West and East spans, the Lefty
O'Doul Bridge, Transamerica Pyramid, Salesforce Tower, 555 California Street,
Columbus Tower, Ferry Building, SFMOMA, City Hall, Coit Tower, Sutro Tower, Grace
Cathedral, St. Mary's Cathedral, the Painted Ladies, Palace of Fine Arts,
Ghirardelli Square, Alcatraz, Oracle Park, Chase Center, Conservatory of Flowers,
de Young Museum, California Academy of Sciences and the Legion of Honor. Build them
with `pnpm build:san-francisco-landmarks`; the collection, frame and budgets are in
[docs/san-francisco-landmarks.md](docs/san-francisco-landmarks.md).

Calgary: the Calgary Tower, The Bow, Brookfield Place, Telus Sky, Suncor Energy
Centre, Bankers Hall, the Scotiabank Saddledome, the Central Library, Studio Bell,
Old City Hall, the Fairmont Palliser, the Canada Olympic Park ski jumps, and the
Peace, Centre Street and Reconciliation bridges. Build them with
`pnpm build:calgary-landmarks`; the collection and frame are in
[docs/calgary-landmarks.md](docs/calgary-landmarks.md).

Québec: the Château Frontenac, Hôtel du Parlement, Notre-Dame de Québec, Édifice
Marie-Guyart, Pavillon Pierre-Lassonde and Gare du Palais in Québec City; the Casino
de Montréal, Centre Bell, Marché Bonsecours, Hôtel de Ville, Marie-Reine-du-Monde and
Biodôme in Montréal; the Canadian Museum of History, the basilicas of Sainte-Anne-de-Beaupré
and Notre-Dame-du-Cap; and the Pierre-Laporte, Québec, Laviolette, Papineau-Leblanc and
Dubuc bridges. Build them with `pnpm build:quebec-landmarks`; the collection and frame
are in [docs/quebec-landmarks.md](docs/quebec-landmarks.md).

<!-- top-cities -->
Top cities: London: Tower Bridge, Palace of Westminster and Elizabeth Tower, St Paul's Cathedral, The Shard, London Eye, Tower of London, Buckingham Palace, Westminster Abbey, 30 St Mary Axe (the Gherkin), Battersea Power Station, Albert Bridge, Royal Albert Hall, Wembley Stadium; Amsterdam: Rijksmuseum, Amsterdam Centraal station, EYE Filmmuseum, Royal Palace (Paleis op de Dam), Westerkerk, Magere Brug, A'DAM Toren, NEMO Science Museum, Concertgebouw, Stedelijk Museum, Johan Cruijff ArenA, Munttoren; Madrid: Palacio Real de Madrid, Puerta de Alcalá, Puerta de Europa (KIO Towers), Palacio de Cibeles, Edificio Metrópolis, Catedral de la Almudena, Estadio Santiago Bernabéu, Puente de Segovia, Cuatro Torres, Real Casa de Correos (Puerta del Sol), Templo de Debod; Dallas: Reunion Tower, Bank of America Plaza, Margaret Hunt Hill Bridge, Margaret McDermott Bridge, Dallas City Hall, Fountain Place, Perot Museum of Nature and Science, Old Red Courthouse; Washington: Washington Monument, United States Capitol, Lincoln Memorial, Arlington Memorial Bridge, White House, Jefferson Memorial, Washington National Cathedral, Frederick Douglass Memorial Bridge, Washington Union Station, Library of Congress (Thomas Jefferson Building), Smithsonian Institution Building (the Castle); Medellín: Edificio Coltejer, Catedral Metropolitana de Medellín, Palacio de la Cultura Rafael Uribe Uribe, Edificio Inteligente EPM; Santa Ana: Old Orange County Courthouse; Garden Grove: Christ Cathedral; Riverside: Mission Inn, Riverside County Courthouse; Bucharest: Palace of the Parliament, Arcul de Triumf, Romanian Athenaeum, People's Salvation Cathedral, Basarab Overpass, CEC Palace, Casa Presei Libere, Arena Națională; Rome: Colosseum, Altare della Patria, St. Peter's Basilica, Pantheon; San José: Teatro Nacional de Costa Rica, Catedral Metropolitana de San José, Edificio de Correos, Museo Nacional (Cuartel Bellavista), Estadio Nacional de Costa Rica, Edificio Metálico; Lyon: Basilique Notre-Dame de Fourvière, Tour Part-Dieu (le Crayon), Musée des Confluences, Opéra de Lyon, Pont Raymond-Barre, Cathédrale Saint-Jean, Tour Incity; Villeurbanne: Gratte-Ciel de Villeurbanne; Bogotá: Torre Colpatria, Catedral Primada de Colombia; Kansas City: Liberty Memorial (National WWI Museum), Christopher S. Bond Bridge, Kansas City Union Station; Vancouver: Lions Gate Bridge, Port Mann Bridge, Burrard Street Bridge, Canada Place, Science World, BC Place, Harbour Centre (Vancouver Lookout), Vancouver House, Ironworkers Memorial Second Narrows Crossing, Marine Building, Granville Street Bridge, Fairmont Hotel Vancouver, Cambie Bridge, Vancouver Public Library (Library Square), Knight Street Bridge, Rogers Arena, Oak Street Bridge, Vancouver Art Gallery (Robson Square), Gastown Steam Clock, Waterfront Station; Victoria: British Columbia Parliament Buildings, Fairmont Empress; Edmonton: Alberta Legislature Building, Walterdale Bridge, High Level Bridge, Tawatinâ Bridge, Stantec Tower, Muttart Conservatory, Rogers Place, Edmonton City Hall, Art Gallery of Alberta; Banff: Fairmont Banff Springs; Winnipeg: Canadian Museum for Human Rights; Averøy: Storseisundet Bridge (Atlantic Ocean Road); Narvik: Hålogaland Bridge; Ulvik: Hardanger Bridge; Tromsø: Tromsø Bridge (Tromsøbrua), Arctic Cathedral (Tromsdalen kirke); Leirfjord: Helgeland Bridge; Halden: Svinesund Bridge; Oslo: Oslo Opera House, Oslo City Hall, Royal Palace, Oslo, Holmenkollbakken, MUNCH (Munch Museum), Akershus Fortress, Astrup Fearnley Museum of Modern Art; Bergen: Bryggen; Trondheim: Nidaros Cathedral; Stavanger: Norwegian Petroleum Museum; Hamar: Vikingskipet (Hamar Olympic Hall); Kristiansand: Kilden Performing Arts Centre; Lærdal: Borgund Stave Church (Borgund stavkyrkje); Larvik: Farris Bad; Toulouse: Pont Neuf (Toulouse), Pont des Catalans, Basilique Saint-Sernin, Capitole de Toulouse, Dôme de la Grave (Chapelle Saint-Joseph), Cité de l'espace (Ariane 5), Couvent des Jacobins, Pont Saint-Pierre, Pont Saint-Michel, Ponts-Jumeaux; Millau: Millau Viaduct; Carcassonne: Cité de Carcassonne; Albi: Cathédrale Sainte-Cécile d’Albi; Caen: Viaduc de Calix, Pont de la Fonderie, Abbaye aux Hommes (Saint-Étienne and Hôtel de Ville), Château de Caen, Église Saint-Pierre de Caen, Abbaye aux Dames (La Trinité), Mémorial de Caen; Bénouville: Pegasus Bridge (1994); Honfleur: Pont de Normandie; Bayeux: Bayeux Cathedral (Notre-Dame); Atlanta: Georgia State Capitol, Bank of America Plaza (Atlanta), Fox Theatre, Mercedes-Benz Stadium, Westin Peachtree Plaza, SkyView Atlanta, High Museum of Art, One Atlantic Center, Atlanta City Hall, Jackson Street Bridge, Georgia Aquarium; St. Petersburg: Sunshine Skyway Bridge; Lviv: Lviv National Opera; Houston: JPMorgan Chase Tower, Williams Tower, Pennzoil Place; Chicago: Willis Tower, 875 North Michigan (John Hancock Center), Marina City, Wrigley Building; Helsinki: Helsinki Cathedral, Uspenski Cathedral; Miami: Freedom Tower, Miami Tower; Austin: Texas State Capitol, Pennybacker Bridge (Loop 360), University of Texas Tower, Frost Bank Tower; Columbus: Ohio Statehouse, LeVeque Tower; Birmingham: Vulcan statue and tower; Los Angeles: Griffith Observatory, Los Angeles City Hall, Vincent Thomas Bridge, Walt Disney Concert Hall, Sixth Street Viaduct, Wilshire Grand Center, Los Angeles Union Station, Capitol Records Building; Stuttgart: Mercedes-Benz Museum, Porsche Museum, Fernsehturm Stuttgart; Marseille: Notre-Dame de la Garde, MuCEM & Fort Saint-Jean; Arlington: AT&T Stadium; Maple Ridge: Golden Ears Bridge; Lisbon: Ponte 25 de Abril, Belém Tower; Cologne: Cologne Cathedral; Baytown: Fred Hartman Bridge; Pitt Meadows: Pitt River Bridge; Delta: Alex Fraser Bridge; San Antonio: The Alamo, Tower of the Americas, San Fernando Cathedral; Munich: Frauenkirche, Allianz Arena; Orlando: The Wheel at ICON Park, Lake Eola fountain; Kensington: Washington D.C. Temple; Kyiv: Motherland Monument, Saint Sophia Cathedral; Cartago: Basílica de Nuestra Señora de los Ángeles; Nashville: AT&T Building ("Batman Building"), The Parthenon (Nashville); Dublin: Samuel Beckett Bridge, Custom House; Brussels: Atomium; Jerusalem: Chords Bridge; Omaha: Bob Kerrey Pedestrian Bridge; Tampa: Plant Hall (University of Tampa); Huntsville: Saturn V (U.S. Space & Rocket Center); Puteaux: Grande Arche de La Défense; Prague: Charles Bridge; Alexandria: Woodrow Wilson Bridge; Dartford: Queen Elizabeth II Bridge (Dartford Crossing); Paris: Centre Pompidou, Tour Montparnasse, Place de la Concorde obelisk & fountains, Pont de Bercy, Pont Mirabeau, Fondation Louis Vuitton, Opéra Bastille and Colonne de Juillet, Palais de Chaillot (Trocadéro), Pont Royal, Pont de l'Alma, Palais Bourbon (Assemblée nationale), Gare de Lyon (clock tower), Palais du Luxembourg (Sénat), Institut du monde arabe; Yerevan: Yerevan Cascade; Copenhagen: Øresund Bridge; La Porte: San Jacinto Monument; Athens: Parthenon (Acropolis); Charlotte: Bank of America Corporate Center; Düsseldorf: Rheinturm; New Westminster: Queensborough Bridge, SkyBridge; Tbilisi: Bridge of Peace; Jacksonville: Dames Point Bridge; Long Beach: Long Beach International Gateway; Mission: Mission Bridge, Westminster Abbey (Mission); Brașov: Black Church (Biserica Neagră); Fort Worth: Tarrant County Courthouse; Alajuela: Catedral de Alajuela; Cumberland: Truist Park; Kelowna: W. R. Bennett Bridge; Saint-Denis: Stade de France; Berlin: Brandenburg Gate; Calgary: George C. King Bridge, Louise Bridge (10 Street); Nice: Hôtel Negresco; St. Louis: Gateway Arch; Zaandam: Zaanse Schans windmills; Baltimore: Bromo-Seltzer Tower; Lake Louise: Fairmont Chateau Lake Louise; Vincennes: Château de Vincennes; Versailles: Château de Versailles; Montréal: 1000 De La Gauchetière, Marché Atwater, Pavillon Roger-Gaudry (Université de Montréal); Wuppertal: Wuppertal Schwebebahn (Sonnborn section); Pasadena: Colorado Street Bridge; Burlington: Burlington Bay James N. Allan Skyway; Ottawa: Parliament Hill Centre Block & Peace Tower; Charleston: Arthur Ravenel Jr. Bridge, Ashley River Memorial Bridge, Fort Sumter, Rainbow Row, Padgett-Thomas Barracks (The Citadel), St. Michael's Church, St. Philip's Church, United States Custom House, Pineapple Fountain; North Charleston: Don N. Holt Bridge, Noisette Creek Pedestrian Bridge, North Charleston Coliseum, Charleston International Airport terminal, North Charleston City Hall; Goose Creek: St. James' Church, Goose Creek, Goose Creek Municipal Center (City Hall); Mount Pleasant: USS Yorktown (CV-10); Sullivan's Island: Ben Sawyer Bridge; Folly Beach: Morris Island Lighthouse; Summerville: Colonial Dorchester (St. George's bell tower). Build them with `pnpm build:top-cities-landmarks`; the collection and frame are in [docs/top-cities-landmarks.md](docs/top-cities-landmarks.md).
<!-- /top-cities -->

## A look inside

Captured from the current exported GLBs (San Francisco on 1 October 2026). Select an image
to open the interactive model, compare detail levels or download it.

| Montréal, Paris, Toronto and San Francisco | |
| --- | --- |
| [![Samuel-De Champlain — Montréal](docs/screenshots/readme/samuel-de-champlain.png)](https://3d-assets.codriver.io/asset-preview.html?asset=samuel-de-champlain&view=piers)<br>Samuel-De Champlain — Montréal | [![Biosphère — Montréal](docs/screenshots/readme/biosphere-montreal.png)](https://3d-assets.codriver.io/asset-preview.html?asset=biosphere-montreal&view=overview)<br>Biosphère — Montréal |
| [![Tour Eiffel — Paris](docs/screenshots/readme/paris-tour-eiffel.png)](https://3d-assets.codriver.io/asset-preview.html?asset=paris-tour-eiffel&view=facade)<br>Tour Eiffel — Paris | [![Palais du Louvre and pyramid — Paris](docs/screenshots/readme/paris-louvre.png)](https://3d-assets.codriver.io/asset-preview.html?asset=paris-louvre&view=facade)<br>Palais du Louvre and pyramid — Paris |
| [![Grand Palais glass roof — Paris](docs/screenshots/readme/paris-grand-palais.png)](https://3d-assets.codriver.io/asset-preview.html?asset=paris-grand-palais&view=roof)<br>Grand Palais glass roof — Paris | [![Musée d’Orsay — Paris](docs/screenshots/readme/paris-musee-orsay.png)](https://3d-assets.codriver.io/asset-preview.html?asset=paris-musee-orsay&view=facade)<br>Musée d’Orsay — Paris |
| [![Hôtel de Ville — Paris](docs/screenshots/readme/paris-hotel-de-ville.png)](https://3d-assets.codriver.io/asset-preview.html?asset=paris-hotel-de-ville&view=facade)<br>Hôtel de Ville — Paris | [![CN Tower — Toronto](docs/screenshots/readme/cn-tower.png)](https://3d-assets.codriver.io/asset-preview.html?asset=cn-tower&view=overview)<br>CN Tower — Toronto |
| [![Golden Gate Bridge — San Francisco](docs/screenshots/readme/golden-gate-bridge.png)](https://3d-assets.codriver.io/asset-preview.html?asset=golden-gate-bridge&view=overview)<br>Golden Gate Bridge — San Francisco | [![Painted Ladies — San Francisco](docs/screenshots/readme/painted-ladies.png)](https://3d-assets.codriver.io/asset-preview.html?asset=painted-ladies&view=postcard)<br>Painted Ladies — San Francisco |
| [![Transamerica Pyramid — San Francisco](docs/screenshots/readme/transamerica-pyramid.png)](https://3d-assets.codriver.io/asset-preview.html?asset=transamerica-pyramid&view=overview)<br>Transamerica Pyramid — San Francisco | [![Bay Bridge East Span — San Francisco](docs/screenshots/readme/bay-bridge-east-span.png)](https://3d-assets.codriver.io/asset-preview.html?asset=bay-bridge-east-span&view=overview)<br>Bay Bridge East Span — San Francisco |

## Use a model

Download a GLB from the library and import it in Blender, Three.js or another
glTF 2.0 tool. The models use metres, +X east, +Y up and +Z south, with a local
geographic origin recorded in each JSON manifest. No external textures or
special geometry decoders are required. Near/far variants represent detail
levels. Mercier includes complete models and independently usable bridge
partitions; don't render the complete model and partitions together.

The original source paths are retained to make the models' dependency graph
easy to follow. `src/peregrine/landmarks/` contains the generators and their
local coordinate data. This is a standalone asset library; no Codriver account,
application server or map service is needed.

## Build and preview

Requires Node 22+ and pnpm 11.2.2.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm check
pnpm dev
```

Open http://localhost:4173. `dist/` is the static Cloudflare Pages output.

For browser validation, keep the local server running, then run
`pnpm exec playwright install chromium` once and `pnpm test:browser`.
The check covers every cataloged model, both geometry sources, detail/theme
controls, the Champlain pier view and desktop/mobile catalog layouts.

To edit and regenerate models:

```sh
pnpm models:build
pnpm build
pnpm check
```

Individual `build:*` scripts are listed in `package.json` and each model's
documentation. After an individual export, `pnpm build` attaches license
metadata and recalculates the measured file sizes in its manifest. Full
regeneration works from an empty `public/models/` directory.

## Licenses and credit

Models and the scripts that draw them: **CC BY 4.0**, credited to the
creator(s) named in each manifest. Viewer, build tools, shared helpers, builder skill and
documentation: **MIT**. **180 landmarks are shown for viewing only:** their architects are
living, died less than 70 years ago or are not known, so Codriver offers no download and grants no licence
to copy or reuse them or their scripts; [LICENSES.md](LICENSES.md#landmarks-shown-for-viewing-only) lists them. The original collection credits Codriver /
9570-6198 Québec inc. Its OpenStreetMap source data retains **ODbL 1.0** and
contributor attribution. See [LICENSES.md](LICENSES.md) for a
ready-to-use attribution and the scope of each license.

Outside contributors also accept a separate [Contributor License Agreement](CONTRIBUTOR-LICENSE.md):
they retain ownership and grant Codriver permanent commercial and sublicensing rights
without individual attribution in its apps or products. Contributor recognition lives
in the 3D asset library. Public MIT/CC BY licenses and third-party/data obligations
remain separate; [explicit acceptance](docs/contribution-acceptance.md) is required.

## Contribute your own landmark

**We believe the world in 3D should be open.** Have a model or a place to add?
[Propose it in a GitHub issue](https://github.com/codriver-io/codriver-3d-assets/issues/new?template=landmark.yml),
fork the repository and send a pull request. The [contribution guide](CONTRIBUTING.md)
covers editable Blender or procedural source, near/far exports, creator credit,
catalog registration, screenshots and validation. GitHub issue forms, the PR
checklist and automated checks help review each submission. No private tools,
accounts or deployment credentials are needed to contribute.

The MIT-licensed [builder skill](.agents/skills/build-3d-landmarks/SKILL.md)
works with **Codex** (`$build-3d-landmarks`) and **Claude Code**
(`/build-3d-landmarks`). Both load the same instructions and bridge/building
references through their native repository skill folders. See the guide for
other clients and checkouts without symlink support.

Assets use a local metric frame. [Cityscape and topography](docs/adr/0002-cityscape-and-topography.md)
have different host placement requirements; the standalone inspector does not
verify app integration. The [authoring decision](docs/adr/0001-open-landmark-pipeline.md)
and [submission checklist](docs/model-submission.md) document the handoff.

## Deploy

The library is served at [3d-assets.codriver.io](https://3d-assets.codriver.io) from the
`codriver-3d-assets` Cloudflare Pages project (`codriver-3d-assets.pages.dev` keeps working).
Merging to `main` deploys it: once the *Validate library* workflow passes on `main`, the
*Deploy library* workflow builds `dist/` and uploads it. A maintainer can redeploy by running
that workflow by hand, or from a machine with Cloudflare access:

```sh
pnpm run deploy
```

The workflow reads the `CLOUDFLARE_API_TOKEN` secret, which pull-request runs never see; no
credential is stored in this repository.

## Analytics

The public site counts visits, opened models and model downloads with Codriver's self-hosted
[Plausible](https://plausible.io) instance (`stats.codriver.io`): no cookies and no personal
data. Only the production hosts load it, so local builds, previews and forks send nothing
(`scripts/analytics.mjs`, `src/analytics.js`). Custom goals are `Model Open`
(`asset`, `city`, `kind`), `Download` (`asset`, `detail`, `city`, `kind`, `from`),
and `Open In App` (`asset`, `city`, `kind`). A maintainer must add the **Open In App**
goal in Plausible to count the new outbound links.

The library groups models by continent → country → city, with province/state
between country and city in North America. `prototypes/assets3d/places.json` covers
current catalog cities and every city present in the planned top-cities input;
`pnpm check` rejects catalog cities without geography. Place filters are shareable:
`?continent=Europe`, `?country=Canada`, `?region=Québec`, and existing `?city=Paris`
links work together with `kind`, `q` and `asset`.

Each selected model links to `https://app.codriver.io/?at=<lat>,<lng>&zoom=17&bearing=-25&pitch=60&view=cityscape`
(bridges use zoom 16 and bearing 25), using its manifest origin. Cityscape requires
Codriver Premium; the app validates the camera values and its existing entitlement,
opens in free-look without navigation, and consumes the parameters. GPS updates
leave the linked place on screen until Recenter. The standalone model viewer does
not establish Cityscape or Full 3D world integration.

### Paris street-level revision

The 20 Paris models now include more accurate primary proportions, architectural openings, differentiated roofs and bridge supports. [Review the changes and remaining approximations](docs/paris-street-level-refinement.md). The `/paris-refinement.html` comparison in a built library shows the original release beside this revision. Sculpture and lettering remain simplified; host app and terrain validation are separate.


### Five Paris landmarks, second pass

The Eiffel Tower, Louvre (now including its pyramid), Grand Palais, Musée d’Orsay and Hôtel de Ville have a second architectural refinement. [Changes, sources and measured costs](docs/paris-second-pass.md).

The gallery above shows the current exports, including the [Louvre window and Hôtel de Ville roof corrections](docs/paris-rendering-fixes.md).

### Jacques-Cartier bridge revision

The bridge now includes the roof-supporting island pavilion, four towers, deeper approach trusses and four separately downloadable island ramps. [Placement contract and mode evidence](docs/assets/jacques-cartier-placement.md). The public site also adds model thumbnails, city filters, direct detail-level downloads and a mobile model sheet.

## Compact GLB geometry

All exported landmarks use meshopt compression and quantized attributes. Load with an engine supporting `EXT_meshopt_compression` and `KHR_mesh_quantization`; the library inspectors include the decoder. See [the codec, exact settings, CPU-only attachment inputs and reproducible conversion commands](docs/meshopt-compression.md). Original procedural source stays editable in local metres.
