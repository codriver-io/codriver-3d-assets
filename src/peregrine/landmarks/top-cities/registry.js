// The top-cities landmark registry the RUNTIME reads: spec, palettes, footprints and (for a road-carrying
// bridge) its road layer. Geometry, views and manifest text are authoring-time only (authoring.js).
// File contract: docs/3d-top-cities-landmarks.md.
import { SPEC as lm_tower_bridgeSpec, PALETTES as lm_tower_bridgePalettes } from './tower-bridge/config.js';
import { FOOTPRINTS as lm_tower_bridgeFootprints } from './tower-bridge/footprint.js';
import { ROAD_LAYER as lm_tower_bridgeRoad } from './tower-bridge/layer.js';
import { SPEC as lm_palace_of_westminsterSpec, PALETTES as lm_palace_of_westminsterPalettes } from './palace-of-westminster/config.js';
import { FOOTPRINTS as lm_palace_of_westminsterFootprints } from './palace-of-westminster/footprint.js';
import { SPEC as lm_st_pauls_cathedralSpec, PALETTES as lm_st_pauls_cathedralPalettes } from './st-pauls-cathedral/config.js';
import { FOOTPRINTS as lm_st_pauls_cathedralFootprints } from './st-pauls-cathedral/footprint.js';
import { SPEC as lm_the_shardSpec, PALETTES as lm_the_shardPalettes } from './the-shard/config.js';
import { FOOTPRINTS as lm_the_shardFootprints } from './the-shard/footprint.js';
import { SPEC as lm_rijksmuseumSpec, PALETTES as lm_rijksmuseumPalettes } from './rijksmuseum/config.js';
import { FOOTPRINTS as lm_rijksmuseumFootprints } from './rijksmuseum/footprint.js';
import { SPEC as lm_amsterdam_centraalSpec, PALETTES as lm_amsterdam_centraalPalettes } from './amsterdam-centraal/config.js';
import { FOOTPRINTS as lm_amsterdam_centraalFootprints } from './amsterdam-centraal/footprint.js';
import { SPEC as lm_eye_filmmuseumSpec, PALETTES as lm_eye_filmmuseumPalettes } from './eye-filmmuseum/config.js';
import { FOOTPRINTS as lm_eye_filmmuseumFootprints } from './eye-filmmuseum/footprint.js';
import { SPEC as lm_palacio_real_de_madridSpec, PALETTES as lm_palacio_real_de_madridPalettes } from './palacio-real-de-madrid/config.js';
import { FOOTPRINTS as lm_palacio_real_de_madridFootprints } from './palacio-real-de-madrid/footprint.js';
import { SPEC as lm_puerta_de_alcalaSpec, PALETTES as lm_puerta_de_alcalaPalettes } from './puerta-de-alcala/config.js';
import { FOOTPRINTS as lm_puerta_de_alcalaFootprints } from './puerta-de-alcala/footprint.js';
import { SPEC as lm_puerta_de_europaSpec, PALETTES as lm_puerta_de_europaPalettes } from './puerta-de-europa/config.js';
import { FOOTPRINTS as lm_puerta_de_europaFootprints } from './puerta-de-europa/footprint.js';
import { SPEC as lm_reunion_towerSpec, PALETTES as lm_reunion_towerPalettes } from './reunion-tower/config.js';
import { FOOTPRINTS as lm_reunion_towerFootprints } from './reunion-tower/footprint.js';
import { SPEC as lm_bank_of_america_plaza_dallasSpec, PALETTES as lm_bank_of_america_plaza_dallasPalettes } from './bank-of-america-plaza-dallas/config.js';
import { FOOTPRINTS as lm_bank_of_america_plaza_dallasFootprints } from './bank-of-america-plaza-dallas/footprint.js';
import { SPEC as lm_margaret_hunt_hill_bridgeSpec, PALETTES as lm_margaret_hunt_hill_bridgePalettes } from './margaret-hunt-hill-bridge/config.js';
import { FOOTPRINTS as lm_margaret_hunt_hill_bridgeFootprints } from './margaret-hunt-hill-bridge/footprint.js';
import { ROAD_LAYER as lm_margaret_hunt_hill_bridgeRoad } from './margaret-hunt-hill-bridge/layer.js';
import { SPEC as lm_margaret_mcdermott_bridgeSpec, PALETTES as lm_margaret_mcdermott_bridgePalettes } from './margaret-mcdermott-bridge/config.js';
import { FOOTPRINTS as lm_margaret_mcdermott_bridgeFootprints } from './margaret-mcdermott-bridge/footprint.js';
import { ROAD_LAYER as lm_margaret_mcdermott_bridgeRoad } from './margaret-mcdermott-bridge/layer.js';
import { SPEC as lm_washington_monumentSpec, PALETTES as lm_washington_monumentPalettes } from './washington-monument/config.js';
import { FOOTPRINTS as lm_washington_monumentFootprints } from './washington-monument/footprint.js';
import { SPEC as lm_united_states_capitolSpec, PALETTES as lm_united_states_capitolPalettes } from './united-states-capitol/config.js';
import { FOOTPRINTS as lm_united_states_capitolFootprints } from './united-states-capitol/footprint.js';
import { SPEC as lm_lincoln_memorialSpec, PALETTES as lm_lincoln_memorialPalettes } from './lincoln-memorial/config.js';
import { FOOTPRINTS as lm_lincoln_memorialFootprints } from './lincoln-memorial/footprint.js';
import { SPEC as lm_arlington_memorial_bridgeSpec, PALETTES as lm_arlington_memorial_bridgePalettes } from './arlington-memorial-bridge/config.js';
import { FOOTPRINTS as lm_arlington_memorial_bridgeFootprints } from './arlington-memorial-bridge/footprint.js';
import { ROAD_LAYER as lm_arlington_memorial_bridgeRoad } from './arlington-memorial-bridge/layer.js';
import { SPEC as lm_edificio_coltejerSpec, PALETTES as lm_edificio_coltejerPalettes } from './edificio-coltejer/config.js';
import { FOOTPRINTS as lm_edificio_coltejerFootprints } from './edificio-coltejer/footprint.js';
import { SPEC as lm_catedral_metropolitana_de_medellinSpec, PALETTES as lm_catedral_metropolitana_de_medellinPalettes } from './catedral-metropolitana-de-medellin/config.js';
import { FOOTPRINTS as lm_catedral_metropolitana_de_medellinFootprints } from './catedral-metropolitana-de-medellin/footprint.js';
import { SPEC as lm_palacio_de_la_cultura_medellinSpec, PALETTES as lm_palacio_de_la_cultura_medellinPalettes } from './palacio-de-la-cultura-medellin/config.js';
import { FOOTPRINTS as lm_palacio_de_la_cultura_medellinFootprints } from './palacio-de-la-cultura-medellin/footprint.js';
import { SPEC as lm_old_orange_county_courthouseSpec, PALETTES as lm_old_orange_county_courthousePalettes } from './old-orange-county-courthouse/config.js';
import { FOOTPRINTS as lm_old_orange_county_courthouseFootprints } from './old-orange-county-courthouse/footprint.js';
import { SPEC as lm_christ_cathedralSpec, PALETTES as lm_christ_cathedralPalettes } from './christ-cathedral/config.js';
import { FOOTPRINTS as lm_christ_cathedralFootprints } from './christ-cathedral/footprint.js';
import { SPEC as lm_mission_innSpec, PALETTES as lm_mission_innPalettes } from './mission-inn/config.js';
import { FOOTPRINTS as lm_mission_innFootprints } from './mission-inn/footprint.js';
import { SPEC as lm_palace_of_the_parliamentSpec, PALETTES as lm_palace_of_the_parliamentPalettes } from './palace-of-the-parliament/config.js';
import { FOOTPRINTS as lm_palace_of_the_parliamentFootprints } from './palace-of-the-parliament/footprint.js';
import { SPEC as lm_arcul_de_triumfSpec, PALETTES as lm_arcul_de_triumfPalettes } from './arcul-de-triumf/config.js';
import { FOOTPRINTS as lm_arcul_de_triumfFootprints } from './arcul-de-triumf/footprint.js';
import { SPEC as lm_romanian_athenaeumSpec, PALETTES as lm_romanian_athenaeumPalettes } from './romanian-athenaeum/config.js';
import { FOOTPRINTS as lm_romanian_athenaeumFootprints } from './romanian-athenaeum/footprint.js';
import { SPEC as lm_colosseumSpec, PALETTES as lm_colosseumPalettes } from './colosseum/config.js';
import { FOOTPRINTS as lm_colosseumFootprints } from './colosseum/footprint.js';
import { SPEC as lm_altare_della_patriaSpec, PALETTES as lm_altare_della_patriaPalettes } from './altare-della-patria/config.js';
import { FOOTPRINTS as lm_altare_della_patriaFootprints } from './altare-della-patria/footprint.js';
import { SPEC as lm_st_peters_basilicaSpec, PALETTES as lm_st_peters_basilicaPalettes } from './st-peters-basilica/config.js';
import { FOOTPRINTS as lm_st_peters_basilicaFootprints } from './st-peters-basilica/footprint.js';
import { SPEC as lm_teatro_nacional_de_costa_ricaSpec, PALETTES as lm_teatro_nacional_de_costa_ricaPalettes } from './teatro-nacional-de-costa-rica/config.js';
import { FOOTPRINTS as lm_teatro_nacional_de_costa_ricaFootprints } from './teatro-nacional-de-costa-rica/footprint.js';
import { SPEC as lm_catedral_metropolitana_san_joseSpec, PALETTES as lm_catedral_metropolitana_san_josePalettes } from './catedral-metropolitana-san-jose/config.js';
import { FOOTPRINTS as lm_catedral_metropolitana_san_joseFootprints } from './catedral-metropolitana-san-jose/footprint.js';
import { SPEC as lm_basilique_de_fourviereSpec, PALETTES as lm_basilique_de_fourvierePalettes } from './basilique-de-fourviere/config.js';
import { FOOTPRINTS as lm_basilique_de_fourviereFootprints } from './basilique-de-fourviere/footprint.js';
import { SPEC as lm_tour_part_dieuSpec, PALETTES as lm_tour_part_dieuPalettes } from './tour-part-dieu/config.js';
import { FOOTPRINTS as lm_tour_part_dieuFootprints } from './tour-part-dieu/footprint.js';
import { SPEC as lm_musee_des_confluencesSpec, PALETTES as lm_musee_des_confluencesPalettes } from './musee-des-confluences/config.js';
import { FOOTPRINTS as lm_musee_des_confluencesFootprints } from './musee-des-confluences/footprint.js';
import { SPEC as lm_gratte_ciel_villeurbanneSpec, PALETTES as lm_gratte_ciel_villeurbannePalettes } from './gratte-ciel-villeurbanne/config.js';
import { FOOTPRINTS as lm_gratte_ciel_villeurbanneFootprints } from './gratte-ciel-villeurbanne/footprint.js';
import { SPEC as lm_torre_colpatriaSpec, PALETTES as lm_torre_colpatriaPalettes } from './torre-colpatria/config.js';
import { FOOTPRINTS as lm_torre_colpatriaFootprints } from './torre-colpatria/footprint.js';
import { SPEC as lm_catedral_primada_de_colombiaSpec, PALETTES as lm_catedral_primada_de_colombiaPalettes } from './catedral-primada-de-colombia/config.js';
import { FOOTPRINTS as lm_catedral_primada_de_colombiaFootprints } from './catedral-primada-de-colombia/footprint.js';
import { SPEC as lm_liberty_memorialSpec, PALETTES as lm_liberty_memorialPalettes } from './liberty-memorial/config.js';
import { FOOTPRINTS as lm_liberty_memorialFootprints } from './liberty-memorial/footprint.js';
import { SPEC as lm_christopher_s_bond_bridgeSpec, PALETTES as lm_christopher_s_bond_bridgePalettes } from './christopher-s-bond-bridge/config.js';
import { FOOTPRINTS as lm_christopher_s_bond_bridgeFootprints } from './christopher-s-bond-bridge/footprint.js';
import { ROAD_LAYER as lm_christopher_s_bond_bridgeRoad } from './christopher-s-bond-bridge/layer.js';
import { SPEC as lm_lions_gate_bridgeSpec, PALETTES as lm_lions_gate_bridgePalettes } from './lions-gate-bridge/config.js';
import { FOOTPRINTS as lm_lions_gate_bridgeFootprints } from './lions-gate-bridge/footprint.js';
import { ROAD_LAYER as lm_lions_gate_bridgeRoad } from './lions-gate-bridge/layer.js';
import { SPEC as lm_port_mann_bridgeSpec, PALETTES as lm_port_mann_bridgePalettes } from './port-mann-bridge/config.js';
import { FOOTPRINTS as lm_port_mann_bridgeFootprints } from './port-mann-bridge/footprint.js';
import { ROAD_LAYER as lm_port_mann_bridgeRoad } from './port-mann-bridge/layer.js';
import { SPEC as lm_burrard_street_bridgeSpec, PALETTES as lm_burrard_street_bridgePalettes } from './burrard-street-bridge/config.js';
import { FOOTPRINTS as lm_burrard_street_bridgeFootprints } from './burrard-street-bridge/footprint.js';
import { ROAD_LAYER as lm_burrard_street_bridgeRoad } from './burrard-street-bridge/layer.js';
import { SPEC as lm_canada_placeSpec, PALETTES as lm_canada_placePalettes } from './canada-place/config.js';
import { FOOTPRINTS as lm_canada_placeFootprints } from './canada-place/footprint.js';
import { SPEC as lm_science_world_vancouverSpec, PALETTES as lm_science_world_vancouverPalettes } from './science-world-vancouver/config.js';
import { FOOTPRINTS as lm_science_world_vancouverFootprints } from './science-world-vancouver/footprint.js';
import { SPEC as lm_bc_placeSpec, PALETTES as lm_bc_placePalettes } from './bc-place/config.js';
import { FOOTPRINTS as lm_bc_placeFootprints } from './bc-place/footprint.js';
import { SPEC as lm_harbour_centreSpec, PALETTES as lm_harbour_centrePalettes } from './harbour-centre/config.js';
import { FOOTPRINTS as lm_harbour_centreFootprints } from './harbour-centre/footprint.js';
import { SPEC as lm_vancouver_houseSpec, PALETTES as lm_vancouver_housePalettes } from './vancouver-house/config.js';
import { FOOTPRINTS as lm_vancouver_houseFootprints } from './vancouver-house/footprint.js';
import { SPEC as lm_bc_parliament_buildingsSpec, PALETTES as lm_bc_parliament_buildingsPalettes } from './bc-parliament-buildings/config.js';
import { FOOTPRINTS as lm_bc_parliament_buildingsFootprints } from './bc-parliament-buildings/footprint.js';
import { SPEC as lm_fairmont_empressSpec, PALETTES as lm_fairmont_empressPalettes } from './fairmont-empress/config.js';
import { FOOTPRINTS as lm_fairmont_empressFootprints } from './fairmont-empress/footprint.js';
import { SPEC as lm_alberta_legislature_buildingSpec, PALETTES as lm_alberta_legislature_buildingPalettes } from './alberta-legislature-building/config.js';
import { FOOTPRINTS as lm_alberta_legislature_buildingFootprints } from './alberta-legislature-building/footprint.js';
import { SPEC as lm_walterdale_bridgeSpec, PALETTES as lm_walterdale_bridgePalettes } from './walterdale-bridge/config.js';
import { FOOTPRINTS as lm_walterdale_bridgeFootprints } from './walterdale-bridge/footprint.js';
import { ROAD_LAYER as lm_walterdale_bridgeRoad } from './walterdale-bridge/layer.js';
import { SPEC as lm_fairmont_banff_springsSpec, PALETTES as lm_fairmont_banff_springsPalettes } from './fairmont-banff-springs/config.js';
import { FOOTPRINTS as lm_fairmont_banff_springsFootprints } from './fairmont-banff-springs/footprint.js';
import { SPEC as lm_canadian_museum_for_human_rightsSpec, PALETTES as lm_canadian_museum_for_human_rightsPalettes } from './canadian-museum-for-human-rights/config.js';
import { FOOTPRINTS as lm_canadian_museum_for_human_rightsFootprints } from './canadian-museum-for-human-rights/footprint.js';
import { SPEC as lm_storseisundet_bridgeSpec, PALETTES as lm_storseisundet_bridgePalettes } from './storseisundet-bridge/config.js';
import { FOOTPRINTS as lm_storseisundet_bridgeFootprints } from './storseisundet-bridge/footprint.js';
import { ROAD_LAYER as lm_storseisundet_bridgeRoad } from './storseisundet-bridge/layer.js';
import { SPEC as lm_halogaland_bridgeSpec, PALETTES as lm_halogaland_bridgePalettes } from './halogaland-bridge/config.js';
import { FOOTPRINTS as lm_halogaland_bridgeFootprints } from './halogaland-bridge/footprint.js';
import { ROAD_LAYER as lm_halogaland_bridgeRoad } from './halogaland-bridge/layer.js';
import { SPEC as lm_hardanger_bridgeSpec, PALETTES as lm_hardanger_bridgePalettes } from './hardanger-bridge/config.js';
import { FOOTPRINTS as lm_hardanger_bridgeFootprints } from './hardanger-bridge/footprint.js';
import { ROAD_LAYER as lm_hardanger_bridgeRoad } from './hardanger-bridge/layer.js';
import { SPEC as lm_tromso_bridgeSpec, PALETTES as lm_tromso_bridgePalettes } from './tromso-bridge/config.js';
import { FOOTPRINTS as lm_tromso_bridgeFootprints } from './tromso-bridge/footprint.js';
import { ROAD_LAYER as lm_tromso_bridgeRoad } from './tromso-bridge/layer.js';
import { SPEC as lm_helgeland_bridgeSpec, PALETTES as lm_helgeland_bridgePalettes } from './helgeland-bridge/config.js';
import { FOOTPRINTS as lm_helgeland_bridgeFootprints } from './helgeland-bridge/footprint.js';
import { ROAD_LAYER as lm_helgeland_bridgeRoad } from './helgeland-bridge/layer.js';
import { SPEC as lm_svinesund_bridgeSpec, PALETTES as lm_svinesund_bridgePalettes } from './svinesund-bridge/config.js';
import { FOOTPRINTS as lm_svinesund_bridgeFootprints } from './svinesund-bridge/footprint.js';
import { ROAD_LAYER as lm_svinesund_bridgeRoad } from './svinesund-bridge/layer.js';
import { SPEC as lm_oslo_opera_houseSpec, PALETTES as lm_oslo_opera_housePalettes } from './oslo-opera-house/config.js';
import { FOOTPRINTS as lm_oslo_opera_houseFootprints } from './oslo-opera-house/footprint.js';
import { SPEC as lm_oslo_city_hallSpec, PALETTES as lm_oslo_city_hallPalettes } from './oslo-city-hall/config.js';
import { FOOTPRINTS as lm_oslo_city_hallFootprints } from './oslo-city-hall/footprint.js';
import { SPEC as lm_royal_palace_osloSpec, PALETTES as lm_royal_palace_osloPalettes } from './royal-palace-oslo/config.js';
import { FOOTPRINTS as lm_royal_palace_osloFootprints } from './royal-palace-oslo/footprint.js';
import { SPEC as lm_holmenkollbakkenSpec, PALETTES as lm_holmenkollbakkenPalettes } from './holmenkollbakken/config.js';
import { FOOTPRINTS as lm_holmenkollbakkenFootprints } from './holmenkollbakken/footprint.js';
import { SPEC as lm_munch_museumSpec, PALETTES as lm_munch_museumPalettes } from './munch-museum/config.js';
import { FOOTPRINTS as lm_munch_museumFootprints } from './munch-museum/footprint.js';
import { SPEC as lm_akershus_fortressSpec, PALETTES as lm_akershus_fortressPalettes } from './akershus-fortress/config.js';
import { FOOTPRINTS as lm_akershus_fortressFootprints } from './akershus-fortress/footprint.js';
import { SPEC as lm_astrup_fearnley_museumSpec, PALETTES as lm_astrup_fearnley_museumPalettes } from './astrup-fearnley-museum/config.js';
import { FOOTPRINTS as lm_astrup_fearnley_museumFootprints } from './astrup-fearnley-museum/footprint.js';
import { SPEC as lm_bryggenSpec, PALETTES as lm_bryggenPalettes } from './bryggen/config.js';
import { FOOTPRINTS as lm_bryggenFootprints } from './bryggen/footprint.js';
import { SPEC as lm_nidaros_cathedralSpec, PALETTES as lm_nidaros_cathedralPalettes } from './nidaros-cathedral/config.js';
import { FOOTPRINTS as lm_nidaros_cathedralFootprints } from './nidaros-cathedral/footprint.js';
import { SPEC as lm_arctic_cathedralSpec, PALETTES as lm_arctic_cathedralPalettes } from './arctic-cathedral/config.js';
import { FOOTPRINTS as lm_arctic_cathedralFootprints } from './arctic-cathedral/footprint.js';
import { SPEC as lm_norwegian_petroleum_museumSpec, PALETTES as lm_norwegian_petroleum_museumPalettes } from './norwegian-petroleum-museum/config.js';
import { FOOTPRINTS as lm_norwegian_petroleum_museumFootprints } from './norwegian-petroleum-museum/footprint.js';
import { SPEC as lm_vikingskipetSpec, PALETTES as lm_vikingskipetPalettes } from './vikingskipet/config.js';
import { FOOTPRINTS as lm_vikingskipetFootprints } from './vikingskipet/footprint.js';
import { SPEC as lm_kilden_performing_arts_centreSpec, PALETTES as lm_kilden_performing_arts_centrePalettes } from './kilden-performing-arts-centre/config.js';
import { FOOTPRINTS as lm_kilden_performing_arts_centreFootprints } from './kilden-performing-arts-centre/footprint.js';
import { SPEC as lm_borgund_stave_churchSpec, PALETTES as lm_borgund_stave_churchPalettes } from './borgund-stave-church/config.js';
import { FOOTPRINTS as lm_borgund_stave_churchFootprints } from './borgund-stave-church/footprint.js';
import { SPEC as lm_farris_badSpec, PALETTES as lm_farris_badPalettes } from './farris-bad/config.js';
import { FOOTPRINTS as lm_farris_badFootprints } from './farris-bad/footprint.js';
import { SPEC as lm_pont_neuf_toulouseSpec, PALETTES as lm_pont_neuf_toulousePalettes } from './pont-neuf-toulouse/config.js';
import { FOOTPRINTS as lm_pont_neuf_toulouseFootprints } from './pont-neuf-toulouse/footprint.js';
import { ROAD_LAYER as lm_pont_neuf_toulouseRoad } from './pont-neuf-toulouse/layer.js';
import { SPEC as lm_pont_des_catalansSpec, PALETTES as lm_pont_des_catalansPalettes } from './pont-des-catalans/config.js';
import { FOOTPRINTS as lm_pont_des_catalansFootprints } from './pont-des-catalans/footprint.js';
import { ROAD_LAYER as lm_pont_des_catalansRoad } from './pont-des-catalans/layer.js';
import { SPEC as lm_viaduc_de_millauSpec, PALETTES as lm_viaduc_de_millauPalettes } from './viaduc-de-millau/config.js';
import { FOOTPRINTS as lm_viaduc_de_millauFootprints } from './viaduc-de-millau/footprint.js';
import { ROAD_LAYER as lm_viaduc_de_millauRoad } from './viaduc-de-millau/layer.js';
import { SPEC as lm_basilique_saint_serninSpec, PALETTES as lm_basilique_saint_serninPalettes } from './basilique-saint-sernin/config.js';
import { FOOTPRINTS as lm_basilique_saint_serninFootprints } from './basilique-saint-sernin/footprint.js';
import { SPEC as lm_capitole_de_toulouseSpec, PALETTES as lm_capitole_de_toulousePalettes } from './capitole-de-toulouse/config.js';
import { FOOTPRINTS as lm_capitole_de_toulouseFootprints } from './capitole-de-toulouse/footprint.js';
import { SPEC as lm_dome_de_la_graveSpec, PALETTES as lm_dome_de_la_gravePalettes } from './dome-de-la-grave/config.js';
import { FOOTPRINTS as lm_dome_de_la_graveFootprints } from './dome-de-la-grave/footprint.js';
import { SPEC as lm_cite_de_l_espaceSpec, PALETTES as lm_cite_de_l_espacePalettes } from './cite-de-l-espace/config.js';
import { FOOTPRINTS as lm_cite_de_l_espaceFootprints } from './cite-de-l-espace/footprint.js';
import { SPEC as lm_couvent_des_jacobinsSpec, PALETTES as lm_couvent_des_jacobinsPalettes } from './couvent-des-jacobins/config.js';
import { FOOTPRINTS as lm_couvent_des_jacobinsFootprints } from './couvent-des-jacobins/footprint.js';
import { SPEC as lm_cite_de_carcassonneSpec, PALETTES as lm_cite_de_carcassonnePalettes } from './cite-de-carcassonne/config.js';
import { FOOTPRINTS as lm_cite_de_carcassonneFootprints } from './cite-de-carcassonne/footprint.js';
import { SPEC as lm_cathedrale_sainte_cecile_albiSpec, PALETTES as lm_cathedrale_sainte_cecile_albiPalettes } from './cathedrale-sainte-cecile-albi/config.js';
import { FOOTPRINTS as lm_cathedrale_sainte_cecile_albiFootprints } from './cathedrale-sainte-cecile-albi/footprint.js';
import { SPEC as lm_pont_saint_pierreSpec, PALETTES as lm_pont_saint_pierrePalettes } from './pont-saint-pierre/config.js';
import { FOOTPRINTS as lm_pont_saint_pierreFootprints } from './pont-saint-pierre/footprint.js';
import { ROAD_LAYER as lm_pont_saint_pierreRoad } from './pont-saint-pierre/layer.js';
import { SPEC as lm_pont_saint_michelSpec, PALETTES as lm_pont_saint_michelPalettes } from './pont-saint-michel/config.js';
import { FOOTPRINTS as lm_pont_saint_michelFootprints } from './pont-saint-michel/footprint.js';
import { ROAD_LAYER as lm_pont_saint_michelRoad } from './pont-saint-michel/layer.js';
import { SPEC as lm_ponts_jumeauxSpec, PALETTES as lm_ponts_jumeauxPalettes } from './ponts-jumeaux/config.js';
import { FOOTPRINTS as lm_ponts_jumeauxFootprints } from './ponts-jumeaux/footprint.js';
import { ROAD_LAYER as lm_ponts_jumeauxRoad } from './ponts-jumeaux/layer.js';
import { SPEC as lm_viaduc_de_calixSpec, PALETTES as lm_viaduc_de_calixPalettes } from './viaduc-de-calix/config.js';
import { FOOTPRINTS as lm_viaduc_de_calixFootprints } from './viaduc-de-calix/footprint.js';
import { ROAD_LAYER as lm_viaduc_de_calixRoad } from './viaduc-de-calix/layer.js';
import { SPEC as lm_pegasus_bridgeSpec, PALETTES as lm_pegasus_bridgePalettes } from './pegasus-bridge/config.js';
import { FOOTPRINTS as lm_pegasus_bridgeFootprints } from './pegasus-bridge/footprint.js';
import { ROAD_LAYER as lm_pegasus_bridgeRoad } from './pegasus-bridge/layer.js';
import { SPEC as lm_pont_de_la_fonderieSpec, PALETTES as lm_pont_de_la_fonderiePalettes } from './pont-de-la-fonderie/config.js';
import { FOOTPRINTS as lm_pont_de_la_fonderieFootprints } from './pont-de-la-fonderie/footprint.js';
import { ROAD_LAYER as lm_pont_de_la_fonderieRoad } from './pont-de-la-fonderie/layer.js';
import { SPEC as lm_pont_de_normandieSpec, PALETTES as lm_pont_de_normandiePalettes } from './pont-de-normandie/config.js';
import { FOOTPRINTS as lm_pont_de_normandieFootprints } from './pont-de-normandie/footprint.js';
import { ROAD_LAYER as lm_pont_de_normandieRoad } from './pont-de-normandie/layer.js';
import { SPEC as lm_abbaye_aux_hommesSpec, PALETTES as lm_abbaye_aux_hommesPalettes } from './abbaye-aux-hommes/config.js';
import { FOOTPRINTS as lm_abbaye_aux_hommesFootprints } from './abbaye-aux-hommes/footprint.js';
import { SPEC as lm_chateau_de_caenSpec, PALETTES as lm_chateau_de_caenPalettes } from './chateau-de-caen/config.js';
import { FOOTPRINTS as lm_chateau_de_caenFootprints } from './chateau-de-caen/footprint.js';
import { SPEC as lm_eglise_saint_pierre_caenSpec, PALETTES as lm_eglise_saint_pierre_caenPalettes } from './eglise-saint-pierre-caen/config.js';
import { FOOTPRINTS as lm_eglise_saint_pierre_caenFootprints } from './eglise-saint-pierre-caen/footprint.js';
import { SPEC as lm_abbaye_aux_damesSpec, PALETTES as lm_abbaye_aux_damesPalettes } from './abbaye-aux-dames/config.js';
import { FOOTPRINTS as lm_abbaye_aux_damesFootprints } from './abbaye-aux-dames/footprint.js';
import { SPEC as lm_memorial_de_caenSpec, PALETTES as lm_memorial_de_caenPalettes } from './memorial-de-caen/config.js';
import { FOOTPRINTS as lm_memorial_de_caenFootprints } from './memorial-de-caen/footprint.js';
import { SPEC as lm_cathedrale_de_bayeuxSpec, PALETTES as lm_cathedrale_de_bayeuxPalettes } from './cathedrale-de-bayeux/config.js';
import { FOOTPRINTS as lm_cathedrale_de_bayeuxFootprints } from './cathedrale-de-bayeux/footprint.js';
import { SPEC as lm_georgia_state_capitolSpec, PALETTES as lm_georgia_state_capitolPalettes } from './georgia-state-capitol/config.js';
import { FOOTPRINTS as lm_georgia_state_capitolFootprints } from './georgia-state-capitol/footprint.js';
import { SPEC as lm_bank_of_america_plaza_atlantaSpec, PALETTES as lm_bank_of_america_plaza_atlantaPalettes } from './bank-of-america-plaza-atlanta/config.js';
import { FOOTPRINTS as lm_bank_of_america_plaza_atlantaFootprints } from './bank-of-america-plaza-atlanta/footprint.js';
import { SPEC as lm_sunshine_skyway_bridgeSpec, PALETTES as lm_sunshine_skyway_bridgePalettes } from './sunshine-skyway-bridge/config.js';
import { FOOTPRINTS as lm_sunshine_skyway_bridgeFootprints } from './sunshine-skyway-bridge/footprint.js';
import { ROAD_LAYER as lm_sunshine_skyway_bridgeRoad } from './sunshine-skyway-bridge/layer.js';
import { SPEC as lm_dallas_city_hallSpec, PALETTES as lm_dallas_city_hallPalettes } from './dallas-city-hall/config.js';
import { FOOTPRINTS as lm_dallas_city_hallFootprints } from './dallas-city-hall/footprint.js';
import { SPEC as lm_fox_theatre_atlantaSpec, PALETTES as lm_fox_theatre_atlantaPalettes } from './fox-theatre-atlanta/config.js';
import { FOOTPRINTS as lm_fox_theatre_atlantaFootprints } from './fox-theatre-atlanta/footprint.js';
import { SPEC as lm_lviv_national_operaSpec, PALETTES as lm_lviv_national_operaPalettes } from './lviv-national-opera/config.js';
import { FOOTPRINTS as lm_lviv_national_operaFootprints } from './lviv-national-opera/footprint.js';
import { SPEC as lm_jpmorgan_chase_tower_houstonSpec, PALETTES as lm_jpmorgan_chase_tower_houstonPalettes } from './jpmorgan-chase-tower-houston/config.js';
import { FOOTPRINTS as lm_jpmorgan_chase_tower_houstonFootprints } from './jpmorgan-chase-tower-houston/footprint.js';
import { SPEC as lm_willis_towerSpec, PALETTES as lm_willis_towerPalettes } from './willis-tower/config.js';
import { FOOTPRINTS as lm_willis_towerFootprints } from './willis-tower/footprint.js';
import { SPEC as lm_mercedes_benz_stadiumSpec, PALETTES as lm_mercedes_benz_stadiumPalettes } from './mercedes-benz-stadium/config.js';
import { FOOTPRINTS as lm_mercedes_benz_stadiumFootprints } from './mercedes-benz-stadium/footprint.js';
import { SPEC as lm_edificio_de_correos_costa_ricaSpec, PALETTES as lm_edificio_de_correos_costa_ricaPalettes } from './edificio-de-correos-costa-rica/config.js';
import { FOOTPRINTS as lm_edificio_de_correos_costa_ricaFootprints } from './edificio-de-correos-costa-rica/footprint.js';
import { SPEC as lm_helsinki_cathedralSpec, PALETTES as lm_helsinki_cathedralPalettes } from './helsinki-cathedral/config.js';
import { FOOTPRINTS as lm_helsinki_cathedralFootprints } from './helsinki-cathedral/footprint.js';
import { SPEC as lm_freedom_tower_miamiSpec, PALETTES as lm_freedom_tower_miamiPalettes } from './freedom-tower-miami/config.js';
import { FOOTPRINTS as lm_freedom_tower_miamiFootprints } from './freedom-tower-miami/footprint.js';
import { SPEC as lm_texas_state_capitolSpec, PALETTES as lm_texas_state_capitolPalettes } from './texas-state-capitol/config.js';
import { FOOTPRINTS as lm_texas_state_capitolFootprints } from './texas-state-capitol/footprint.js';
import { SPEC as lm_ohio_statehouseSpec, PALETTES as lm_ohio_statehousePalettes } from './ohio-statehouse/config.js';
import { FOOTPRINTS as lm_ohio_statehouseFootprints } from './ohio-statehouse/footprint.js';
import { SPEC as lm_royal_palace_amsterdamSpec, PALETTES as lm_royal_palace_amsterdamPalettes } from './royal-palace-amsterdam/config.js';
import { FOOTPRINTS as lm_royal_palace_amsterdamFootprints } from './royal-palace-amsterdam/footprint.js';
import { SPEC as lm_vulcan_statueSpec, PALETTES as lm_vulcan_statuePalettes } from './vulcan-statue/config.js';
import { FOOTPRINTS as lm_vulcan_statueFootprints } from './vulcan-statue/footprint.js';
import { SPEC as lm_griffith_observatorySpec, PALETTES as lm_griffith_observatoryPalettes } from './griffith-observatory/config.js';
import { FOOTPRINTS as lm_griffith_observatoryFootprints } from './griffith-observatory/footprint.js';
import { SPEC as lm_mercedes_benz_museumSpec, PALETTES as lm_mercedes_benz_museumPalettes } from './mercedes-benz-museum/config.js';
import { FOOTPRINTS as lm_mercedes_benz_museumFootprints } from './mercedes-benz-museum/footprint.js';
import { SPEC as lm_notre_dame_de_la_gardeSpec, PALETTES as lm_notre_dame_de_la_gardePalettes } from './notre-dame-de-la-garde/config.js';
import { FOOTPRINTS as lm_notre_dame_de_la_gardeFootprints } from './notre-dame-de-la-garde/footprint.js';
import { SPEC as lm_att_stadiumSpec, PALETTES as lm_att_stadiumPalettes } from './att-stadium/config.js';
import { FOOTPRINTS as lm_att_stadiumFootprints } from './att-stadium/footprint.js';
import { SPEC as lm_golden_ears_bridgeSpec, PALETTES as lm_golden_ears_bridgePalettes } from './golden-ears-bridge/config.js';
import { FOOTPRINTS as lm_golden_ears_bridgeFootprints } from './golden-ears-bridge/footprint.js';
import { ROAD_LAYER as lm_golden_ears_bridgeRoad } from './golden-ears-bridge/layer.js';
import { SPEC as lm_westin_peachtree_plazaSpec, PALETTES as lm_westin_peachtree_plazaPalettes } from './westin-peachtree-plaza/config.js';
import { FOOTPRINTS as lm_westin_peachtree_plazaFootprints } from './westin-peachtree-plaza/footprint.js';
import { SPEC as lm_ponte_25_de_abrilSpec, PALETTES as lm_ponte_25_de_abrilPalettes } from './ponte-25-de-abril/config.js';
import { FOOTPRINTS as lm_ponte_25_de_abrilFootprints } from './ponte-25-de-abril/footprint.js';
import { ROAD_LAYER as lm_ponte_25_de_abrilRoad } from './ponte-25-de-abril/layer.js';
import { SPEC as lm_white_houseSpec, PALETTES as lm_white_housePalettes } from './white-house/config.js';
import { FOOTPRINTS as lm_white_houseFootprints } from './white-house/footprint.js';
import { SPEC as lm_westerkerkSpec, PALETTES as lm_westerkerkPalettes } from './westerkerk/config.js';
import { FOOTPRINTS as lm_westerkerkFootprints } from './westerkerk/footprint.js';
import { SPEC as lm_cologne_cathedralSpec, PALETTES as lm_cologne_cathedralPalettes } from './cologne-cathedral/config.js';
import { FOOTPRINTS as lm_cologne_cathedralFootprints } from './cologne-cathedral/footprint.js';
import { SPEC as lm_london_eyeSpec, PALETTES as lm_london_eyePalettes } from './london-eye/config.js';
import { FOOTPRINTS as lm_london_eyeFootprints } from './london-eye/footprint.js';
import { SPEC as lm_fred_hartman_bridgeSpec, PALETTES as lm_fred_hartman_bridgePalettes } from './fred-hartman-bridge/config.js';
import { FOOTPRINTS as lm_fred_hartman_bridgeFootprints } from './fred-hartman-bridge/footprint.js';
import { ROAD_LAYER as lm_fred_hartman_bridgeRoad } from './fred-hartman-bridge/layer.js';
import { SPEC as lm_peoples_salvation_cathedralSpec, PALETTES as lm_peoples_salvation_cathedralPalettes } from './peoples-salvation-cathedral/config.js';
import { FOOTPRINTS as lm_peoples_salvation_cathedralFootprints } from './peoples-salvation-cathedral/footprint.js';
import { SPEC as lm_pitt_river_bridgeSpec, PALETTES as lm_pitt_river_bridgePalettes } from './pitt-river-bridge/config.js';
import { FOOTPRINTS as lm_pitt_river_bridgeFootprints } from './pitt-river-bridge/footprint.js';
import { ROAD_LAYER as lm_pitt_river_bridgeRoad } from './pitt-river-bridge/layer.js';
import { SPEC as lm_museo_nacional_de_costa_ricaSpec, PALETTES as lm_museo_nacional_de_costa_ricaPalettes } from './museo-nacional-de-costa-rica/config.js';
import { FOOTPRINTS as lm_museo_nacional_de_costa_ricaFootprints } from './museo-nacional-de-costa-rica/footprint.js';
import { SPEC as lm_los_angeles_city_hallSpec, PALETTES as lm_los_angeles_city_hallPalettes } from './los-angeles-city-hall/config.js';
import { FOOTPRINTS as lm_los_angeles_city_hallFootprints } from './los-angeles-city-hall/footprint.js';
import { SPEC as lm_palacio_de_cibelesSpec, PALETTES as lm_palacio_de_cibelesPalettes } from './palacio-de-cibeles/config.js';
import { FOOTPRINTS as lm_palacio_de_cibelesFootprints } from './palacio-de-cibeles/footprint.js';
import { SPEC as lm_alex_fraser_bridgeSpec, PALETTES as lm_alex_fraser_bridgePalettes } from './alex-fraser-bridge/config.js';
import { FOOTPRINTS as lm_alex_fraser_bridgeFootprints } from './alex-fraser-bridge/footprint.js';
import { ROAD_LAYER as lm_alex_fraser_bridgeRoad } from './alex-fraser-bridge/layer.js';
import { SPEC as lm_the_alamoSpec, PALETTES as lm_the_alamoPalettes } from './the-alamo/config.js';
import { FOOTPRINTS as lm_the_alamoFootprints } from './the-alamo/footprint.js';
import { SPEC as lm_skyview_atlantaSpec, PALETTES as lm_skyview_atlantaPalettes } from './skyview-atlanta/config.js';
import { FOOTPRINTS as lm_skyview_atlantaFootprints } from './skyview-atlanta/footprint.js';
import { SPEC as lm_frauenkirche_munichSpec, PALETTES as lm_frauenkirche_munichPalettes } from './frauenkirche-munich/config.js';
import { FOOTPRINTS as lm_frauenkirche_munichFootprints } from './frauenkirche-munich/footprint.js';
import { SPEC as lm_the_wheel_icon_parkSpec, PALETTES as lm_the_wheel_icon_parkPalettes } from './the-wheel-icon-park/config.js';
import { FOOTPRINTS as lm_the_wheel_icon_parkFootprints } from './the-wheel-icon-park/footprint.js';
import { SPEC as lm_washington_dc_templeSpec, PALETTES as lm_washington_dc_templePalettes } from './washington-dc-temple/config.js';
import { FOOTPRINTS as lm_washington_dc_templeFootprints } from './washington-dc-temple/footprint.js';
import { SPEC as lm_ironworkers_memorial_bridgeSpec, PALETTES as lm_ironworkers_memorial_bridgePalettes } from './ironworkers-memorial-bridge/config.js';
import { FOOTPRINTS as lm_ironworkers_memorial_bridgeFootprints } from './ironworkers-memorial-bridge/footprint.js';
import { ROAD_LAYER as lm_ironworkers_memorial_bridgeRoad } from './ironworkers-memorial-bridge/layer.js';
import { SPEC as lm_magere_brugSpec, PALETTES as lm_magere_brugPalettes } from './magere-brug/config.js';
import { FOOTPRINTS as lm_magere_brugFootprints } from './magere-brug/footprint.js';
import { SPEC as lm_tower_of_londonSpec, PALETTES as lm_tower_of_londonPalettes } from './tower-of-london/config.js';
import { FOOTPRINTS as lm_tower_of_londonFootprints } from './tower-of-london/footprint.js';
import { SPEC as lm_fountain_placeSpec, PALETTES as lm_fountain_placePalettes } from './fountain-place/config.js';
import { FOOTPRINTS as lm_fountain_placeFootprints } from './fountain-place/footprint.js';
import { SPEC as lm_motherland_monumentSpec, PALETTES as lm_motherland_monumentPalettes } from './motherland-monument/config.js';
import { FOOTPRINTS as lm_motherland_monumentFootprints } from './motherland-monument/footprint.js';
import { SPEC as lm_vincent_thomas_bridgeSpec, PALETTES as lm_vincent_thomas_bridgePalettes } from './vincent-thomas-bridge/config.js';
import { FOOTPRINTS as lm_vincent_thomas_bridgeFootprints } from './vincent-thomas-bridge/footprint.js';
import { ROAD_LAYER as lm_vincent_thomas_bridgeRoad } from './vincent-thomas-bridge/layer.js';
import { SPEC as lm_marine_buildingSpec, PALETTES as lm_marine_buildingPalettes } from './marine-building/config.js';
import { FOOTPRINTS as lm_marine_buildingFootprints } from './marine-building/footprint.js';
import { SPEC as lm_basilica_de_los_angeles_cartagoSpec, PALETTES as lm_basilica_de_los_angeles_cartagoPalettes } from './basilica-de-los-angeles-cartago/config.js';
import { FOOTPRINTS as lm_basilica_de_los_angeles_cartagoFootprints } from './basilica-de-los-angeles-cartago/footprint.js';
import { SPEC as lm_edificio_metropolisSpec, PALETTES as lm_edificio_metropolisPalettes } from './edificio-metropolis/config.js';
import { FOOTPRINTS as lm_edificio_metropolisFootprints } from './edificio-metropolis/footprint.js';
import { SPEC as lm_high_museum_of_artSpec, PALETTES as lm_high_museum_of_artPalettes } from './high-museum-of-art/config.js';
import { FOOTPRINTS as lm_high_museum_of_artFootprints } from './high-museum-of-art/footprint.js';
import { SPEC as lm_williams_towerSpec, PALETTES as lm_williams_towerPalettes } from './williams-tower/config.js';
import { FOOTPRINTS as lm_williams_towerFootprints } from './williams-tower/footprint.js';
import { SPEC as lm_basarab_overpassSpec, PALETTES as lm_basarab_overpassPalettes } from './basarab-overpass/config.js';
import { FOOTPRINTS as lm_basarab_overpassFootprints } from './basarab-overpass/footprint.js';
import { ROAD_LAYER as lm_basarab_overpassRoad } from './basarab-overpass/layer.js';
import { SPEC as lm_john_hancock_centerSpec, PALETTES as lm_john_hancock_centerPalettes } from './john-hancock-center/config.js';
import { FOOTPRINTS as lm_john_hancock_centerFootprints } from './john-hancock-center/footprint.js';
import { SPEC as lm_att_building_nashvilleSpec, PALETTES as lm_att_building_nashvillePalettes } from './att-building-nashville/config.js';
import { FOOTPRINTS as lm_att_building_nashvilleFootprints } from './att-building-nashville/footprint.js';
import { SPEC as lm_granville_street_bridgeSpec, PALETTES as lm_granville_street_bridgePalettes } from './granville-street-bridge/config.js';
import { FOOTPRINTS as lm_granville_street_bridgeFootprints } from './granville-street-bridge/footprint.js';
import { ROAD_LAYER as lm_granville_street_bridgeRoad } from './granville-street-bridge/layer.js';
import { SPEC as lm_jefferson_memorialSpec, PALETTES as lm_jefferson_memorialPalettes } from './jefferson-memorial/config.js';
import { FOOTPRINTS as lm_jefferson_memorialFootprints } from './jefferson-memorial/footprint.js';
import { SPEC as lm_adam_torenSpec, PALETTES as lm_adam_torenPalettes } from './adam-toren/config.js';
import { FOOTPRINTS as lm_adam_torenFootprints } from './adam-toren/footprint.js';
import { SPEC as lm_buckingham_palaceSpec, PALETTES as lm_buckingham_palacePalettes } from './buckingham-palace/config.js';
import { FOOTPRINTS as lm_buckingham_palaceFootprints } from './buckingham-palace/footprint.js';
import { SPEC as lm_samuel_beckett_bridgeSpec, PALETTES as lm_samuel_beckett_bridgePalettes } from './samuel-beckett-bridge/config.js';
import { FOOTPRINTS as lm_samuel_beckett_bridgeFootprints } from './samuel-beckett-bridge/footprint.js';
import { ROAD_LAYER as lm_samuel_beckett_bridgeRoad } from './samuel-beckett-bridge/layer.js';
import { SPEC as lm_fairmont_hotel_vancouverSpec, PALETTES as lm_fairmont_hotel_vancouverPalettes } from './fairmont-hotel-vancouver/config.js';
import { FOOTPRINTS as lm_fairmont_hotel_vancouverFootprints } from './fairmont-hotel-vancouver/footprint.js';
import { SPEC as lm_pennybacker_bridgeSpec, PALETTES as lm_pennybacker_bridgePalettes } from './pennybacker-bridge/config.js';
import { FOOTPRINTS as lm_pennybacker_bridgeFootprints } from './pennybacker-bridge/footprint.js';
import { ROAD_LAYER as lm_pennybacker_bridgeRoad } from './pennybacker-bridge/layer.js';
import { SPEC as lm_walt_disney_concert_hallSpec, PALETTES as lm_walt_disney_concert_hallPalettes } from './walt-disney-concert-hall/config.js';
import { FOOTPRINTS as lm_walt_disney_concert_hallFootprints } from './walt-disney-concert-hall/footprint.js';
import { SPEC as lm_one_atlantic_centerSpec, PALETTES as lm_one_atlantic_centerPalettes } from './one-atlantic-center/config.js';
import { FOOTPRINTS as lm_one_atlantic_centerFootprints } from './one-atlantic-center/footprint.js';
import { SPEC as lm_cambie_bridgeSpec, PALETTES as lm_cambie_bridgePalettes } from './cambie-bridge/config.js';
import { FOOTPRINTS as lm_cambie_bridgeFootprints } from './cambie-bridge/footprint.js';
import { ROAD_LAYER as lm_cambie_bridgeRoad } from './cambie-bridge/layer.js';
import { SPEC as lm_estadio_nacional_costa_ricaSpec, PALETTES as lm_estadio_nacional_costa_ricaPalettes } from './estadio-nacional-costa-rica/config.js';
import { FOOTPRINTS as lm_estadio_nacional_costa_ricaFootprints } from './estadio-nacional-costa-rica/footprint.js';
import { SPEC as lm_uspenski_cathedralSpec, PALETTES as lm_uspenski_cathedralPalettes } from './uspenski-cathedral/config.js';
import { FOOTPRINTS as lm_uspenski_cathedralFootprints } from './uspenski-cathedral/footprint.js';
import { SPEC as lm_atomiumSpec, PALETTES as lm_atomiumPalettes } from './atomium/config.js';
import { FOOTPRINTS as lm_atomiumFootprints } from './atomium/footprint.js';
import { SPEC as lm_chords_bridgeSpec, PALETTES as lm_chords_bridgePalettes } from './chords-bridge/config.js';
import { FOOTPRINTS as lm_chords_bridgeFootprints } from './chords-bridge/footprint.js';
import { SPEC as lm_bob_kerrey_pedestrian_bridgeSpec, PALETTES as lm_bob_kerrey_pedestrian_bridgePalettes } from './bob-kerrey-pedestrian-bridge/config.js';
import { FOOTPRINTS as lm_bob_kerrey_pedestrian_bridgeFootprints } from './bob-kerrey-pedestrian-bridge/footprint.js';
import { SPEC as lm_plant_hall_tampaSpec, PALETTES as lm_plant_hall_tampaPalettes } from './plant-hall-tampa/config.js';
import { FOOTPRINTS as lm_plant_hall_tampaFootprints } from './plant-hall-tampa/footprint.js';
import { SPEC as lm_catedral_de_la_almudenaSpec, PALETTES as lm_catedral_de_la_almudenaPalettes } from './catedral-de-la-almudena/config.js';
import { FOOTPRINTS as lm_catedral_de_la_almudenaFootprints } from './catedral-de-la-almudena/footprint.js';
import { SPEC as lm_tower_of_the_americasSpec, PALETTES as lm_tower_of_the_americasPalettes } from './tower-of-the-americas/config.js';
import { FOOTPRINTS as lm_tower_of_the_americasFootprints } from './tower-of-the-americas/footprint.js';
import { SPEC as lm_woodrow_wilson_bridgeSpec, PALETTES as lm_woodrow_wilson_bridgePalettes } from './woodrow-wilson-bridge/config.js';
import { FOOTPRINTS as lm_woodrow_wilson_bridgeFootprints } from './woodrow-wilson-bridge/footprint.js';
import { ROAD_LAYER as lm_woodrow_wilson_bridgeRoad } from './woodrow-wilson-bridge/layer.js';
import { SPEC as lm_leveque_towerSpec, PALETTES as lm_leveque_towerPalettes } from './leveque-tower/config.js';
import { FOOTPRINTS as lm_leveque_towerFootprints } from './leveque-tower/footprint.js';
import { SPEC as lm_nemo_science_museumSpec, PALETTES as lm_nemo_science_museumPalettes } from './nemo-science-museum/config.js';
import { FOOTPRINTS as lm_nemo_science_museumFootprints } from './nemo-science-museum/footprint.js';
import { SPEC as lm_vancouver_public_librarySpec, PALETTES as lm_vancouver_public_libraryPalettes } from './vancouver-public-library/config.js';
import { FOOTPRINTS as lm_vancouver_public_libraryFootprints } from './vancouver-public-library/footprint.js';
import { SPEC as lm_queen_elizabeth_ii_bridgeSpec, PALETTES as lm_queen_elizabeth_ii_bridgePalettes } from './queen-elizabeth-ii-bridge/config.js';
import { FOOTPRINTS as lm_queen_elizabeth_ii_bridgeFootprints } from './queen-elizabeth-ii-bridge/footprint.js';
import { ROAD_LAYER as lm_queen_elizabeth_ii_bridgeRoad } from './queen-elizabeth-ii-bridge/layer.js';
import { SPEC as lm_saturn_v_huntsvilleSpec, PALETTES as lm_saturn_v_huntsvillePalettes } from './saturn-v-huntsville/config.js';
import { FOOTPRINTS as lm_saturn_v_huntsvilleFootprints } from './saturn-v-huntsville/footprint.js';
import { SPEC as lm_charles_bridgeSpec, PALETTES as lm_charles_bridgePalettes } from './charles-bridge/config.js';
import { FOOTPRINTS as lm_charles_bridgeFootprints } from './charles-bridge/footprint.js';
import { SPEC as lm_grande_archeSpec, PALETTES as lm_grande_archePalettes } from './grande-arche/config.js';
import { FOOTPRINTS as lm_grande_archeFootprints } from './grande-arche/footprint.js';
import { SPEC as lm_sixth_street_viaductSpec, PALETTES as lm_sixth_street_viaductPalettes } from './sixth-street-viaduct/config.js';
import { FOOTPRINTS as lm_sixth_street_viaductFootprints } from './sixth-street-viaduct/footprint.js';
import { ROAD_LAYER as lm_sixth_street_viaductRoad } from './sixth-street-viaduct/layer.js';
import { SPEC as lm_perot_museumSpec, PALETTES as lm_perot_museumPalettes } from './perot-museum/config.js';
import { FOOTPRINTS as lm_perot_museumFootprints } from './perot-museum/footprint.js';
import { SPEC as lm_cec_palaceSpec, PALETTES as lm_cec_palacePalettes } from './cec-palace/config.js';
import { FOOTPRINTS as lm_cec_palaceFootprints } from './cec-palace/footprint.js';
import { SPEC as lm_jackson_street_bridge_atlantaSpec, PALETTES as lm_jackson_street_bridge_atlantaPalettes } from './jackson-street-bridge-atlanta/config.js';
import { FOOTPRINTS as lm_jackson_street_bridge_atlantaFootprints } from './jackson-street-bridge-atlanta/footprint.js';
import { ROAD_LAYER as lm_jackson_street_bridge_atlantaRoad } from './jackson-street-bridge-atlanta/layer.js';
import { SPEC as lm_knight_street_bridgeSpec, PALETTES as lm_knight_street_bridgePalettes } from './knight-street-bridge/config.js';
import { FOOTPRINTS as lm_knight_street_bridgeFootprints } from './knight-street-bridge/footprint.js';
import { ROAD_LAYER as lm_knight_street_bridgeRoad } from './knight-street-bridge/layer.js';
import { SPEC as lm_porsche_museumSpec, PALETTES as lm_porsche_museumPalettes } from './porsche-museum/config.js';
import { FOOTPRINTS as lm_porsche_museumFootprints } from './porsche-museum/footprint.js';
import { SPEC as lm_centre_pompidouSpec, PALETTES as lm_centre_pompidouPalettes } from './centre-pompidou/config.js';
import { FOOTPRINTS as lm_centre_pompidouFootprints } from './centre-pompidou/footprint.js';
import { SPEC as lm_washington_national_cathedralSpec, PALETTES as lm_washington_national_cathedralPalettes } from './washington-national-cathedral/config.js';
import { FOOTPRINTS as lm_washington_national_cathedralFootprints } from './washington-national-cathedral/footprint.js';
import { SPEC as lm_mucemSpec, PALETTES as lm_mucemPalettes } from './mucem/config.js';
import { FOOTPRINTS as lm_mucemFootprints } from './mucem/footprint.js';
import { SPEC as lm_oresund_bridgeSpec, PALETTES as lm_oresund_bridgePalettes } from './oresund-bridge/config.js';
import { FOOTPRINTS as lm_oresund_bridgeFootprints } from './oresund-bridge/footprint.js';
import { ROAD_LAYER as lm_oresund_bridgeRoad } from './oresund-bridge/layer.js';
import { SPEC as lm_yerevan_cascadeSpec, PALETTES as lm_yerevan_cascadePalettes } from './yerevan-cascade/config.js';
import { FOOTPRINTS as lm_yerevan_cascadeFootprints } from './yerevan-cascade/footprint.js';
import { SPEC as lm_rogers_arenaSpec, PALETTES as lm_rogers_arenaPalettes } from './rogers-arena/config.js';
import { FOOTPRINTS as lm_rogers_arenaFootprints } from './rogers-arena/footprint.js';
import { SPEC as lm_edificio_metalicoSpec, PALETTES as lm_edificio_metalicoPalettes } from './edificio-metalico/config.js';
import { FOOTPRINTS as lm_edificio_metalicoFootprints } from './edificio-metalico/footprint.js';
import { SPEC as lm_san_jacinto_monumentSpec, PALETTES as lm_san_jacinto_monumentPalettes } from './san-jacinto-monument/config.js';
import { FOOTPRINTS as lm_san_jacinto_monumentFootprints } from './san-jacinto-monument/footprint.js';
import { SPEC as lm_concertgebouwSpec, PALETTES as lm_concertgebouwPalettes } from './concertgebouw/config.js';
import { FOOTPRINTS as lm_concertgebouwFootprints } from './concertgebouw/footprint.js';
import { SPEC as lm_tour_montparnasseSpec, PALETTES as lm_tour_montparnassePalettes } from './tour-montparnasse/config.js';
import { FOOTPRINTS as lm_tour_montparnasseFootprints } from './tour-montparnasse/footprint.js';
import { SPEC as lm_westminster_abbeySpec, PALETTES as lm_westminster_abbeyPalettes } from './westminster-abbey/config.js';
import { FOOTPRINTS as lm_westminster_abbeyFootprints } from './westminster-abbey/footprint.js';
import { SPEC as lm_opera_de_lyonSpec, PALETTES as lm_opera_de_lyonPalettes } from './opera-de-lyon/config.js';
import { FOOTPRINTS as lm_opera_de_lyonFootprints } from './opera-de-lyon/footprint.js';
import { SPEC as lm_santiago_bernabeuSpec, PALETTES as lm_santiago_bernabeuPalettes } from './santiago-bernabeu/config.js';
import { FOOTPRINTS as lm_santiago_bernabeuFootprints } from './santiago-bernabeu/footprint.js';
import { SPEC as lm_saint_sophia_cathedral_kyivSpec, PALETTES as lm_saint_sophia_cathedral_kyivPalettes } from './saint-sophia-cathedral-kyiv/config.js';
import { FOOTPRINTS as lm_saint_sophia_cathedral_kyivFootprints } from './saint-sophia-cathedral-kyiv/footprint.js';
import { SPEC as lm_oak_street_bridgeSpec, PALETTES as lm_oak_street_bridgePalettes } from './oak-street-bridge/config.js';
import { FOOTPRINTS as lm_oak_street_bridgeFootprints } from './oak-street-bridge/footprint.js';
import { ROAD_LAYER as lm_oak_street_bridgeRoad } from './oak-street-bridge/layer.js';
import { SPEC as lm_riverside_county_courthouseSpec, PALETTES as lm_riverside_county_courthousePalettes } from './riverside-county-courthouse/config.js';
import { FOOTPRINTS as lm_riverside_county_courthouseFootprints } from './riverside-county-courthouse/footprint.js';
import { SPEC as lm_place_de_la_concorde_obeliskSpec, PALETTES as lm_place_de_la_concorde_obeliskPalettes } from './place-de-la-concorde-obelisk/config.js';
import { FOOTPRINTS as lm_place_de_la_concorde_obeliskFootprints } from './place-de-la-concorde-obelisk/footprint.js';
import { SPEC as lm_atlanta_city_hallSpec, PALETTES as lm_atlanta_city_hallPalettes } from './atlanta-city-hall/config.js';
import { FOOTPRINTS as lm_atlanta_city_hallFootprints } from './atlanta-city-hall/footprint.js';
import { SPEC as lm_ut_towerSpec, PALETTES as lm_ut_towerPalettes } from './ut-tower/config.js';
import { FOOTPRINTS as lm_ut_towerFootprints } from './ut-tower/footprint.js';
import { SPEC as lm_belem_towerSpec, PALETTES as lm_belem_towerPalettes } from './belem-tower/config.js';
import { FOOTPRINTS as lm_belem_towerFootprints } from './belem-tower/footprint.js';
import { SPEC as lm_parthenonSpec, PALETTES as lm_parthenonPalettes } from './parthenon/config.js';
import { FOOTPRINTS as lm_parthenonFootprints } from './parthenon/footprint.js';
import { SPEC as lm_bank_of_america_corporate_centerSpec, PALETTES as lm_bank_of_america_corporate_centerPalettes } from './bank-of-america-corporate-center/config.js';
import { FOOTPRINTS as lm_bank_of_america_corporate_centerFootprints } from './bank-of-america-corporate-center/footprint.js';
import { SPEC as lm_miami_towerSpec, PALETTES as lm_miami_towerPalettes } from './miami-tower/config.js';
import { FOOTPRINTS as lm_miami_towerFootprints } from './miami-tower/footprint.js';
import { SPEC as lm_vancouver_art_gallerySpec, PALETTES as lm_vancouver_art_galleryPalettes } from './vancouver-art-gallery/config.js';
import { FOOTPRINTS as lm_vancouver_art_galleryFootprints } from './vancouver-art-gallery/footprint.js';
import { SPEC as lm_pont_de_bercySpec, PALETTES as lm_pont_de_bercyPalettes } from './pont-de-bercy/config.js';
import { FOOTPRINTS as lm_pont_de_bercyFootprints } from './pont-de-bercy/footprint.js';
import { ROAD_LAYER as lm_pont_de_bercyRoad } from './pont-de-bercy/layer.js';
import { SPEC as lm_library_of_congress_jeffersonSpec, PALETTES as lm_library_of_congress_jeffersonPalettes } from './library-of-congress-jefferson/config.js';
import { FOOTPRINTS as lm_library_of_congress_jeffersonFootprints } from './library-of-congress-jefferson/footprint.js';
import { SPEC as lm_stedelijk_museumSpec, PALETTES as lm_stedelijk_museumPalettes } from './stedelijk-museum/config.js';
import { FOOTPRINTS as lm_stedelijk_museumFootprints } from './stedelijk-museum/footprint.js';
import { SPEC as lm_rheinturmSpec, PALETTES as lm_rheinturmPalettes } from './rheinturm/config.js';
import { FOOTPRINTS as lm_rheinturmFootprints } from './rheinturm/footprint.js';
import { SPEC as lm_the_gherkinSpec, PALETTES as lm_the_gherkinPalettes } from './the-gherkin/config.js';
import { FOOTPRINTS as lm_the_gherkinFootprints } from './the-gherkin/footprint.js';
import { SPEC as lm_pennzoil_placeSpec, PALETTES as lm_pennzoil_placePalettes } from './pennzoil-place/config.js';
import { FOOTPRINTS as lm_pennzoil_placeFootprints } from './pennzoil-place/footprint.js';
import { SPEC as lm_casa_presei_libereSpec, PALETTES as lm_casa_presei_liberePalettes } from './casa-presei-libere/config.js';
import { FOOTPRINTS as lm_casa_presei_libereFootprints } from './casa-presei-libere/footprint.js';
import { SPEC as lm_marina_citySpec, PALETTES as lm_marina_cityPalettes } from './marina-city/config.js';
import { FOOTPRINTS as lm_marina_cityFootprints } from './marina-city/footprint.js';
import { SPEC as lm_queensborough_bridgeSpec, PALETTES as lm_queensborough_bridgePalettes } from './queensborough-bridge/config.js';
import { FOOTPRINTS as lm_queensborough_bridgeFootprints } from './queensborough-bridge/footprint.js';
import { ROAD_LAYER as lm_queensborough_bridgeRoad } from './queensborough-bridge/layer.js';
import { SPEC as lm_opera_bastilleSpec, PALETTES as lm_opera_bastillePalettes } from './opera-bastille/config.js';
import { FOOTPRINTS as lm_opera_bastilleFootprints } from './opera-bastille/footprint.js';
import { SPEC as lm_catedral_de_alajuelaSpec, PALETTES as lm_catedral_de_alajuelaPalettes } from './catedral-de-alajuela/config.js';
import { FOOTPRINTS as lm_catedral_de_alajuelaFootprints } from './catedral-de-alajuela/footprint.js';
import { SPEC as lm_high_level_bridge_edmontonSpec, PALETTES as lm_high_level_bridge_edmontonPalettes } from './high-level-bridge-edmonton/config.js';
import { FOOTPRINTS as lm_high_level_bridge_edmontonFootprints } from './high-level-bridge-edmonton/footprint.js';
import { ROAD_LAYER as lm_high_level_bridge_edmontonRoad } from './high-level-bridge-edmonton/layer.js';
import { SPEC as lm_truist_parkSpec, PALETTES as lm_truist_parkPalettes } from './truist-park/config.js';
import { FOOTPRINTS as lm_truist_parkFootprints } from './truist-park/footprint.js';
import { SPEC as lm_long_beach_international_gatewaySpec, PALETTES as lm_long_beach_international_gatewayPalettes } from './long-beach-international-gateway/config.js';
import { FOOTPRINTS as lm_long_beach_international_gatewayFootprints } from './long-beach-international-gateway/footprint.js';
import { ROAD_LAYER as lm_long_beach_international_gatewayRoad } from './long-beach-international-gateway/layer.js';
import { SPEC as lm_cuatro_torresSpec, PALETTES as lm_cuatro_torresPalettes } from './cuatro-torres/config.js';
import { FOOTPRINTS as lm_cuatro_torresFootprints } from './cuatro-torres/footprint.js';
import { SPEC as lm_palais_de_chaillotSpec, PALETTES as lm_palais_de_chaillotPalettes } from './palais-de-chaillot/config.js';
import { FOOTPRINTS as lm_palais_de_chaillotFootprints } from './palais-de-chaillot/footprint.js';
import { SPEC as lm_waterfront_station_vancouverSpec, PALETTES as lm_waterfront_station_vancouverPalettes } from './waterfront-station-vancouver/config.js';
import { FOOTPRINTS as lm_waterfront_station_vancouverFootprints } from './waterfront-station-vancouver/footprint.js';
import { SPEC as lm_old_red_courthouseSpec, PALETTES as lm_old_red_courthousePalettes } from './old-red-courthouse/config.js';
import { FOOTPRINTS as lm_old_red_courthouseFootprints } from './old-red-courthouse/footprint.js';
import { SPEC as lm_frederick_douglass_memorial_bridgeSpec, PALETTES as lm_frederick_douglass_memorial_bridgePalettes } from './frederick-douglass-memorial-bridge/config.js';
import { FOOTPRINTS as lm_frederick_douglass_memorial_bridgeFootprints } from './frederick-douglass-memorial-bridge/footprint.js';
import { ROAD_LAYER as lm_frederick_douglass_memorial_bridgeRoad } from './frederick-douglass-memorial-bridge/layer.js';
import { SPEC as lm_muttart_conservatorySpec, PALETTES as lm_muttart_conservatoryPalettes } from './muttart-conservatory/config.js';
import { FOOTPRINTS as lm_muttart_conservatoryFootprints } from './muttart-conservatory/footprint.js';
import { SPEC as lm_pont_raymond_barreSpec, PALETTES as lm_pont_raymond_barrePalettes } from './pont-raymond-barre/config.js';
import { FOOTPRINTS as lm_pont_raymond_barreFootprints } from './pont-raymond-barre/footprint.js';
import { SPEC as lm_pont_mirabeauSpec, PALETTES as lm_pont_mirabeauPalettes } from './pont-mirabeau/config.js';
import { FOOTPRINTS as lm_pont_mirabeauFootprints } from './pont-mirabeau/footprint.js';
import { ROAD_LAYER as lm_pont_mirabeauRoad } from './pont-mirabeau/layer.js';
import { SPEC as lm_munttorenSpec, PALETTES as lm_munttorenPalettes } from './munttoren/config.js';
import { FOOTPRINTS as lm_munttorenFootprints } from './munttoren/footprint.js';
import { SPEC as lm_skybridge_vancouverSpec, PALETTES as lm_skybridge_vancouverPalettes } from './skybridge-vancouver/config.js';
import { FOOTPRINTS as lm_skybridge_vancouverFootprints } from './skybridge-vancouver/footprint.js';
import { SPEC as lm_battersea_power_stationSpec, PALETTES as lm_battersea_power_stationPalettes } from './battersea-power-station/config.js';
import { FOOTPRINTS as lm_battersea_power_stationFootprints } from './battersea-power-station/footprint.js';
import { SPEC as lm_frost_bank_towerSpec, PALETTES as lm_frost_bank_towerPalettes } from './frost-bank-tower/config.js';
import { FOOTPRINTS as lm_frost_bank_towerFootprints } from './frost-bank-tower/footprint.js';
import { SPEC as lm_georgia_aquariumSpec, PALETTES as lm_georgia_aquariumPalettes } from './georgia-aquarium/config.js';
import { FOOTPRINTS as lm_georgia_aquariumFootprints } from './georgia-aquarium/footprint.js';
import { SPEC as lm_stade_de_franceSpec, PALETTES as lm_stade_de_francePalettes } from './stade-de-france/config.js';
import { FOOTPRINTS as lm_stade_de_franceFootprints } from './stade-de-france/footprint.js';
import { SPEC as lm_rogers_placeSpec, PALETTES as lm_rogers_placePalettes } from './rogers-place/config.js';
import { FOOTPRINTS as lm_rogers_placeFootprints } from './rogers-place/footprint.js';
import { SPEC as lm_mission_bridgeSpec, PALETTES as lm_mission_bridgePalettes } from './mission-bridge/config.js';
import { FOOTPRINTS as lm_mission_bridgeFootprints } from './mission-bridge/footprint.js';
import { ROAD_LAYER as lm_mission_bridgeRoad } from './mission-bridge/layer.js';
import { SPEC as lm_los_angeles_union_stationSpec, PALETTES as lm_los_angeles_union_stationPalettes } from './los-angeles-union-station/config.js';
import { FOOTPRINTS as lm_los_angeles_union_stationFootprints } from './los-angeles-union-station/footprint.js';
import { SPEC as lm_allianz_arenaSpec, PALETTES as lm_allianz_arenaPalettes } from './allianz-arena/config.js';
import { FOOTPRINTS as lm_allianz_arenaFootprints } from './allianz-arena/footprint.js';
import { SPEC as lm_tawatina_bridgeSpec, PALETTES as lm_tawatina_bridgePalettes } from './tawatina-bridge/config.js';
import { FOOTPRINTS as lm_tawatina_bridgeFootprints } from './tawatina-bridge/footprint.js';
import { SPEC as lm_bridge_of_peace_tbilisiSpec, PALETTES as lm_bridge_of_peace_tbilisiPalettes } from './bridge-of-peace-tbilisi/config.js';
import { FOOTPRINTS as lm_bridge_of_peace_tbilisiFootprints } from './bridge-of-peace-tbilisi/footprint.js';
import { SPEC as lm_dames_point_bridgeSpec, PALETTES as lm_dames_point_bridgePalettes } from './dames-point-bridge/config.js';
import { FOOTPRINTS as lm_dames_point_bridgeFootprints } from './dames-point-bridge/footprint.js';
import { ROAD_LAYER as lm_dames_point_bridgeRoad } from './dames-point-bridge/layer.js';
import { SPEC as lm_puente_de_segoviaSpec, PALETTES as lm_puente_de_segoviaPalettes } from './puente-de-segovia/config.js';
import { FOOTPRINTS as lm_puente_de_segoviaFootprints } from './puente-de-segovia/footprint.js';
import { ROAD_LAYER as lm_puente_de_segoviaRoad } from './puente-de-segovia/layer.js';
import { SPEC as lm_pont_royalSpec, PALETTES as lm_pont_royalPalettes } from './pont-royal/config.js';
import { FOOTPRINTS as lm_pont_royalFootprints } from './pont-royal/footprint.js';
import { ROAD_LAYER as lm_pont_royalRoad } from './pont-royal/layer.js';
import { SPEC as lm_san_fernando_cathedralSpec, PALETTES as lm_san_fernando_cathedralPalettes } from './san-fernando-cathedral/config.js';
import { FOOTPRINTS as lm_san_fernando_cathedralFootprints } from './san-fernando-cathedral/footprint.js';
import { SPEC as lm_washington_union_stationSpec, PALETTES as lm_washington_union_stationPalettes } from './washington-union-station/config.js';
import { FOOTPRINTS as lm_washington_union_stationFootprints } from './washington-union-station/footprint.js';
import { SPEC as lm_black_church_brasovSpec, PALETTES as lm_black_church_brasovPalettes } from './black-church-brasov/config.js';
import { FOOTPRINTS as lm_black_church_brasovFootprints } from './black-church-brasov/footprint.js';
import { SPEC as lm_gastown_steam_clockSpec, PALETTES as lm_gastown_steam_clockPalettes } from './gastown-steam-clock/config.js';
import { FOOTPRINTS as lm_gastown_steam_clockFootprints } from './gastown-steam-clock/footprint.js';
import { SPEC as lm_stantec_towerSpec, PALETTES as lm_stantec_towerPalettes } from './stantec-tower/config.js';
import { FOOTPRINTS as lm_stantec_towerFootprints } from './stantec-tower/footprint.js';
import { SPEC as lm_johan_cruijff_arenaSpec, PALETTES as lm_johan_cruijff_arenaPalettes } from './johan-cruijff-arena/config.js';
import { FOOTPRINTS as lm_johan_cruijff_arenaFootprints } from './johan-cruijff-arena/footprint.js';
import { SPEC as lm_albert_bridge_londonSpec, PALETTES as lm_albert_bridge_londonPalettes } from './albert-bridge-london/config.js';
import { FOOTPRINTS as lm_albert_bridge_londonFootprints } from './albert-bridge-london/footprint.js';
import { ROAD_LAYER as lm_albert_bridge_londonRoad } from './albert-bridge-london/layer.js';
import { SPEC as lm_fondation_louis_vuittonSpec, PALETTES as lm_fondation_louis_vuittonPalettes } from './fondation-louis-vuitton/config.js';
import { FOOTPRINTS as lm_fondation_louis_vuittonFootprints } from './fondation-louis-vuitton/footprint.js';
import { SPEC as lm_westminster_abbey_missionSpec, PALETTES as lm_westminster_abbey_missionPalettes } from './westminster-abbey-mission/config.js';
import { FOOTPRINTS as lm_westminster_abbey_missionFootprints } from './westminster-abbey-mission/footprint.js';
import { SPEC as lm_tarrant_county_courthouseSpec, PALETTES as lm_tarrant_county_courthousePalettes } from './tarrant-county-courthouse/config.js';
import { FOOTPRINTS as lm_tarrant_county_courthouseFootprints } from './tarrant-county-courthouse/footprint.js';
import { SPEC as lm_george_c_king_bridgeSpec, PALETTES as lm_george_c_king_bridgePalettes } from './george-c-king-bridge/config.js';
import { FOOTPRINTS as lm_george_c_king_bridgeFootprints } from './george-c-king-bridge/footprint.js';
import { SPEC as lm_wilshire_grand_centerSpec, PALETTES as lm_wilshire_grand_centerPalettes } from './wilshire-grand-center/config.js';
import { FOOTPRINTS as lm_wilshire_grand_centerFootprints } from './wilshire-grand-center/footprint.js';
import { SPEC as lm_palais_bourbonSpec, PALETTES as lm_palais_bourbonPalettes } from './palais-bourbon/config.js';
import { FOOTPRINTS as lm_palais_bourbonFootprints } from './palais-bourbon/footprint.js';
import { SPEC as lm_w_r_bennett_bridgeSpec, PALETTES as lm_w_r_bennett_bridgePalettes } from './w-r-bennett-bridge/config.js';
import { FOOTPRINTS as lm_w_r_bennett_bridgeFootprints } from './w-r-bennett-bridge/footprint.js';
import { ROAD_LAYER as lm_w_r_bennett_bridgeRoad } from './w-r-bennett-bridge/layer.js';
import { SPEC as lm_smithsonian_castleSpec, PALETTES as lm_smithsonian_castlePalettes } from './smithsonian-castle/config.js';
import { FOOTPRINTS as lm_smithsonian_castleFootprints } from './smithsonian-castle/footprint.js';
import { SPEC as lm_cathedrale_saint_jean_lyonSpec, PALETTES as lm_cathedrale_saint_jean_lyonPalettes } from './cathedrale-saint-jean-lyon/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_jean_lyonFootprints } from './cathedrale-saint-jean-lyon/footprint.js';
import { SPEC as lm_fernsehturm_stuttgartSpec, PALETTES as lm_fernsehturm_stuttgartPalettes } from './fernsehturm-stuttgart/config.js';
import { FOOTPRINTS as lm_fernsehturm_stuttgartFootprints } from './fernsehturm-stuttgart/footprint.js';
import { SPEC as lm_brandenburg_gateSpec, PALETTES as lm_brandenburg_gatePalettes } from './brandenburg-gate/config.js';
import { FOOTPRINTS as lm_brandenburg_gateFootprints } from './brandenburg-gate/footprint.js';
import { SPEC as lm_pont_de_l_almaSpec, PALETTES as lm_pont_de_l_almaPalettes } from './pont-de-l-alma/config.js';
import { FOOTPRINTS as lm_pont_de_l_almaFootprints } from './pont-de-l-alma/footprint.js';
import { ROAD_LAYER as lm_pont_de_l_almaRoad } from './pont-de-l-alma/layer.js';
import { SPEC as lm_zaanse_schans_windmillsSpec, PALETTES as lm_zaanse_schans_windmillsPalettes } from './zaanse-schans-windmills/config.js';
import { FOOTPRINTS as lm_zaanse_schans_windmillsFootprints } from './zaanse-schans-windmills/footprint.js';
import { SPEC as lm_edmonton_city_hallSpec, PALETTES as lm_edmonton_city_hallPalettes } from './edmonton-city-hall/config.js';
import { FOOTPRINTS as lm_edmonton_city_hallFootprints } from './edmonton-city-hall/footprint.js';
import { SPEC as lm_real_casa_de_correosSpec, PALETTES as lm_real_casa_de_correosPalettes } from './real-casa-de-correos/config.js';
import { FOOTPRINTS as lm_real_casa_de_correosFootprints } from './real-casa-de-correos/footprint.js';
import { SPEC as lm_royal_albert_hallSpec, PALETTES as lm_royal_albert_hallPalettes } from './royal-albert-hall/config.js';
import { FOOTPRINTS as lm_royal_albert_hallFootprints } from './royal-albert-hall/footprint.js';
import { SPEC as lm_hotel_negrescoSpec, PALETTES as lm_hotel_negrescoPalettes } from './hotel-negresco/config.js';
import { FOOTPRINTS as lm_hotel_negrescoFootprints } from './hotel-negresco/footprint.js';
import { SPEC as lm_gateway_archSpec, PALETTES as lm_gateway_archPalettes } from './gateway-arch/config.js';
import { FOOTPRINTS as lm_gateway_archFootprints } from './gateway-arch/footprint.js';
import { SPEC as lm_palais_du_luxembourgSpec, PALETTES as lm_palais_du_luxembourgPalettes } from './palais-du-luxembourg/config.js';
import { FOOTPRINTS as lm_palais_du_luxembourgFootprints } from './palais-du-luxembourg/footprint.js';
import { SPEC as lm_arena_nationalaSpec, PALETTES as lm_arena_nationalaPalettes } from './arena-nationala/config.js';
import { FOOTPRINTS as lm_arena_nationalaFootprints } from './arena-nationala/footprint.js';
import { SPEC as lm_wrigley_buildingSpec, PALETTES as lm_wrigley_buildingPalettes } from './wrigley-building/config.js';
import { FOOTPRINTS as lm_wrigley_buildingFootprints } from './wrigley-building/footprint.js';
import { SPEC as lm_parthenon_nashvilleSpec, PALETTES as lm_parthenon_nashvillePalettes } from './parthenon-nashville/config.js';
import { FOOTPRINTS as lm_parthenon_nashvilleFootprints } from './parthenon-nashville/footprint.js';
import { SPEC as lm_art_gallery_of_albertaSpec, PALETTES as lm_art_gallery_of_albertaPalettes } from './art-gallery-of-alberta/config.js';
import { FOOTPRINTS as lm_art_gallery_of_albertaFootprints } from './art-gallery-of-alberta/footprint.js';
import { SPEC as lm_capitol_records_buildingSpec, PALETTES as lm_capitol_records_buildingPalettes } from './capitol-records-building/config.js';
import { FOOTPRINTS as lm_capitol_records_buildingFootprints } from './capitol-records-building/footprint.js';
import { SPEC as lm_lake_eola_fountainSpec, PALETTES as lm_lake_eola_fountainPalettes } from './lake-eola-fountain/config.js';
import { FOOTPRINTS as lm_lake_eola_fountainFootprints } from './lake-eola-fountain/footprint.js';
import { SPEC as lm_gare_de_lyon_clock_towerSpec, PALETTES as lm_gare_de_lyon_clock_towerPalettes } from './gare-de-lyon-clock-tower/config.js';
import { FOOTPRINTS as lm_gare_de_lyon_clock_towerFootprints } from './gare-de-lyon-clock-tower/footprint.js';
import { SPEC as lm_bromo_seltzer_towerSpec, PALETTES as lm_bromo_seltzer_towerPalettes } from './bromo-seltzer-tower/config.js';
import { FOOTPRINTS as lm_bromo_seltzer_towerFootprints } from './bromo-seltzer-tower/footprint.js';
import { SPEC as lm_wembley_stadiumSpec, PALETTES as lm_wembley_stadiumPalettes } from './wembley-stadium/config.js';
import { FOOTPRINTS as lm_wembley_stadiumFootprints } from './wembley-stadium/footprint.js';
import { SPEC as lm_chateau_de_vincennesSpec, PALETTES as lm_chateau_de_vincennesPalettes } from './chateau-de-vincennes/config.js';
import { FOOTPRINTS as lm_chateau_de_vincennesFootprints } from './chateau-de-vincennes/footprint.js';
import { SPEC as lm_templo_de_debodSpec, PALETTES as lm_templo_de_debodPalettes } from './templo-de-debod/config.js';
import { FOOTPRINTS as lm_templo_de_debodFootprints } from './templo-de-debod/footprint.js';
import { SPEC as lm_custom_house_dublinSpec, PALETTES as lm_custom_house_dublinPalettes } from './custom-house-dublin/config.js';
import { FOOTPRINTS as lm_custom_house_dublinFootprints } from './custom-house-dublin/footprint.js';
import { SPEC as lm_chateau_de_versaillesSpec, PALETTES as lm_chateau_de_versaillesPalettes } from './chateau-de-versailles/config.js';
import { FOOTPRINTS as lm_chateau_de_versaillesFootprints } from './chateau-de-versailles/footprint.js';
import { SPEC as lm_tour_incitySpec, PALETTES as lm_tour_incityPalettes } from './tour-incity/config.js';
import { FOOTPRINTS as lm_tour_incityFootprints } from './tour-incity/footprint.js';
import { SPEC as lm_colorado_street_bridgeSpec, PALETTES as lm_colorado_street_bridgePalettes } from './colorado-street-bridge/config.js';
import { FOOTPRINTS as lm_colorado_street_bridgeFootprints } from './colorado-street-bridge/footprint.js';
import { ROAD_LAYER as lm_colorado_street_bridgeRoad } from './colorado-street-bridge/layer.js';
import { SPEC as lm_louise_bridge_calgarySpec, PALETTES as lm_louise_bridge_calgaryPalettes } from './louise-bridge-calgary/config.js';
import { FOOTPRINTS as lm_louise_bridge_calgaryFootprints } from './louise-bridge-calgary/footprint.js';
import { ROAD_LAYER as lm_louise_bridge_calgaryRoad } from './louise-bridge-calgary/layer.js';
import { SPEC as lm_institut_du_monde_arabeSpec, PALETTES as lm_institut_du_monde_arabePalettes } from './institut-du-monde-arabe/config.js';
import { FOOTPRINTS as lm_institut_du_monde_arabeFootprints } from './institut-du-monde-arabe/footprint.js';
import { SPEC as lm_wuppertal_schwebebahn_sonnbornSpec, PALETTES as lm_wuppertal_schwebebahn_sonnbornPalettes } from './wuppertal-schwebebahn-sonnborn/config.js';
import { FOOTPRINTS as lm_wuppertal_schwebebahn_sonnbornFootprints } from './wuppertal-schwebebahn-sonnborn/footprint.js';
import { SPEC as lm_fairmont_chateau_lake_louiseSpec, PALETTES as lm_fairmont_chateau_lake_louisePalettes } from './fairmont-chateau-lake-louise/config.js';
import { FOOTPRINTS as lm_fairmont_chateau_lake_louiseFootprints } from './fairmont-chateau-lake-louise/footprint.js';
import { SPEC as lm_edificio_inteligente_epmSpec, PALETTES as lm_edificio_inteligente_epmPalettes } from './edificio-inteligente-epm/config.js';
import { FOOTPRINTS as lm_edificio_inteligente_epmFootprints } from './edificio-inteligente-epm/footprint.js';
import { SPEC as lm_pantheon_romeSpec, PALETTES as lm_pantheon_romePalettes } from './pantheon-rome/config.js';
import { FOOTPRINTS as lm_pantheon_romeFootprints } from './pantheon-rome/footprint.js';
import { SPEC as lm_union_station_kansas_citySpec, PALETTES as lm_union_station_kansas_cityPalettes } from './union-station-kansas-city/config.js';
import { FOOTPRINTS as lm_union_station_kansas_cityFootprints } from './union-station-kansas-city/footprint.js';
import { SPEC as lm_pavillon_roger_gaudrySpec, PALETTES as lm_pavillon_roger_gaudryPalettes } from './pavillon-roger-gaudry/config.js';
import { FOOTPRINTS as lm_pavillon_roger_gaudryFootprints } from './pavillon-roger-gaudry/footprint.js';
import { SPEC as lm_marche_atwaterSpec, PALETTES as lm_marche_atwaterPalettes } from './marche-atwater/config.js';
import { FOOTPRINTS as lm_marche_atwaterFootprints } from './marche-atwater/footprint.js';
import { SPEC as lm_tour_1000_de_la_gauchetiereSpec, PALETTES as lm_tour_1000_de_la_gauchetierePalettes } from './tour-1000-de-la-gauchetiere/config.js';
import { FOOTPRINTS as lm_tour_1000_de_la_gauchetiereFootprints } from './tour-1000-de-la-gauchetiere/footprint.js';
import { SPEC as lm_parliament_hill_centre_blockSpec, PALETTES as lm_parliament_hill_centre_blockPalettes } from './parliament-hill-centre-block/config.js';
import { FOOTPRINTS as lm_parliament_hill_centre_blockFootprints } from './parliament-hill-centre-block/footprint.js';
import { SPEC as lm_burlington_bay_skywaySpec, PALETTES as lm_burlington_bay_skywayPalettes } from './burlington-bay-skyway/config.js';
import { FOOTPRINTS as lm_burlington_bay_skywayFootprints } from './burlington-bay-skyway/footprint.js';
import { ROAD_LAYER as lm_burlington_bay_skywayRoad } from './burlington-bay-skyway/layer.js';
import { SPEC as lm_arthur_ravenel_jr_bridgeSpec, PALETTES as lm_arthur_ravenel_jr_bridgePalettes } from './arthur-ravenel-jr-bridge/config.js';
import { FOOTPRINTS as lm_arthur_ravenel_jr_bridgeFootprints } from './arthur-ravenel-jr-bridge/footprint.js';
import { ROAD_LAYER as lm_arthur_ravenel_jr_bridgeRoad } from './arthur-ravenel-jr-bridge/layer.js';
import { SPEC as lm_ashley_river_memorial_bridgeSpec, PALETTES as lm_ashley_river_memorial_bridgePalettes } from './ashley-river-memorial-bridge/config.js';
import { FOOTPRINTS as lm_ashley_river_memorial_bridgeFootprints } from './ashley-river-memorial-bridge/footprint.js';
import { ROAD_LAYER as lm_ashley_river_memorial_bridgeRoad } from './ashley-river-memorial-bridge/layer.js';
import { SPEC as lm_uss_yorktown_cv10Spec, PALETTES as lm_uss_yorktown_cv10Palettes } from './uss-yorktown-cv10/config.js';
import { FOOTPRINTS as lm_uss_yorktown_cv10Footprints } from './uss-yorktown-cv10/footprint.js';
import { SPEC as lm_fort_sumterSpec, PALETTES as lm_fort_sumterPalettes } from './fort-sumter/config.js';
import { FOOTPRINTS as lm_fort_sumterFootprints } from './fort-sumter/footprint.js';
import { SPEC as lm_don_holt_bridgeSpec, PALETTES as lm_don_holt_bridgePalettes } from './don-holt-bridge/config.js';
import { FOOTPRINTS as lm_don_holt_bridgeFootprints } from './don-holt-bridge/footprint.js';
import { ROAD_LAYER as lm_don_holt_bridgeRoad } from './don-holt-bridge/layer.js';
import { SPEC as lm_ben_sawyer_bridgeSpec, PALETTES as lm_ben_sawyer_bridgePalettes } from './ben-sawyer-bridge/config.js';
import { FOOTPRINTS as lm_ben_sawyer_bridgeFootprints } from './ben-sawyer-bridge/footprint.js';
import { ROAD_LAYER as lm_ben_sawyer_bridgeRoad } from './ben-sawyer-bridge/layer.js';
import { SPEC as lm_noisette_creek_pedestrian_bridgeSpec, PALETTES as lm_noisette_creek_pedestrian_bridgePalettes } from './noisette-creek-pedestrian-bridge/config.js';
import { FOOTPRINTS as lm_noisette_creek_pedestrian_bridgeFootprints } from './noisette-creek-pedestrian-bridge/footprint.js';
import { SPEC as lm_north_charleston_coliseumSpec, PALETTES as lm_north_charleston_coliseumPalettes } from './north-charleston-coliseum/config.js';
import { FOOTPRINTS as lm_north_charleston_coliseumFootprints } from './north-charleston-coliseum/footprint.js';
import { SPEC as lm_st_michaels_church_charlestonSpec, PALETTES as lm_st_michaels_church_charlestonPalettes } from './st-michaels-church-charleston/config.js';
import { FOOTPRINTS as lm_st_michaels_church_charlestonFootprints } from './st-michaels-church-charleston/footprint.js';
import { SPEC as lm_st_philips_church_charlestonSpec, PALETTES as lm_st_philips_church_charlestonPalettes } from './st-philips-church-charleston/config.js';
import { FOOTPRINTS as lm_st_philips_church_charlestonFootprints } from './st-philips-church-charleston/footprint.js';
import { SPEC as lm_us_custom_house_charlestonSpec, PALETTES as lm_us_custom_house_charlestonPalettes } from './us-custom-house-charleston/config.js';
import { FOOTPRINTS as lm_us_custom_house_charlestonFootprints } from './us-custom-house-charleston/footprint.js';
import { SPEC as lm_pineapple_fountain_charlestonSpec, PALETTES as lm_pineapple_fountain_charlestonPalettes } from './pineapple-fountain-charleston/config.js';
import { FOOTPRINTS as lm_pineapple_fountain_charlestonFootprints } from './pineapple-fountain-charleston/footprint.js';
import { SPEC as lm_rainbow_row_charlestonSpec, PALETTES as lm_rainbow_row_charlestonPalettes } from './rainbow-row-charleston/config.js';
import { FOOTPRINTS as lm_rainbow_row_charlestonFootprints } from './rainbow-row-charleston/footprint.js';
import { SPEC as lm_citadel_padgett_thomas_barracksSpec, PALETTES as lm_citadel_padgett_thomas_barracksPalettes } from './citadel-padgett-thomas-barracks/config.js';
import { FOOTPRINTS as lm_citadel_padgett_thomas_barracksFootprints } from './citadel-padgett-thomas-barracks/footprint.js';
import { SPEC as lm_morris_island_lighthouseSpec, PALETTES as lm_morris_island_lighthousePalettes } from './morris-island-lighthouse/config.js';
import { FOOTPRINTS as lm_morris_island_lighthouseFootprints } from './morris-island-lighthouse/footprint.js';
import { SPEC as lm_charleston_international_airport_terminalSpec, PALETTES as lm_charleston_international_airport_terminalPalettes } from './charleston-international-airport-terminal/config.js';
import { FOOTPRINTS as lm_charleston_international_airport_terminalFootprints } from './charleston-international-airport-terminal/footprint.js';
import { SPEC as lm_st_james_goose_creek_churchSpec, PALETTES as lm_st_james_goose_creek_churchPalettes } from './st-james-goose-creek-church/config.js';
import { FOOTPRINTS as lm_st_james_goose_creek_churchFootprints } from './st-james-goose-creek-church/footprint.js';
import { SPEC as lm_goose_creek_municipal_centerSpec, PALETTES as lm_goose_creek_municipal_centerPalettes } from './goose-creek-municipal-center/config.js';
import { FOOTPRINTS as lm_goose_creek_municipal_centerFootprints } from './goose-creek-municipal-center/footprint.js';
import { SPEC as lm_colonial_dorchester_bell_towerSpec, PALETTES as lm_colonial_dorchester_bell_towerPalettes } from './colonial-dorchester-bell-tower/config.js';
import { FOOTPRINTS as lm_colonial_dorchester_bell_towerFootprints } from './colonial-dorchester-bell-tower/footprint.js';
import { SPEC as lm_north_charleston_city_hallSpec, PALETTES as lm_north_charleston_city_hallPalettes } from './north-charleston-city-hall/config.js';
import { FOOTPRINTS as lm_north_charleston_city_hallFootprints } from './north-charleston-city-hall/footprint.js';
import { SPEC as lm_122_leadenhall_streetSpec, PALETTES as lm_122_leadenhall_streetPalettes } from './122-leadenhall-street/config.js';
import { FOOTPRINTS as lm_122_leadenhall_streetFootprints } from './122-leadenhall-street/footprint.js';
import { SPEC as lm_20_fenchurch_streetSpec, PALETTES as lm_20_fenchurch_streetPalettes } from './20-fenchurch-street/config.js';
import { FOOTPRINTS as lm_20_fenchurch_streetFootprints } from './20-fenchurch-street/footprint.js';
import { SPEC as lm_3arena_dublinSpec, PALETTES as lm_3arena_dublinPalettes } from './3arena-dublin/config.js';
import { FOOTPRINTS as lm_3arena_dublinFootprints } from './3arena-dublin/footprint.js';
import { SPEC as lm_8_canada_squareSpec, PALETTES as lm_8_canada_squarePalettes } from './8-canada-square/config.js';
import { FOOTPRINTS as lm_8_canada_squareFootprints } from './8-canada-square/footprint.js';
import { SPEC as lm_absolute_world_mississaugaSpec, PALETTES as lm_absolute_world_mississaugaPalettes } from './absolute-world-mississauga/config.js';
import { FOOTPRINTS as lm_absolute_world_mississaugaFootprints } from './absolute-world-mississauga/footprint.js';
import { SPEC as lm_accor_arena_bercySpec, PALETTES as lm_accor_arena_bercyPalettes } from './accor-arena-bercy/config.js';
import { FOOTPRINTS as lm_accor_arena_bercyFootprints } from './accor-arena-bercy/footprint.js';
import { SPEC as lm_afi_silver_theatreSpec, PALETTES as lm_afi_silver_theatrePalettes } from './afi-silver-theatre/config.js';
import { FOOTPRINTS as lm_afi_silver_theatreFootprints } from './afi-silver-theatre/footprint.js';
import { SPEC as lm_american_airlines_centerSpec, PALETTES as lm_american_airlines_centerPalettes } from './american-airlines-center/config.js';
import { FOOTPRINTS as lm_american_airlines_centerFootprints } from './american-airlines-center/footprint.js';
import { SPEC as lm_anaheim_articSpec, PALETTES as lm_anaheim_articPalettes } from './anaheim-artic/config.js';
import { FOOTPRINTS as lm_anaheim_articFootprints } from './anaheim-artic/footprint.js';
import { SPEC as lm_anaheim_packing_houseSpec, PALETTES as lm_anaheim_packing_housePalettes } from './anaheim-packing-house/config.js';
import { FOOTPRINTS as lm_anaheim_packing_houseFootprints } from './anaheim-packing-house/footprint.js';
import { SPEC as lm_angel_stadiumSpec, PALETTES as lm_angel_stadiumPalettes } from './angel-stadium/config.js';
import { FOOTPRINTS as lm_angel_stadiumFootprints } from './angel-stadium/footprint.js';
import { SPEC as lm_arenes_de_nimesSpec, PALETTES as lm_arenes_de_nimesPalettes } from './arenes-de-nimes/config.js';
import { FOOTPRINTS as lm_arenes_de_nimesFootprints } from './arenes-de-nimes/footprint.js';
import { SPEC as lm_astrodomeSpec, PALETTES as lm_astrodomePalettes } from './astrodome/config.js';
import { FOOTPRINTS as lm_astrodomeFootprints } from './astrodome/footprint.js';
import { SPEC as lm_athens_city_hallSpec, PALETTES as lm_athens_city_hallPalettes } from './athens-city-hall/config.js';
import { FOOTPRINTS as lm_athens_city_hallFootprints } from './athens-city-hall/footprint.js';
import { SPEC as lm_athens_towerSpec, PALETTES as lm_athens_towerPalettes } from './athens-tower/config.js';
import { FOOTPRINTS as lm_athens_towerFootprints } from './athens-tower/footprint.js';
import { SPEC as lm_avicii_arenaSpec, PALETTES as lm_avicii_arenaPalettes } from './avicii-arena/config.js';
import { FOOTPRINTS as lm_avicii_arenaFootprints } from './avicii-arena/footprint.js';
import { SPEC as lm_aviva_stadiumSpec, PALETTES as lm_aviva_stadiumPalettes } from './aviva-stadium/config.js';
import { FOOTPRINTS as lm_aviva_stadiumFootprints } from './aviva-stadium/footprint.js';
import { SPEC as lm_azrieli_centerSpec, PALETTES as lm_azrieli_centerPalettes } from './azrieli-center/config.js';
import { FOOTPRINTS as lm_azrieli_centerFootprints } from './azrieli-center/footprint.js';
import { SPEC as lm_bahai_house_worship_wilmetteSpec, PALETTES as lm_bahai_house_worship_wilmettePalettes } from './bahai-house-worship-wilmette/config.js';
import { FOOTPRINTS as lm_bahai_house_worship_wilmetteFootprints } from './bahai-house-worship-wilmette/footprint.js';
import { SPEC as lm_baltimore_city_hallSpec, PALETTES as lm_baltimore_city_hallPalettes } from './baltimore-city-hall/config.js';
import { FOOTPRINTS as lm_baltimore_city_hallFootprints } from './baltimore-city-hall/footprint.js';
import { SPEC as lm_baltimore_world_trade_centerSpec, PALETTES as lm_baltimore_world_trade_centerPalettes } from './baltimore-world-trade-center/config.js';
import { FOOTPRINTS as lm_baltimore_world_trade_centerFootprints } from './baltimore-world-trade-center/footprint.js';
import { SPEC as lm_bancolombia_medellinSpec, PALETTES as lm_bancolombia_medellinPalettes } from './bancolombia-medellin/config.js';
import { FOOTPRINTS as lm_bancolombia_medellinFootprints } from './bancolombia-medellin/footprint.js';
import { SPEC as lm_bank_of_georgia_hqSpec, PALETTES as lm_bank_of_georgia_hqPalettes } from './bank-of-georgia-hq/config.js';
import { FOOTPRINTS as lm_bank_of_georgia_hqFootprints } from './bank-of-georgia-hq/footprint.js';
import { SPEC as lm_basilica_saint_nicholas_amsterdamSpec, PALETTES as lm_basilica_saint_nicholas_amsterdamPalettes } from './basilica-saint-nicholas-amsterdam/config.js';
import { FOOTPRINTS as lm_basilica_saint_nicholas_amsterdamFootprints } from './basilica-saint-nicholas-amsterdam/footprint.js';
import { SPEC as lm_basilique_saint_frederic_drummondvilleSpec, PALETTES as lm_basilique_saint_frederic_drummondvillePalettes } from './basilique-saint-frederic-drummondville/config.js';
import { FOOTPRINTS as lm_basilique_saint_frederic_drummondvilleFootprints } from './basilique-saint-frederic-drummondville/footprint.js';
import { SPEC as lm_basilique_visitation_annecySpec, PALETTES as lm_basilique_visitation_annecyPalettes } from './basilique-visitation-annecy/config.js';
import { FOOTPRINTS as lm_basilique_visitation_annecyFootprints } from './basilique-visitation-annecy/footprint.js';
import { SPEC as lm_bass_performance_hallSpec, PALETTES as lm_bass_performance_hallPalettes } from './bass-performance-hall/config.js';
import { FOOTPRINTS as lm_bass_performance_hallFootprints } from './bass-performance-hall/footprint.js';
import { SPEC as lm_bd_bacataSpec, PALETTES as lm_bd_bacataPalettes } from './bd-bacata/config.js';
import { FOOTPRINTS as lm_bd_bacataFootprints } from './bd-bacata/footprint.js';
import { SPEC as lm_beetham_tower_manchesterSpec, PALETTES as lm_beetham_tower_manchesterPalettes } from './beetham-tower-manchester/config.js';
import { FOOTPRINTS as lm_beetham_tower_manchesterFootprints } from './beetham-tower-manchester/footprint.js';
import { SPEC as lm_beffroi_hotel_de_ville_lilleSpec, PALETTES as lm_beffroi_hotel_de_ville_lillePalettes } from './beffroi-hotel-de-ville-lille/config.js';
import { FOOTPRINTS as lm_beffroi_hotel_de_ville_lilleFootprints } from './beffroi-hotel-de-ville-lille/footprint.js';
import { SPEC as lm_bella_sky_copenhagenSpec, PALETTES as lm_bella_sky_copenhagenPalettes } from './bella-sky-copenhagen/config.js';
import { FOOTPRINTS as lm_bella_sky_copenhagenFootprints } from './bella-sky-copenhagen/footprint.js';
import { SPEC as lm_berlin_fernsehturmSpec, PALETTES as lm_berlin_fernsehturmPalettes } from './berlin-fernsehturm/config.js';
import { FOOTPRINTS as lm_berlin_fernsehturmFootprints } from './berlin-fernsehturm/footprint.js';
import { SPEC as lm_bibliotheque_nationale_francois_mitterrandSpec, PALETTES as lm_bibliotheque_nationale_francois_mitterrandPalettes } from './bibliotheque-nationale-francois-mitterrand/config.js';
import { FOOTPRINTS as lm_bibliotheque_nationale_francois_mitterrandFootprints } from './bibliotheque-nationale-francois-mitterrand/footprint.js';
import { SPEC as lm_bibliotheque_schoelcherSpec, PALETTES as lm_bibliotheque_schoelcherPalettes } from './bibliotheque-schoelcher/config.js';
import { FOOTPRINTS as lm_bibliotheque_schoelcherFootprints } from './bibliotheque-schoelcher/footprint.js';
import { SPEC as lm_big_chicken_mariettaSpec, PALETTES as lm_big_chicken_mariettaPalettes } from './big-chicken-marietta/config.js';
import { FOOTPRINTS as lm_big_chicken_mariettaFootprints } from './big-chicken-marietta/footprint.js';
import { SPEC as lm_biltmore_tbilisiSpec, PALETTES as lm_biltmore_tbilisiPalettes } from './biltmore-tbilisi/config.js';
import { FOOTPRINTS as lm_biltmore_tbilisiFootprints } from './biltmore-tbilisi/footprint.js';
import { SPEC as lm_bmw_headquartersSpec, PALETTES as lm_bmw_headquartersPalettes } from './bmw-headquarters/config.js';
import { FOOTPRINTS as lm_bmw_headquartersFootprints } from './bmw-headquarters/footprint.js';
import { SPEC as lm_braselton_brothers_storeSpec, PALETTES as lm_braselton_brothers_storePalettes } from './braselton-brothers-store/config.js';
import { FOOTPRINTS as lm_braselton_brothers_storeFootprints } from './braselton-brothers-store/footprint.js';
import { SPEC as lm_bt_tower_londonSpec, PALETTES as lm_bt_tower_londonPalettes } from './bt-tower-london/config.js';
import { FOOTPRINTS as lm_bt_tower_londonFootprints } from './bt-tower-london/footprint.js';
import { SPEC as lm_california_state_capitolSpec, PALETTES as lm_california_state_capitolPalettes } from './california-state-capitol/config.js';
import { FOOTPRINTS as lm_california_state_capitolFootprints } from './california-state-capitol/footprint.js';
import { SPEC as lm_california_theatre_san_bernardinoSpec, PALETTES as lm_california_theatre_san_bernardinoPalettes } from './california-theatre-san-bernardino/config.js';
import { FOOTPRINTS as lm_california_theatre_san_bernardinoFootprints } from './california-theatre-san-bernardino/footprint.js';
import { SPEC as lm_castel_sant_angeloSpec, PALETTES as lm_castel_sant_angeloPalettes } from './castel-sant-angelo/config.js';
import { FOOTPRINTS as lm_castel_sant_angeloFootprints } from './castel-sant-angelo/footprint.js';
import { SPEC as lm_cathedral_basilica_st_louisSpec, PALETTES as lm_cathedral_basilica_st_louisPalettes } from './cathedral-basilica-st-louis/config.js';
import { FOOTPRINTS as lm_cathedral_basilica_st_louisFootprints } from './cathedral-basilica-st-louis/footprint.js';
import { SPEC as lm_cathedral_blessed_sacrament_sacramentoSpec, PALETTES as lm_cathedral_blessed_sacrament_sacramentoPalettes } from './cathedral-blessed-sacrament-sacramento/config.js';
import { FOOTPRINTS as lm_cathedral_blessed_sacrament_sacramentoFootprints } from './cathedral-blessed-sacrament-sacramento/footprint.js';
import { SPEC as lm_cathedral_transfiguration_markhamSpec, PALETTES as lm_cathedral_transfiguration_markhamPalettes } from './cathedral-transfiguration-markham/config.js';
import { FOOTPRINTS as lm_cathedral_transfiguration_markhamFootprints } from './cathedral-transfiguration-markham/footprint.js';
import { SPEC as lm_cathedrale_clermont_ferrandSpec, PALETTES as lm_cathedrale_clermont_ferrandPalettes } from './cathedrale-clermont-ferrand/config.js';
import { FOOTPRINTS as lm_cathedrale_clermont_ferrandFootprints } from './cathedrale-clermont-ferrand/footprint.js';
import { SPEC as lm_cathedrale_notre_dame_reimsSpec, PALETTES as lm_cathedrale_notre_dame_reimsPalettes } from './cathedrale-notre-dame-reims/config.js';
import { FOOTPRINTS as lm_cathedrale_notre_dame_reimsFootprints } from './cathedrale-notre-dame-reims/footprint.js';
import { SPEC as lm_cathedrale_notre_dame_strasbourgSpec, PALETTES as lm_cathedrale_notre_dame_strasbourgPalettes } from './cathedrale-notre-dame-strasbourg/config.js';
import { FOOTPRINTS as lm_cathedrale_notre_dame_strasbourgFootprints } from './cathedrale-notre-dame-strasbourg/footprint.js';
import { SPEC as lm_cathedrale_saint_antoine_longueuilSpec, PALETTES as lm_cathedrale_saint_antoine_longueuilPalettes } from './cathedrale-saint-antoine-longueuil/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_antoine_longueuilFootprints } from './cathedrale-saint-antoine-longueuil/footprint.js';
import { SPEC as lm_cathedrale_saint_denis_reunionSpec, PALETTES as lm_cathedrale_saint_denis_reunionPalettes } from './cathedrale-saint-denis-reunion/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_denis_reunionFootprints } from './cathedrale-saint-denis-reunion/footprint.js';
import { SPEC as lm_cathedrale_saint_louis_fort_de_franceSpec, PALETTES as lm_cathedrale_saint_louis_fort_de_francePalettes } from './cathedrale-saint-louis-fort-de-france/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_louis_fort_de_franceFootprints } from './cathedrale-saint-louis-fort-de-france/footprint.js';
import { SPEC as lm_chateau_elan_winerySpec, PALETTES as lm_chateau_elan_wineryPalettes } from './chateau-elan-winery/config.js';
import { FOOTPRINTS as lm_chateau_elan_wineryFootprints } from './chateau-elan-winery/footprint.js';
import { SPEC as lm_christiansborg_palaceSpec, PALETTES as lm_christiansborg_palacePalettes } from './christiansborg-palace/config.js';
import { FOOTPRINTS as lm_christiansborg_palaceFootprints } from './christiansborg-palace/footprint.js';
import { SPEC as lm_church_of_our_saviour_copenhagenSpec, PALETTES as lm_church_of_our_saviour_copenhagenPalettes } from './church-of-our-saviour-copenhagen/config.js';
import { FOOTPRINTS as lm_church_of_our_saviour_copenhagenFootprints } from './church-of-our-saviour-copenhagen/footprint.js';
import { SPEC as lm_cite_du_vin_bordeauxSpec, PALETTES as lm_cite_du_vin_bordeauxPalettes } from './cite-du-vin-bordeaux/config.js';
import { FOOTPRINTS as lm_cite_du_vin_bordeauxFootprints } from './cite-du-vin-bordeaux/footprint.js';
import { SPEC as lm_civil_courts_building_st_louisSpec, PALETTES as lm_civil_courts_building_st_louisPalettes } from './civil-courts-building-st-louis/config.js';
import { FOOTPRINTS as lm_civil_courts_building_st_louisFootprints } from './civil-courts-building-st-louis/footprint.js';
import { SPEC as lm_coimbra_university_towerSpec, PALETTES as lm_coimbra_university_towerPalettes } from './coimbra-university-tower/config.js';
import { FOOTPRINTS as lm_coimbra_university_towerFootprints } from './coimbra-university-tower/footprint.js';
import { SPEC as lm_collegiale_saint_andre_grenobleSpec, PALETTES as lm_collegiale_saint_andre_grenoblePalettes } from './collegiale-saint-andre-grenoble/config.js';
import { FOOTPRINTS as lm_collegiale_saint_andre_grenobleFootprints } from './collegiale-saint-andre-grenoble/footprint.js';
import { SPEC as lm_collegiate_saint_gertrude_nivellesSpec, PALETTES as lm_collegiate_saint_gertrude_nivellesPalettes } from './collegiate-saint-gertrude-nivelles/config.js';
import { FOOTPRINTS as lm_collegiate_saint_gertrude_nivellesFootprints } from './collegiate-saint-gertrude-nivelles/footprint.js';
import { SPEC as lm_comerica_bank_towerSpec, PALETTES as lm_comerica_bank_towerPalettes } from './comerica-bank-tower/config.js';
import { FOOTPRINTS as lm_comerica_bank_towerFootprints } from './comerica-bank-tower/footprint.js';
import { SPEC as lm_constanta_casinoSpec, PALETTES as lm_constanta_casinoPalettes } from './constanta-casino/config.js';
import { FOOTPRINTS as lm_constanta_casinoFootprints } from './constanta-casino/footprint.js';
import { SPEC as lm_coolray_fieldSpec, PALETTES as lm_coolray_fieldPalettes } from './coolray-field/config.js';
import { FOOTPRINTS as lm_coolray_fieldFootprints } from './coolray-field/footprint.js';
import { SPEC as lm_coquitlam_city_hallSpec, PALETTES as lm_coquitlam_city_hallPalettes } from './coquitlam-city-hall/config.js';
import { FOOTPRINTS as lm_coquitlam_city_hallFootprints } from './coquitlam-city-hall/footprint.js';
import { SPEC as lm_cosmodome_lavalSpec, PALETTES as lm_cosmodome_lavalPalettes } from './cosmodome-laval/config.js';
import { FOOTPRINTS as lm_cosmodome_lavalFootprints } from './cosmodome-laval/footprint.js';
import { SPEC as lm_cristo_rei_almadaSpec, PALETTES as lm_cristo_rei_almadaPalettes } from './cristo-rei-almada/config.js';
import { FOOTPRINTS as lm_cristo_rei_almadaFootprints } from './cristo-rei-almada/footprint.js';
import { SPEC as lm_dallas_hall_smuSpec, PALETTES as lm_dallas_hall_smuPalettes } from './dallas-hall-smu/config.js';
import { FOOTPRINTS as lm_dallas_hall_smuFootprints } from './dallas-hall-smu/footprint.js';
import { SPEC as lm_de_gooyerSpec, PALETTES as lm_de_gooyerPalettes } from './de-gooyer/config.js';
import { FOOTPRINTS as lm_de_gooyerFootprints } from './de-gooyer/footprint.js';
import { SPEC as lm_denver_union_stationSpec, PALETTES as lm_denver_union_stationPalettes } from './denver-union-station/config.js';
import { FOOTPRINTS as lm_denver_union_stationFootprints } from './denver-union-station/footprint.js';
import { SPEC as lm_donjon_de_niortSpec, PALETTES as lm_donjon_de_niortPalettes } from './donjon-de-niort/config.js';
import { FOOTPRINTS as lm_donjon_de_niortFootprints } from './donjon-de-niort/footprint.js';
import { SPEC as lm_eglise_purification_repentignySpec, PALETTES as lm_eglise_purification_repentignyPalettes } from './eglise-purification-repentigny/config.js';
import { FOOTPRINTS as lm_eglise_purification_repentignyFootprints } from './eglise-purification-repentigny/footprint.js';
import { SPEC as lm_eglise_saint_augustin_parisSpec, PALETTES as lm_eglise_saint_augustin_parisPalettes } from './eglise-saint-augustin-paris/config.js';
import { FOOTPRINTS as lm_eglise_saint_augustin_parisFootprints } from './eglise-saint-augustin-paris/footprint.js';
import { SPEC as lm_eglise_saint_hubert_longueuilSpec, PALETTES as lm_eglise_saint_hubert_longueuilPalettes } from './eglise-saint-hubert-longueuil/config.js';
import { FOOTPRINTS as lm_eglise_saint_hubert_longueuilFootprints } from './eglise-saint-hubert-longueuil/footprint.js';
import { SPEC as lm_eglise_saint_joachim_pointe_claireSpec, PALETTES as lm_eglise_saint_joachim_pointe_clairePalettes } from './eglise-saint-joachim-pointe-claire/config.js';
import { FOOTPRINTS as lm_eglise_saint_joachim_pointe_claireFootprints } from './eglise-saint-joachim-pointe-claire/footprint.js';
import { SPEC as lm_eglise_saint_lambertSpec, PALETTES as lm_eglise_saint_lambertPalettes } from './eglise-saint-lambert/config.js';
import { FOOTPRINTS as lm_eglise_saint_lambertFootprints } from './eglise-saint-lambert/footprint.js';
import { SPEC as lm_eglise_saint_pierre_saint_paul_pointe_a_pitreSpec, PALETTES as lm_eglise_saint_pierre_saint_paul_pointe_a_pitrePalettes } from './eglise-saint-pierre-saint-paul-pointe-a-pitre/config.js';
import { FOOTPRINTS as lm_eglise_saint_pierre_saint_paul_pointe_a_pitreFootprints } from './eglise-saint-pierre-saint-paul-pointe-a-pitre/footprint.js';
import { SPEC as lm_ellicott_city_stationSpec, PALETTES as lm_ellicott_city_stationPalettes } from './ellicott-city-station/config.js';
import { FOOTPRINTS as lm_ellicott_city_stationFootprints } from './ellicott-city-station/footprint.js';
import { SPEC as lm_emirates_stadiumSpec, PALETTES as lm_emirates_stadiumPalettes } from './emirates-stadium/config.js';
import { FOOTPRINTS as lm_emirates_stadiumFootprints } from './emirates-stadium/footprint.js';
import { SPEC as lm_esch_sur_alzette_town_hallSpec, PALETTES as lm_esch_sur_alzette_town_hallPalettes } from './esch-sur-alzette-town-hall/config.js';
import { FOOTPRINTS as lm_esch_sur_alzette_town_hallFootprints } from './esch-sur-alzette-town-hall/footprint.js';
import { SPEC as lm_faro_moncloaSpec, PALETTES as lm_faro_moncloaPalettes } from './faro-moncloa/config.js';
import { FOOTPRINTS as lm_faro_moncloaFootprints } from './faro-moncloa/footprint.js';
import { SPEC as lm_flagey_buildingSpec, PALETTES as lm_flagey_buildingPalettes } from './flagey-building/config.js';
import { FOOTPRINTS as lm_flagey_buildingFootprints } from './flagey-building/footprint.js';
import { SPEC as lm_fondation_vasarely_aixSpec, PALETTES as lm_fondation_vasarely_aixPalettes } from './fondation-vasarely-aix/config.js';
import { FOOTPRINTS as lm_fondation_vasarely_aixFootprints } from './fondation-vasarely-aix/footprint.js';
import { SPEC as lm_fort_chamblySpec, PALETTES as lm_fort_chamblyPalettes } from './fort-chambly/config.js';
import { FOOTPRINTS as lm_fort_chamblyFootprints } from './fort-chambly/footprint.js';
import { SPEC as lm_fort_langley_community_hallSpec, PALETTES as lm_fort_langley_community_hallPalettes } from './fort-langley-community-hall/config.js';
import { FOOTPRINTS as lm_fort_langley_community_hallFootprints } from './fort-langley-community-hall/footprint.js';
import { SPEC as lm_fortin_herediaSpec, PALETTES as lm_fortin_herediaPalettes } from './fortin-heredia/config.js';
import { FOOTPRINTS as lm_fortin_herediaFootprints } from './fortin-heredia/footprint.js';
import { SPEC as lm_gare_orienteSpec, PALETTES as lm_gare_orientePalettes } from './gare-oriente/config.js';
import { FOOTPRINTS as lm_gare_orienteFootprints } from './gare-oriente/footprint.js';
import { SPEC as lm_gas_south_arenaSpec, PALETTES as lm_gas_south_arenaPalettes } from './gas-south-arena/config.js';
import { FOOTPRINTS as lm_gas_south_arenaFootprints } from './gas-south-arena/footprint.js';
import { SPEC as lm_gasometro_romeSpec, PALETTES as lm_gasometro_romePalettes } from './gasometro-rome/config.js';
import { FOOTPRINTS as lm_gasometro_romeFootprints } from './gasometro-rome/footprint.js';
import { SPEC as lm_ghent_belfrySpec, PALETTES as lm_ghent_belfryPalettes } from './ghent-belfry/config.js';
import { FOOTPRINTS as lm_ghent_belfryFootprints } from './ghent-belfry/footprint.js';
import { SPEC as lm_grand_hotel_dieu_lyonSpec, PALETTES as lm_grand_hotel_dieu_lyonPalettes } from './grand-hotel-dieu-lyon/config.js';
import { FOOTPRINTS as lm_grand_hotel_dieu_lyonFootprints } from './grand-hotel-dieu-lyon/footprint.js';
import { SPEC as lm_grosse_cloche_bordeauxSpec, PALETTES as lm_grosse_cloche_bordeauxPalettes } from './grosse-cloche-bordeaux/config.js';
import { FOOTPRINTS as lm_grosse_cloche_bordeauxFootprints } from './grosse-cloche-bordeaux/footprint.js';
import { SPEC as lm_gur_sikh_templeSpec, PALETTES as lm_gur_sikh_templePalettes } from './gur-sikh-temple/config.js';
import { FOOTPRINTS as lm_gur_sikh_templeFootprints } from './gur-sikh-temple/footprint.js';
import { SPEC as lm_gwinnett_historic_courthouseSpec, PALETTES as lm_gwinnett_historic_courthousePalettes } from './gwinnett-historic-courthouse/config.js';
import { FOOTPRINTS as lm_gwinnett_historic_courthouseFootprints } from './gwinnett-historic-courthouse/footprint.js';
import { SPEC as lm_haney_houseSpec, PALETTES as lm_haney_housePalettes } from './haney-house/config.js';
import { FOOTPRINTS as lm_haney_houseFootprints } from './haney-house/footprint.js';
import { SPEC as lm_heritage_plaza_houstonSpec, PALETTES as lm_heritage_plaza_houstonPalettes } from './heritage-plaza-houston/config.js';
import { FOOTPRINTS as lm_heritage_plaza_houstonFootprints } from './heritage-plaza-houston/footprint.js';
import { SPEC as lm_hillsboro_inlet_lighthouseSpec, PALETTES as lm_hillsboro_inlet_lighthousePalettes } from './hillsboro-inlet-lighthouse/config.js';
import { FOOTPRINTS as lm_hillsboro_inlet_lighthouseFootprints } from './hillsboro-inlet-lighthouse/footprint.js';
import { SPEC as lm_honda_centerSpec, PALETTES as lm_honda_centerPalettes } from './honda-center/config.js';
import { FOOTPRINTS as lm_honda_centerFootprints } from './honda-center/footprint.js';
import { SPEC as lm_hotel_de_ville_grenobleSpec, PALETTES as lm_hotel_de_ville_grenoblePalettes } from './hotel-de-ville-grenoble/config.js';
import { FOOTPRINTS as lm_hotel_de_ville_grenobleFootprints } from './hotel-de-ville-grenoble/footprint.js';
import { SPEC as lm_hotel_okura_amsterdamSpec, PALETTES as lm_hotel_okura_amsterdamPalettes } from './hotel-okura-amsterdam/config.js';
import { FOOTPRINTS as lm_hotel_okura_amsterdamFootprints } from './hotel-okura-amsterdam/footprint.js';
import { SPEC as lm_houston_city_hallSpec, PALETTES as lm_houston_city_hallPalettes } from './houston-city-hall/config.js';
import { FOOTPRINTS as lm_houston_city_hallFootprints } from './houston-city-hall/footprint.js';
import { SPEC as lm_hypo_haus_munichSpec, PALETTES as lm_hypo_haus_munichPalettes } from './hypo-haus-munich/config.js';
import { FOOTPRINTS as lm_hypo_haus_munichFootprints } from './hypo-haus-munich/footprint.js';
import { SPEC as lm_iglesia_merced_san_joseSpec, PALETTES as lm_iglesia_merced_san_josePalettes } from './iglesia-merced-san-jose/config.js';
import { FOOTPRINTS as lm_iglesia_merced_san_joseFootprints } from './iglesia-merced-san-jose/footprint.js';
import { SPEC as lm_inntel_zaandamSpec, PALETTES as lm_inntel_zaandamPalettes } from './inntel-zaandam/config.js';
import { FOOTPRINTS as lm_inntel_zaandamFootprints } from './inntel-zaandam/footprint.js';
import { SPEC as lm_intercontinental_bucharestSpec, PALETTES as lm_intercontinental_bucharestPalettes } from './intercontinental-bucharest/config.js';
import { FOOTPRINTS as lm_intercontinental_bucharestFootprints } from './intercontinental-bucharest/footprint.js';
import { SPEC as lm_ito_towerSpec, PALETTES as lm_ito_towerPalettes } from './ito-tower/config.js';
import { FOOTPRINTS as lm_ito_towerFootprints } from './ito-tower/footprint.js';
import { SPEC as lm_jerusalem_ymcaSpec, PALETTES as lm_jerusalem_ymcaPalettes } from './jerusalem-ymca/config.js';
import { FOOTPRINTS as lm_jerusalem_ymcaFootprints } from './jerusalem-ymca/footprint.js';
import { SPEC as lm_jpmorgan_chase_tower_dallasSpec, PALETTES as lm_jpmorgan_chase_tower_dallasPalettes } from './jpmorgan-chase-tower-dallas/config.js';
import { FOOTPRINTS as lm_jpmorgan_chase_tower_dallasFootprints } from './jpmorgan-chase-tower-dallas/footprint.js';
import { SPEC as lm_kaknas_towerSpec, PALETTES as lm_kaknas_towerPalettes } from './kaknas-tower/config.js';
import { FOOTPRINTS as lm_kaknas_towerFootprints } from './kaknas-tower/footprint.js';
import { SPEC as lm_kansas_city_city_hallSpec, PALETTES as lm_kansas_city_city_hallPalettes } from './kansas-city-city-hall/config.js';
import { FOOTPRINTS as lm_kansas_city_city_hallFootprints } from './kansas-city-city-hall/footprint.js';
import { SPEC as lm_kauffman_center_kansas_citySpec, PALETTES as lm_kauffman_center_kansas_cityPalettes } from './kauffman-center-kansas-city/config.js';
import { FOOTPRINTS as lm_kauffman_center_kansas_cityFootprints } from './kauffman-center-kansas-city/footprint.js';
import { SPEC as lm_kista_science_towerSpec, PALETTES as lm_kista_science_towerPalettes } from './kista-science-tower/config.js';
import { FOOTPRINTS as lm_kista_science_towerFootprints } from './kista-science-tower/footprint.js';
import { SPEC as lm_koekelberg_basilicaSpec, PALETTES as lm_koekelberg_basilicaPalettes } from './koekelberg-basilica/config.js';
import { FOOTPRINTS as lm_koekelberg_basilicaFootprints } from './koekelberg-basilica/footprint.js';
import { SPEC as lm_la_rosaledaSpec, PALETTES as lm_la_rosaledaPalettes } from './la-rosaleda/config.js';
import { FOOTPRINTS as lm_la_rosaledaFootprints } from './la-rosaleda/footprint.js';
import { SPEC as lm_library_of_birminghamSpec, PALETTES as lm_library_of_birminghamPalettes } from './library-of-birmingham/config.js';
import { FOOTPRINTS as lm_library_of_birminghamFootprints } from './library-of-birmingham/footprint.js';
import { SPEC as lm_liege_guilleminsSpec, PALETTES as lm_liege_guilleminsPalettes } from './liege-guillemins/config.js';
import { FOOTPRINTS as lm_liege_guilleminsFootprints } from './liege-guillemins/footprint.js';
import { SPEC as lm_london_stadiumSpec, PALETTES as lm_london_stadiumPalettes } from './london-stadium/config.js';
import { FOOTPRINTS as lm_london_stadiumFootprints } from './london-stadium/footprint.js';
import { SPEC as lm_lviv_town_hallSpec, PALETTES as lm_lviv_town_hallPalettes } from './lviv-town-hall/config.js';
import { FOOTPRINTS as lm_lviv_town_hallFootprints } from './lviv-town-hall/footprint.js';
import { SPEC as lm_maison_carree_nimesSpec, PALETTES as lm_maison_carree_nimesPalettes } from './maison-carree-nimes/config.js';
import { FOOTPRINTS as lm_maison_carree_nimesFootprints } from './maison-carree-nimes/footprint.js';
import { SPEC as lm_maison_de_la_radioSpec, PALETTES as lm_maison_de_la_radioPalettes } from './maison-de-la-radio/config.js';
import { FOOTPRINTS as lm_maison_de_la_radioFootprints } from './maison-de-la-radio/footprint.js';
import { SPEC as lm_malaga_cathedralSpec, PALETTES as lm_malaga_cathedralPalettes } from './malaga-cathedral/config.js';
import { FOOTPRINTS as lm_malaga_cathedralFootprints } from './malaga-cathedral/footprint.js';
import { SPEC as lm_markham_civic_centreSpec, PALETTES as lm_markham_civic_centrePalettes } from './markham-civic-centre/config.js';
import { FOOTPRINTS as lm_markham_civic_centreFootprints } from './markham-civic-centre/footprint.js';
import { SPEC as lm_mausoleum_carol_parkSpec, PALETTES as lm_mausoleum_carol_parkPalettes } from './mausoleum-carol-park/config.js';
import { FOOTPRINTS as lm_mausoleum_carol_parkFootprints } from './mausoleum-carol-park/footprint.js';
import { SPEC as lm_meyerson_symphony_centerSpec, PALETTES as lm_meyerson_symphony_centerPalettes } from './meyerson-symphony-center/config.js';
import { FOOTPRINTS as lm_meyerson_symphony_centerFootprints } from './meyerson-symphony-center/footprint.js';
import { SPEC as lm_mission_san_juan_capistranoSpec, PALETTES as lm_mission_san_juan_capistranoPalettes } from './mission-san-juan-capistrano/config.js';
import { FOOTPRINTS as lm_mission_san_juan_capistranoFootprints } from './mission-san-juan-capistrano/footprint.js';
import { SPEC as lm_mississauga_civic_centreSpec, PALETTES as lm_mississauga_civic_centrePalettes } from './mississauga-civic-centre/config.js';
import { FOOTPRINTS as lm_mississauga_civic_centreFootprints } from './mississauga-civic-centre/footprint.js';
import { SPEC as lm_mondriaan_towerSpec, PALETTES as lm_mondriaan_towerPalettes } from './mondriaan-tower/config.js';
import { FOOTPRINTS as lm_mondriaan_towerFootprints } from './mondriaan-tower/footprint.js';
import { SPEC as lm_moshe_aviv_towerSpec, PALETTES as lm_moshe_aviv_towerPalettes } from './moshe-aviv-tower/config.js';
import { FOOTPRINTS as lm_moshe_aviv_towerFootprints } from './moshe-aviv-tower/footprint.js';
import { SPEC as lm_moulin_neuf_terrebonneSpec, PALETTES as lm_moulin_neuf_terrebonnePalettes } from './moulin-neuf-terrebonne/config.js';
import { FOOTPRINTS as lm_moulin_neuf_terrebonneFootprints } from './moulin-neuf-terrebonne/footprint.js';
import { SPEC as lm_mt_bank_stadium_baltimoreSpec, PALETTES as lm_mt_bank_stadium_baltimorePalettes } from './mt-bank-stadium-baltimore/config.js';
import { FOOTPRINTS as lm_mt_bank_stadium_baltimoreFootprints } from './mt-bank-stadium-baltimore/footprint.js';
import { SPEC as lm_museo_arte_costarricenseSpec, PALETTES as lm_museo_arte_costarricensePalettes } from './museo-arte-costarricense/config.js';
import { FOOTPRINTS as lm_museo_arte_costarricenseFootprints } from './museo-arte-costarricense/footprint.js';
import { SPEC as lm_namur_saint_aubinSpec, PALETTES as lm_namur_saint_aubinPalettes } from './namur-saint-aubin/config.js';
import { FOOTPRINTS as lm_namur_saint_aubinFootprints } from './namur-saint-aubin/footprint.js';
import { SPEC as lm_national_library_romaniaSpec, PALETTES as lm_national_library_romaniaPalettes } from './national-library-romania/config.js';
import { FOOTPRINTS as lm_national_library_romaniaFootprints } from './national-library-romania/footprint.js';
import { SPEC as lm_national_space_centreSpec, PALETTES as lm_national_space_centrePalettes } from './national-space-centre/config.js';
import { FOOTPRINTS as lm_national_space_centreFootprints } from './national-space-centre/footprint.js';
import { SPEC as lm_national_theatre_bucharestSpec, PALETTES as lm_national_theatre_bucharestPalettes } from './national-theatre-bucharest/config.js';
import { FOOTPRINTS as lm_national_theatre_bucharestFootprints } from './national-theatre-bucharest/footprint.js';
import { SPEC as lm_national_theatre_londonSpec, PALETTES as lm_national_theatre_londonPalettes } from './national-theatre-london/config.js';
import { FOOTPRINTS as lm_national_theatre_londonFootprints } from './national-theatre-london/footprint.js';
import { SPEC as lm_nhow_amsterdam_raiSpec, PALETTES as lm_nhow_amsterdam_raiPalettes } from './nhow-amsterdam-rai/config.js';
import { FOOTPRINTS as lm_nhow_amsterdam_raiFootprints } from './nhow-amsterdam-rai/footprint.js';
import { SPEC as lm_nottingham_council_houseSpec, PALETTES as lm_nottingham_council_housePalettes } from './nottingham-council-house/config.js';
import { FOOTPRINTS as lm_nottingham_council_houseFootprints } from './nottingham-council-house/footprint.js';
import { SPEC as lm_nrg_stadiumSpec, PALETTES as lm_nrg_stadiumPalettes } from './nrg-stadium/config.js';
import { FOOTPRINTS as lm_nrg_stadiumFootprints } from './nrg-stadium/footprint.js';
import { SPEC as lm_ohio_stadiumSpec, PALETTES as lm_ohio_stadiumPalettes } from './ohio-stadium/config.js';
import { FOOTPRINTS as lm_ohio_stadiumFootprints } from './ohio-stadium/footprint.js';
import { SPEC as lm_olympiaturm_munichSpec, PALETTES as lm_olympiaturm_munichPalettes } from './olympiaturm-munich/config.js';
import { FOOTPRINTS as lm_olympiaturm_munichFootprints } from './olympiaturm-munich/footprint.js';
import { SPEC as lm_olympic_stadium_amsterdamSpec, PALETTES as lm_olympic_stadium_amsterdamPalettes } from './olympic-stadium-amsterdam/config.js';
import { FOOTPRINTS as lm_olympic_stadium_amsterdamFootprints } from './olympic-stadium-amsterdam/footprint.js';
import { SPEC as lm_one_canada_squareSpec, PALETTES as lm_one_canada_squarePalettes } from './one-canada-square/config.js';
import { FOOTPRINTS as lm_one_canada_squareFootprints } from './one-canada-square/footprint.js';
import { SPEC as lm_oriole_park_camden_yardsSpec, PALETTES as lm_oriole_park_camden_yardsPalettes } from './oriole-park-camden-yards/config.js';
import { FOOTPRINTS as lm_oriole_park_camden_yardsFootprints } from './oriole-park-camden-yards/footprint.js';
import { SPEC as lm_padrao_descobrimentosSpec, PALETTES as lm_padrao_descobrimentosPalettes } from './padrao-descobrimentos/config.js';
import { FOOTPRINTS as lm_padrao_descobrimentosFootprints } from './padrao-descobrimentos/footprint.js';
import { SPEC as lm_palais_de_l_isle_annecySpec, PALETTES as lm_palais_de_l_isle_annecyPalettes } from './palais-de-l-isle-annecy/config.js';
import { FOOTPRINTS as lm_palais_de_l_isle_annecyFootprints } from './palais-de-l-isle-annecy/footprint.js';
import { SPEC as lm_palais_de_la_porte_doreeSpec, PALETTES as lm_palais_de_la_porte_doreePalettes } from './palais-de-la-porte-doree/config.js';
import { FOOTPRINTS as lm_palais_de_la_porte_doreeFootprints } from './palais-de-la-porte-doree/footprint.js';
import { SPEC as lm_palais_des_congres_parisSpec, PALETTES as lm_palais_des_congres_parisPalettes } from './palais-des-congres-paris/config.js';
import { FOOTPRINTS as lm_palais_des_congres_parisFootprints } from './palais-des-congres-paris/footprint.js';
import { SPEC as lm_palais_des_papes_avignonSpec, PALETTES as lm_palais_des_papes_avignonPalettes } from './palais-des-papes-avignon/config.js';
import { FOOTPRINTS as lm_palais_des_papes_avignonFootprints } from './palais-des-papes-avignon/footprint.js';
import { SPEC as lm_palazzo_civilta_italianaSpec, PALETTES as lm_palazzo_civilta_italianaPalettes } from './palazzo-civilta-italiana/config.js';
import { FOOTPRINTS as lm_palazzo_civilta_italianaFootprints } from './palazzo-civilta-italiana/footprint.js';
import { SPEC as lm_parc_des_princesSpec, PALETTES as lm_parc_des_princesPalettes } from './parc-des-princes/config.js';
import { FOOTPRINTS as lm_parc_des_princesFootprints } from './parc-des-princes/footprint.js';
import { SPEC as lm_parlement_europeen_louise_weissSpec, PALETTES as lm_parlement_europeen_louise_weissPalettes } from './parlement-europeen-louise-weiss/config.js';
import { FOOTPRINTS as lm_parlement_europeen_louise_weissFootprints } from './parlement-europeen-louise-weiss/footprint.js';
import { SPEC as lm_parus_business_centreSpec, PALETTES as lm_parus_business_centrePalettes } from './parus-business-centre/config.js';
import { FOOTPRINTS as lm_parus_business_centreFootprints } from './parus-business-centre/footprint.js';
import { SPEC as lm_perris_depotSpec, PALETTES as lm_perris_depotPalettes } from './perris-depot/config.js';
import { FOOTPRINTS as lm_perris_depotFootprints } from './perris-depot/footprint.js';
import { SPEC as lm_phare_de_verzenaySpec, PALETTES as lm_phare_de_verzenayPalettes } from './phare-de-verzenay/config.js';
import { FOOTPRINTS as lm_phare_de_verzenayFootprints } from './phare-de-verzenay/footprint.js';
import { SPEC as lm_philharmonie_luxembourgSpec, PALETTES as lm_philharmonie_luxembourgPalettes } from './philharmonie-luxembourg/config.js';
import { FOOTPRINTS as lm_philharmonie_luxembourgFootprints } from './philharmonie-luxembourg/footprint.js';
import { SPEC as lm_place_bell_lavalSpec, PALETTES as lm_place_bell_lavalPalettes } from './place-bell-laval/config.js';
import { FOOTPRINTS as lm_place_bell_lavalFootprints } from './place-bell-laval/footprint.js';
import { SPEC as lm_pontsteigerSpec, PALETTES as lm_pontsteigerPalettes } from './pontsteiger/config.js';
import { FOOTPRINTS as lm_pontsteigerFootprints } from './pontsteiger/footprint.js';
import { SPEC as lm_port_coquitlam_city_hallSpec, PALETTES as lm_port_coquitlam_city_hallPalettes } from './port-coquitlam-city-hall/config.js';
import { FOOTPRINTS as lm_port_coquitlam_city_hallFootprints } from './port-coquitlam-city-hall/footprint.js';
import { SPEC as lm_porte_cailhau_bordeauxSpec, PALETTES as lm_porte_cailhau_bordeauxPalettes } from './porte-cailhau-bordeaux/config.js';
import { FOOTPRINTS as lm_porte_cailhau_bordeauxFootprints } from './porte-cailhau-bordeaux/footprint.js';
import { SPEC as lm_porte_de_la_craffeSpec, PALETTES as lm_porte_de_la_craffePalettes } from './porte-de-la-craffe/config.js';
import { FOOTPRINTS as lm_porte_de_la_craffeFootprints } from './porte-de-la-craffe/footprint.js';
import { SPEC as lm_portland_union_stationSpec, PALETTES as lm_portland_union_stationPalettes } from './portland-union-station/config.js';
import { FOOTPRINTS as lm_portland_union_stationFootprints } from './portland-union-station/footprint.js';
import { SPEC as lm_prime_tower_zurichSpec, PALETTES as lm_prime_tower_zurichPalettes } from './prime-tower-zurich/config.js';
import { FOOTPRINTS as lm_prime_tower_zurichFootprints } from './prime-tower-zurich/footprint.js';
import { SPEC as lm_pyramid_cestiusSpec, PALETTES as lm_pyramid_cestiusPalettes } from './pyramid-cestius/config.js';
import { FOOTPRINTS as lm_pyramid_cestiusFootprints } from './pyramid-cestius/footprint.js';
import { SPEC as lm_rai_eliciumSpec, PALETTES as lm_rai_eliciumPalettes } from './rai-elicium/config.js';
import { FOOTPRINTS as lm_rai_eliciumFootprints } from './rai-elicium/footprint.js';
import { SPEC as lm_red_brick_courthouse_rockvilleSpec, PALETTES as lm_red_brick_courthouse_rockvillePalettes } from './red-brick-courthouse-rockville/config.js';
import { FOOTPRINTS as lm_red_brick_courthouse_rockvilleFootprints } from './red-brick-courthouse-rockville/footprint.js';
import { SPEC as lm_rembrandt_towerSpec, PALETTES as lm_rembrandt_towerPalettes } from './rembrandt-tower/config.js';
import { FOOTPRINTS as lm_rembrandt_towerFootprints } from './rembrandt-tower/footprint.js';
import { SPEC as lm_renaissance_tower_dallasSpec, PALETTES as lm_renaissance_tower_dallasPalettes } from './renaissance-tower-dallas/config.js';
import { FOOTPRINTS as lm_renaissance_tower_dallasFootprints } from './renaissance-tower-dallas/footprint.js';
import { SPEC as lm_rhodes_state_office_towerSpec, PALETTES as lm_rhodes_state_office_towerPalettes } from './rhodes-state-office-tower/config.js';
import { FOOTPRINTS as lm_rhodes_state_office_towerFootprints } from './rhodes-state-office-tower/footprint.js';
import { SPEC as lm_riverside_fox_theaterSpec, PALETTES as lm_riverside_fox_theaterPalettes } from './riverside-fox-theater/config.js';
import { FOOTPRINTS as lm_riverside_fox_theaterFootprints } from './riverside-fox-theater/footprint.js';
import { SPEC as lm_sage_gatesheadSpec, PALETTES as lm_sage_gatesheadPalettes } from './sage-gateshead/config.js';
import { FOOTPRINTS as lm_sage_gatesheadFootprints } from './sage-gateshead/footprint.js';
import { SPEC as lm_saint_paul_cathedral_liegeSpec, PALETTES as lm_saint_paul_cathedral_liegePalettes } from './saint-paul-cathedral-liege/config.js';
import { FOOTPRINTS as lm_saint_paul_cathedral_liegeFootprints } from './saint-paul-cathedral-liege/footprint.js';
import { SPEC as lm_san_bernardino_county_courthouseSpec, PALETTES as lm_san_bernardino_county_courthousePalettes } from './san-bernardino-county-courthouse/config.js';
import { FOOTPRINTS as lm_san_bernardino_county_courthouseFootprints } from './san-bernardino-county-courthouse/footprint.js';
import { SPEC as lm_san_giovanni_lateranoSpec, PALETTES as lm_san_giovanni_lateranoPalettes } from './san-giovanni-laterano/config.js';
import { FOOTPRINTS as lm_san_giovanni_lateranoFootprints } from './san-giovanni-laterano/footprint.js';
import { SPEC as lm_san_pedro_claver_cartagenaSpec, PALETTES as lm_san_pedro_claver_cartagenaPalettes } from './san-pedro-claver-cartagena/config.js';
import { FOOTPRINTS as lm_san_pedro_claver_cartagenaFootprints } from './san-pedro-claver-cartagena/footprint.js';
import { SPEC as lm_sanford_stadiumSpec, PALETTES as lm_sanford_stadiumPalettes } from './sanford-stadium/config.js';
import { FOOTPRINTS as lm_sanford_stadiumFootprints } from './sanford-stadium/footprint.js';
import { SPEC as lm_santa_justa_liftSpec, PALETTES as lm_santa_justa_liftPalettes } from './santa-justa-lift/config.js';
import { FOOTPRINTS as lm_santa_justa_liftFootprints } from './santa-justa-lift/footprint.js';
import { SPEC as lm_santa_maria_maggioreSpec, PALETTES as lm_santa_maria_maggiorePalettes } from './santa-maria-maggiore/config.js';
import { FOOTPRINTS as lm_santa_maria_maggioreFootprints } from './santa-maria-maggiore/footprint.js';
import { SPEC as lm_savage_millSpec, PALETTES as lm_savage_millPalettes } from './savage-mill/config.js';
import { FOOTPRINTS as lm_savage_millFootprints } from './savage-mill/footprint.js';
import { SPEC as lm_seven_foot_knoll_lighthouseSpec, PALETTES as lm_seven_foot_knoll_lighthousePalettes } from './seven-foot-knoll-lighthouse/config.js';
import { FOOTPRINTS as lm_seven_foot_knoll_lighthouseFootprints } from './seven-foot-knoll-lighthouse/footprint.js';
import { SPEC as lm_shrine_of_the_bookSpec, PALETTES as lm_shrine_of_the_bookPalettes } from './shrine-of-the-book/config.js';
import { FOOTPRINTS as lm_shrine_of_the_bookFootprints } from './shrine-of-the-book/footprint.js';
import { SPEC as lm_siegestor_munichSpec, PALETTES as lm_siegestor_munichPalettes } from './siegestor-munich/config.js';
import { FOOTPRINTS as lm_siegestor_munichFootprints } from './siegestor-munich/footprint.js';
import { SPEC as lm_skytower_bucharestSpec, PALETTES as lm_skytower_bucharestPalettes } from './skytower-bucharest/config.js';
import { FOOTPRINTS as lm_skytower_bucharestFootprints } from './skytower-bucharest/footprint.js';
import { SPEC as lm_spire_of_dublinSpec, PALETTES as lm_spire_of_dublinPalettes } from './spire-of-dublin/config.js';
import { FOOTPRINTS as lm_spire_of_dublinFootprints } from './spire-of-dublin/footprint.js';
import { SPEC as lm_st_louis_union_stationSpec, PALETTES as lm_st_louis_union_stationPalettes } from './st-louis-union-station/config.js';
import { FOOTPRINTS as lm_st_louis_union_stationFootprints } from './st-louis-union-station/footprint.js';
import { SPEC as lm_st_michaels_church_clujSpec, PALETTES as lm_st_michaels_church_clujPalettes } from './st-michaels-church-cluj/config.js';
import { FOOTPRINTS as lm_st_michaels_church_clujFootprints } from './st-michaels-church-cluj/footprint.js';
import { SPEC as lm_stade_des_alpesSpec, PALETTES as lm_stade_des_alpesPalettes } from './stade-des-alpes/config.js';
import { FOOTPRINTS as lm_stade_des_alpesFootprints } from './stade-des-alpes/footprint.js';
import { SPEC as lm_stade_mayol_toulonSpec, PALETTES as lm_stade_mayol_toulonPalettes } from './stade-mayol-toulon/config.js';
import { FOOTPRINTS as lm_stade_mayol_toulonFootprints } from './stade-mayol-toulon/footprint.js';
import { SPEC as lm_stade_pierre_mauroySpec, PALETTES as lm_stade_pierre_mauroyPalettes } from './stade-pierre-mauroy/config.js';
import { FOOTPRINTS as lm_stade_pierre_mauroyFootprints } from './stade-pierre-mauroy/footprint.js';
import { SPEC as lm_stockholm_city_hallSpec, PALETTES as lm_stockholm_city_hallPalettes } from './stockholm-city-hall/config.js';
import { FOOTPRINTS as lm_stockholm_city_hallFootprints } from './stockholm-city-hall/footprint.js';
import { SPEC as lm_stone_mountain_carillonSpec, PALETTES as lm_stone_mountain_carillonPalettes } from './stone-mountain-carillon/config.js';
import { FOOTPRINTS as lm_stone_mountain_carillonFootprints } from './stone-mountain-carillon/footprint.js';
import { SPEC as lm_strat_tower_las_vegasSpec, PALETTES as lm_strat_tower_las_vegasPalettes } from './strat-tower-las-vegas/config.js';
import { FOOTPRINTS as lm_strat_tower_las_vegasFootprints } from './strat-tower-las-vegas/footprint.js';
import { SPEC as lm_stuttgart_hauptbahnhof_towerSpec, PALETTES as lm_stuttgart_hauptbahnhof_towerPalettes } from './stuttgart-hauptbahnhof-tower/config.js';
import { FOOTPRINTS as lm_stuttgart_hauptbahnhof_towerFootprints } from './stuttgart-hauptbahnhof-tower/footprint.js';
import { SPEC as lm_surrey_city_hallSpec, PALETTES as lm_surrey_city_hallPalettes } from './surrey-city-hall/config.js';
import { FOOTPRINTS as lm_surrey_city_hallFootprints } from './surrey-city-hall/footprint.js';
import { SPEC as lm_tagblatt_turm_stuttgartSpec, PALETTES as lm_tagblatt_turm_stuttgartPalettes } from './tagblatt-turm-stuttgart/config.js';
import { FOOTPRINTS as lm_tagblatt_turm_stuttgartFootprints } from './tagblatt-turm-stuttgart/footprint.js';
import { SPEC as lm_tate_modernSpec, PALETTES as lm_tate_modernPalettes } from './tate-modern/config.js';
import { FOOTPRINTS as lm_tate_modernFootprints } from './tate-modern/footprint.js';
import { SPEC as lm_tbilisi_tv_towerSpec, PALETTES as lm_tbilisi_tv_towerPalettes } from './tbilisi-tv-tower/config.js';
import { FOOTPRINTS as lm_tbilisi_tv_towerFootprints } from './tbilisi-tv-tower/footprint.js';
import { SPEC as lm_temple_saint_martin_montbeliardSpec, PALETTES as lm_temple_saint_martin_montbeliardPalettes } from './temple-saint-martin-montbeliard/config.js';
import { FOOTPRINTS as lm_temple_saint_martin_montbeliardFootprints } from './temple-saint-martin-montbeliard/footprint.js';
import { SPEC as lm_texas_star_ferris_wheelSpec, PALETTES as lm_texas_star_ferris_wheelPalettes } from './texas-star-ferris-wheel/config.js';
import { FOOTPRINTS as lm_texas_star_ferris_wheelFootprints } from './texas-star-ferris-wheel/footprint.js';
import { SPEC as lm_the_o2_londonSpec, PALETTES as lm_the_o2_londonPalettes } from './the-o2-london/config.js';
import { FOOTPRINTS as lm_the_o2_londonFootprints } from './the-o2-london/footprint.js';
import { SPEC as lm_the_rock_amsterdamSpec, PALETTES as lm_the_rock_amsterdamPalettes } from './the-rock-amsterdam/config.js';
import { FOOTPRINTS as lm_the_rock_amsterdamFootprints } from './the-rock-amsterdam/footprint.js';
import { SPEC as lm_toronto_ontario_temple_bramptonSpec, PALETTES as lm_toronto_ontario_temple_bramptonPalettes } from './toronto-ontario-temple-brampton/config.js';
import { FOOTPRINTS as lm_toronto_ontario_temple_bramptonFootprints } from './toronto-ontario-temple-brampton/footprint.js';
import { SPEC as lm_torre_caliSpec, PALETTES as lm_torre_caliPalettes } from './torre-cali/config.js';
import { FOOTPRINTS as lm_torre_caliFootprints } from './torre-cali/footprint.js';
import { SPEC as lm_torre_reloj_cartagenaSpec, PALETTES as lm_torre_reloj_cartagenaPalettes } from './torre-reloj-cartagena/config.js';
import { FOOTPRINTS as lm_torre_reloj_cartagenaFootprints } from './torre-reloj-cartagena/footprint.js';
import { SPEC as lm_torres_paseo_colonSpec, PALETTES as lm_torres_paseo_colonPalettes } from './torres-paseo-colon/config.js';
import { FOOTPRINTS as lm_torres_paseo_colonFootprints } from './torres-paseo-colon/footprint.js';
import { SPEC as lm_torrespanaSpec, PALETTES as lm_torrespanaPalettes } from './torrespana/config.js';
import { FOOTPRINTS as lm_torrespanaFootprints } from './torrespana/footprint.js';
import { SPEC as lm_tour_altoSpec, PALETTES as lm_tour_altoPalettes } from './tour-alto/config.js';
import { FOOTPRINTS as lm_tour_altoFootprints } from './tour-alto/footprint.js';
import { SPEC as lm_tour_bretagne_nantesSpec, PALETTES as lm_tour_bretagne_nantesPalettes } from './tour-bretagne-nantes/config.js';
import { FOOTPRINTS as lm_tour_bretagne_nantesFootprints } from './tour-bretagne-nantes/footprint.js';
import { SPEC as lm_tour_carpe_diemSpec, PALETTES as lm_tour_carpe_diemPalettes } from './tour-carpe-diem/config.js';
import { FOOTPRINTS as lm_tour_carpe_diemFootprints } from './tour-carpe-diem/footprint.js';
import { SPEC as lm_tour_cma_cgmSpec, PALETTES as lm_tour_cma_cgmPalettes } from './tour-cma-cgm/config.js';
import { FOOTPRINTS as lm_tour_cma_cgmFootprints } from './tour-cma-cgm/footprint.js';
import { SPEC as lm_tour_d2Spec, PALETTES as lm_tour_d2Palettes } from './tour-d2/config.js';
import { FOOTPRINTS as lm_tour_d2Footprints } from './tour-d2/footprint.js';
import { SPEC as lm_tour_de_la_miotteSpec, PALETTES as lm_tour_de_la_miottePalettes } from './tour-de-la-miotte/config.js';
import { FOOTPRINTS as lm_tour_de_la_miotteFootprints } from './tour-de-la-miotte/footprint.js';
import { SPEC as lm_tour_de_leurope_mulhouseSpec, PALETTES as lm_tour_de_leurope_mulhousePalettes } from './tour-de-leurope-mulhouse/config.js';
import { FOOTPRINTS as lm_tour_de_leurope_mulhouseFootprints } from './tour-de-leurope-mulhouse/footprint.js';
import { SPEC as lm_tour_de_lilleSpec, PALETTES as lm_tour_de_lillePalettes } from './tour-de-lille/config.js';
import { FOOTPRINTS as lm_tour_de_lilleFootprints } from './tour-de-lille/footprint.js';
import { SPEC as lm_tour_des_archives_rouenSpec, PALETTES as lm_tour_des_archives_rouenPalettes } from './tour-des-archives-rouen/config.js';
import { FOOTPRINTS as lm_tour_des_archives_rouenFootprints } from './tour-des-archives-rouen/footprint.js';
import { SPEC as lm_tour_du_midiSpec, PALETTES as lm_tour_du_midiPalettes } from './tour-du-midi/config.js';
import { FOOTPRINTS as lm_tour_du_midiFootprints } from './tour-du-midi/footprint.js';
import { SPEC as lm_tour_elithis_dijonSpec, PALETTES as lm_tour_elithis_dijonPalettes } from './tour-elithis-dijon/config.js';
import { FOOTPRINTS as lm_tour_elithis_dijonFootprints } from './tour-elithis-dijon/footprint.js';
import { SPEC as lm_tour_firstSpec, PALETTES as lm_tour_firstPalettes } from './tour-first/config.js';
import { FOOTPRINTS as lm_tour_firstFootprints } from './tour-first/footprint.js';
import { SPEC as lm_tour_la_marseillaiseSpec, PALETTES as lm_tour_la_marseillaisePalettes } from './tour-la-marseillaise/config.js';
import { FOOTPRINTS as lm_tour_la_marseillaiseFootprints } from './tour-la-marseillaise/footprint.js';
import { SPEC as lm_tour_lanterne_rochelleSpec, PALETTES as lm_tour_lanterne_rochellePalettes } from './tour-lanterne-rochelle/config.js';
import { FOOTPRINTS as lm_tour_lanterne_rochelleFootprints } from './tour-lanterne-rochelle/footprint.js';
import { SPEC as lm_tour_lu_nantesSpec, PALETTES as lm_tour_lu_nantesPalettes } from './tour-lu-nantes/config.js';
import { FOOTPRINTS as lm_tour_lu_nantesFootprints } from './tour-lu-nantes/footprint.js';
import { SPEC as lm_tour_metallique_fourviereSpec, PALETTES as lm_tour_metallique_fourvierePalettes } from './tour-metallique-fourviere/config.js';
import { FOOTPRINTS as lm_tour_metallique_fourviereFootprints } from './tour-metallique-fourviere/footprint.js';
import { SPEC as lm_tour_oxygeneSpec, PALETTES as lm_tour_oxygenePalettes } from './tour-oxygene/config.js';
import { FOOTPRINTS as lm_tour_oxygeneFootprints } from './tour-oxygene/footprint.js';
import { SPEC as lm_tour_paradis_liegeSpec, PALETTES as lm_tour_paradis_liegePalettes } from './tour-paradis-liege/config.js';
import { FOOTPRINTS as lm_tour_paradis_liegeFootprints } from './tour-paradis-liege/footprint.js';
import { SPEC as lm_tour_perret_grenobleSpec, PALETTES as lm_tour_perret_grenoblePalettes } from './tour-perret-grenoble/config.js';
import { FOOTPRINTS as lm_tour_perret_grenobleFootprints } from './tour-perret-grenoble/footprint.js';
import { SPEC as lm_tour_pey_berlandSpec, PALETTES as lm_tour_pey_berlandPalettes } from './tour-pey-berland/config.js';
import { FOOTPRINTS as lm_tour_pey_berlandFootprints } from './tour-pey-berland/footprint.js';
import { SPEC as lm_tour_royale_toulonSpec, PALETTES as lm_tour_royale_toulonPalettes } from './tour-royale-toulon/config.js';
import { FOOTPRINTS as lm_tour_royale_toulonFootprints } from './tour-royale-toulon/footprint.js';
import { SPEC as lm_tour_saint_aubin_angersSpec, PALETTES as lm_tour_saint_aubin_angersPalettes } from './tour-saint-aubin-angers/config.js';
import { FOOTPRINTS as lm_tour_saint_aubin_angersFootprints } from './tour-saint-aubin-angers/footprint.js';
import { SPEC as lm_tour_saint_gobainSpec, PALETTES as lm_tour_saint_gobainPalettes } from './tour-saint-gobain/config.js';
import { FOOTPRINTS as lm_tour_saint_gobainFootprints } from './tour-saint-gobain/footprint.js';
import { SPEC as lm_tour_saint_nicolas_rochelleSpec, PALETTES as lm_tour_saint_nicolas_rochellePalettes } from './tour-saint-nicolas-rochelle/config.js';
import { FOOTPRINTS as lm_tour_saint_nicolas_rochelleFootprints } from './tour-saint-nicolas-rochelle/footprint.js';
import { SPEC as lm_tour_t1Spec, PALETTES as lm_tour_t1Palettes } from './tour-t1/config.js';
import { FOOTPRINTS as lm_tour_t1Footprints } from './tour-t1/footprint.js';
import { SPEC as lm_tour_total_coupoleSpec, PALETTES as lm_tour_total_coupolePalettes } from './tour-total-coupole/config.js';
import { FOOTPRINTS as lm_tour_total_coupoleFootprints } from './tour-total-coupole/footprint.js';
import { SPEC as lm_tour_trinitySpec, PALETTES as lm_tour_trinityPalettes } from './tour-trinity/config.js';
import { FOOTPRINTS as lm_tour_trinityFootprints } from './tour-trinity/footprint.js';
import { SPEC as lm_tovrea_castleSpec, PALETTES as lm_tovrea_castlePalettes } from './tovrea-castle/config.js';
import { FOOTPRINTS as lm_tovrea_castleFootprints } from './tovrea-castle/footprint.js';
import { SPEC as lm_trethewey_houseSpec, PALETTES as lm_trethewey_housePalettes } from './trethewey-house/config.js';
import { FOOTPRINTS as lm_trethewey_houseFootprints } from './trethewey-house/footprint.js';
import { SPEC as lm_tribunal_de_parisSpec, PALETTES as lm_tribunal_de_parisPalettes } from './tribunal-de-paris/config.js';
import { FOOTPRINTS as lm_tribunal_de_parisFootprints } from './tribunal-de-paris/footprint.js';
import { SPEC as lm_tustin_south_hangarSpec, PALETTES as lm_tustin_south_hangarPalettes } from './tustin-south-hangar/config.js';
import { FOOTPRINTS as lm_tustin_south_hangarFootprints } from './tustin-south-hangar/footprint.js';
import { SPEC as lm_ucr_bell_towerSpec, PALETTES as lm_ucr_bell_towerPalettes } from './ucr-bell-tower/config.js';
import { FOOTPRINTS as lm_ucr_bell_towerFootprints } from './ucr-bell-tower/footprint.js';
import { SPEC as lm_uga_archSpec, PALETTES as lm_uga_archPalettes } from './uga-arch/config.js';
import { FOOTPRINTS as lm_uga_archFootprints } from './uga-arch/footprint.js';
import { SPEC as lm_vinoly_tower_amsterdamSpec, PALETTES as lm_vinoly_tower_amsterdamPalettes } from './vinoly-tower-amsterdam/config.js';
import { FOOTPRINTS as lm_vinoly_tower_amsterdamFootprints } from './vinoly-tower-amsterdam/footprint.js';
import { SPEC as lm_walter_reed_tower_bethesdaSpec, PALETTES as lm_walter_reed_tower_bethesdaPalettes } from './walter-reed-tower-bethesda/config.js';
import { FOOTPRINTS as lm_walter_reed_tower_bethesdaFootprints } from './walter-reed-tower-bethesda/footprint.js';
import { SPEC as lm_walton_historic_courthouseSpec, PALETTES as lm_walton_historic_courthousePalettes } from './walton-historic-courthouse/config.js';
import { FOOTPRINTS as lm_walton_historic_courthouseFootprints } from './walton-historic-courthouse/footprint.js';
import { SPEC as lm_will_rogers_memorial_centerSpec, PALETTES as lm_will_rogers_memorial_centerPalettes } from './will-rogers-memorial-center/config.js';
import { FOOTPRINTS as lm_will_rogers_memorial_centerFootprints } from './will-rogers-memorial-center/footprint.js';
import { SPEC as lm_winspear_opera_houseSpec, PALETTES as lm_winspear_opera_housePalettes } from './winspear-opera-house/config.js';
import { FOOTPRINTS as lm_winspear_opera_houseFootprints } from './winspear-opera-house/footprint.js';
import { SPEC as lm_ziggo_domeSpec, PALETTES as lm_ziggo_domePalettes } from './ziggo-dome/config.js';
import { FOOTPRINTS as lm_ziggo_domeFootprints } from './ziggo-dome/footprint.js';
import { SPEC as lm_ziggurat_west_sacramentoSpec, PALETTES as lm_ziggurat_west_sacramentoPalettes } from './ziggurat-west-sacramento/config.js';
import { FOOTPRINTS as lm_ziggurat_west_sacramentoFootprints } from './ziggurat-west-sacramento/footprint.js';
import { SPEC as lm_aqueduc_de_roquefavourSpec, PALETTES as lm_aqueduc_de_roquefavourPalettes } from './aqueduc-de-roquefavour/config.js';
import { FOOTPRINTS as lm_aqueduc_de_roquefavourFootprints } from './aqueduc-de-roquefavour/footprint.js';
import { SPEC as lm_aqueduc_saint_clement_montpellierSpec, PALETTES as lm_aqueduc_saint_clement_montpellierPalettes } from './aqueduc-saint-clement-montpellier/config.js';
import { FOOTPRINTS as lm_aqueduc_saint_clement_montpellierFootprints } from './aqueduc-saint-clement-montpellier/footprint.js';
import { SPEC as lm_arbre_blanc_montpellierSpec, PALETTES as lm_arbre_blanc_montpellierPalettes } from './arbre-blanc-montpellier/config.js';
import { FOOTPRINTS as lm_arbre_blanc_montpellierFootprints } from './arbre-blanc-montpellier/footprint.js';
import { SPEC as lm_arc_de_triomphe_montpellierSpec, PALETTES as lm_arc_de_triomphe_montpellierPalettes } from './arc-de-triomphe-montpellier/config.js';
import { FOOTPRINTS as lm_arc_de_triomphe_montpellierFootprints } from './arc-de-triomphe-montpellier/footprint.js';
import { SPEC as lm_cathedrale_la_major_marseilleSpec, PALETTES as lm_cathedrale_la_major_marseillePalettes } from './cathedrale-la-major-marseille/config.js';
import { FOOTPRINTS as lm_cathedrale_la_major_marseilleFootprints } from './cathedrale-la-major-marseille/footprint.js';
import { SPEC as lm_chateau_du_haut_koenigsbourgSpec, PALETTES as lm_chateau_du_haut_koenigsbourgPalettes } from './chateau-du-haut-koenigsbourg/config.js';
import { FOOTPRINTS as lm_chateau_du_haut_koenigsbourgFootprints } from './chateau-du-haut-koenigsbourg/footprint.js';
import { SPEC as lm_koifhus_colmarSpec, PALETTES as lm_koifhus_colmarPalettes } from './koifhus-colmar/config.js';
import { FOOTPRINTS as lm_koifhus_colmarFootprints } from './koifhus-colmar/footprint.js';
import { SPEC as lm_maison_pfister_colmarSpec, PALETTES as lm_maison_pfister_colmarPalettes } from './maison-pfister-colmar/config.js';
import { FOOTPRINTS as lm_maison_pfister_colmarFootprints } from './maison-pfister-colmar/footprint.js';
import { SPEC as lm_stade_velodrome_marseilleSpec, PALETTES as lm_stade_velodrome_marseillePalettes } from './stade-velodrome-marseille/config.js';
import { FOOTPRINTS as lm_stade_velodrome_marseilleFootprints } from './stade-velodrome-marseille/footprint.js';
import { SPEC as lm_1250_rene_levesque_montrealSpec, PALETTES as lm_1250_rene_levesque_montrealPalettes } from './1250-rene-levesque-montreal/config.js';
import { FOOTPRINTS as lm_1250_rene_levesque_montrealFootprints } from './1250-rene-levesque-montreal/footprint.js';
import { SPEC as lm_abbaye_de_hautecombeSpec, PALETTES as lm_abbaye_de_hautecombePalettes } from './abbaye-de-hautecombe/config.js';
import { FOOTPRINTS as lm_abbaye_de_hautecombeFootprints } from './abbaye-de-hautecombe/footprint.js';
import { SPEC as lm_abbaye_saint_victor_marseilleSpec, PALETTES as lm_abbaye_saint_victor_marseillePalettes } from './abbaye-saint-victor-marseille/config.js';
import { FOOTPRINTS as lm_abbaye_saint_victor_marseilleFootprints } from './abbaye-saint-victor-marseille/footprint.js';
import { SPEC as lm_aerogare_du_bourgetSpec, PALETTES as lm_aerogare_du_bourgetPalettes } from './aerogare-du-bourget/config.js';
import { FOOTPRINTS as lm_aerogare_du_bourgetFootprints } from './aerogare-du-bourget/footprint.js';
import { SPEC as lm_aeroport_bordeaux_merignacSpec, PALETTES as lm_aeroport_bordeaux_merignacPalettes } from './aeroport-bordeaux-merignac/config.js';
import { FOOTPRINTS as lm_aeroport_bordeaux_merignacFootprints } from './aeroport-bordeaux-merignac/footprint.js';
import { SPEC as lm_aeroport_caen_carpiquetSpec, PALETTES as lm_aeroport_caen_carpiquetPalettes } from './aeroport-caen-carpiquet/config.js';
import { FOOTPRINTS as lm_aeroport_caen_carpiquetFootprints } from './aeroport-caen-carpiquet/footprint.js';
import { SPEC as lm_aeroport_chambery_savoieSpec, PALETTES as lm_aeroport_chambery_savoiePalettes } from './aeroport-chambery-savoie/config.js';
import { FOOTPRINTS as lm_aeroport_chambery_savoieFootprints } from './aeroport-chambery-savoie/footprint.js';
import { SPEC as lm_aeroport_de_perpignanSpec, PALETTES as lm_aeroport_de_perpignanPalettes } from './aeroport-de-perpignan/config.js';
import { FOOTPRINTS as lm_aeroport_de_perpignanFootprints } from './aeroport-de-perpignan/footprint.js';
import { SPEC as lm_aeroport_de_rennesSpec, PALETTES as lm_aeroport_de_rennesPalettes } from './aeroport-de-rennes/config.js';
import { FOOTPRINTS as lm_aeroport_de_rennesFootprints } from './aeroport-de-rennes/footprint.js';
import { SPEC as lm_aeroport_grenoble_alpes_isereSpec, PALETTES as lm_aeroport_grenoble_alpes_iserePalettes } from './aeroport-grenoble-alpes-isere/config.js';
import { FOOTPRINTS as lm_aeroport_grenoble_alpes_isereFootprints } from './aeroport-grenoble-alpes-isere/footprint.js';
import { SPEC as lm_aeroport_lille_lesquinSpec, PALETTES as lm_aeroport_lille_lesquinPalettes } from './aeroport-lille-lesquin/config.js';
import { FOOTPRINTS as lm_aeroport_lille_lesquinFootprints } from './aeroport-lille-lesquin/footprint.js';
import { SPEC as lm_aeroport_lyon_saint_exuperySpec, PALETTES as lm_aeroport_lyon_saint_exuperyPalettes } from './aeroport-lyon-saint-exupery/config.js';
import { FOOTPRINTS as lm_aeroport_lyon_saint_exuperyFootprints } from './aeroport-lyon-saint-exupery/footprint.js';
import { SPEC as lm_aeroport_marseille_provenceSpec, PALETTES as lm_aeroport_marseille_provencePalettes } from './aeroport-marseille-provence/config.js';
import { FOOTPRINTS as lm_aeroport_marseille_provenceFootprints } from './aeroport-marseille-provence/footprint.js';
import { SPEC as lm_aeroport_montpellierSpec, PALETTES as lm_aeroport_montpellierPalettes } from './aeroport-montpellier/config.js';
import { FOOTPRINTS as lm_aeroport_montpellierFootprints } from './aeroport-montpellier/footprint.js';
import { SPEC as lm_aeroport_nantes_atlantiqueSpec, PALETTES as lm_aeroport_nantes_atlantiquePalettes } from './aeroport-nantes-atlantique/config.js';
import { FOOTPRINTS as lm_aeroport_nantes_atlantiqueFootprints } from './aeroport-nantes-atlantique/footprint.js';
import { SPEC as lm_aeroport_nice_cote_d_azurSpec, PALETTES as lm_aeroport_nice_cote_d_azurPalettes } from './aeroport-nice-cote-d-azur/config.js';
import { FOOTPRINTS as lm_aeroport_nice_cote_d_azurFootprints } from './aeroport-nice-cote-d-azur/footprint.js';
import { SPEC as lm_aeroport_pau_pyreneesSpec, PALETTES as lm_aeroport_pau_pyreneesPalettes } from './aeroport-pau-pyrenees/config.js';
import { FOOTPRINTS as lm_aeroport_pau_pyreneesFootprints } from './aeroport-pau-pyrenees/footprint.js';
import { SPEC as lm_aeroport_quebec_jean_lesageSpec, PALETTES as lm_aeroport_quebec_jean_lesagePalettes } from './aeroport-quebec-jean-lesage/config.js';
import { FOOTPRINTS as lm_aeroport_quebec_jean_lesageFootprints } from './aeroport-quebec-jean-lesage/footprint.js';
import { SPEC as lm_aeroport_roland_garros_reunionSpec, PALETTES as lm_aeroport_roland_garros_reunionPalettes } from './aeroport-roland-garros-reunion/config.js';
import { FOOTPRINTS as lm_aeroport_roland_garros_reunionFootprints } from './aeroport-roland-garros-reunion/footprint.js';
import { SPEC as lm_aeroport_strasbourgSpec, PALETTES as lm_aeroport_strasbourgPalettes } from './aeroport-strasbourg/config.js';
import { FOOTPRINTS as lm_aeroport_strasbourgFootprints } from './aeroport-strasbourg/footprint.js';
import { SPEC as lm_aeroport_toulouse_blagnacSpec, PALETTES as lm_aeroport_toulouse_blagnacPalettes } from './aeroport-toulouse-blagnac/config.js';
import { FOOTPRINTS as lm_aeroport_toulouse_blagnacFootprints } from './aeroport-toulouse-blagnac/footprint.js';
import { SPEC as lm_aeroportul_henri_coandaSpec, PALETTES as lm_aeroportul_henri_coandaPalettes } from './aeroportul-henri-coanda/config.js';
import { FOOTPRINTS as lm_aeroportul_henri_coandaFootprints } from './aeroportul-henri-coanda/footprint.js';
import { SPEC as lm_aga_khan_museumSpec, PALETTES as lm_aga_khan_museumPalettes } from './aga-khan-museum/config.js';
import { FOOTPRINTS as lm_aga_khan_museumFootprints } from './aga-khan-museum/footprint.js';
import { SPEC as lm_allianz_rivieraSpec, PALETTES as lm_allianz_rivieraPalettes } from './allianz-riviera/config.js';
import { FOOTPRINTS as lm_allianz_rivieraFootprints } from './allianz-riviera/footprint.js';
import { SPEC as lm_american_cathedral_parisSpec, PALETTES as lm_american_cathedral_parisPalettes } from './american-cathedral-paris/config.js';
import { FOOTPRINTS as lm_american_cathedral_parisFootprints } from './american-cathedral-paris/footprint.js';
import { SPEC as lm_amphitheatre_de_frejusSpec, PALETTES as lm_amphitheatre_de_frejusPalettes } from './amphitheatre-de-frejus/config.js';
import { FOOTPRINTS as lm_amphitheatre_de_frejusFootprints } from './amphitheatre-de-frejus/footprint.js';
import { SPEC as lm_ancien_hotel_de_ville_saint_denisSpec, PALETTES as lm_ancien_hotel_de_ville_saint_denisPalettes } from './ancien-hotel-de-ville-saint-denis/config.js';
import { FOOTPRINTS as lm_ancien_hotel_de_ville_saint_denisFootprints } from './ancien-hotel-de-ville-saint-denis/footprint.js';
import { SPEC as lm_arco_da_rua_augustaSpec, PALETTES as lm_arco_da_rua_augustaPalettes } from './arco-da-rua-augusta/config.js';
import { FOOTPRINTS as lm_arco_da_rua_augustaFootprints } from './arco-da-rua-augusta/footprint.js';
import { SPEC as lm_arenes_d_arlesSpec, PALETTES as lm_arenes_d_arlesPalettes } from './arenes-d-arles/config.js';
import { FOOTPRINTS as lm_arenes_d_arlesFootprints } from './arenes-d-arles/footprint.js';
import { SPEC as lm_ascenseur_strepy_thieuSpec, PALETTES as lm_ascenseur_strepy_thieuPalettes } from './ascenseur-strepy-thieu/config.js';
import { FOOTPRINTS as lm_ascenseur_strepy_thieuFootprints } from './ascenseur-strepy-thieu/footprint.js';
import { SPEC as lm_bank_of_montreal_head_officeSpec, PALETTES as lm_bank_of_montreal_head_officePalettes } from './bank-of-montreal-head-office/config.js';
import { FOOTPRINTS as lm_bank_of_montreal_head_officeFootprints } from './bank-of-montreal-head-office/footprint.js';
import { SPEC as lm_barrage_vauban_strasbourgSpec, PALETTES as lm_barrage_vauban_strasbourgPalettes } from './barrage-vauban-strasbourg/config.js';
import { FOOTPRINTS as lm_barrage_vauban_strasbourgFootprints } from './barrage-vauban-strasbourg/footprint.js';
import { SPEC as lm_barriere_du_troneSpec, PALETTES as lm_barriere_du_tronePalettes } from './barriere-du-trone/config.js';
import { FOOTPRINTS as lm_barriere_du_troneFootprints } from './barriere-du-trone/footprint.js';
import { SPEC as lm_basilique_de_la_dauradeSpec, PALETTES as lm_basilique_de_la_dauradePalettes } from './basilique-de-la-daurade/config.js';
import { FOOTPRINTS as lm_basilique_de_la_dauradeFootprints } from './basilique-de-la-daurade/footprint.js';
import { SPEC as lm_basilique_notre_dame_de_la_victoire_saint_raphaelSpec, PALETTES as lm_basilique_notre_dame_de_la_victoire_saint_raphaelPalettes } from './basilique-notre-dame-de-la-victoire-saint-raphael/config.js';
import { FOOTPRINTS as lm_basilique_notre_dame_de_la_victoire_saint_raphaelFootprints } from './basilique-notre-dame-de-la-victoire-saint-raphael/footprint.js';
import { SPEC as lm_basilique_notre_dame_du_portSpec, PALETTES as lm_basilique_notre_dame_du_portPalettes } from './basilique-notre-dame-du-port/config.js';
import { FOOTPRINTS as lm_basilique_notre_dame_du_portFootprints } from './basilique-notre-dame-du-port/footprint.js';
import { SPEC as lm_basilique_saint_denisSpec, PALETTES as lm_basilique_saint_denisPalettes } from './basilique-saint-denis/config.js';
import { FOOTPRINTS as lm_basilique_saint_denisFootprints } from './basilique-saint-denis/footprint.js';
import { SPEC as lm_basilique_saint_epvre_nancySpec, PALETTES as lm_basilique_saint_epvre_nancyPalettes } from './basilique-saint-epvre-nancy/config.js';
import { FOOTPRINTS as lm_basilique_saint_epvre_nancyFootprints } from './basilique-saint-epvre-nancy/footprint.js';
import { SPEC as lm_basilique_saint_martin_d_ainaySpec, PALETTES as lm_basilique_saint_martin_d_ainayPalettes } from './basilique-saint-martin-d-ainay/config.js';
import { FOOTPRINTS as lm_basilique_saint_martin_d_ainayFootprints } from './basilique-saint-martin-d-ainay/footprint.js';
import { SPEC as lm_basilique_saint_michel_bordeauxSpec, PALETTES as lm_basilique_saint_michel_bordeauxPalettes } from './basilique-saint-michel-bordeaux/config.js';
import { FOOTPRINTS as lm_basilique_saint_michel_bordeauxFootprints } from './basilique-saint-michel-bordeaux/footprint.js';
import { SPEC as lm_basilique_saint_nicolas_de_nantesSpec, PALETTES as lm_basilique_saint_nicolas_de_nantesPalettes } from './basilique-saint-nicolas-de-nantes/config.js';
import { FOOTPRINTS as lm_basilique_saint_nicolas_de_nantesFootprints } from './basilique-saint-nicolas-de-nantes/footprint.js';
import { SPEC as lm_basilique_saint_patrick_montrealSpec, PALETTES as lm_basilique_saint_patrick_montrealPalettes } from './basilique-saint-patrick-montreal/config.js';
import { FOOTPRINTS as lm_basilique_saint_patrick_montrealFootprints } from './basilique-saint-patrick-montreal/footprint.js';
import { SPEC as lm_basilique_sainte_anne_varennesSpec, PALETTES as lm_basilique_sainte_anne_varennesPalettes } from './basilique-sainte-anne-varennes/config.js';
import { FOOTPRINTS as lm_basilique_sainte_anne_varennesFootprints } from './basilique-sainte-anne-varennes/footprint.js';
import { SPEC as lm_basilique_sainte_clotildeSpec, PALETTES as lm_basilique_sainte_clotildePalettes } from './basilique-sainte-clotilde/config.js';
import { FOOTPRINTS as lm_basilique_sainte_clotildeFootprints } from './basilique-sainte-clotilde/footprint.js';
import { SPEC as lm_basilique_sainte_therese_lisieuxSpec, PALETTES as lm_basilique_sainte_therese_lisieuxPalettes } from './basilique-sainte-therese-lisieux/config.js';
import { FOOTPRINTS as lm_basilique_sainte_therese_lisieuxFootprints } from './basilique-sainte-therese-lisieux/footprint.js';
import { SPEC as lm_bastille_grenobleSpec, PALETTES as lm_bastille_grenoblePalettes } from './bastille-grenoble/config.js';
import { FOOTPRINTS as lm_bastille_grenobleFootprints } from './bastille-grenoble/footprint.js';
import { SPEC as lm_beffroi_arrasSpec, PALETTES as lm_beffroi_arrasPalettes } from './beffroi-arras/config.js';
import { FOOTPRINTS as lm_beffroi_arrasFootprints } from './beffroi-arras/footprint.js';
import { SPEC as lm_beffroi_chambre_de_commerce_lilleSpec, PALETTES as lm_beffroi_chambre_de_commerce_lillePalettes } from './beffroi-chambre-de-commerce-lille/config.js';
import { FOOTPRINTS as lm_beffroi_chambre_de_commerce_lilleFootprints } from './beffroi-chambre-de-commerce-lille/footprint.js';
import { SPEC as lm_beffroi_de_bethuneSpec, PALETTES as lm_beffroi_de_bethunePalettes } from './beffroi-de-bethune/config.js';
import { FOOTPRINTS as lm_beffroi_de_bethuneFootprints } from './beffroi-de-bethune/footprint.js';
import { SPEC as lm_beffroi_de_charleroiSpec, PALETTES as lm_beffroi_de_charleroiPalettes } from './beffroi-de-charleroi/config.js';
import { FOOTPRINTS as lm_beffroi_de_charleroiFootprints } from './beffroi-de-charleroi/footprint.js';
import { SPEC as lm_beffroi_de_monsSpec, PALETTES as lm_beffroi_de_monsPalettes } from './beffroi-de-mons/config.js';
import { FOOTPRINTS as lm_beffroi_de_monsFootprints } from './beffroi-de-mons/footprint.js';
import { SPEC as lm_beffroi_douaiSpec, PALETTES as lm_beffroi_douaiPalettes } from './beffroi-douai/config.js';
import { FOOTPRINTS as lm_beffroi_douaiFootprints } from './beffroi-douai/footprint.js';
import { SPEC as lm_berlaymontSpec, PALETTES as lm_berlaymontPalettes } from './berlaymont/config.js';
import { FOOTPRINTS as lm_berlaymontFootprints } from './berlaymont/footprint.js';
import { SPEC as lm_biblioteca_centrala_universitara_bucurestiSpec, PALETTES as lm_biblioteca_centrala_universitara_bucurestiPalettes } from './biblioteca-centrala-universitara-bucuresti/config.js';
import { FOOTPRINTS as lm_biblioteca_centrala_universitara_bucurestiFootprints } from './biblioteca-centrala-universitara-bucuresti/footprint.js';
import { SPEC as lm_billy_bishop_airport_terminalSpec, PALETTES as lm_billy_bishop_airport_terminalPalettes } from './billy-bishop-airport-terminal/config.js';
import { FOOTPRINTS as lm_billy_bishop_airport_terminalFootprints } from './billy-bishop-airport-terminal/footprint.js';
import { SPEC as lm_biserica_kretzulescuSpec, PALETTES as lm_biserica_kretzulescuPalettes } from './biserica-kretzulescu/config.js';
import { FOOTPRINTS as lm_biserica_kretzulescuFootprints } from './biserica-kretzulescu/footprint.js';
import { SPEC as lm_bmo_fieldSpec, PALETTES as lm_bmo_fieldPalettes } from './bmo-field/config.js';
import { FOOTPRINTS as lm_bmo_fieldFootprints } from './bmo-field/footprint.js';
import { SPEC as lm_brussels_airportSpec, PALETTES as lm_brussels_airportPalettes } from './brussels-airport/config.js';
import { FOOTPRINTS as lm_brussels_airportFootprints } from './brussels-airport/footprint.js';
import { SPEC as lm_brussels_south_charleroi_airportSpec, PALETTES as lm_brussels_south_charleroi_airportPalettes } from './brussels-south-charleroi-airport/config.js';
import { FOOTPRINTS as lm_brussels_south_charleroi_airportFootprints } from './brussels-south-charleroi-airport/footprint.js';
import { SPEC as lm_butte_du_lion_waterlooSpec, PALETTES as lm_butte_du_lion_waterlooPalettes } from './butte-du-lion-waterloo/config.js';
import { FOOTPRINTS as lm_butte_du_lion_waterlooFootprints } from './butte-du-lion-waterloo/footprint.js';
import { SPEC as lm_canada_life_building_torontoSpec, PALETTES as lm_canada_life_building_torontoPalettes } from './canada-life-building-toronto/config.js';
import { FOOTPRINTS as lm_canada_life_building_torontoFootprints } from './canada-life-building-toronto/footprint.js';
import { SPEC as lm_carlton_cannesSpec, PALETTES as lm_carlton_cannesPalettes } from './carlton-cannes/config.js';
import { FOOTPRINTS as lm_carlton_cannesFootprints } from './carlton-cannes/footprint.js';
import { SPEC as lm_casino_de_deauvilleSpec, PALETTES as lm_casino_de_deauvillePalettes } from './casino-de-deauville/config.js';
import { FOOTPRINTS as lm_casino_de_deauvilleFootprints } from './casino-de-deauville/footprint.js';
import { SPEC as lm_casino_de_monte_carloSpec, PALETTES as lm_casino_de_monte_carloPalettes } from './casino-de-monte-carlo/config.js';
import { FOOTPRINTS as lm_casino_de_monte_carloFootprints } from './casino-de-monte-carlo/footprint.js';
import { SPEC as lm_casino_grand_cercleSpec, PALETTES as lm_casino_grand_cerclePalettes } from './casino-grand-cercle/config.js';
import { FOOTPRINTS as lm_casino_grand_cercleFootprints } from './casino-grand-cercle/footprint.js';
import { SPEC as lm_castillet_perpignanSpec, PALETTES as lm_castillet_perpignanPalettes } from './castillet-perpignan/config.js';
import { FOOTPRINTS as lm_castillet_perpignanFootprints } from './castillet-perpignan/footprint.js';
import { SPEC as lm_cathedrale_christ_church_montrealSpec, PALETTES as lm_cathedrale_christ_church_montrealPalettes } from './cathedrale-christ-church-montreal/config.js';
import { FOOTPRINTS as lm_cathedrale_christ_church_montrealFootprints } from './cathedrale-christ-church-montreal/footprint.js';
import { SPEC as lm_cathedrale_de_la_resurrection_evrySpec, PALETTES as lm_cathedrale_de_la_resurrection_evryPalettes } from './cathedrale-de-la-resurrection-evry/config.js';
import { FOOTPRINTS as lm_cathedrale_de_la_resurrection_evryFootprints } from './cathedrale-de-la-resurrection-evry/footprint.js';
import { SPEC as lm_cathedrale_de_nantesSpec, PALETTES as lm_cathedrale_de_nantesPalettes } from './cathedrale-de-nantes/config.js';
import { FOOTPRINTS as lm_cathedrale_de_nantesFootprints } from './cathedrale-de-nantes/footprint.js';
import { SPEC as lm_cathedrale_de_toulonSpec, PALETTES as lm_cathedrale_de_toulonPalettes } from './cathedrale-de-toulon/config.js';
import { FOOTPRINTS as lm_cathedrale_de_toulonFootprints } from './cathedrale-de-toulon/footprint.js';
import { SPEC as lm_cathedrale_notre_dame_et_saint_vaast_arrasSpec, PALETTES as lm_cathedrale_notre_dame_et_saint_vaast_arrasPalettes } from './cathedrale-notre-dame-et-saint-vaast-arras/config.js';
import { FOOTPRINTS as lm_cathedrale_notre_dame_et_saint_vaast_arrasFootprints } from './cathedrale-notre-dame-et-saint-vaast-arras/footprint.js';
import { SPEC as lm_cathedrale_notre_dame_grenobleSpec, PALETTES as lm_cathedrale_notre_dame_grenoblePalettes } from './cathedrale-notre-dame-grenoble/config.js';
import { FOOTPRINTS as lm_cathedrale_notre_dame_grenobleFootprints } from './cathedrale-notre-dame-grenoble/footprint.js';
import { SPEC as lm_cathedrale_saint_andre_bordeauxSpec, PALETTES as lm_cathedrale_saint_andre_bordeauxPalettes } from './cathedrale-saint-andre-bordeaux/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_andre_bordeauxFootprints } from './cathedrale-saint-andre-bordeaux/footprint.js';
import { SPEC as lm_cathedrale_saint_etienne_de_meauxSpec, PALETTES as lm_cathedrale_saint_etienne_de_meauxPalettes } from './cathedrale-saint-etienne-de-meaux/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_etienne_de_meauxFootprints } from './cathedrale-saint-etienne-de-meaux/footprint.js';
import { SPEC as lm_cathedrale_saint_etienne_toulouseSpec, PALETTES as lm_cathedrale_saint_etienne_toulousePalettes } from './cathedrale-saint-etienne-toulouse/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_etienne_toulouseFootprints } from './cathedrale-saint-etienne-toulouse/footprint.js';
import { SPEC as lm_cathedrale_saint_francois_de_sales_chamberySpec, PALETTES as lm_cathedrale_saint_francois_de_sales_chamberyPalettes } from './cathedrale-saint-francois-de-sales-chambery/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_francois_de_sales_chamberyFootprints } from './cathedrale-saint-francois-de-sales-chambery/footprint.js';
import { SPEC as lm_cathedrale_saint_hyacintheSpec, PALETTES as lm_cathedrale_saint_hyacinthePalettes } from './cathedrale-saint-hyacinthe/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_hyacintheFootprints } from './cathedrale-saint-hyacinthe/footprint.js';
import { SPEC as lm_cathedrale_saint_jeromeSpec, PALETTES as lm_cathedrale_saint_jeromePalettes } from './cathedrale-saint-jerome/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_jeromeFootprints } from './cathedrale-saint-jerome/footprint.js';
import { SPEC as lm_cathedrale_saint_louis_de_versaillesSpec, PALETTES as lm_cathedrale_saint_louis_de_versaillesPalettes } from './cathedrale-saint-louis-de-versailles/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_louis_de_versaillesFootprints } from './cathedrale-saint-louis-de-versailles/footprint.js';
import { SPEC as lm_cathedrale_saint_maclou_de_pontoiseSpec, PALETTES as lm_cathedrale_saint_maclou_de_pontoisePalettes } from './cathedrale-saint-maclou-de-pontoise/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_maclou_de_pontoiseFootprints } from './cathedrale-saint-maclou-de-pontoise/footprint.js';
import { SPEC as lm_cathedrale_saint_maurice_vienneSpec, PALETTES as lm_cathedrale_saint_maurice_viennePalettes } from './cathedrale-saint-maurice-vienne/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_maurice_vienneFootprints } from './cathedrale-saint-maurice-vienne/footprint.js';
import { SPEC as lm_cathedrale_saint_nicolas_niceSpec, PALETTES as lm_cathedrale_saint_nicolas_nicePalettes } from './cathedrale-saint-nicolas-nice/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_nicolas_niceFootprints } from './cathedrale-saint-nicolas-nice/footprint.js';
import { SPEC as lm_cathedrale_saint_pierre_de_lisieuxSpec, PALETTES as lm_cathedrale_saint_pierre_de_lisieuxPalettes } from './cathedrale-saint-pierre-de-lisieux/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_pierre_de_lisieuxFootprints } from './cathedrale-saint-pierre-de-lisieux/footprint.js';
import { SPEC as lm_cathedrale_saint_pierre_de_rennesSpec, PALETTES as lm_cathedrale_saint_pierre_de_rennesPalettes } from './cathedrale-saint-pierre-de-rennes/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_pierre_de_rennesFootprints } from './cathedrale-saint-pierre-de-rennes/footprint.js';
import { SPEC as lm_cathedrale_saint_pierre_montpellierSpec, PALETTES as lm_cathedrale_saint_pierre_montpellierPalettes } from './cathedrale-saint-pierre-montpellier/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_pierre_montpellierFootprints } from './cathedrale-saint-pierre-montpellier/footprint.js';
import { SPEC as lm_cathedrale_saint_sauveur_aixSpec, PALETTES as lm_cathedrale_saint_sauveur_aixPalettes } from './cathedrale-saint-sauveur-aix/config.js';
import { FOOTPRINTS as lm_cathedrale_saint_sauveur_aixFootprints } from './cathedrale-saint-sauveur-aix/footprint.js';
import { SPEC as lm_cathedrale_saints_michel_et_guduleSpec, PALETTES as lm_cathedrale_saints_michel_et_gudulePalettes } from './cathedrale-saints-michel-et-gudule/config.js';
import { FOOTPRINTS as lm_cathedrale_saints_michel_et_guduleFootprints } from './cathedrale-saints-michel-et-gudule/footprint.js';
import { SPEC as lm_cathedrale_trois_rivieresSpec, PALETTES as lm_cathedrale_trois_rivieresPalettes } from './cathedrale-trois-rivieres/config.js';
import { FOOTPRINTS as lm_cathedrale_trois_rivieresFootprints } from './cathedrale-trois-rivieres/footprint.js';
import { SPEC as lm_cdg_terminal_1Spec, PALETTES as lm_cdg_terminal_1Palettes } from './cdg-terminal-1/config.js';
import { FOOTPRINTS as lm_cdg_terminal_1Footprints } from './cdg-terminal-1/footprint.js';
import { SPEC as lm_cdg_terminal_2Spec, PALETTES as lm_cdg_terminal_2Palettes } from './cdg-terminal-2/config.js';
import { FOOTPRINTS as lm_cdg_terminal_2Footprints } from './cdg-terminal-2/footprint.js';
import { SPEC as lm_centre_videotronSpec, PALETTES as lm_centre_videotronPalettes } from './centre-videotron/config.js';
import { FOOTPRINTS as lm_centre_videotronFootprints } from './centre-videotron/footprint.js';
import { SPEC as lm_chapelle_bon_secours_montrealSpec, PALETTES as lm_chapelle_bon_secours_montrealPalettes } from './chapelle-bon-secours-montreal/config.js';
import { FOOTPRINTS as lm_chapelle_bon_secours_montrealFootprints } from './chapelle-bon-secours-montreal/footprint.js';
import { SPEC as lm_chapelle_de_la_sorbonneSpec, PALETTES as lm_chapelle_de_la_sorbonnePalettes } from './chapelle-de-la-sorbonne/config.js';
import { FOOTPRINTS as lm_chapelle_de_la_sorbonneFootprints } from './chapelle-de-la-sorbonne/footprint.js';
import { SPEC as lm_chateau_borely_marseilleSpec, PALETTES as lm_chateau_borely_marseillePalettes } from './chateau-borely-marseille/config.js';
import { FOOTPRINTS as lm_chateau_borely_marseilleFootprints } from './chateau-borely-marseille/footprint.js';
import { SPEC as lm_chateau_d_annecySpec, PALETTES as lm_chateau_d_annecyPalettes } from './chateau-d-annecy/config.js';
import { FOOTPRINTS as lm_chateau_d_annecyFootprints } from './chateau-d-annecy/footprint.js';
import { SPEC as lm_chateau_d_eau_toulouseSpec, PALETTES as lm_chateau_d_eau_toulousePalettes } from './chateau-d-eau-toulouse/config.js';
import { FOOTPRINTS as lm_chateau_d_eau_toulouseFootprints } from './chateau-d-eau-toulouse/footprint.js';
import { SPEC as lm_chateau_d_ifSpec, PALETTES as lm_chateau_d_ifPalettes } from './chateau-d-if/config.js';
import { FOOTPRINTS as lm_chateau_d_ifFootprints } from './chateau-d-if/footprint.js';
import { SPEC as lm_chateau_de_beaucaireSpec, PALETTES as lm_chateau_de_beaucairePalettes } from './chateau-de-beaucaire/config.js';
import { FOOTPRINTS as lm_chateau_de_beaucaireFootprints } from './chateau-de-beaucaire/footprint.js';
import { SPEC as lm_chateau_de_chantillySpec, PALETTES as lm_chateau_de_chantillyPalettes } from './chateau-de-chantilly/config.js';
import { FOOTPRINTS as lm_chateau_de_chantillyFootprints } from './chateau-de-chantilly/footprint.js';
import { SPEC as lm_chateau_de_fontainebleauSpec, PALETTES as lm_chateau_de_fontainebleauPalettes } from './chateau-de-fontainebleau/config.js';
import { FOOTPRINTS as lm_chateau_de_fontainebleauFootprints } from './chateau-de-fontainebleau/footprint.js';
import { SPEC as lm_chateau_de_maisons_laffitteSpec, PALETTES as lm_chateau_de_maisons_laffittePalettes } from './chateau-de-maisons-laffitte/config.js';
import { FOOTPRINTS as lm_chateau_de_maisons_laffitteFootprints } from './chateau-de-maisons-laffitte/footprint.js';
import { SPEC as lm_chateau_de_pauSpec, PALETTES as lm_chateau_de_pauPalettes } from './chateau-de-pau/config.js';
import { FOOTPRINTS as lm_chateau_de_pauFootprints } from './chateau-de-pau/footprint.js';
import { SPEC as lm_chateau_de_rambouilletSpec, PALETTES as lm_chateau_de_rambouilletPalettes } from './chateau-de-rambouillet/config.js';
import { FOOTPRINTS as lm_chateau_de_rambouilletFootprints } from './chateau-de-rambouillet/footprint.js';
import { SPEC as lm_chateau_de_saint_germain_en_layeSpec, PALETTES as lm_chateau_de_saint_germain_en_layePalettes } from './chateau-de-saint-germain-en-laye/config.js';
import { FOOTPRINTS as lm_chateau_de_saint_germain_en_layeFootprints } from './chateau-de-saint-germain-en-laye/footprint.js';
import { SPEC as lm_chateau_de_sceauxSpec, PALETTES as lm_chateau_de_sceauxPalettes } from './chateau-de-sceaux/config.js';
import { FOOTPRINTS as lm_chateau_de_sceauxFootprints } from './chateau-de-sceaux/footprint.js';
import { SPEC as lm_chateau_de_tarasconSpec, PALETTES as lm_chateau_de_tarasconPalettes } from './chateau-de-tarascon/config.js';
import { FOOTPRINTS as lm_chateau_de_tarasconFootprints } from './chateau-de-tarascon/footprint.js';
import { SPEC as lm_chateau_de_vizilleSpec, PALETTES as lm_chateau_de_vizillePalettes } from './chateau-de-vizille/config.js';
import { FOOTPRINTS as lm_chateau_de_vizilleFootprints } from './chateau-de-vizille/footprint.js';
import { SPEC as lm_chateau_des_ducs_de_bretagneSpec, PALETTES as lm_chateau_des_ducs_de_bretagnePalettes } from './chateau-des-ducs-de-bretagne/config.js';
import { FOOTPRINTS as lm_chateau_des_ducs_de_bretagneFootprints } from './chateau-des-ducs-de-bretagne/footprint.js';
import { SPEC as lm_chateau_des_ducs_de_savoieSpec, PALETTES as lm_chateau_des_ducs_de_savoiePalettes } from './chateau-des-ducs-de-savoie/config.js';
import { FOOTPRINTS as lm_chateau_des_ducs_de_savoieFootprints } from './chateau-des-ducs-de-savoie/footprint.js';
import { SPEC as lm_chateau_montbeliardSpec, PALETTES as lm_chateau_montbeliardPalettes } from './chateau-montbeliard/config.js';
import { FOOTPRINTS as lm_chateau_montbeliardFootprints } from './chateau-montbeliard/footprint.js';
import { SPEC as lm_chateau_vaux_le_vicomteSpec, PALETTES as lm_chateau_vaux_le_vicomtePalettes } from './chateau-vaux-le-vicomte/config.js';
import { FOOTPRINTS as lm_chateau_vaux_le_vicomteFootprints } from './chateau-vaux-le-vicomte/footprint.js';
import { SPEC as lm_cinquantenaire_arcadeSpec, PALETTES as lm_cinquantenaire_arcadePalettes } from './cinquantenaire-arcade/config.js';
import { FOOTPRINTS as lm_cinquantenaire_arcadeFootprints } from './cinquantenaire-arcade/footprint.js';
import { SPEC as lm_cirque_d_hiverSpec, PALETTES as lm_cirque_d_hiverPalettes } from './cirque-d-hiver/config.js';
import { FOOTPRINTS as lm_cirque_d_hiverFootprints } from './cirque-d-hiver/footprint.js';
import { SPEC as lm_citadelle_de_quebecSpec, PALETTES as lm_citadelle_de_quebecPalettes } from './citadelle-de-quebec/config.js';
import { FOOTPRINTS as lm_citadelle_de_quebecFootprints } from './citadelle-de-quebec/footprint.js';
import { SPEC as lm_citadelle_lion_belfortSpec, PALETTES as lm_citadelle_lion_belfortPalettes } from './citadelle-lion-belfort/config.js';
import { FOOTPRINTS as lm_citadelle_lion_belfortFootprints } from './citadelle-lion-belfort/footprint.js';
import { SPEC as lm_cite_des_sciences_geodeSpec, PALETTES as lm_cite_des_sciences_geodePalettes } from './cite-des-sciences-geode/config.js';
import { FOOTPRINTS as lm_cite_des_sciences_geodeFootprints } from './cite-des-sciences-geode/footprint.js';
import { SPEC as lm_cite_radieuse_marseilleSpec, PALETTES as lm_cite_radieuse_marseillePalettes } from './cite-radieuse-marseille/config.js';
import { FOOTPRINTS as lm_cite_radieuse_marseilleFootprints } from './cite-radieuse-marseille/footprint.js';
import { SPEC as lm_cnit_la_defenseSpec, PALETTES as lm_cnit_la_defensePalettes } from './cnit-la-defense/config.js';
import { FOOTPRINTS as lm_cnit_la_defenseFootprints } from './cnit-la-defense/footprint.js';
import { SPEC as lm_coeur_defenseSpec, PALETTES as lm_coeur_defensePalettes } from './coeur-defense/config.js';
import { FOOTPRINTS as lm_coeur_defenseFootprints } from './coeur-defense/footprint.js';
import { SPEC as lm_collegiale_saint_martin_colmarSpec, PALETTES as lm_collegiale_saint_martin_colmarPalettes } from './collegiale-saint-martin-colmar/config.js';
import { FOOTPRINTS as lm_collegiale_saint_martin_colmarFootprints } from './collegiale-saint-martin-colmar/footprint.js';
import { SPEC as lm_collegiale_saint_thiebaut_thannSpec, PALETTES as lm_collegiale_saint_thiebaut_thannPalettes } from './collegiale-saint-thiebaut-thann/config.js';
import { FOOTPRINTS as lm_collegiale_saint_thiebaut_thannFootprints } from './collegiale-saint-thiebaut-thann/footprint.js';
import { SPEC as lm_colonne_vendomeSpec, PALETTES as lm_colonne_vendomePalettes } from './colonne-vendome/config.js';
import { FOOTPRINTS as lm_colonne_vendomeFootprints } from './colonne-vendome/footprint.js';
import { SPEC as lm_commerce_court_northSpec, PALETTES as lm_commerce_court_northPalettes } from './commerce-court-north/config.js';
import { FOOTPRINTS as lm_commerce_court_northFootprints } from './commerce-court-north/footprint.js';
import { SPEC as lm_court_philippe_chatrierSpec, PALETTES as lm_court_philippe_chatrierPalettes } from './court-philippe-chatrier/config.js';
import { FOOTPRINTS as lm_court_philippe_chatrierFootprints } from './court-philippe-chatrier/footprint.js';
import { SPEC as lm_croix_du_mont_royalSpec, PALETTES as lm_croix_du_mont_royalPalettes } from './croix-du-mont-royal/config.js';
import { FOOTPRINTS as lm_croix_du_mont_royalFootprints } from './croix-du-mont-royal/footprint.js';
import { SPEC as lm_ecole_militaire_parisSpec, PALETTES as lm_ecole_militaire_parisPalettes } from './ecole-militaire-paris/config.js';
import { FOOTPRINTS as lm_ecole_militaire_parisFootprints } from './ecole-militaire-paris/footprint.js';
import { SPEC as lm_edifice_aldredSpec, PALETTES as lm_edifice_aldredPalettes } from './edifice-aldred/config.js';
import { FOOTPRINTS as lm_edifice_aldredFootprints } from './edifice-aldred/footprint.js';
import { SPEC as lm_edifice_price_quebecSpec, PALETTES as lm_edifice_price_quebecPalettes } from './edifice-price-quebec/config.js';
import { FOOTPRINTS as lm_edifice_price_quebecFootprints } from './edifice-price-quebec/footprint.js';
import { SPEC as lm_eglise_de_la_trinite_parisSpec, PALETTES as lm_eglise_de_la_trinite_parisPalettes } from './eglise-de-la-trinite-paris/config.js';
import { FOOTPRINTS as lm_eglise_de_la_trinite_parisFootprints } from './eglise-de-la-trinite-paris/footprint.js';
import { SPEC as lm_eglise_du_val_de_graceSpec, PALETTES as lm_eglise_du_val_de_gracePalettes } from './eglise-du-val-de-grace/config.js';
import { FOOTPRINTS as lm_eglise_du_val_de_graceFootprints } from './eglise-du-val-de-grace/footprint.js';
import { SPEC as lm_eglise_saint_etienne_du_montSpec, PALETTES as lm_eglise_saint_etienne_du_montPalettes } from './eglise-saint-etienne-du-mont/config.js';
import { FOOTPRINTS as lm_eglise_saint_etienne_du_montFootprints } from './eglise-saint-etienne-du-mont/footprint.js';
import { SPEC as lm_eglise_saint_eustacheSpec, PALETTES as lm_eglise_saint_eustachePalettes } from './eglise-saint-eustache/config.js';
import { FOOTPRINTS as lm_eglise_saint_eustacheFootprints } from './eglise-saint-eustache/footprint.js';
import { SPEC as lm_eglise_saint_germain_des_presSpec, PALETTES as lm_eglise_saint_germain_des_presPalettes } from './eglise-saint-germain-des-pres/config.js';
import { FOOTPRINTS as lm_eglise_saint_germain_des_presFootprints } from './eglise-saint-germain-des-pres/footprint.js';
import { SPEC as lm_eglise_saint_nizier_lyonSpec, PALETTES as lm_eglise_saint_nizier_lyonPalettes } from './eglise-saint-nizier-lyon/config.js';
import { FOOTPRINTS as lm_eglise_saint_nizier_lyonFootprints } from './eglise-saint-nizier-lyon/footprint.js';
import { SPEC as lm_eglise_saint_paul_strasbourgSpec, PALETTES as lm_eglise_saint_paul_strasbourgPalettes } from './eglise-saint-paul-strasbourg/config.js';
import { FOOTPRINTS as lm_eglise_saint_paul_strasbourgFootprints } from './eglise-saint-paul-strasbourg/footprint.js';
import { SPEC as lm_eglise_saint_sulpiceSpec, PALETTES as lm_eglise_saint_sulpicePalettes } from './eglise-saint-sulpice/config.js';
import { FOOTPRINTS as lm_eglise_saint_sulpiceFootprints } from './eglise-saint-sulpice/footprint.js';
import { SPEC as lm_eglise_saint_vincent_de_paul_parisSpec, PALETTES as lm_eglise_saint_vincent_de_paul_parisPalettes } from './eglise-saint-vincent-de-paul-paris/config.js';
import { FOOTPRINTS as lm_eglise_saint_vincent_de_paul_parisFootprints } from './eglise-saint-vincent-de-paul-paris/footprint.js';
import { SPEC as lm_eglise_sainte_foy_selestatSpec, PALETTES as lm_eglise_sainte_foy_selestatPalettes } from './eglise-sainte-foy-selestat/config.js';
import { FOOTPRINTS as lm_eglise_sainte_foy_selestatFootprints } from './eglise-sainte-foy-selestat/footprint.js';
import { SPEC as lm_estacade_champlainSpec, PALETTES as lm_estacade_champlainPalettes } from './estacade-champlain/config.js';
import { FOOTPRINTS as lm_estacade_champlainFootprints } from './estacade-champlain/footprint.js';
import { SPEC as lm_estacao_do_rossioSpec, PALETTES as lm_estacao_do_rossioPalettes } from './estacao-do-rossio/config.js';
import { FOOTPRINTS as lm_estacao_do_rossioFootprints } from './estacao-do-rossio/footprint.js';
import { SPEC as lm_euroairport_basel_mulhouseSpec, PALETTES as lm_euroairport_basel_mulhousePalettes } from './euroairport-basel-mulhouse/config.js';
import { FOOTPRINTS as lm_euroairport_basel_mulhouseFootprints } from './euroairport-basel-mulhouse/footprint.js';
import { SPEC as lm_fontaine_de_la_rotonde_aixSpec, PALETTES as lm_fontaine_de_la_rotonde_aixPalettes } from './fontaine-de-la-rotonde-aix/config.js';
import { FOOTPRINTS as lm_fontaine_de_la_rotonde_aixFootprints } from './fontaine-de-la-rotonde-aix/footprint.js';
import { SPEC as lm_fontaine_des_elephantsSpec, PALETTES as lm_fontaine_des_elephantsPalettes } from './fontaine-des-elephants/config.js';
import { FOOTPRINTS as lm_fontaine_des_elephantsFootprints } from './fontaine-des-elephants/footprint.js';
import { SPEC as lm_fontaine_saint_michelSpec, PALETTES as lm_fontaine_saint_michelPalettes } from './fontaine-saint-michel/config.js';
import { FOOTPRINTS as lm_fontaine_saint_michelFootprints } from './fontaine-saint-michel/footprint.js';
import { SPEC as lm_fort_carre_antibesSpec, PALETTES as lm_fort_carre_antibesPalettes } from './fort-carre-antibes/config.js';
import { FOOTPRINTS as lm_fort_carre_antibesFootprints } from './fort-carre-antibes/footprint.js';
import { SPEC as lm_fort_saint_andre_villeneuveSpec, PALETTES as lm_fort_saint_andre_villeneuvePalettes } from './fort-saint-andre-villeneuve/config.js';
import { FOOTPRINTS as lm_fort_saint_andre_villeneuveFootprints } from './fort-saint-andre-villeneuve/footprint.js';
import { SPEC as lm_fort_saint_nicolas_marseilleSpec, PALETTES as lm_fort_saint_nicolas_marseillePalettes } from './fort-saint-nicolas-marseille/config.js';
import { FOOTPRINTS as lm_fort_saint_nicolas_marseilleFootprints } from './fort-saint-nicolas-marseille/footprint.js';
import { SPEC as lm_galeries_lafayette_haussmannSpec, PALETTES as lm_galeries_lafayette_haussmannPalettes } from './galeries-lafayette-haussmann/config.js';
import { FOOTPRINTS as lm_galeries_lafayette_haussmannFootprints } from './galeries-lafayette-haussmann/footprint.js';
import { SPEC as lm_gara_de_nord_bucurestiSpec, PALETTES as lm_gara_de_nord_bucurestiPalettes } from './gara-de-nord-bucuresti/config.js';
import { FOOTPRINTS as lm_gara_de_nord_bucurestiFootprints } from './gara-de-nord-bucuresti/footprint.js';
import { SPEC as lm_gare_aix_en_provence_tgvSpec, PALETTES as lm_gare_aix_en_provence_tgvPalettes } from './gare-aix-en-provence-tgv/config.js';
import { FOOTPRINTS as lm_gare_aix_en_provence_tgvFootprints } from './gare-aix-en-provence-tgv/footprint.js';
import { SPEC as lm_gare_avignon_tgvSpec, PALETTES as lm_gare_avignon_tgvPalettes } from './gare-avignon-tgv/config.js';
import { FOOTPRINTS as lm_gare_avignon_tgvFootprints } from './gare-avignon-tgv/footprint.js';
import { SPEC as lm_gare_belfort_montbeliard_tgvSpec, PALETTES as lm_gare_belfort_montbeliard_tgvPalettes } from './gare-belfort-montbeliard-tgv/config.js';
import { FOOTPRINTS as lm_gare_belfort_montbeliard_tgvFootprints } from './gare-belfort-montbeliard-tgv/footprint.js';
import { SPEC as lm_gare_d_aix_les_bainsSpec, PALETTES as lm_gare_d_aix_les_bainsPalettes } from './gare-d-aix-les-bains/config.js';
import { FOOTPRINTS as lm_gare_d_aix_les_bainsFootprints } from './gare-d-aix-les-bains/footprint.js';
import { SPEC as lm_gare_d_annecySpec, PALETTES as lm_gare_d_annecyPalettes } from './gare-d-annecy/config.js';
import { FOOTPRINTS as lm_gare_d_annecyFootprints } from './gare-d-annecy/footprint.js';
import { SPEC as lm_gare_d_arrasSpec, PALETTES as lm_gare_d_arrasPalettes } from './gare-d-arras/config.js';
import { FOOTPRINTS as lm_gare_d_arrasFootprints } from './gare-d-arras/footprint.js';
import { SPEC as lm_gare_d_austerlitzSpec, PALETTES as lm_gare_d_austerlitzPalettes } from './gare-d-austerlitz/config.js';
import { FOOTPRINTS as lm_gare_d_austerlitzFootprints } from './gare-d-austerlitz/footprint.js';
import { SPEC as lm_gare_de_bruxelles_midiSpec, PALETTES as lm_gare_de_bruxelles_midiPalettes } from './gare-de-bruxelles-midi/config.js';
import { FOOTPRINTS as lm_gare_de_bruxelles_midiFootprints } from './gare-de-bruxelles-midi/footprint.js';
import { SPEC as lm_gare_de_caenSpec, PALETTES as lm_gare_de_caenPalettes } from './gare-de-caen/config.js';
import { FOOTPRINTS as lm_gare_de_caenFootprints } from './gare-de-caen/footprint.js';
import { SPEC as lm_gare_de_cannesSpec, PALETTES as lm_gare_de_cannesPalettes } from './gare-de-cannes/config.js';
import { FOOTPRINTS as lm_gare_de_cannesFootprints } from './gare-de-cannes/footprint.js';
import { SPEC as lm_gare_de_chamberySpec, PALETTES as lm_gare_de_chamberyPalettes } from './gare-de-chambery/config.js';
import { FOOTPRINTS as lm_gare_de_chamberyFootprints } from './gare-de-chambery/footprint.js';
import { SPEC as lm_gare_de_charleroi_centralSpec, PALETTES as lm_gare_de_charleroi_centralPalettes } from './gare-de-charleroi-central/config.js';
import { FOOTPRINTS as lm_gare_de_charleroi_centralFootprints } from './gare-de-charleroi-central/footprint.js';
import { SPEC as lm_gare_de_colmarSpec, PALETTES as lm_gare_de_colmarPalettes } from './gare-de-colmar/config.js';
import { FOOTPRINTS as lm_gare_de_colmarFootprints } from './gare-de-colmar/footprint.js';
import { SPEC as lm_gare_de_douaiSpec, PALETTES as lm_gare_de_douaiPalettes } from './gare-de-douai/config.js';
import { FOOTPRINTS as lm_gare_de_douaiFootprints } from './gare-de-douai/footprint.js';
import { SPEC as lm_gare_de_grenobleSpec, PALETTES as lm_gare_de_grenoblePalettes } from './gare-de-grenoble/config.js';
import { FOOTPRINTS as lm_gare_de_grenobleFootprints } from './gare-de-grenoble/footprint.js';
import { SPEC as lm_gare_de_l_estSpec, PALETTES as lm_gare_de_l_estPalettes } from './gare-de-l-est/config.js';
import { FOOTPRINTS as lm_gare_de_l_estFootprints } from './gare-de-l-est/footprint.js';
import { SPEC as lm_gare_de_lensSpec, PALETTES as lm_gare_de_lensPalettes } from './gare-de-lens/config.js';
import { FOOTPRINTS as lm_gare_de_lensFootprints } from './gare-de-lens/footprint.js';
import { SPEC as lm_gare_de_luxembourgSpec, PALETTES as lm_gare_de_luxembourgPalettes } from './gare-de-luxembourg/config.js';
import { FOOTPRINTS as lm_gare_de_luxembourgFootprints } from './gare-de-luxembourg/footprint.js';
import { SPEC as lm_gare_de_lyon_part_dieuSpec, PALETTES as lm_gare_de_lyon_part_dieuPalettes } from './gare-de-lyon-part-dieu/config.js';
import { FOOTPRINTS as lm_gare_de_lyon_part_dieuFootprints } from './gare-de-lyon-part-dieu/footprint.js';
import { SPEC as lm_gare_de_lyon_perracheSpec, PALETTES as lm_gare_de_lyon_perrachePalettes } from './gare-de-lyon-perrache/config.js';
import { FOOTPRINTS as lm_gare_de_lyon_perracheFootprints } from './gare-de-lyon-perrache/footprint.js';
import { SPEC as lm_gare_de_marne_la_vallee_chessySpec, PALETTES as lm_gare_de_marne_la_vallee_chessyPalettes } from './gare-de-marne-la-vallee-chessy/config.js';
import { FOOTPRINTS as lm_gare_de_marne_la_vallee_chessyFootprints } from './gare-de-marne-la-vallee-chessy/footprint.js';
import { SPEC as lm_gare_de_monsSpec, PALETTES as lm_gare_de_monsPalettes } from './gare-de-mons/config.js';
import { FOOTPRINTS as lm_gare_de_monsFootprints } from './gare-de-mons/footprint.js';
import { SPEC as lm_gare_de_mulhouseSpec, PALETTES as lm_gare_de_mulhousePalettes } from './gare-de-mulhouse/config.js';
import { FOOTPRINTS as lm_gare_de_mulhouseFootprints } from './gare-de-mulhouse/footprint.js';
import { SPEC as lm_gare_de_namurSpec, PALETTES as lm_gare_de_namurPalettes } from './gare-de-namur/config.js';
import { FOOTPRINTS as lm_gare_de_namurFootprints } from './gare-de-namur/footprint.js';
import { SPEC as lm_gare_de_nancySpec, PALETTES as lm_gare_de_nancyPalettes } from './gare-de-nancy/config.js';
import { FOOTPRINTS as lm_gare_de_nancyFootprints } from './gare-de-nancy/footprint.js';
import { SPEC as lm_gare_de_nantesSpec, PALETTES as lm_gare_de_nantesPalettes } from './gare-de-nantes/config.js';
import { FOOTPRINTS as lm_gare_de_nantesFootprints } from './gare-de-nantes/footprint.js';
import { SPEC as lm_gare_de_nice_villeSpec, PALETTES as lm_gare_de_nice_villePalettes } from './gare-de-nice-ville/config.js';
import { FOOTPRINTS as lm_gare_de_nice_villeFootprints } from './gare-de-nice-ville/footprint.js';
import { SPEC as lm_gare_de_nimesSpec, PALETTES as lm_gare_de_nimesPalettes } from './gare-de-nimes/config.js';
import { FOOTPRINTS as lm_gare_de_nimesFootprints } from './gare-de-nimes/footprint.js';
import { SPEC as lm_gare_de_pauSpec, PALETTES as lm_gare_de_pauPalettes } from './gare-de-pau/config.js';
import { FOOTPRINTS as lm_gare_de_pauFootprints } from './gare-de-pau/footprint.js';
import { SPEC as lm_gare_de_perpignanSpec, PALETTES as lm_gare_de_perpignanPalettes } from './gare-de-perpignan/config.js';
import { FOOTPRINTS as lm_gare_de_perpignanFootprints } from './gare-de-perpignan/footprint.js';
import { SPEC as lm_gare_de_rennesSpec, PALETTES as lm_gare_de_rennesPalettes } from './gare-de-rennes/config.js';
import { FOOTPRINTS as lm_gare_de_rennesFootprints } from './gare-de-rennes/footprint.js';
import { SPEC as lm_gare_de_roubaixSpec, PALETTES as lm_gare_de_roubaixPalettes } from './gare-de-roubaix/config.js';
import { FOOTPRINTS as lm_gare_de_roubaixFootprints } from './gare-de-roubaix/footprint.js';
import { SPEC as lm_gare_de_saint_etienne_chateaucreuxSpec, PALETTES as lm_gare_de_saint_etienne_chateaucreuxPalettes } from './gare-de-saint-etienne-chateaucreux/config.js';
import { FOOTPRINTS as lm_gare_de_saint_etienne_chateaucreuxFootprints } from './gare-de-saint-etienne-chateaucreux/footprint.js';
import { SPEC as lm_gare_de_strasbourgSpec, PALETTES as lm_gare_de_strasbourgPalettes } from './gare-de-strasbourg/config.js';
import { FOOTPRINTS as lm_gare_de_strasbourgFootprints } from './gare-de-strasbourg/footprint.js';
import { SPEC as lm_gare_de_toulonSpec, PALETTES as lm_gare_de_toulonPalettes } from './gare-de-toulon/config.js';
import { FOOTPRINTS as lm_gare_de_toulonFootprints } from './gare-de-toulon/footprint.js';
import { SPEC as lm_gare_de_tourcoingSpec, PALETTES as lm_gare_de_tourcoingPalettes } from './gare-de-tourcoing/config.js';
import { FOOTPRINTS as lm_gare_de_tourcoingFootprints } from './gare-de-tourcoing/footprint.js';
import { SPEC as lm_gare_de_trouville_deauvilleSpec, PALETTES as lm_gare_de_trouville_deauvillePalettes } from './gare-de-trouville-deauville/config.js';
import { FOOTPRINTS as lm_gare_de_trouville_deauvilleFootprints } from './gare-de-trouville-deauville/footprint.js';
import { SPEC as lm_gare_de_valenciennesSpec, PALETTES as lm_gare_de_valenciennesPalettes } from './gare-de-valenciennes/config.js';
import { FOOTPRINTS as lm_gare_de_valenciennesFootprints } from './gare-de-valenciennes/footprint.js';
import { SPEC as lm_gare_de_versailles_chantiersSpec, PALETTES as lm_gare_de_versailles_chantiersPalettes } from './gare-de-versailles-chantiers/config.js';
import { FOOTPRINTS as lm_gare_de_versailles_chantiersFootprints } from './gare-de-versailles-chantiers/footprint.js';
import { SPEC as lm_gare_de_versailles_chateau_rive_gaucheSpec, PALETTES as lm_gare_de_versailles_chateau_rive_gauchePalettes } from './gare-de-versailles-chateau-rive-gauche/config.js';
import { FOOTPRINTS as lm_gare_de_versailles_chateau_rive_gaucheFootprints } from './gare-de-versailles-chateau-rive-gauche/footprint.js';
import { SPEC as lm_gare_du_nordSpec, PALETTES as lm_gare_du_nordPalettes } from './gare-du-nord/config.js';
import { FOOTPRINTS as lm_gare_du_nordFootprints } from './gare-du-nord/footprint.js';
import { SPEC as lm_gare_jean_talon_montrealSpec, PALETTES as lm_gare_jean_talon_montrealPalettes } from './gare-jean-talon-montreal/config.js';
import { FOOTPRINTS as lm_gare_jean_talon_montrealFootprints } from './gare-jean-talon-montreal/footprint.js';
import { SPEC as lm_gare_lille_europeSpec, PALETTES as lm_gare_lille_europePalettes } from './gare-lille-europe/config.js';
import { FOOTPRINTS as lm_gare_lille_europeFootprints } from './gare-lille-europe/footprint.js';
import { SPEC as lm_gare_lille_flandresSpec, PALETTES as lm_gare_lille_flandresPalettes } from './gare-lille-flandres/config.js';
import { FOOTPRINTS as lm_gare_lille_flandresFootprints } from './gare-lille-flandres/footprint.js';
import { SPEC as lm_gare_lyon_saint_exupery_tgvSpec, PALETTES as lm_gare_lyon_saint_exupery_tgvPalettes } from './gare-lyon-saint-exupery-tgv/config.js';
import { FOOTPRINTS as lm_gare_lyon_saint_exupery_tgvFootprints } from './gare-lyon-saint-exupery-tgv/footprint.js';
import { SPEC as lm_gare_matabiau_toulouseSpec, PALETTES as lm_gare_matabiau_toulousePalettes } from './gare-matabiau-toulouse/config.js';
import { FOOTPRINTS as lm_gare_matabiau_toulouseFootprints } from './gare-matabiau-toulouse/footprint.js';
import { SPEC as lm_gare_montparnasseSpec, PALETTES as lm_gare_montparnassePalettes } from './gare-montparnasse/config.js';
import { FOOTPRINTS as lm_gare_montparnasseFootprints } from './gare-montparnasse/footprint.js';
import { SPEC as lm_gare_montpellier_saint_rochSpec, PALETTES as lm_gare_montpellier_saint_rochPalettes } from './gare-montpellier-saint-roch/config.js';
import { FOOTPRINTS as lm_gare_montpellier_saint_rochFootprints } from './gare-montpellier-saint-roch/footprint.js';
import { SPEC as lm_gare_montpellier_sud_de_franceSpec, PALETTES as lm_gare_montpellier_sud_de_francePalettes } from './gare-montpellier-sud-de-france/config.js';
import { FOOTPRINTS as lm_gare_montpellier_sud_de_franceFootprints } from './gare-montpellier-sud-de-france/footprint.js';
import { SPEC as lm_gare_saint_charles_marseilleSpec, PALETTES as lm_gare_saint_charles_marseillePalettes } from './gare-saint-charles-marseille/config.js';
import { FOOTPRINTS as lm_gare_saint_charles_marseilleFootprints } from './gare-saint-charles-marseille/footprint.js';
import { SPEC as lm_gare_saint_jean_bordeauxSpec, PALETTES as lm_gare_saint_jean_bordeauxPalettes } from './gare-saint-jean-bordeaux/config.js';
import { FOOTPRINTS as lm_gare_saint_jean_bordeauxFootprints } from './gare-saint-jean-bordeaux/footprint.js';
import { SPEC as lm_gare_saint_lazareSpec, PALETTES as lm_gare_saint_lazarePalettes } from './gare-saint-lazare/config.js';
import { FOOTPRINTS as lm_gare_saint_lazareFootprints } from './gare-saint-lazare/footprint.js';
import { SPEC as lm_gare_windsor_montrealSpec, PALETTES as lm_gare_windsor_montrealPalettes } from './gare-windsor-montreal/config.js';
import { FOOTPRINTS as lm_gare_windsor_montrealFootprints } from './gare-windsor-montreal/footprint.js';
import { SPEC as lm_grand_theatre_bordeauxSpec, PALETTES as lm_grand_theatre_bordeauxPalettes } from './grand-theatre-bordeaux/config.js';
import { FOOTPRINTS as lm_grand_theatre_bordeauxFootprints } from './grand-theatre-bordeaux/footprint.js';
import { SPEC as lm_grand_theatre_de_quebecSpec, PALETTES as lm_grand_theatre_de_quebecPalettes } from './grand-theatre-de-quebec/config.js';
import { FOOTPRINTS as lm_grand_theatre_de_quebecFootprints } from './grand-theatre-de-quebec/footprint.js';
import { SPEC as lm_grand_trianonSpec, PALETTES as lm_grand_trianonPalettes } from './grand-trianon/config.js';
import { FOOTPRINTS as lm_grand_trianonFootprints } from './grand-trianon/footprint.js';
import { SPEC as lm_grande_bibliotheque_montrealSpec, PALETTES as lm_grande_bibliotheque_montrealPalettes } from './grande-bibliotheque-montreal/config.js';
import { FOOTPRINTS as lm_grande_bibliotheque_montrealFootprints } from './grande-bibliotheque-montreal/footprint.js';
import { SPEC as lm_grande_galerie_de_l_evolutionSpec, PALETTES as lm_grande_galerie_de_l_evolutionPalettes } from './grande-galerie-de-l-evolution/config.js';
import { FOOTPRINTS as lm_grande_galerie_de_l_evolutionFootprints } from './grande-galerie-de-l-evolution/footprint.js';
import { SPEC as lm_grande_halle_de_la_villetteSpec, PALETTES as lm_grande_halle_de_la_villettePalettes } from './grande-halle-de-la-villette/config.js';
import { FOOTPRINTS as lm_grande_halle_de_la_villetteFootprints } from './grande-halle-de-la-villette/footprint.js';
import { SPEC as lm_grande_mosquee_de_parisSpec, PALETTES as lm_grande_mosquee_de_parisPalettes } from './grande-mosquee-de-paris/config.js';
import { FOOTPRINTS as lm_grande_mosquee_de_parisFootprints } from './grande-mosquee-de-paris/footprint.js';
import { SPEC as lm_grande_pyramide_la_grande_motteSpec, PALETTES as lm_grande_pyramide_la_grande_mottePalettes } from './grande-pyramide-la-grande-motte/config.js';
import { FOOTPRINTS as lm_grande_pyramide_la_grande_motteFootprints } from './grande-pyramide-la-grande-motte/footprint.js';
import { SPEC as lm_groupama_stadiumSpec, PALETTES as lm_groupama_stadiumPalettes } from './groupama-stadium/config.js';
import { FOOTPRINTS as lm_groupama_stadiumFootprints } from './groupama-stadium/footprint.js';
import { SPEC as lm_grue_titan_jauneSpec, PALETTES as lm_grue_titan_jaunePalettes } from './grue-titan-jaune/config.js';
import { FOOTPRINTS as lm_grue_titan_jauneFootprints } from './grue-titan-jaune/footprint.js';
import { SPEC as lm_halle_aux_grains_toulouseSpec, PALETTES as lm_halle_aux_grains_toulousePalettes } from './halle-aux-grains-toulouse/config.js';
import { FOOTPRINTS as lm_halle_aux_grains_toulouseFootprints } from './halle-aux-grains-toulouse/footprint.js';
import { SPEC as lm_halle_olympique_albertvilleSpec, PALETTES as lm_halle_olympique_albertvillePalettes } from './halle-olympique-albertville/config.js';
import { FOOTPRINTS as lm_halle_olympique_albertvilleFootprints } from './halle-olympique-albertville/footprint.js';
import { SPEC as lm_halle_tony_garnierSpec, PALETTES as lm_halle_tony_garnierPalettes } from './halle-tony-garnier/config.js';
import { FOOTPRINTS as lm_halle_tony_garnierFootprints } from './halle-tony-garnier/footprint.js';
import { SPEC as lm_hamilton_go_centreSpec, PALETTES as lm_hamilton_go_centrePalettes } from './hamilton-go-centre/config.js';
import { FOOTPRINTS as lm_hamilton_go_centreFootprints } from './hamilton-go-centre/footprint.js';
import { SPEC as lm_hotel_d_assezatSpec, PALETTES as lm_hotel_d_assezatPalettes } from './hotel-d-assezat/config.js';
import { FOOTPRINTS as lm_hotel_d_assezatFootprints } from './hotel-d-assezat/footprint.js';
import { SPEC as lm_hotel_de_la_marineSpec, PALETTES as lm_hotel_de_la_marinePalettes } from './hotel-de-la-marine/config.js';
import { FOOTPRINTS as lm_hotel_de_la_marineFootprints } from './hotel-de-la-marine/footprint.js';
import { SPEC as lm_hotel_de_region_montpellierSpec, PALETTES as lm_hotel_de_region_montpellierPalettes } from './hotel-de-region-montpellier/config.js';
import { FOOTPRINTS as lm_hotel_de_region_montpellierFootprints } from './hotel-de-region-montpellier/footprint.js';
import { SPEC as lm_hotel_de_ville_de_bruxellesSpec, PALETTES as lm_hotel_de_ville_de_bruxellesPalettes } from './hotel-de-ville-de-bruxelles/config.js';
import { FOOTPRINTS as lm_hotel_de_ville_de_bruxellesFootprints } from './hotel-de-ville-de-bruxelles/footprint.js';
import { SPEC as lm_hotel_de_ville_de_rennesSpec, PALETTES as lm_hotel_de_ville_de_rennesPalettes } from './hotel-de-ville-de-rennes/config.js';
import { FOOTPRINTS as lm_hotel_de_ville_de_rennesFootprints } from './hotel-de-ville-de-rennes/footprint.js';
import { SPEC as lm_hotel_de_ville_lyonSpec, PALETTES as lm_hotel_de_ville_lyonPalettes } from './hotel-de-ville-lyon/config.js';
import { FOOTPRINTS as lm_hotel_de_ville_lyonFootprints } from './hotel-de-ville-lyon/footprint.js';
import { SPEC as lm_hotel_de_ville_marseilleSpec, PALETTES as lm_hotel_de_ville_marseillePalettes } from './hotel-de-ville-marseille/config.js';
import { FOOTPRINTS as lm_hotel_de_ville_marseilleFootprints } from './hotel-de-ville-marseille/footprint.js';
import { SPEC as lm_hotel_de_ville_montpellierSpec, PALETTES as lm_hotel_de_ville_montpellierPalettes } from './hotel-de-ville-montpellier/config.js';
import { FOOTPRINTS as lm_hotel_de_ville_montpellierFootprints } from './hotel-de-ville-montpellier/footprint.js';
import { SPEC as lm_hotel_de_ville_roubaixSpec, PALETTES as lm_hotel_de_ville_roubaixPalettes } from './hotel-de-ville-roubaix/config.js';
import { FOOTPRINTS as lm_hotel_de_ville_roubaixFootprints } from './hotel-de-ville-roubaix/footprint.js';
import { SPEC as lm_hotel_de_ville_saint_etienneSpec, PALETTES as lm_hotel_de_ville_saint_etiennePalettes } from './hotel-de-ville-saint-etienne/config.js';
import { FOOTPRINTS as lm_hotel_de_ville_saint_etienneFootprints } from './hotel-de-ville-saint-etienne/footprint.js';
import { SPEC as lm_hotel_dieu_saint_jacques_toulouseSpec, PALETTES as lm_hotel_dieu_saint_jacques_toulousePalettes } from './hotel-dieu-saint-jacques-toulouse/config.js';
import { FOOTPRINTS as lm_hotel_dieu_saint_jacques_toulouseFootprints } from './hotel-dieu-saint-jacques-toulouse/footprint.js';
import { SPEC as lm_hotel_le_concorde_quebecSpec, PALETTES as lm_hotel_le_concorde_quebecPalettes } from './hotel-le-concorde-quebec/config.js';
import { FOOTPRINTS as lm_hotel_le_concorde_quebecFootprints } from './hotel-le-concorde-quebec/footprint.js';
import { SPEC as lm_hotel_lutetiaSpec, PALETTES as lm_hotel_lutetiaPalettes } from './hotel-lutetia/config.js';
import { FOOTPRINTS as lm_hotel_lutetiaFootprints } from './hotel-lutetia/footprint.js';
import { SPEC as lm_l_tower_torontoSpec, PALETTES as lm_l_tower_torontoPalettes } from './l-tower-toronto/config.js';
import { FOOTPRINTS as lm_l_tower_torontoFootprints } from './l-tower-toronto/footprint.js';
import { SPEC as lm_la_piscine_roubaixSpec, PALETTES as lm_la_piscine_roubaixPalettes } from './la-piscine-roubaix/config.js';
import { FOOTPRINTS as lm_la_piscine_roubaixFootprints } from './la-piscine-roubaix/footprint.js';
import { SPEC as lm_la_samaritaineSpec, PALETTES as lm_la_samaritainePalettes } from './la-samaritaine/config.js';
import { FOOTPRINTS as lm_la_samaritaineFootprints } from './la-samaritaine/footprint.js';
import { SPEC as lm_la_seine_musicaleSpec, PALETTES as lm_la_seine_musicalePalettes } from './la-seine-musicale/config.js';
import { FOOTPRINTS as lm_la_seine_musicaleFootprints } from './la-seine-musicale/footprint.js';
import { SPEC as lm_la_station_ile_des_soeursSpec, PALETTES as lm_la_station_ile_des_soeursPalettes } from './la-station-ile-des-soeurs/config.js';
import { FOOTPRINTS as lm_la_station_ile_des_soeursFootprints } from './la-station-ile-des-soeurs/footprint.js';
import { SPEC as lm_ldlc_arenaSpec, PALETTES as lm_ldlc_arenaPalettes } from './ldlc-arena/config.js';
import { FOOTPRINTS as lm_ldlc_arenaFootprints } from './ldlc-arena/footprint.js';
import { SPEC as lm_le_bon_marcheSpec, PALETTES as lm_le_bon_marchePalettes } from './le-bon-marche/config.js';
import { FOOTPRINTS as lm_le_bon_marcheFootprints } from './le-bon-marche/footprint.js';
import { SPEC as lm_le_silo_marseilleSpec, PALETTES as lm_le_silo_marseillePalettes } from './le-silo-marseille/config.js';
import { FOOTPRINTS as lm_le_silo_marseilleFootprints } from './le-silo-marseille/footprint.js';
import { SPEC as lm_les_champs_libres_rennesSpec, PALETTES as lm_les_champs_libres_rennesPalettes } from './les-champs-libres-rennes/config.js';
import { FOOTPRINTS as lm_les_champs_libres_rennesFootprints } from './les-champs-libres-rennes/footprint.js';
import { SPEC as lm_les_horizons_rennesSpec, PALETTES as lm_les_horizons_rennesPalettes } from './les-horizons-rennes/config.js';
import { FOOTPRINTS as lm_les_horizons_rennesFootprints } from './les-horizons-rennes/footprint.js';
import { SPEC as lm_lisbon_airport_terminal_1Spec, PALETTES as lm_lisbon_airport_terminal_1Palettes } from './lisbon-airport-terminal-1/config.js';
import { FOOTPRINTS as lm_lisbon_airport_terminal_1Footprints } from './lisbon-airport-terminal-1/footprint.js';
import { SPEC as lm_louvre_lensSpec, PALETTES as lm_louvre_lensPalettes } from './louvre-lens/config.js';
import { FOOTPRINTS as lm_louvre_lensFootprints } from './louvre-lens/footprint.js';
import { SPEC as lm_manege_militaire_quebecSpec, PALETTES as lm_manege_militaire_quebecPalettes } from './manege-militaire-quebec/config.js';
import { FOOTPRINTS as lm_manege_militaire_quebecFootprints } from './manege-militaire-quebec/footprint.js';
import { SPEC as lm_matmut_atlantiqueSpec, PALETTES as lm_matmut_atlantiquePalettes } from './matmut-atlantique/config.js';
import { FOOTPRINTS as lm_matmut_atlantiqueFootprints } from './matmut-atlantique/footprint.js';
import { SPEC as lm_mc2_grenobleSpec, PALETTES as lm_mc2_grenoblePalettes } from './mc2-grenoble/config.js';
import { FOOTPRINTS as lm_mc2_grenobleFootprints } from './mc2-grenoble/footprint.js';
import { SPEC as lm_mcgill_arts_buildingSpec, PALETTES as lm_mcgill_arts_buildingPalettes } from './mcgill-arts-building/config.js';
import { FOOTPRINTS as lm_mcgill_arts_buildingFootprints } from './mcgill-arts-building/footprint.js';
import { SPEC as lm_meca_bordeauxSpec, PALETTES as lm_meca_bordeauxPalettes } from './meca-bordeaux/config.js';
import { FOOTPRINTS as lm_meca_bordeauxFootprints } from './meca-bordeaux/footprint.js';
import { SPEC as lm_mediatheque_jose_cabanisSpec, PALETTES as lm_mediatheque_jose_cabanisPalettes } from './mediatheque-jose-cabanis/config.js';
import { FOOTPRINTS as lm_mediatheque_jose_cabanisFootprints } from './mediatheque-jose-cabanis/footprint.js';
import { SPEC as lm_memorial_de_vimySpec, PALETTES as lm_memorial_de_vimyPalettes } from './memorial-de-vimy/config.js';
import { FOOTPRINTS as lm_memorial_de_vimyFootprints } from './memorial-de-vimy/footprint.js';
import { SPEC as lm_mont_sainte_odileSpec, PALETTES as lm_mont_sainte_odilePalettes } from './mont-sainte-odile/config.js';
import { FOOTPRINTS as lm_mont_sainte_odileFootprints } from './mont-sainte-odile/footprint.js';
import { SPEC as lm_montreal_trudeau_airportSpec, PALETTES as lm_montreal_trudeau_airportPalettes } from './montreal-trudeau-airport/config.js';
import { FOOTPRINTS as lm_montreal_trudeau_airportFootprints } from './montreal-trudeau-airport/footprint.js';
import { SPEC as lm_monument_a_la_republique_parisSpec, PALETTES as lm_monument_a_la_republique_parisPalettes } from './monument-a-la-republique-paris/config.js';
import { FOOTPRINTS as lm_monument_a_la_republique_parisFootprints } from './monument-a-la-republique-paris/footprint.js';
import { SPEC as lm_mosteiro_dos_jeronimosSpec, PALETTES as lm_mosteiro_dos_jeronimosPalettes } from './mosteiro-dos-jeronimos/config.js';
import { FOOTPRINTS as lm_mosteiro_dos_jeronimosFootprints } from './mosteiro-dos-jeronimos/footprint.js';
import { SPEC as lm_moulin_rougeSpec, PALETTES as lm_moulin_rougePalettes } from './moulin-rouge/config.js';
import { FOOTPRINTS as lm_moulin_rougeFootprints } from './moulin-rouge/footprint.js';
import { SPEC as lm_musee_de_grenobleSpec, PALETTES as lm_musee_de_grenoblePalettes } from './musee-de-grenoble/config.js';
import { FOOTPRINTS as lm_musee_de_grenobleFootprints } from './musee-de-grenoble/footprint.js';
import { SPEC as lm_musee_de_la_civilisationSpec, PALETTES as lm_musee_de_la_civilisationPalettes } from './musee-de-la-civilisation/config.js';
import { FOOTPRINTS as lm_musee_de_la_civilisationFootprints } from './musee-de-la-civilisation/footprint.js';
import { SPEC as lm_musee_de_la_romanite_nimesSpec, PALETTES as lm_musee_de_la_romanite_nimesPalettes } from './musee-de-la-romanite-nimes/config.js';
import { FOOTPRINTS as lm_musee_de_la_romanite_nimesFootprints } from './musee-de-la-romanite-nimes/footprint.js';
import { SPEC as lm_musee_unterlinden_colmarSpec, PALETTES as lm_musee_unterlinden_colmarPalettes } from './musee-unterlinden-colmar/config.js';
import { FOOTPRINTS as lm_musee_unterlinden_colmarFootprints } from './musee-unterlinden-colmar/footprint.js';
import { SPEC as lm_new_york_life_building_montrealSpec, PALETTES as lm_new_york_life_building_montrealPalettes } from './new-york-life-building-montreal/config.js';
import { FOOTPRINTS as lm_new_york_life_building_montrealFootprints } from './new-york-life-building-montreal/footprint.js';
import { SPEC as lm_notre_dame_de_la_treilleSpec, PALETTES as lm_notre_dame_de_la_treillePalettes } from './notre-dame-de-la-treille/config.js';
import { FOOTPRINTS as lm_notre_dame_de_la_treilleFootprints } from './notre-dame-de-la-treille/footprint.js';
import { SPEC as lm_nouvelle_route_littoral_reunionSpec, PALETTES as lm_nouvelle_route_littoral_reunionPalettes } from './nouvelle-route-littoral-reunion/config.js';
import { FOOTPRINTS as lm_nouvelle_route_littoral_reunionFootprints } from './nouvelle-route-littoral-reunion/footprint.js';
import { ROAD_LAYER as lm_nouvelle_route_littoral_reunionRoad } from './nouvelle-route-littoral-reunion/layer.js';
import { SPEC as lm_observatoire_de_parisSpec, PALETTES as lm_observatoire_de_parisPalettes } from './observatoire-de-paris/config.js';
import { FOOTPRINTS as lm_observatoire_de_parisFootprints } from './observatoire-de-paris/footprint.js';
import { SPEC as lm_opera_comedie_montpellierSpec, PALETTES as lm_opera_comedie_montpellierPalettes } from './opera-comedie-montpellier/config.js';
import { FOOTPRINTS as lm_opera_comedie_montpellierFootprints } from './opera-comedie-montpellier/footprint.js';
import { SPEC as lm_opera_de_lilleSpec, PALETTES as lm_opera_de_lillePalettes } from './opera-de-lille/config.js';
import { FOOTPRINTS as lm_opera_de_lilleFootprints } from './opera-de-lille/footprint.js';
import { SPEC as lm_opera_de_marseilleSpec, PALETTES as lm_opera_de_marseillePalettes } from './opera-de-marseille/config.js';
import { FOOTPRINTS as lm_opera_de_marseilleFootprints } from './opera-de-marseille/footprint.js';
import { SPEC as lm_opera_de_niceSpec, PALETTES as lm_opera_de_nicePalettes } from './opera-de-nice/config.js';
import { FOOTPRINTS as lm_opera_de_niceFootprints } from './opera-de-nice/footprint.js';
import { SPEC as lm_opera_de_rennesSpec, PALETTES as lm_opera_de_rennesPalettes } from './opera-de-rennes/config.js';
import { FOOTPRINTS as lm_opera_de_rennesFootprints } from './opera-de-rennes/footprint.js';
import { SPEC as lm_opera_de_toulonSpec, PALETTES as lm_opera_de_toulonPalettes } from './opera-de-toulon/config.js';
import { FOOTPRINTS as lm_opera_de_toulonFootprints } from './opera-de-toulon/footprint.js';
import { SPEC as lm_orly_terminal_4Spec, PALETTES as lm_orly_terminal_4Palettes } from './orly-terminal-4/config.js';
import { FOOTPRINTS as lm_orly_terminal_4Footprints } from './orly-terminal-4/footprint.js';
import { SPEC as lm_osgoode_hall_torontoSpec, PALETTES as lm_osgoode_hall_torontoPalettes } from './osgoode-hall-toronto/config.js';
import { FOOTPRINTS as lm_osgoode_hall_torontoFootprints } from './osgoode-hall-toronto/footprint.js';
import { SPEC as lm_palais_brongniartSpec, PALETTES as lm_palais_brongniartPalettes } from './palais-brongniart/config.js';
import { FOOTPRINTS as lm_palais_brongniartFootprints } from './palais-brongniart/footprint.js';
import { SPEC as lm_palais_d_ienaSpec, PALETTES as lm_palais_d_ienaPalettes } from './palais-d-iena/config.js';
import { FOOTPRINTS as lm_palais_d_ienaFootprints } from './palais-d-iena/footprint.js';
import { SPEC as lm_palais_de_justice_bruxellesSpec, PALETTES as lm_palais_de_justice_bruxellesPalettes } from './palais-de-justice-bruxelles/config.js';
import { FOOTPRINTS as lm_palais_de_justice_bruxellesFootprints } from './palais-de-justice-bruxelles/footprint.js';
import { SPEC as lm_palais_de_justice_historique_lyonSpec, PALETTES as lm_palais_de_justice_historique_lyonPalettes } from './palais-de-justice-historique-lyon/config.js';
import { FOOTPRINTS as lm_palais_de_justice_historique_lyonFootprints } from './palais-de-justice-historique-lyon/footprint.js';
import { SPEC as lm_palais_de_l_europe_strasbourgSpec, PALETTES as lm_palais_de_l_europe_strasbourgPalettes } from './palais-de-l-europe-strasbourg/config.js';
import { FOOTPRINTS as lm_palais_de_l_europe_strasbourgFootprints } from './palais-de-l-europe-strasbourg/footprint.js';
import { SPEC as lm_palais_de_la_bourse_lyonSpec, PALETTES as lm_palais_de_la_bourse_lyonPalettes } from './palais-de-la-bourse-lyon/config.js';
import { FOOTPRINTS as lm_palais_de_la_bourse_lyonFootprints } from './palais-de-la-bourse-lyon/footprint.js';
import { SPEC as lm_palais_de_la_bourse_marseilleSpec, PALETTES as lm_palais_de_la_bourse_marseillePalettes } from './palais-de-la-bourse-marseille/config.js';
import { FOOTPRINTS as lm_palais_de_la_bourse_marseilleFootprints } from './palais-de-la-bourse-marseille/footprint.js';
import { SPEC as lm_palais_de_la_mediterranee_niceSpec, PALETTES as lm_palais_de_la_mediterranee_nicePalettes } from './palais-de-la-mediterranee-nice/config.js';
import { FOOTPRINTS as lm_palais_de_la_mediterranee_niceFootprints } from './palais-de-la-mediterranee-nice/footprint.js';
import { SPEC as lm_palais_de_tokyoSpec, PALETTES as lm_palais_de_tokyoPalettes } from './palais-de-tokyo/config.js';
import { FOOTPRINTS as lm_palais_de_tokyoFootprints } from './palais-de-tokyo/footprint.js';
import { SPEC as lm_palais_des_beaux_arts_de_lilleSpec, PALETTES as lm_palais_des_beaux_arts_de_lillePalettes } from './palais-des-beaux-arts-de-lille/config.js';
import { FOOTPRINTS as lm_palais_des_beaux_arts_de_lilleFootprints } from './palais-des-beaux-arts-de-lille/footprint.js';
import { SPEC as lm_palais_des_festivals_cannesSpec, PALETTES as lm_palais_des_festivals_cannesPalettes } from './palais-des-festivals-cannes/config.js';
import { FOOTPRINTS as lm_palais_des_festivals_cannesFootprints } from './palais-des-festivals-cannes/footprint.js';
import { SPEC as lm_palais_des_rois_de_majorqueSpec, PALETTES as lm_palais_des_rois_de_majorquePalettes } from './palais-des-rois-de-majorque/config.js';
import { FOOTPRINTS as lm_palais_des_rois_de_majorqueFootprints } from './palais-des-rois-de-majorque/footprint.js';
import { SPEC as lm_palais_des_sports_grenobleSpec, PALETTES as lm_palais_des_sports_grenoblePalettes } from './palais-des-sports-grenoble/config.js';
import { FOOTPRINTS as lm_palais_des_sports_grenobleFootprints } from './palais-des-sports-grenoble/footprint.js';
import { SPEC as lm_palais_du_pharoSpec, PALETTES as lm_palais_du_pharoPalettes } from './palais-du-pharo/config.js';
import { FOOTPRINTS as lm_palais_du_pharoFootprints } from './palais-du-pharo/footprint.js';
import { SPEC as lm_palais_du_rhinSpec, PALETTES as lm_palais_du_rhinPalettes } from './palais-du-rhin/config.js';
import { FOOTPRINTS as lm_palais_du_rhinFootprints } from './palais-du-rhin/footprint.js';
import { SPEC as lm_palais_longchampSpec, PALETTES as lm_palais_longchampPalettes } from './palais-longchamp/config.js';
import { FOOTPRINTS as lm_palais_longchampFootprints } from './palais-longchamp/footprint.js';
import { SPEC as lm_palais_parlement_dauphineSpec, PALETTES as lm_palais_parlement_dauphinePalettes } from './palais-parlement-dauphine/config.js';
import { FOOTPRINTS as lm_palais_parlement_dauphineFootprints } from './palais-parlement-dauphine/footprint.js';
import { SPEC as lm_palais_rohan_bordeauxSpec, PALETTES as lm_palais_rohan_bordeauxPalettes } from './palais-rohan-bordeaux/config.js';
import { FOOTPRINTS as lm_palais_rohan_bordeauxFootprints } from './palais-rohan-bordeaux/footprint.js';
import { SPEC as lm_palais_rohan_strasbourgSpec, PALETTES as lm_palais_rohan_strasbourgPalettes } from './palais-rohan-strasbourg/config.js';
import { FOOTPRINTS as lm_palais_rohan_strasbourgFootprints } from './palais-rohan-strasbourg/footprint.js';
import { SPEC as lm_palais_royalSpec, PALETTES as lm_palais_royalPalettes } from './palais-royal/config.js';
import { FOOTPRINTS as lm_palais_royalFootprints } from './palais-royal/footprint.js';
import { SPEC as lm_palais_royal_de_bruxellesSpec, PALETTES as lm_palais_royal_de_bruxellesPalettes } from './palais-royal-de-bruxelles/config.js';
import { FOOTPRINTS as lm_palais_royal_de_bruxellesFootprints } from './palais-royal-de-bruxelles/footprint.js';
import { SPEC as lm_palais_saint_georges_rennesSpec, PALETTES as lm_palais_saint_georges_rennesPalettes } from './palais-saint-georges-rennes/config.js';
import { FOOTPRINTS as lm_palais_saint_georges_rennesFootprints } from './palais-saint-georges-rennes/footprint.js';
import { SPEC as lm_paris_la_defense_arenaSpec, PALETTES as lm_paris_la_defense_arenaPalettes } from './paris-la-defense-arena/config.js';
import { FOOTPRINTS as lm_paris_la_defense_arenaFootprints } from './paris-la-defense-arena/footprint.js';
import { SPEC as lm_parlement_de_bretagne_rennesSpec, PALETTES as lm_parlement_de_bretagne_rennesPalettes } from './parlement-de-bretagne-rennes/config.js';
import { FOOTPRINTS as lm_parlement_de_bretagne_rennesFootprints } from './parlement-de-bretagne-rennes/footprint.js';
import { SPEC as lm_passerelle_debillySpec, PALETTES as lm_passerelle_debillyPalettes } from './passerelle-debilly/config.js';
import { FOOTPRINTS as lm_passerelle_debillyFootprints } from './passerelle-debilly/footprint.js';
import { SPEC as lm_passerelle_deux_rives_strasbourgSpec, PALETTES as lm_passerelle_deux_rives_strasbourgPalettes } from './passerelle-deux-rives-strasbourg/config.js';
import { FOOTPRINTS as lm_passerelle_deux_rives_strasbourgFootprints } from './passerelle-deux-rives-strasbourg/footprint.js';
import { SPEC as lm_passerelle_palais_de_justice_lyonSpec, PALETTES as lm_passerelle_palais_de_justice_lyonPalettes } from './passerelle-palais-de-justice-lyon/config.js';
import { FOOTPRINTS as lm_passerelle_palais_de_justice_lyonFootprints } from './passerelle-palais-de-justice-lyon/footprint.js';
import { SPEC as lm_passerelle_simone_de_beauvoirSpec, PALETTES as lm_passerelle_simone_de_beauvoirPalettes } from './passerelle-simone-de-beauvoir/config.js';
import { FOOTPRINTS as lm_passerelle_simone_de_beauvoirFootprints } from './passerelle-simone-de-beauvoir/footprint.js';
import { SPEC as lm_philharmonie_de_parisSpec, PALETTES as lm_philharmonie_de_parisPalettes } from './philharmonie-de-paris/config.js';
import { FOOTPRINTS as lm_philharmonie_de_parisFootprints } from './philharmonie-de-paris/footprint.js';
import { SPEC as lm_place_de_la_bourse_bordeauxSpec, PALETTES as lm_place_de_la_bourse_bordeauxPalettes } from './place-de-la-bourse-bordeaux/config.js';
import { FOOTPRINTS as lm_place_de_la_bourse_bordeauxFootprints } from './place-de-la-bourse-bordeaux/footprint.js';
import { SPEC as lm_place_des_arts_montrealSpec, PALETTES as lm_place_des_arts_montrealPalettes } from './place-des-arts-montreal/config.js';
import { FOOTPRINTS as lm_place_des_arts_montrealFootprints } from './place-des-arts-montreal/footprint.js';
import { SPEC as lm_place_des_vosgesSpec, PALETTES as lm_place_des_vosgesPalettes } from './place-des-vosges/config.js';
import { FOOTPRINTS as lm_place_des_vosgesFootprints } from './place-des-vosges/footprint.js';
import { SPEC as lm_place_stanislas_nancySpec, PALETTES as lm_place_stanislas_nancyPalettes } from './place-stanislas-nancy/config.js';
import { FOOTPRINTS as lm_place_stanislas_nancyFootprints } from './place-stanislas-nancy/footprint.js';
import { SPEC as lm_plan_incline_de_ronquieresSpec, PALETTES as lm_plan_incline_de_ronquieresPalettes } from './plan-incline-de-ronquieres/config.js';
import { FOOTPRINTS as lm_plan_incline_de_ronquieresFootprints } from './plan-incline-de-ronquieres/footprint.js';
import { SPEC as lm_pont_au_changeSpec, PALETTES as lm_pont_au_changePalettes } from './pont-au-change/config.js';
import { FOOTPRINTS as lm_pont_au_changeFootprints } from './pont-au-change/footprint.js';
import { ROAD_LAYER as lm_pont_au_changeRoad } from './pont-au-change/layer.js';
import { SPEC as lm_pont_bonaparte_lyonSpec, PALETTES as lm_pont_bonaparte_lyonPalettes } from './pont-bonaparte-lyon/config.js';
import { FOOTPRINTS as lm_pont_bonaparte_lyonFootprints } from './pont-bonaparte-lyon/footprint.js';
import { ROAD_LAYER as lm_pont_bonaparte_lyonRoad } from './pont-bonaparte-lyon/layer.js';
import { SPEC as lm_pont_charles_de_gaulle_montrealSpec, PALETTES as lm_pont_charles_de_gaulle_montrealPalettes } from './pont-charles-de-gaulle-montreal/config.js';
import { FOOTPRINTS as lm_pont_charles_de_gaulle_montrealFootprints } from './pont-charles-de-gaulle-montreal/footprint.js';
import { ROAD_LAYER as lm_pont_charles_de_gaulle_montrealRoad } from './pont-charles-de-gaulle-montreal/layer.js';
import { SPEC as lm_pont_d_austerlitzSpec, PALETTES as lm_pont_d_austerlitzPalettes } from './pont-d-austerlitz/config.js';
import { FOOTPRINTS as lm_pont_d_austerlitzFootprints } from './pont-d-austerlitz/footprint.js';
import { ROAD_LAYER as lm_pont_d_austerlitzRoad } from './pont-d-austerlitz/layer.js';
import { SPEC as lm_pont_de_chevireSpec, PALETTES as lm_pont_de_chevirePalettes } from './pont-de-chevire/config.js';
import { FOOTPRINTS as lm_pont_de_chevireFootprints } from './pont-de-chevire/footprint.js';
import { ROAD_LAYER as lm_pont_de_chevireRoad } from './pont-de-chevire/layer.js';
import { SPEC as lm_pont_de_la_cailleSpec, PALETTES as lm_pont_de_la_caillePalettes } from './pont-de-la-caille/config.js';
import { FOOTPRINTS as lm_pont_de_la_cailleFootprints } from './pont-de-la-caille/footprint.js';
import { SPEC as lm_pont_de_la_concorde_montrealSpec, PALETTES as lm_pont_de_la_concorde_montrealPalettes } from './pont-de-la-concorde-montreal/config.js';
import { FOOTPRINTS as lm_pont_de_la_concorde_montrealFootprints } from './pont-de-la-concorde-montreal/footprint.js';
import { ROAD_LAYER as lm_pont_de_la_concorde_montrealRoad } from './pont-de-la-concorde-montreal/layer.js';
import { SPEC as lm_pont_de_la_guillotiereSpec, PALETTES as lm_pont_de_la_guillotierePalettes } from './pont-de-la-guillotiere/config.js';
import { FOOTPRINTS as lm_pont_de_la_guillotiereFootprints } from './pont-de-la-guillotiere/footprint.js';
import { ROAD_LAYER as lm_pont_de_la_guillotiereRoad } from './pont-de-la-guillotiere/layer.js';
import { SPEC as lm_pont_de_leurope_strasbourgSpec, PALETTES as lm_pont_de_leurope_strasbourgPalettes } from './pont-de-leurope-strasbourg/config.js';
import { FOOTPRINTS as lm_pont_de_leurope_strasbourgFootprints } from './pont-de-leurope-strasbourg/footprint.js';
import { ROAD_LAYER as lm_pont_de_leurope_strasbourgRoad } from './pont-de-leurope-strasbourg/layer.js';
import { SPEC as lm_pont_de_neuillySpec, PALETTES as lm_pont_de_neuillyPalettes } from './pont-de-neuilly/config.js';
import { FOOTPRINTS as lm_pont_de_neuillyFootprints } from './pont-de-neuilly/footprint.js';
import { ROAD_LAYER as lm_pont_de_neuillyRoad } from './pont-de-neuilly/layer.js';
import { SPEC as lm_pont_de_pierre_bordeauxSpec, PALETTES as lm_pont_de_pierre_bordeauxPalettes } from './pont-de-pierre-bordeaux/config.js';
import { FOOTPRINTS as lm_pont_de_pierre_bordeauxFootprints } from './pont-de-pierre-bordeaux/footprint.js';
import { ROAD_LAYER as lm_pont_de_pierre_bordeauxRoad } from './pont-de-pierre-bordeaux/layer.js';
import { SPEC as lm_pont_de_saint_nazaireSpec, PALETTES as lm_pont_de_saint_nazairePalettes } from './pont-de-saint-nazaire/config.js';
import { FOOTPRINTS as lm_pont_de_saint_nazaireFootprints } from './pont-de-saint-nazaire/footprint.js';
import { ROAD_LAYER as lm_pont_de_saint_nazaireRoad } from './pont-de-saint-nazaire/layer.js';
import { SPEC as lm_pont_de_sullySpec, PALETTES as lm_pont_de_sullyPalettes } from './pont-de-sully/config.js';
import { FOOTPRINTS as lm_pont_de_sullyFootprints } from './pont-de-sully/footprint.js';
import { ROAD_LAYER as lm_pont_de_sullyRoad } from './pont-de-sully/layer.js';
import { SPEC as lm_pont_de_tolbiacSpec, PALETTES as lm_pont_de_tolbiacPalettes } from './pont-de-tolbiac/config.js';
import { FOOTPRINTS as lm_pont_de_tolbiacFootprints } from './pont-de-tolbiac/footprint.js';
import { ROAD_LAYER as lm_pont_de_tolbiacRoad } from './pont-de-tolbiac/layer.js';
import { SPEC as lm_pont_des_amours_annecySpec, PALETTES as lm_pont_des_amours_annecyPalettes } from './pont-des-amours-annecy/config.js';
import { FOOTPRINTS as lm_pont_des_amours_annecyFootprints } from './pont-des-amours-annecy/footprint.js';
import { SPEC as lm_pont_des_artsSpec, PALETTES as lm_pont_des_artsPalettes } from './pont-des-arts/config.js';
import { FOOTPRINTS as lm_pont_des_artsFootprints } from './pont-des-arts/footprint.js';
import { SPEC as lm_pont_du_gardSpec, PALETTES as lm_pont_du_gardPalettes } from './pont-du-gard/config.js';
import { FOOTPRINTS as lm_pont_du_gardFootprints } from './pont-du-gard/footprint.js';
import { SPEC as lm_pont_du_gariglianoSpec, PALETTES as lm_pont_du_gariglianoPalettes } from './pont-du-garigliano/config.js';
import { FOOTPRINTS as lm_pont_du_gariglianoFootprints } from './pont-du-garigliano/footprint.js';
import { ROAD_LAYER as lm_pont_du_gariglianoRoad } from './pont-du-garigliano/layer.js';
import { SPEC as lm_pont_francois_mitterrand_bordeauxSpec, PALETTES as lm_pont_francois_mitterrand_bordeauxPalettes } from './pont-francois-mitterrand-bordeaux/config.js';
import { FOOTPRINTS as lm_pont_francois_mitterrand_bordeauxFootprints } from './pont-francois-mitterrand-bordeaux/footprint.js';
import { ROAD_LAYER as lm_pont_francois_mitterrand_bordeauxRoad } from './pont-francois-mitterrand-bordeaux/layer.js';
import { SPEC as lm_pont_gouinSpec, PALETTES as lm_pont_gouinPalettes } from './pont-gouin/config.js';
import { FOOTPRINTS as lm_pont_gouinFootprints } from './pont-gouin/footprint.js';
import { ROAD_LAYER as lm_pont_gouinRoad } from './pont-gouin/layer.js';
import { SPEC as lm_pont_ile_d_orleansSpec, PALETTES as lm_pont_ile_d_orleansPalettes } from './pont-ile-d-orleans/config.js';
import { FOOTPRINTS as lm_pont_ile_d_orleansFootprints } from './pont-ile-d-orleans/footprint.js';
import { ROAD_LAYER as lm_pont_ile_d_orleansRoad } from './pont-ile-d-orleans/layer.js';
import { SPEC as lm_pont_jacques_chaban_delmasSpec, PALETTES as lm_pont_jacques_chaban_delmasPalettes } from './pont-jacques-chaban-delmas/config.js';
import { FOOTPRINTS as lm_pont_jacques_chaban_delmasFootprints } from './pont-jacques-chaban-delmas/footprint.js';
import { ROAD_LAYER as lm_pont_jacques_chaban_delmasRoad } from './pont-jacques-chaban-delmas/layer.js';
import { SPEC as lm_pont_lachapelleSpec, PALETTES as lm_pont_lachapellePalettes } from './pont-lachapelle/config.js';
import { FOOTPRINTS as lm_pont_lachapelleFootprints } from './pont-lachapelle/footprint.js';
import { ROAD_LAYER as lm_pont_lachapelleRoad } from './pont-lachapelle/layer.js';
import { SPEC as lm_pont_lafayette_lyonSpec, PALETTES as lm_pont_lafayette_lyonPalettes } from './pont-lafayette-lyon/config.js';
import { FOOTPRINTS as lm_pont_lafayette_lyonFootprints } from './pont-lafayette-lyon/footprint.js';
import { ROAD_LAYER as lm_pont_lafayette_lyonRoad } from './pont-lafayette-lyon/layer.js';
import { SPEC as lm_pont_marieSpec, PALETTES as lm_pont_mariePalettes } from './pont-marie/config.js';
import { FOOTPRINTS as lm_pont_marieFootprints } from './pont-marie/footprint.js';
import { ROAD_LAYER as lm_pont_marieRoad } from './pont-marie/layer.js';
import { SPEC as lm_pont_mederic_martinSpec, PALETTES as lm_pont_mederic_martinPalettes } from './pont-mederic-martin/config.js';
import { FOOTPRINTS as lm_pont_mederic_martinFootprints } from './pont-mederic-martin/footprint.js';
import { ROAD_LAYER as lm_pont_mederic_martinRoad } from './pont-mederic-martin/layer.js';
import { SPEC as lm_pont_olivier_charbonneauSpec, PALETTES as lm_pont_olivier_charbonneauPalettes } from './pont-olivier-charbonneau/config.js';
import { FOOTPRINTS as lm_pont_olivier_charbonneauFootprints } from './pont-olivier-charbonneau/footprint.js';
import { ROAD_LAYER as lm_pont_olivier_charbonneauRoad } from './pont-olivier-charbonneau/layer.js';
import { SPEC as lm_pont_saint_benezetSpec, PALETTES as lm_pont_saint_benezetPalettes } from './pont-saint-benezet/config.js';
import { FOOTPRINTS as lm_pont_saint_benezetFootprints } from './pont-saint-benezet/footprint.js';
import { SPEC as lm_pont_saint_jean_bordeauxSpec, PALETTES as lm_pont_saint_jean_bordeauxPalettes } from './pont-saint-jean-bordeaux/config.js';
import { FOOTPRINTS as lm_pont_saint_jean_bordeauxFootprints } from './pont-saint-jean-bordeaux/footprint.js';
import { ROAD_LAYER as lm_pont_saint_jean_bordeauxRoad } from './pont-saint-jean-bordeaux/layer.js';
import { SPEC as lm_pont_viauSpec, PALETTES as lm_pont_viauPalettes } from './pont-viau/config.js';
import { FOOTPRINTS as lm_pont_viauFootprints } from './pont-viau/footprint.js';
import { ROAD_LAYER as lm_pont_viauRoad } from './pont-viau/layer.js';
import { SPEC as lm_pont_wilson_lyonSpec, PALETTES as lm_pont_wilson_lyonPalettes } from './pont-wilson-lyon/config.js';
import { FOOTPRINTS as lm_pont_wilson_lyonFootprints } from './pont-wilson-lyon/footprint.js';
import { ROAD_LAYER as lm_pont_wilson_lyonRoad } from './pont-wilson-lyon/layer.js';
import { SPEC as lm_ponts_couverts_strasbourgSpec, PALETTES as lm_ponts_couverts_strasbourgPalettes } from './ponts-couverts-strasbourg/config.js';
import { FOOTPRINTS as lm_ponts_couverts_strasbourgFootprints } from './ponts-couverts-strasbourg/footprint.js';
import { SPEC as lm_porte_d_aix_marseilleSpec, PALETTES as lm_porte_d_aix_marseillePalettes } from './porte-d-aix-marseille/config.js';
import { FOOTPRINTS as lm_porte_d_aix_marseilleFootprints } from './porte-d-aix-marseille/footprint.js';
import { SPEC as lm_porte_d_auguste_nimesSpec, PALETTES as lm_porte_d_auguste_nimesPalettes } from './porte-d-auguste-nimes/config.js';
import { FOOTPRINTS as lm_porte_d_auguste_nimesFootprints } from './porte-d-auguste-nimes/footprint.js';
import { SPEC as lm_porte_de_bourgogne_bordeauxSpec, PALETTES as lm_porte_de_bourgogne_bordeauxPalettes } from './porte-de-bourgogne-bordeaux/config.js';
import { FOOTPRINTS as lm_porte_de_bourgogne_bordeauxFootprints } from './porte-de-bourgogne-bordeaux/footprint.js';
import { SPEC as lm_porte_de_hal_bruxellesSpec, PALETTES as lm_porte_de_hal_bruxellesPalettes } from './porte-de-hal-bruxelles/config.js';
import { FOOTPRINTS as lm_porte_de_hal_bruxellesFootprints } from './porte-de-hal-bruxelles/footprint.js';
import { SPEC as lm_porte_de_paris_lilleSpec, PALETTES as lm_porte_de_paris_lillePalettes } from './porte-de-paris-lille/config.js';
import { FOOTPRINTS as lm_porte_de_paris_lilleFootprints } from './porte-de-paris-lille/footprint.js';
import { SPEC as lm_porte_royale_citadelle_de_lilleSpec, PALETTES as lm_porte_royale_citadelle_de_lillePalettes } from './porte-royale-citadelle-de-lille/config.js';
import { FOOTPRINTS as lm_porte_royale_citadelle_de_lilleFootprints } from './porte-royale-citadelle-de-lille/footprint.js';
import { SPEC as lm_porte_saint_denisSpec, PALETTES as lm_porte_saint_denisPalettes } from './porte-saint-denis/config.js';
import { FOOTPRINTS as lm_porte_saint_denisFootprints } from './porte-saint-denis/footprint.js';
import { SPEC as lm_porte_saint_louis_quebecSpec, PALETTES as lm_porte_saint_louis_quebecPalettes } from './porte-saint-louis-quebec/config.js';
import { FOOTPRINTS as lm_porte_saint_louis_quebecFootprints } from './porte-saint-louis-quebec/footprint.js';
import { SPEC as lm_porte_saint_martinSpec, PALETTES as lm_porte_saint_martinPalettes } from './porte-saint-martin/config.js';
import { FOOTPRINTS as lm_porte_saint_martinFootprints } from './porte-saint-martin/footprint.js';
import { SPEC as lm_portes_mordelaisesSpec, PALETTES as lm_portes_mordelaisesPalettes } from './portes-mordelaises/config.js';
import { FOOTPRINTS as lm_portes_mordelaisesFootprints } from './portes-mordelaises/footprint.js';
import { SPEC as lm_prefecture_de_l_isereSpec, PALETTES as lm_prefecture_de_l_iserePalettes } from './prefecture-de-l-isere/config.js';
import { FOOTPRINTS as lm_prefecture_de_l_isereFootprints } from './prefecture-de-l-isere/footprint.js';
import { SPEC as lm_princes_gatesSpec, PALETTES as lm_princes_gatesPalettes } from './princes-gates/config.js';
import { FOOTPRINTS as lm_princes_gatesFootprints } from './princes-gates/footprint.js';
import { SPEC as lm_printemps_haussmannSpec, PALETTES as lm_printemps_haussmannPalettes } from './printemps-haussmann/config.js';
import { FOOTPRINTS as lm_printemps_haussmannFootprints } from './printemps-haussmann/footprint.js';
import { SPEC as lm_rc_harris_water_treatment_plantSpec, PALETTES as lm_rc_harris_water_treatment_plantPalettes } from './rc-harris-water-treatment-plant/config.js';
import { FOOTPRINTS as lm_rc_harris_water_treatment_plantFootprints } from './rc-harris-water-treatment-plant/footprint.js';
import { SPEC as lm_roazhon_parkSpec, PALETTES as lm_roazhon_parkPalettes } from './roazhon-park/config.js';
import { FOOTPRINTS as lm_roazhon_parkFootprints } from './roazhon-park/footprint.js';
import { SPEC as lm_rotonde_de_la_villetteSpec, PALETTES as lm_rotonde_de_la_villettePalettes } from './rotonde-de-la-villette/config.js';
import { FOOTPRINTS as lm_rotonde_de_la_villetteFootprints } from './rotonde-de-la-villette/footprint.js';
import { SPEC as lm_roy_thomson_hallSpec, PALETTES as lm_roy_thomson_hallPalettes } from './roy-thomson-hall/config.js';
import { FOOTPRINTS as lm_roy_thomson_hallFootprints } from './roy-thomson-hall/footprint.js';
import { SPEC as lm_royal_bank_building_montrealSpec, PALETTES as lm_royal_bank_building_montrealPalettes } from './royal-bank-building-montreal/config.js';
import { FOOTPRINTS as lm_royal_bank_building_montrealFootprints } from './royal-bank-building-montreal/footprint.js';
import { SPEC as lm_silo_no_5_montrealSpec, PALETTES as lm_silo_no_5_montrealPalettes } from './silo-no-5-montreal/config.js';
import { FOOTPRINTS as lm_silo_no_5_montrealFootprints } from './silo-no-5-montreal/footprint.js';
import { SPEC as lm_st_james_cathedral_torontoSpec, PALETTES as lm_st_james_cathedral_torontoPalettes } from './st-james-cathedral-toronto/config.js';
import { FOOTPRINTS as lm_st_james_cathedral_torontoFootprints } from './st-james-cathedral-toronto/footprint.js';
import { SPEC as lm_st_michaels_cathedral_torontoSpec, PALETTES as lm_st_michaels_cathedral_torontoPalettes } from './st-michaels-cathedral-toronto/config.js';
import { FOOTPRINTS as lm_st_michaels_cathedral_torontoFootprints } from './st-michaels-cathedral-toronto/footprint.js';
import { SPEC as lm_stade_bollaert_delelisSpec, PALETTES as lm_stade_bollaert_delelisPalettes } from './stade-bollaert-delelis/config.js';
import { FOOTPRINTS as lm_stade_bollaert_delelisFootprints } from './stade-bollaert-delelis/footprint.js';
import { SPEC as lm_stade_de_la_beaujoireSpec, PALETTES as lm_stade_de_la_beaujoirePalettes } from './stade-de-la-beaujoire/config.js';
import { FOOTPRINTS as lm_stade_de_la_beaujoireFootprints } from './stade-de-la-beaujoire/footprint.js';
import { SPEC as lm_stade_de_la_meinauSpec, PALETTES as lm_stade_de_la_meinauPalettes } from './stade-de-la-meinau/config.js';
import { FOOTPRINTS as lm_stade_de_la_meinauFootprints } from './stade-de-la-meinau/footprint.js';
import { SPEC as lm_stade_ernest_wallonSpec, PALETTES as lm_stade_ernest_wallonPalettes } from './stade-ernest-wallon/config.js';
import { FOOTPRINTS as lm_stade_ernest_wallonFootprints } from './stade-ernest-wallon/footprint.js';
import { SPEC as lm_stade_geoffroy_guichardSpec, PALETTES as lm_stade_geoffroy_guichardPalettes } from './stade-geoffroy-guichard/config.js';
import { FOOTPRINTS as lm_stade_geoffroy_guichardFootprints } from './stade-geoffroy-guichard/footprint.js';
import { SPEC as lm_stade_marcel_michelinSpec, PALETTES as lm_stade_marcel_michelinPalettes } from './stade-marcel-michelin/config.js';
import { FOOTPRINTS as lm_stade_marcel_michelinFootprints } from './stade-marcel-michelin/footprint.js';
import { SPEC as lm_stade_michel_d_ornanoSpec, PALETTES as lm_stade_michel_d_ornanoPalettes } from './stade-michel-d-ornano/config.js';
import { FOOTPRINTS as lm_stade_michel_d_ornanoFootprints } from './stade-michel-d-ornano/footprint.js';
import { SPEC as lm_stade_percival_molson_montrealSpec, PALETTES as lm_stade_percival_molson_montrealPalettes } from './stade-percival-molson-montreal/config.js';
import { FOOTPRINTS as lm_stade_percival_molson_montrealFootprints } from './stade-percival-molson-montreal/footprint.js';
import { SPEC as lm_stade_saputo_montrealSpec, PALETTES as lm_stade_saputo_montrealPalettes } from './stade-saputo-montreal/config.js';
import { FOOTPRINTS as lm_stade_saputo_montrealFootprints } from './stade-saputo-montreal/footprint.js';
import { SPEC as lm_stadium_de_toulouseSpec, PALETTES as lm_stadium_de_toulousePalettes } from './stadium-de-toulouse/config.js';
import { FOOTPRINTS as lm_stadium_de_toulouseFootprints } from './stadium-de-toulouse/footprint.js';
import { SPEC as lm_station_brossard_remSpec, PALETTES as lm_station_brossard_remPalettes } from './station-brossard-rem/config.js';
import { FOOTPRINTS as lm_station_brossard_remFootprints } from './station-brossard-rem/footprint.js';
import { SPEC as lm_sun_life_building_montrealSpec, PALETTES as lm_sun_life_building_montrealPalettes } from './sun-life-building-montreal/config.js';
import { FOOTPRINTS as lm_sun_life_building_montrealFootprints } from './sun-life-building-montreal/footprint.js';
import { SPEC as lm_temple_auguste_et_livie_vienneSpec, PALETTES as lm_temple_auguste_et_livie_viennePalettes } from './temple-auguste-et-livie-vienne/config.js';
import { FOOTPRINTS as lm_temple_auguste_et_livie_vienneFootprints } from './temple-auguste-et-livie-vienne/footprint.js';
import { SPEC as lm_temple_saint_etienne_mulhouseSpec, PALETTES as lm_temple_saint_etienne_mulhousePalettes } from './temple-saint-etienne-mulhouse/config.js';
import { FOOTPRINTS as lm_temple_saint_etienne_mulhouseFootprints } from './temple-saint-etienne-mulhouse/footprint.js';
import { SPEC as lm_terminal_yhu_saint_hubertSpec, PALETTES as lm_terminal_yhu_saint_hubertPalettes } from './terminal-yhu-saint-hubert/config.js';
import { FOOTPRINTS as lm_terminal_yhu_saint_hubertFootprints } from './terminal-yhu-saint-hubert/footprint.js';
import { SPEC as lm_theatre_antique_d_orangeSpec, PALETTES as lm_theatre_antique_d_orangePalettes } from './theatre-antique-d-orange/config.js';
import { FOOTPRINTS as lm_theatre_antique_d_orangeFootprints } from './theatre-antique-d-orange/footprint.js';
import { SPEC as lm_theatre_des_celestinsSpec, PALETTES as lm_theatre_des_celestinsPalettes } from './theatre-des-celestins/config.js';
import { FOOTPRINTS as lm_theatre_des_celestinsFootprints } from './theatre-des-celestins/footprint.js';
import { SPEC as lm_theatre_graslinSpec, PALETTES as lm_theatre_graslinPalettes } from './theatre-graslin/config.js';
import { FOOTPRINTS as lm_theatre_graslinFootprints } from './theatre-graslin/footprint.js';
import { SPEC as lm_toronto_pearson_terminal_1Spec, PALETTES as lm_toronto_pearson_terminal_1Palettes } from './toronto-pearson-terminal-1/config.js';
import { FOOTPRINTS as lm_toronto_pearson_terminal_1Footprints } from './toronto-pearson-terminal-1/footprint.js';
import { SPEC as lm_toronto_pearson_terminal_3Spec, PALETTES as lm_toronto_pearson_terminal_3Palettes } from './toronto-pearson-terminal-3/config.js';
import { FOOTPRINTS as lm_toronto_pearson_terminal_3Footprints } from './toronto-pearson-terminal-3/footprint.js';
import { SPEC as lm_tour_cibc_montrealSpec, PALETTES as lm_tour_cibc_montrealPalettes } from './tour-cibc-montreal/config.js';
import { FOOTPRINTS as lm_tour_cibc_montrealFootprints } from './tour-cibc-montreal/footprint.js';
import { SPEC as lm_tour_de_constance_aigues_mortesSpec, PALETTES as lm_tour_de_constance_aigues_mortesPalettes } from './tour-de-constance-aigues-mortes/config.js';
import { FOOTPRINTS as lm_tour_de_constance_aigues_mortesFootprints } from './tour-de-constance-aigues-mortes/footprint.js';
import { SPEC as lm_tour_de_l_horloge_aixSpec, PALETTES as lm_tour_de_l_horloge_aixPalettes } from './tour-de-l-horloge-aix/config.js';
import { FOOTPRINTS as lm_tour_de_l_horloge_aixFootprints } from './tour-de-l-horloge-aix/footprint.js';
import { SPEC as lm_tour_de_la_bourse_montrealSpec, PALETTES as lm_tour_de_la_bourse_montrealPalettes } from './tour-de-la-bourse-montreal/config.js';
import { FOOTPRINTS as lm_tour_de_la_bourse_montrealFootprints } from './tour-de-la-bourse-montreal/footprint.js';
import { SPEC as lm_tour_heklaSpec, PALETTES as lm_tour_heklaPalettes } from './tour-hekla/config.js';
import { FOOTPRINTS as lm_tour_heklaFootprints } from './tour-hekla/footprint.js';
import { SPEC as lm_tour_magne_nimesSpec, PALETTES as lm_tour_magne_nimesPalettes } from './tour-magne-nimes/config.js';
import { FOOTPRINTS as lm_tour_magne_nimesFootprints } from './tour-magne-nimes/footprint.js';
import { SPEC as lm_tour_majungaSpec, PALETTES as lm_tour_majungaPalettes } from './tour-majunga/config.js';
import { FOOTPRINTS as lm_tour_majungaFootprints } from './tour-majunga/footprint.js';
import { SPEC as lm_tour_saint_jacquesSpec, PALETTES as lm_tour_saint_jacquesPalettes } from './tour-saint-jacques/config.js';
import { FOOTPRINTS as lm_tour_saint_jacquesFootprints } from './tour-saint-jacques/footprint.js';
import { SPEC as lm_tour_swiss_life_lyonSpec, PALETTES as lm_tour_swiss_life_lyonPalettes } from './tour-swiss-life-lyon/config.js';
import { FOOTPRINTS as lm_tour_swiss_life_lyonFootprints } from './tour-swiss-life-lyon/footprint.js';
import { SPEC as lm_tour_thiers_nancySpec, PALETTES as lm_tour_thiers_nancyPalettes } from './tour-thiers-nancy/config.js';
import { FOOTPRINTS as lm_tour_thiers_nancyFootprints } from './tour-thiers-nancy/footprint.js';
import { SPEC as lm_tour_to_lyonSpec, PALETTES as lm_tour_to_lyonPalettes } from './tour-to-lyon/config.js';
import { FOOTPRINTS as lm_tour_to_lyonFootprints } from './tour-to-lyon/footprint.js';
import { SPEC as lm_tour_zamanskySpec, PALETTES as lm_tour_zamanskyPalettes } from './tour-zamansky/config.js';
import { FOOTPRINTS as lm_tour_zamanskyFootprints } from './tour-zamansky/footprint.js';
import { SPEC as lm_tours_duoSpec, PALETTES as lm_tours_duoPalettes } from './tours-duo/config.js';
import { FOOTPRINTS as lm_tours_duoFootprints } from './tours-duo/footprint.js';
import { SPEC as lm_tours_ile_verte_grenobleSpec, PALETTES as lm_tours_ile_verte_grenoblePalettes } from './tours-ile-verte-grenoble/config.js';
import { FOOTPRINTS as lm_tours_ile_verte_grenobleFootprints } from './tours-ile-verte-grenoble/footprint.js';
import { SPEC as lm_unionville_stationSpec, PALETTES as lm_unionville_stationPalettes } from './unionville-station/config.js';
import { FOOTPRINTS as lm_unionville_stationFootprints } from './unionville-station/footprint.js';
import { SPEC as lm_velodrome_national_saint_quentin_en_yvelinesSpec, PALETTES as lm_velodrome_national_saint_quentin_en_yvelinesPalettes } from './velodrome-national-saint-quentin-en-yvelines/config.js';
import { FOOTPRINTS as lm_velodrome_national_saint_quentin_en_yvelinesFootprints } from './velodrome-national-saint-quentin-en-yvelines/footprint.js';
import { SPEC as lm_viaduc_d_austerlitzSpec, PALETTES as lm_viaduc_d_austerlitzPalettes } from './viaduc-d-austerlitz/config.js';
import { FOOTPRINTS as lm_viaduc_d_austerlitzFootprints } from './viaduc-d-austerlitz/footprint.js';
import { SPEC as lm_viaduc_de_caronteSpec, PALETTES as lm_viaduc_de_carontePalettes } from './viaduc-de-caronte/config.js';
import { FOOTPRINTS as lm_viaduc_de_caronteFootprints } from './viaduc-de-caronte/footprint.js';
import { SPEC as lm_viaduc_de_nogent_sur_marneSpec, PALETTES as lm_viaduc_de_nogent_sur_marnePalettes } from './viaduc-de-nogent-sur-marne/config.js';
import { FOOTPRINTS as lm_viaduc_de_nogent_sur_marneFootprints } from './viaduc-de-nogent-sur-marne/footprint.js';
import { SPEC as lm_vieille_bourse_de_lilleSpec, PALETTES as lm_vieille_bourse_de_lillePalettes } from './vieille-bourse-de-lille/config.js';
import { FOOTPRINTS as lm_vieille_bourse_de_lilleFootprints } from './vieille-bourse-de-lille/footprint.js';
import { SPEC as lm_vieille_charite_marseilleSpec, PALETTES as lm_vieille_charite_marseillePalettes } from './vieille-charite-marseille/config.js';
import { FOOTPRINTS as lm_vieille_charite_marseilleFootprints } from './vieille-charite-marseille/footprint.js';

const entry = (spec, palettes, footprints, roadLayer = null) => Object.freeze({
  id: spec.id, spec, palettes, footprints, roadLayer,
  dir: spec.kind === 'bridge' ? 'bridges' : 'buildings',
});

export const TOP_CITIES_LANDMARKS = Object.freeze([
  entry(lm_tower_bridgeSpec, lm_tower_bridgePalettes, lm_tower_bridgeFootprints, lm_tower_bridgeRoad),
  entry(lm_palace_of_westminsterSpec, lm_palace_of_westminsterPalettes, lm_palace_of_westminsterFootprints),
  entry(lm_st_pauls_cathedralSpec, lm_st_pauls_cathedralPalettes, lm_st_pauls_cathedralFootprints),
  entry(lm_the_shardSpec, lm_the_shardPalettes, lm_the_shardFootprints),
  entry(lm_rijksmuseumSpec, lm_rijksmuseumPalettes, lm_rijksmuseumFootprints),
  entry(lm_amsterdam_centraalSpec, lm_amsterdam_centraalPalettes, lm_amsterdam_centraalFootprints),
  entry(lm_eye_filmmuseumSpec, lm_eye_filmmuseumPalettes, lm_eye_filmmuseumFootprints),
  entry(lm_palacio_real_de_madridSpec, lm_palacio_real_de_madridPalettes, lm_palacio_real_de_madridFootprints),
  entry(lm_puerta_de_alcalaSpec, lm_puerta_de_alcalaPalettes, lm_puerta_de_alcalaFootprints),
  entry(lm_puerta_de_europaSpec, lm_puerta_de_europaPalettes, lm_puerta_de_europaFootprints),
  entry(lm_reunion_towerSpec, lm_reunion_towerPalettes, lm_reunion_towerFootprints),
  entry(lm_bank_of_america_plaza_dallasSpec, lm_bank_of_america_plaza_dallasPalettes, lm_bank_of_america_plaza_dallasFootprints),
  entry(lm_margaret_hunt_hill_bridgeSpec, lm_margaret_hunt_hill_bridgePalettes, lm_margaret_hunt_hill_bridgeFootprints, lm_margaret_hunt_hill_bridgeRoad),
  entry(lm_margaret_mcdermott_bridgeSpec, lm_margaret_mcdermott_bridgePalettes, lm_margaret_mcdermott_bridgeFootprints, lm_margaret_mcdermott_bridgeRoad),
  entry(lm_washington_monumentSpec, lm_washington_monumentPalettes, lm_washington_monumentFootprints),
  entry(lm_united_states_capitolSpec, lm_united_states_capitolPalettes, lm_united_states_capitolFootprints),
  entry(lm_lincoln_memorialSpec, lm_lincoln_memorialPalettes, lm_lincoln_memorialFootprints),
  entry(lm_arlington_memorial_bridgeSpec, lm_arlington_memorial_bridgePalettes, lm_arlington_memorial_bridgeFootprints, lm_arlington_memorial_bridgeRoad),
  entry(lm_edificio_coltejerSpec, lm_edificio_coltejerPalettes, lm_edificio_coltejerFootprints),
  entry(lm_catedral_metropolitana_de_medellinSpec, lm_catedral_metropolitana_de_medellinPalettes, lm_catedral_metropolitana_de_medellinFootprints),
  entry(lm_palacio_de_la_cultura_medellinSpec, lm_palacio_de_la_cultura_medellinPalettes, lm_palacio_de_la_cultura_medellinFootprints),
  entry(lm_old_orange_county_courthouseSpec, lm_old_orange_county_courthousePalettes, lm_old_orange_county_courthouseFootprints),
  entry(lm_christ_cathedralSpec, lm_christ_cathedralPalettes, lm_christ_cathedralFootprints),
  entry(lm_mission_innSpec, lm_mission_innPalettes, lm_mission_innFootprints),
  entry(lm_palace_of_the_parliamentSpec, lm_palace_of_the_parliamentPalettes, lm_palace_of_the_parliamentFootprints),
  entry(lm_arcul_de_triumfSpec, lm_arcul_de_triumfPalettes, lm_arcul_de_triumfFootprints),
  entry(lm_romanian_athenaeumSpec, lm_romanian_athenaeumPalettes, lm_romanian_athenaeumFootprints),
  entry(lm_colosseumSpec, lm_colosseumPalettes, lm_colosseumFootprints),
  entry(lm_altare_della_patriaSpec, lm_altare_della_patriaPalettes, lm_altare_della_patriaFootprints),
  entry(lm_st_peters_basilicaSpec, lm_st_peters_basilicaPalettes, lm_st_peters_basilicaFootprints),
  entry(lm_teatro_nacional_de_costa_ricaSpec, lm_teatro_nacional_de_costa_ricaPalettes, lm_teatro_nacional_de_costa_ricaFootprints),
  entry(lm_catedral_metropolitana_san_joseSpec, lm_catedral_metropolitana_san_josePalettes, lm_catedral_metropolitana_san_joseFootprints),
  entry(lm_basilique_de_fourviereSpec, lm_basilique_de_fourvierePalettes, lm_basilique_de_fourviereFootprints),
  entry(lm_tour_part_dieuSpec, lm_tour_part_dieuPalettes, lm_tour_part_dieuFootprints),
  entry(lm_musee_des_confluencesSpec, lm_musee_des_confluencesPalettes, lm_musee_des_confluencesFootprints),
  entry(lm_gratte_ciel_villeurbanneSpec, lm_gratte_ciel_villeurbannePalettes, lm_gratte_ciel_villeurbanneFootprints),
  entry(lm_torre_colpatriaSpec, lm_torre_colpatriaPalettes, lm_torre_colpatriaFootprints),
  entry(lm_catedral_primada_de_colombiaSpec, lm_catedral_primada_de_colombiaPalettes, lm_catedral_primada_de_colombiaFootprints),
  entry(lm_liberty_memorialSpec, lm_liberty_memorialPalettes, lm_liberty_memorialFootprints),
  entry(lm_christopher_s_bond_bridgeSpec, lm_christopher_s_bond_bridgePalettes, lm_christopher_s_bond_bridgeFootprints, lm_christopher_s_bond_bridgeRoad),
  entry(lm_lions_gate_bridgeSpec, lm_lions_gate_bridgePalettes, lm_lions_gate_bridgeFootprints, lm_lions_gate_bridgeRoad),
  entry(lm_port_mann_bridgeSpec, lm_port_mann_bridgePalettes, lm_port_mann_bridgeFootprints, lm_port_mann_bridgeRoad),
  entry(lm_burrard_street_bridgeSpec, lm_burrard_street_bridgePalettes, lm_burrard_street_bridgeFootprints, lm_burrard_street_bridgeRoad),
  entry(lm_canada_placeSpec, lm_canada_placePalettes, lm_canada_placeFootprints),
  entry(lm_science_world_vancouverSpec, lm_science_world_vancouverPalettes, lm_science_world_vancouverFootprints),
  entry(lm_bc_placeSpec, lm_bc_placePalettes, lm_bc_placeFootprints),
  entry(lm_harbour_centreSpec, lm_harbour_centrePalettes, lm_harbour_centreFootprints),
  entry(lm_vancouver_houseSpec, lm_vancouver_housePalettes, lm_vancouver_houseFootprints),
  entry(lm_bc_parliament_buildingsSpec, lm_bc_parliament_buildingsPalettes, lm_bc_parliament_buildingsFootprints),
  entry(lm_fairmont_empressSpec, lm_fairmont_empressPalettes, lm_fairmont_empressFootprints),
  entry(lm_alberta_legislature_buildingSpec, lm_alberta_legislature_buildingPalettes, lm_alberta_legislature_buildingFootprints),
  entry(lm_walterdale_bridgeSpec, lm_walterdale_bridgePalettes, lm_walterdale_bridgeFootprints, lm_walterdale_bridgeRoad),
  entry(lm_fairmont_banff_springsSpec, lm_fairmont_banff_springsPalettes, lm_fairmont_banff_springsFootprints),
  entry(lm_canadian_museum_for_human_rightsSpec, lm_canadian_museum_for_human_rightsPalettes, lm_canadian_museum_for_human_rightsFootprints),
  entry(lm_storseisundet_bridgeSpec, lm_storseisundet_bridgePalettes, lm_storseisundet_bridgeFootprints, lm_storseisundet_bridgeRoad),
  entry(lm_halogaland_bridgeSpec, lm_halogaland_bridgePalettes, lm_halogaland_bridgeFootprints, lm_halogaland_bridgeRoad),
  entry(lm_hardanger_bridgeSpec, lm_hardanger_bridgePalettes, lm_hardanger_bridgeFootprints, lm_hardanger_bridgeRoad),
  entry(lm_tromso_bridgeSpec, lm_tromso_bridgePalettes, lm_tromso_bridgeFootprints, lm_tromso_bridgeRoad),
  entry(lm_helgeland_bridgeSpec, lm_helgeland_bridgePalettes, lm_helgeland_bridgeFootprints, lm_helgeland_bridgeRoad),
  entry(lm_svinesund_bridgeSpec, lm_svinesund_bridgePalettes, lm_svinesund_bridgeFootprints, lm_svinesund_bridgeRoad),
  entry(lm_oslo_opera_houseSpec, lm_oslo_opera_housePalettes, lm_oslo_opera_houseFootprints),
  entry(lm_oslo_city_hallSpec, lm_oslo_city_hallPalettes, lm_oslo_city_hallFootprints),
  entry(lm_royal_palace_osloSpec, lm_royal_palace_osloPalettes, lm_royal_palace_osloFootprints),
  entry(lm_holmenkollbakkenSpec, lm_holmenkollbakkenPalettes, lm_holmenkollbakkenFootprints),
  entry(lm_munch_museumSpec, lm_munch_museumPalettes, lm_munch_museumFootprints),
  entry(lm_akershus_fortressSpec, lm_akershus_fortressPalettes, lm_akershus_fortressFootprints),
  entry(lm_astrup_fearnley_museumSpec, lm_astrup_fearnley_museumPalettes, lm_astrup_fearnley_museumFootprints),
  entry(lm_bryggenSpec, lm_bryggenPalettes, lm_bryggenFootprints),
  entry(lm_nidaros_cathedralSpec, lm_nidaros_cathedralPalettes, lm_nidaros_cathedralFootprints),
  entry(lm_arctic_cathedralSpec, lm_arctic_cathedralPalettes, lm_arctic_cathedralFootprints),
  entry(lm_norwegian_petroleum_museumSpec, lm_norwegian_petroleum_museumPalettes, lm_norwegian_petroleum_museumFootprints),
  entry(lm_vikingskipetSpec, lm_vikingskipetPalettes, lm_vikingskipetFootprints),
  entry(lm_kilden_performing_arts_centreSpec, lm_kilden_performing_arts_centrePalettes, lm_kilden_performing_arts_centreFootprints),
  entry(lm_borgund_stave_churchSpec, lm_borgund_stave_churchPalettes, lm_borgund_stave_churchFootprints),
  entry(lm_farris_badSpec, lm_farris_badPalettes, lm_farris_badFootprints),
  entry(lm_pont_neuf_toulouseSpec, lm_pont_neuf_toulousePalettes, lm_pont_neuf_toulouseFootprints, lm_pont_neuf_toulouseRoad),
  entry(lm_pont_des_catalansSpec, lm_pont_des_catalansPalettes, lm_pont_des_catalansFootprints, lm_pont_des_catalansRoad),
  entry(lm_viaduc_de_millauSpec, lm_viaduc_de_millauPalettes, lm_viaduc_de_millauFootprints, lm_viaduc_de_millauRoad),
  entry(lm_basilique_saint_serninSpec, lm_basilique_saint_serninPalettes, lm_basilique_saint_serninFootprints),
  entry(lm_capitole_de_toulouseSpec, lm_capitole_de_toulousePalettes, lm_capitole_de_toulouseFootprints),
  entry(lm_dome_de_la_graveSpec, lm_dome_de_la_gravePalettes, lm_dome_de_la_graveFootprints),
  entry(lm_cite_de_l_espaceSpec, lm_cite_de_l_espacePalettes, lm_cite_de_l_espaceFootprints),
  entry(lm_couvent_des_jacobinsSpec, lm_couvent_des_jacobinsPalettes, lm_couvent_des_jacobinsFootprints),
  entry(lm_cite_de_carcassonneSpec, lm_cite_de_carcassonnePalettes, lm_cite_de_carcassonneFootprints),
  entry(lm_cathedrale_sainte_cecile_albiSpec, lm_cathedrale_sainte_cecile_albiPalettes, lm_cathedrale_sainte_cecile_albiFootprints),
  entry(lm_pont_saint_pierreSpec, lm_pont_saint_pierrePalettes, lm_pont_saint_pierreFootprints, lm_pont_saint_pierreRoad),
  entry(lm_pont_saint_michelSpec, lm_pont_saint_michelPalettes, lm_pont_saint_michelFootprints, lm_pont_saint_michelRoad),
  entry(lm_ponts_jumeauxSpec, lm_ponts_jumeauxPalettes, lm_ponts_jumeauxFootprints, lm_ponts_jumeauxRoad),
  entry(lm_viaduc_de_calixSpec, lm_viaduc_de_calixPalettes, lm_viaduc_de_calixFootprints, lm_viaduc_de_calixRoad),
  entry(lm_pegasus_bridgeSpec, lm_pegasus_bridgePalettes, lm_pegasus_bridgeFootprints, lm_pegasus_bridgeRoad),
  entry(lm_pont_de_la_fonderieSpec, lm_pont_de_la_fonderiePalettes, lm_pont_de_la_fonderieFootprints, lm_pont_de_la_fonderieRoad),
  entry(lm_pont_de_normandieSpec, lm_pont_de_normandiePalettes, lm_pont_de_normandieFootprints, lm_pont_de_normandieRoad),
  entry(lm_abbaye_aux_hommesSpec, lm_abbaye_aux_hommesPalettes, lm_abbaye_aux_hommesFootprints),
  entry(lm_chateau_de_caenSpec, lm_chateau_de_caenPalettes, lm_chateau_de_caenFootprints),
  entry(lm_eglise_saint_pierre_caenSpec, lm_eglise_saint_pierre_caenPalettes, lm_eglise_saint_pierre_caenFootprints),
  entry(lm_abbaye_aux_damesSpec, lm_abbaye_aux_damesPalettes, lm_abbaye_aux_damesFootprints),
  entry(lm_memorial_de_caenSpec, lm_memorial_de_caenPalettes, lm_memorial_de_caenFootprints),
  entry(lm_cathedrale_de_bayeuxSpec, lm_cathedrale_de_bayeuxPalettes, lm_cathedrale_de_bayeuxFootprints),
  entry(lm_georgia_state_capitolSpec, lm_georgia_state_capitolPalettes, lm_georgia_state_capitolFootprints),
  entry(lm_bank_of_america_plaza_atlantaSpec, lm_bank_of_america_plaza_atlantaPalettes, lm_bank_of_america_plaza_atlantaFootprints),
  entry(lm_sunshine_skyway_bridgeSpec, lm_sunshine_skyway_bridgePalettes, lm_sunshine_skyway_bridgeFootprints, lm_sunshine_skyway_bridgeRoad),
  entry(lm_dallas_city_hallSpec, lm_dallas_city_hallPalettes, lm_dallas_city_hallFootprints),
  entry(lm_fox_theatre_atlantaSpec, lm_fox_theatre_atlantaPalettes, lm_fox_theatre_atlantaFootprints),
  entry(lm_lviv_national_operaSpec, lm_lviv_national_operaPalettes, lm_lviv_national_operaFootprints),
  entry(lm_jpmorgan_chase_tower_houstonSpec, lm_jpmorgan_chase_tower_houstonPalettes, lm_jpmorgan_chase_tower_houstonFootprints),
  entry(lm_willis_towerSpec, lm_willis_towerPalettes, lm_willis_towerFootprints),
  entry(lm_mercedes_benz_stadiumSpec, lm_mercedes_benz_stadiumPalettes, lm_mercedes_benz_stadiumFootprints),
  entry(lm_edificio_de_correos_costa_ricaSpec, lm_edificio_de_correos_costa_ricaPalettes, lm_edificio_de_correos_costa_ricaFootprints),
  entry(lm_helsinki_cathedralSpec, lm_helsinki_cathedralPalettes, lm_helsinki_cathedralFootprints),
  entry(lm_freedom_tower_miamiSpec, lm_freedom_tower_miamiPalettes, lm_freedom_tower_miamiFootprints),
  entry(lm_texas_state_capitolSpec, lm_texas_state_capitolPalettes, lm_texas_state_capitolFootprints),
  entry(lm_ohio_statehouseSpec, lm_ohio_statehousePalettes, lm_ohio_statehouseFootprints),
  entry(lm_royal_palace_amsterdamSpec, lm_royal_palace_amsterdamPalettes, lm_royal_palace_amsterdamFootprints),
  entry(lm_vulcan_statueSpec, lm_vulcan_statuePalettes, lm_vulcan_statueFootprints),
  entry(lm_griffith_observatorySpec, lm_griffith_observatoryPalettes, lm_griffith_observatoryFootprints),
  entry(lm_mercedes_benz_museumSpec, lm_mercedes_benz_museumPalettes, lm_mercedes_benz_museumFootprints),
  entry(lm_notre_dame_de_la_gardeSpec, lm_notre_dame_de_la_gardePalettes, lm_notre_dame_de_la_gardeFootprints),
  entry(lm_att_stadiumSpec, lm_att_stadiumPalettes, lm_att_stadiumFootprints),
  entry(lm_golden_ears_bridgeSpec, lm_golden_ears_bridgePalettes, lm_golden_ears_bridgeFootprints, lm_golden_ears_bridgeRoad),
  entry(lm_westin_peachtree_plazaSpec, lm_westin_peachtree_plazaPalettes, lm_westin_peachtree_plazaFootprints),
  entry(lm_ponte_25_de_abrilSpec, lm_ponte_25_de_abrilPalettes, lm_ponte_25_de_abrilFootprints, lm_ponte_25_de_abrilRoad),
  entry(lm_white_houseSpec, lm_white_housePalettes, lm_white_houseFootprints),
  entry(lm_westerkerkSpec, lm_westerkerkPalettes, lm_westerkerkFootprints),
  entry(lm_cologne_cathedralSpec, lm_cologne_cathedralPalettes, lm_cologne_cathedralFootprints),
  entry(lm_london_eyeSpec, lm_london_eyePalettes, lm_london_eyeFootprints),
  entry(lm_fred_hartman_bridgeSpec, lm_fred_hartman_bridgePalettes, lm_fred_hartman_bridgeFootprints, lm_fred_hartman_bridgeRoad),
  entry(lm_peoples_salvation_cathedralSpec, lm_peoples_salvation_cathedralPalettes, lm_peoples_salvation_cathedralFootprints),
  entry(lm_pitt_river_bridgeSpec, lm_pitt_river_bridgePalettes, lm_pitt_river_bridgeFootprints, lm_pitt_river_bridgeRoad),
  entry(lm_museo_nacional_de_costa_ricaSpec, lm_museo_nacional_de_costa_ricaPalettes, lm_museo_nacional_de_costa_ricaFootprints),
  entry(lm_los_angeles_city_hallSpec, lm_los_angeles_city_hallPalettes, lm_los_angeles_city_hallFootprints),
  entry(lm_palacio_de_cibelesSpec, lm_palacio_de_cibelesPalettes, lm_palacio_de_cibelesFootprints),
  entry(lm_alex_fraser_bridgeSpec, lm_alex_fraser_bridgePalettes, lm_alex_fraser_bridgeFootprints, lm_alex_fraser_bridgeRoad),
  entry(lm_the_alamoSpec, lm_the_alamoPalettes, lm_the_alamoFootprints),
  entry(lm_skyview_atlantaSpec, lm_skyview_atlantaPalettes, lm_skyview_atlantaFootprints),
  entry(lm_frauenkirche_munichSpec, lm_frauenkirche_munichPalettes, lm_frauenkirche_munichFootprints),
  entry(lm_the_wheel_icon_parkSpec, lm_the_wheel_icon_parkPalettes, lm_the_wheel_icon_parkFootprints),
  entry(lm_washington_dc_templeSpec, lm_washington_dc_templePalettes, lm_washington_dc_templeFootprints),
  entry(lm_ironworkers_memorial_bridgeSpec, lm_ironworkers_memorial_bridgePalettes, lm_ironworkers_memorial_bridgeFootprints, lm_ironworkers_memorial_bridgeRoad),
  entry(lm_magere_brugSpec, lm_magere_brugPalettes, lm_magere_brugFootprints),
  entry(lm_tower_of_londonSpec, lm_tower_of_londonPalettes, lm_tower_of_londonFootprints),
  entry(lm_fountain_placeSpec, lm_fountain_placePalettes, lm_fountain_placeFootprints),
  entry(lm_motherland_monumentSpec, lm_motherland_monumentPalettes, lm_motherland_monumentFootprints),
  entry(lm_vincent_thomas_bridgeSpec, lm_vincent_thomas_bridgePalettes, lm_vincent_thomas_bridgeFootprints, lm_vincent_thomas_bridgeRoad),
  entry(lm_marine_buildingSpec, lm_marine_buildingPalettes, lm_marine_buildingFootprints),
  entry(lm_basilica_de_los_angeles_cartagoSpec, lm_basilica_de_los_angeles_cartagoPalettes, lm_basilica_de_los_angeles_cartagoFootprints),
  entry(lm_edificio_metropolisSpec, lm_edificio_metropolisPalettes, lm_edificio_metropolisFootprints),
  entry(lm_high_museum_of_artSpec, lm_high_museum_of_artPalettes, lm_high_museum_of_artFootprints),
  entry(lm_williams_towerSpec, lm_williams_towerPalettes, lm_williams_towerFootprints),
  entry(lm_basarab_overpassSpec, lm_basarab_overpassPalettes, lm_basarab_overpassFootprints, lm_basarab_overpassRoad),
  entry(lm_john_hancock_centerSpec, lm_john_hancock_centerPalettes, lm_john_hancock_centerFootprints),
  entry(lm_att_building_nashvilleSpec, lm_att_building_nashvillePalettes, lm_att_building_nashvilleFootprints),
  entry(lm_granville_street_bridgeSpec, lm_granville_street_bridgePalettes, lm_granville_street_bridgeFootprints, lm_granville_street_bridgeRoad),
  entry(lm_jefferson_memorialSpec, lm_jefferson_memorialPalettes, lm_jefferson_memorialFootprints),
  entry(lm_adam_torenSpec, lm_adam_torenPalettes, lm_adam_torenFootprints),
  entry(lm_buckingham_palaceSpec, lm_buckingham_palacePalettes, lm_buckingham_palaceFootprints),
  entry(lm_samuel_beckett_bridgeSpec, lm_samuel_beckett_bridgePalettes, lm_samuel_beckett_bridgeFootprints, lm_samuel_beckett_bridgeRoad),
  entry(lm_fairmont_hotel_vancouverSpec, lm_fairmont_hotel_vancouverPalettes, lm_fairmont_hotel_vancouverFootprints),
  entry(lm_pennybacker_bridgeSpec, lm_pennybacker_bridgePalettes, lm_pennybacker_bridgeFootprints, lm_pennybacker_bridgeRoad),
  entry(lm_walt_disney_concert_hallSpec, lm_walt_disney_concert_hallPalettes, lm_walt_disney_concert_hallFootprints),
  entry(lm_one_atlantic_centerSpec, lm_one_atlantic_centerPalettes, lm_one_atlantic_centerFootprints),
  entry(lm_cambie_bridgeSpec, lm_cambie_bridgePalettes, lm_cambie_bridgeFootprints, lm_cambie_bridgeRoad),
  entry(lm_estadio_nacional_costa_ricaSpec, lm_estadio_nacional_costa_ricaPalettes, lm_estadio_nacional_costa_ricaFootprints),
  entry(lm_uspenski_cathedralSpec, lm_uspenski_cathedralPalettes, lm_uspenski_cathedralFootprints),
  entry(lm_atomiumSpec, lm_atomiumPalettes, lm_atomiumFootprints),
  entry(lm_chords_bridgeSpec, lm_chords_bridgePalettes, lm_chords_bridgeFootprints),
  entry(lm_bob_kerrey_pedestrian_bridgeSpec, lm_bob_kerrey_pedestrian_bridgePalettes, lm_bob_kerrey_pedestrian_bridgeFootprints),
  entry(lm_plant_hall_tampaSpec, lm_plant_hall_tampaPalettes, lm_plant_hall_tampaFootprints),
  entry(lm_catedral_de_la_almudenaSpec, lm_catedral_de_la_almudenaPalettes, lm_catedral_de_la_almudenaFootprints),
  entry(lm_tower_of_the_americasSpec, lm_tower_of_the_americasPalettes, lm_tower_of_the_americasFootprints),
  entry(lm_woodrow_wilson_bridgeSpec, lm_woodrow_wilson_bridgePalettes, lm_woodrow_wilson_bridgeFootprints, lm_woodrow_wilson_bridgeRoad),
  entry(lm_leveque_towerSpec, lm_leveque_towerPalettes, lm_leveque_towerFootprints),
  entry(lm_nemo_science_museumSpec, lm_nemo_science_museumPalettes, lm_nemo_science_museumFootprints),
  entry(lm_vancouver_public_librarySpec, lm_vancouver_public_libraryPalettes, lm_vancouver_public_libraryFootprints),
  entry(lm_queen_elizabeth_ii_bridgeSpec, lm_queen_elizabeth_ii_bridgePalettes, lm_queen_elizabeth_ii_bridgeFootprints, lm_queen_elizabeth_ii_bridgeRoad),
  entry(lm_saturn_v_huntsvilleSpec, lm_saturn_v_huntsvillePalettes, lm_saturn_v_huntsvilleFootprints),
  entry(lm_charles_bridgeSpec, lm_charles_bridgePalettes, lm_charles_bridgeFootprints),
  entry(lm_grande_archeSpec, lm_grande_archePalettes, lm_grande_archeFootprints),
  entry(lm_sixth_street_viaductSpec, lm_sixth_street_viaductPalettes, lm_sixth_street_viaductFootprints, lm_sixth_street_viaductRoad),
  entry(lm_perot_museumSpec, lm_perot_museumPalettes, lm_perot_museumFootprints),
  entry(lm_cec_palaceSpec, lm_cec_palacePalettes, lm_cec_palaceFootprints),
  entry(lm_jackson_street_bridge_atlantaSpec, lm_jackson_street_bridge_atlantaPalettes, lm_jackson_street_bridge_atlantaFootprints, lm_jackson_street_bridge_atlantaRoad),
  entry(lm_knight_street_bridgeSpec, lm_knight_street_bridgePalettes, lm_knight_street_bridgeFootprints, lm_knight_street_bridgeRoad),
  entry(lm_porsche_museumSpec, lm_porsche_museumPalettes, lm_porsche_museumFootprints),
  entry(lm_centre_pompidouSpec, lm_centre_pompidouPalettes, lm_centre_pompidouFootprints),
  entry(lm_washington_national_cathedralSpec, lm_washington_national_cathedralPalettes, lm_washington_national_cathedralFootprints),
  entry(lm_mucemSpec, lm_mucemPalettes, lm_mucemFootprints),
  entry(lm_oresund_bridgeSpec, lm_oresund_bridgePalettes, lm_oresund_bridgeFootprints, lm_oresund_bridgeRoad),
  entry(lm_yerevan_cascadeSpec, lm_yerevan_cascadePalettes, lm_yerevan_cascadeFootprints),
  entry(lm_rogers_arenaSpec, lm_rogers_arenaPalettes, lm_rogers_arenaFootprints),
  entry(lm_edificio_metalicoSpec, lm_edificio_metalicoPalettes, lm_edificio_metalicoFootprints),
  entry(lm_san_jacinto_monumentSpec, lm_san_jacinto_monumentPalettes, lm_san_jacinto_monumentFootprints),
  entry(lm_concertgebouwSpec, lm_concertgebouwPalettes, lm_concertgebouwFootprints),
  entry(lm_tour_montparnasseSpec, lm_tour_montparnassePalettes, lm_tour_montparnasseFootprints),
  entry(lm_westminster_abbeySpec, lm_westminster_abbeyPalettes, lm_westminster_abbeyFootprints),
  entry(lm_opera_de_lyonSpec, lm_opera_de_lyonPalettes, lm_opera_de_lyonFootprints),
  entry(lm_santiago_bernabeuSpec, lm_santiago_bernabeuPalettes, lm_santiago_bernabeuFootprints),
  entry(lm_saint_sophia_cathedral_kyivSpec, lm_saint_sophia_cathedral_kyivPalettes, lm_saint_sophia_cathedral_kyivFootprints),
  entry(lm_oak_street_bridgeSpec, lm_oak_street_bridgePalettes, lm_oak_street_bridgeFootprints, lm_oak_street_bridgeRoad),
  entry(lm_riverside_county_courthouseSpec, lm_riverside_county_courthousePalettes, lm_riverside_county_courthouseFootprints),
  entry(lm_place_de_la_concorde_obeliskSpec, lm_place_de_la_concorde_obeliskPalettes, lm_place_de_la_concorde_obeliskFootprints),
  entry(lm_atlanta_city_hallSpec, lm_atlanta_city_hallPalettes, lm_atlanta_city_hallFootprints),
  entry(lm_ut_towerSpec, lm_ut_towerPalettes, lm_ut_towerFootprints),
  entry(lm_belem_towerSpec, lm_belem_towerPalettes, lm_belem_towerFootprints),
  entry(lm_parthenonSpec, lm_parthenonPalettes, lm_parthenonFootprints),
  entry(lm_bank_of_america_corporate_centerSpec, lm_bank_of_america_corporate_centerPalettes, lm_bank_of_america_corporate_centerFootprints),
  entry(lm_miami_towerSpec, lm_miami_towerPalettes, lm_miami_towerFootprints),
  entry(lm_vancouver_art_gallerySpec, lm_vancouver_art_galleryPalettes, lm_vancouver_art_galleryFootprints),
  entry(lm_pont_de_bercySpec, lm_pont_de_bercyPalettes, lm_pont_de_bercyFootprints, lm_pont_de_bercyRoad),
  entry(lm_library_of_congress_jeffersonSpec, lm_library_of_congress_jeffersonPalettes, lm_library_of_congress_jeffersonFootprints),
  entry(lm_stedelijk_museumSpec, lm_stedelijk_museumPalettes, lm_stedelijk_museumFootprints),
  entry(lm_rheinturmSpec, lm_rheinturmPalettes, lm_rheinturmFootprints),
  entry(lm_the_gherkinSpec, lm_the_gherkinPalettes, lm_the_gherkinFootprints),
  entry(lm_pennzoil_placeSpec, lm_pennzoil_placePalettes, lm_pennzoil_placeFootprints),
  entry(lm_casa_presei_libereSpec, lm_casa_presei_liberePalettes, lm_casa_presei_libereFootprints),
  entry(lm_marina_citySpec, lm_marina_cityPalettes, lm_marina_cityFootprints),
  entry(lm_queensborough_bridgeSpec, lm_queensborough_bridgePalettes, lm_queensborough_bridgeFootprints, lm_queensborough_bridgeRoad),
  entry(lm_opera_bastilleSpec, lm_opera_bastillePalettes, lm_opera_bastilleFootprints),
  entry(lm_catedral_de_alajuelaSpec, lm_catedral_de_alajuelaPalettes, lm_catedral_de_alajuelaFootprints),
  entry(lm_high_level_bridge_edmontonSpec, lm_high_level_bridge_edmontonPalettes, lm_high_level_bridge_edmontonFootprints, lm_high_level_bridge_edmontonRoad),
  entry(lm_truist_parkSpec, lm_truist_parkPalettes, lm_truist_parkFootprints),
  entry(lm_long_beach_international_gatewaySpec, lm_long_beach_international_gatewayPalettes, lm_long_beach_international_gatewayFootprints, lm_long_beach_international_gatewayRoad),
  entry(lm_cuatro_torresSpec, lm_cuatro_torresPalettes, lm_cuatro_torresFootprints),
  entry(lm_palais_de_chaillotSpec, lm_palais_de_chaillotPalettes, lm_palais_de_chaillotFootprints),
  entry(lm_waterfront_station_vancouverSpec, lm_waterfront_station_vancouverPalettes, lm_waterfront_station_vancouverFootprints),
  entry(lm_old_red_courthouseSpec, lm_old_red_courthousePalettes, lm_old_red_courthouseFootprints),
  entry(lm_frederick_douglass_memorial_bridgeSpec, lm_frederick_douglass_memorial_bridgePalettes, lm_frederick_douglass_memorial_bridgeFootprints, lm_frederick_douglass_memorial_bridgeRoad),
  entry(lm_muttart_conservatorySpec, lm_muttart_conservatoryPalettes, lm_muttart_conservatoryFootprints),
  entry(lm_pont_raymond_barreSpec, lm_pont_raymond_barrePalettes, lm_pont_raymond_barreFootprints),
  entry(lm_pont_mirabeauSpec, lm_pont_mirabeauPalettes, lm_pont_mirabeauFootprints, lm_pont_mirabeauRoad),
  entry(lm_munttorenSpec, lm_munttorenPalettes, lm_munttorenFootprints),
  entry(lm_skybridge_vancouverSpec, lm_skybridge_vancouverPalettes, lm_skybridge_vancouverFootprints),
  entry(lm_battersea_power_stationSpec, lm_battersea_power_stationPalettes, lm_battersea_power_stationFootprints),
  entry(lm_frost_bank_towerSpec, lm_frost_bank_towerPalettes, lm_frost_bank_towerFootprints),
  entry(lm_georgia_aquariumSpec, lm_georgia_aquariumPalettes, lm_georgia_aquariumFootprints),
  entry(lm_stade_de_franceSpec, lm_stade_de_francePalettes, lm_stade_de_franceFootprints),
  entry(lm_rogers_placeSpec, lm_rogers_placePalettes, lm_rogers_placeFootprints),
  entry(lm_mission_bridgeSpec, lm_mission_bridgePalettes, lm_mission_bridgeFootprints, lm_mission_bridgeRoad),
  entry(lm_los_angeles_union_stationSpec, lm_los_angeles_union_stationPalettes, lm_los_angeles_union_stationFootprints),
  entry(lm_allianz_arenaSpec, lm_allianz_arenaPalettes, lm_allianz_arenaFootprints),
  entry(lm_tawatina_bridgeSpec, lm_tawatina_bridgePalettes, lm_tawatina_bridgeFootprints),
  entry(lm_bridge_of_peace_tbilisiSpec, lm_bridge_of_peace_tbilisiPalettes, lm_bridge_of_peace_tbilisiFootprints),
  entry(lm_dames_point_bridgeSpec, lm_dames_point_bridgePalettes, lm_dames_point_bridgeFootprints, lm_dames_point_bridgeRoad),
  entry(lm_puente_de_segoviaSpec, lm_puente_de_segoviaPalettes, lm_puente_de_segoviaFootprints, lm_puente_de_segoviaRoad),
  entry(lm_pont_royalSpec, lm_pont_royalPalettes, lm_pont_royalFootprints, lm_pont_royalRoad),
  entry(lm_san_fernando_cathedralSpec, lm_san_fernando_cathedralPalettes, lm_san_fernando_cathedralFootprints),
  entry(lm_washington_union_stationSpec, lm_washington_union_stationPalettes, lm_washington_union_stationFootprints),
  entry(lm_black_church_brasovSpec, lm_black_church_brasovPalettes, lm_black_church_brasovFootprints),
  entry(lm_gastown_steam_clockSpec, lm_gastown_steam_clockPalettes, lm_gastown_steam_clockFootprints),
  entry(lm_stantec_towerSpec, lm_stantec_towerPalettes, lm_stantec_towerFootprints),
  entry(lm_johan_cruijff_arenaSpec, lm_johan_cruijff_arenaPalettes, lm_johan_cruijff_arenaFootprints),
  entry(lm_albert_bridge_londonSpec, lm_albert_bridge_londonPalettes, lm_albert_bridge_londonFootprints, lm_albert_bridge_londonRoad),
  entry(lm_fondation_louis_vuittonSpec, lm_fondation_louis_vuittonPalettes, lm_fondation_louis_vuittonFootprints),
  entry(lm_westminster_abbey_missionSpec, lm_westminster_abbey_missionPalettes, lm_westminster_abbey_missionFootprints),
  entry(lm_tarrant_county_courthouseSpec, lm_tarrant_county_courthousePalettes, lm_tarrant_county_courthouseFootprints),
  entry(lm_george_c_king_bridgeSpec, lm_george_c_king_bridgePalettes, lm_george_c_king_bridgeFootprints),
  entry(lm_wilshire_grand_centerSpec, lm_wilshire_grand_centerPalettes, lm_wilshire_grand_centerFootprints),
  entry(lm_palais_bourbonSpec, lm_palais_bourbonPalettes, lm_palais_bourbonFootprints),
  entry(lm_w_r_bennett_bridgeSpec, lm_w_r_bennett_bridgePalettes, lm_w_r_bennett_bridgeFootprints, lm_w_r_bennett_bridgeRoad),
  entry(lm_smithsonian_castleSpec, lm_smithsonian_castlePalettes, lm_smithsonian_castleFootprints),
  entry(lm_cathedrale_saint_jean_lyonSpec, lm_cathedrale_saint_jean_lyonPalettes, lm_cathedrale_saint_jean_lyonFootprints),
  entry(lm_fernsehturm_stuttgartSpec, lm_fernsehturm_stuttgartPalettes, lm_fernsehturm_stuttgartFootprints),
  entry(lm_brandenburg_gateSpec, lm_brandenburg_gatePalettes, lm_brandenburg_gateFootprints),
  entry(lm_pont_de_l_almaSpec, lm_pont_de_l_almaPalettes, lm_pont_de_l_almaFootprints, lm_pont_de_l_almaRoad),
  entry(lm_zaanse_schans_windmillsSpec, lm_zaanse_schans_windmillsPalettes, lm_zaanse_schans_windmillsFootprints),
  entry(lm_edmonton_city_hallSpec, lm_edmonton_city_hallPalettes, lm_edmonton_city_hallFootprints),
  entry(lm_real_casa_de_correosSpec, lm_real_casa_de_correosPalettes, lm_real_casa_de_correosFootprints),
  entry(lm_royal_albert_hallSpec, lm_royal_albert_hallPalettes, lm_royal_albert_hallFootprints),
  entry(lm_hotel_negrescoSpec, lm_hotel_negrescoPalettes, lm_hotel_negrescoFootprints),
  entry(lm_gateway_archSpec, lm_gateway_archPalettes, lm_gateway_archFootprints),
  entry(lm_palais_du_luxembourgSpec, lm_palais_du_luxembourgPalettes, lm_palais_du_luxembourgFootprints),
  entry(lm_arena_nationalaSpec, lm_arena_nationalaPalettes, lm_arena_nationalaFootprints),
  entry(lm_wrigley_buildingSpec, lm_wrigley_buildingPalettes, lm_wrigley_buildingFootprints),
  entry(lm_parthenon_nashvilleSpec, lm_parthenon_nashvillePalettes, lm_parthenon_nashvilleFootprints),
  entry(lm_art_gallery_of_albertaSpec, lm_art_gallery_of_albertaPalettes, lm_art_gallery_of_albertaFootprints),
  entry(lm_capitol_records_buildingSpec, lm_capitol_records_buildingPalettes, lm_capitol_records_buildingFootprints),
  entry(lm_lake_eola_fountainSpec, lm_lake_eola_fountainPalettes, lm_lake_eola_fountainFootprints),
  entry(lm_gare_de_lyon_clock_towerSpec, lm_gare_de_lyon_clock_towerPalettes, lm_gare_de_lyon_clock_towerFootprints),
  entry(lm_bromo_seltzer_towerSpec, lm_bromo_seltzer_towerPalettes, lm_bromo_seltzer_towerFootprints),
  entry(lm_wembley_stadiumSpec, lm_wembley_stadiumPalettes, lm_wembley_stadiumFootprints),
  entry(lm_chateau_de_vincennesSpec, lm_chateau_de_vincennesPalettes, lm_chateau_de_vincennesFootprints),
  entry(lm_templo_de_debodSpec, lm_templo_de_debodPalettes, lm_templo_de_debodFootprints),
  entry(lm_custom_house_dublinSpec, lm_custom_house_dublinPalettes, lm_custom_house_dublinFootprints),
  entry(lm_chateau_de_versaillesSpec, lm_chateau_de_versaillesPalettes, lm_chateau_de_versaillesFootprints),
  entry(lm_tour_incitySpec, lm_tour_incityPalettes, lm_tour_incityFootprints),
  entry(lm_colorado_street_bridgeSpec, lm_colorado_street_bridgePalettes, lm_colorado_street_bridgeFootprints, lm_colorado_street_bridgeRoad),
  entry(lm_louise_bridge_calgarySpec, lm_louise_bridge_calgaryPalettes, lm_louise_bridge_calgaryFootprints, lm_louise_bridge_calgaryRoad),
  entry(lm_institut_du_monde_arabeSpec, lm_institut_du_monde_arabePalettes, lm_institut_du_monde_arabeFootprints),
  entry(lm_wuppertal_schwebebahn_sonnbornSpec, lm_wuppertal_schwebebahn_sonnbornPalettes, lm_wuppertal_schwebebahn_sonnbornFootprints),
  entry(lm_fairmont_chateau_lake_louiseSpec, lm_fairmont_chateau_lake_louisePalettes, lm_fairmont_chateau_lake_louiseFootprints),
  entry(lm_edificio_inteligente_epmSpec, lm_edificio_inteligente_epmPalettes, lm_edificio_inteligente_epmFootprints),
  entry(lm_pantheon_romeSpec, lm_pantheon_romePalettes, lm_pantheon_romeFootprints),
  entry(lm_union_station_kansas_citySpec, lm_union_station_kansas_cityPalettes, lm_union_station_kansas_cityFootprints),
  entry(lm_pavillon_roger_gaudrySpec, lm_pavillon_roger_gaudryPalettes, lm_pavillon_roger_gaudryFootprints),
  entry(lm_marche_atwaterSpec, lm_marche_atwaterPalettes, lm_marche_atwaterFootprints),
  entry(lm_tour_1000_de_la_gauchetiereSpec, lm_tour_1000_de_la_gauchetierePalettes, lm_tour_1000_de_la_gauchetiereFootprints),
  entry(lm_parliament_hill_centre_blockSpec, lm_parliament_hill_centre_blockPalettes, lm_parliament_hill_centre_blockFootprints),
  entry(lm_burlington_bay_skywaySpec, lm_burlington_bay_skywayPalettes, lm_burlington_bay_skywayFootprints, lm_burlington_bay_skywayRoad),
  entry(lm_arthur_ravenel_jr_bridgeSpec, lm_arthur_ravenel_jr_bridgePalettes, lm_arthur_ravenel_jr_bridgeFootprints, lm_arthur_ravenel_jr_bridgeRoad),
  entry(lm_ashley_river_memorial_bridgeSpec, lm_ashley_river_memorial_bridgePalettes, lm_ashley_river_memorial_bridgeFootprints, lm_ashley_river_memorial_bridgeRoad),
  entry(lm_uss_yorktown_cv10Spec, lm_uss_yorktown_cv10Palettes, lm_uss_yorktown_cv10Footprints),
  entry(lm_fort_sumterSpec, lm_fort_sumterPalettes, lm_fort_sumterFootprints),
  entry(lm_don_holt_bridgeSpec, lm_don_holt_bridgePalettes, lm_don_holt_bridgeFootprints, lm_don_holt_bridgeRoad),
  entry(lm_ben_sawyer_bridgeSpec, lm_ben_sawyer_bridgePalettes, lm_ben_sawyer_bridgeFootprints, lm_ben_sawyer_bridgeRoad),
  entry(lm_noisette_creek_pedestrian_bridgeSpec, lm_noisette_creek_pedestrian_bridgePalettes, lm_noisette_creek_pedestrian_bridgeFootprints),
  entry(lm_north_charleston_coliseumSpec, lm_north_charleston_coliseumPalettes, lm_north_charleston_coliseumFootprints),
  entry(lm_st_michaels_church_charlestonSpec, lm_st_michaels_church_charlestonPalettes, lm_st_michaels_church_charlestonFootprints),
  entry(lm_st_philips_church_charlestonSpec, lm_st_philips_church_charlestonPalettes, lm_st_philips_church_charlestonFootprints),
  entry(lm_us_custom_house_charlestonSpec, lm_us_custom_house_charlestonPalettes, lm_us_custom_house_charlestonFootprints),
  entry(lm_pineapple_fountain_charlestonSpec, lm_pineapple_fountain_charlestonPalettes, lm_pineapple_fountain_charlestonFootprints),
  entry(lm_rainbow_row_charlestonSpec, lm_rainbow_row_charlestonPalettes, lm_rainbow_row_charlestonFootprints),
  entry(lm_citadel_padgett_thomas_barracksSpec, lm_citadel_padgett_thomas_barracksPalettes, lm_citadel_padgett_thomas_barracksFootprints),
  entry(lm_morris_island_lighthouseSpec, lm_morris_island_lighthousePalettes, lm_morris_island_lighthouseFootprints),
  entry(lm_charleston_international_airport_terminalSpec, lm_charleston_international_airport_terminalPalettes, lm_charleston_international_airport_terminalFootprints),
  entry(lm_st_james_goose_creek_churchSpec, lm_st_james_goose_creek_churchPalettes, lm_st_james_goose_creek_churchFootprints),
  entry(lm_goose_creek_municipal_centerSpec, lm_goose_creek_municipal_centerPalettes, lm_goose_creek_municipal_centerFootprints),
  entry(lm_colonial_dorchester_bell_towerSpec, lm_colonial_dorchester_bell_towerPalettes, lm_colonial_dorchester_bell_towerFootprints),
  entry(lm_north_charleston_city_hallSpec, lm_north_charleston_city_hallPalettes, lm_north_charleston_city_hallFootprints),
  entry(lm_122_leadenhall_streetSpec, lm_122_leadenhall_streetPalettes, lm_122_leadenhall_streetFootprints),
  entry(lm_20_fenchurch_streetSpec, lm_20_fenchurch_streetPalettes, lm_20_fenchurch_streetFootprints),
  entry(lm_3arena_dublinSpec, lm_3arena_dublinPalettes, lm_3arena_dublinFootprints),
  entry(lm_8_canada_squareSpec, lm_8_canada_squarePalettes, lm_8_canada_squareFootprints),
  entry(lm_absolute_world_mississaugaSpec, lm_absolute_world_mississaugaPalettes, lm_absolute_world_mississaugaFootprints),
  entry(lm_accor_arena_bercySpec, lm_accor_arena_bercyPalettes, lm_accor_arena_bercyFootprints),
  entry(lm_afi_silver_theatreSpec, lm_afi_silver_theatrePalettes, lm_afi_silver_theatreFootprints),
  entry(lm_american_airlines_centerSpec, lm_american_airlines_centerPalettes, lm_american_airlines_centerFootprints),
  entry(lm_anaheim_articSpec, lm_anaheim_articPalettes, lm_anaheim_articFootprints),
  entry(lm_anaheim_packing_houseSpec, lm_anaheim_packing_housePalettes, lm_anaheim_packing_houseFootprints),
  entry(lm_angel_stadiumSpec, lm_angel_stadiumPalettes, lm_angel_stadiumFootprints),
  entry(lm_arenes_de_nimesSpec, lm_arenes_de_nimesPalettes, lm_arenes_de_nimesFootprints),
  entry(lm_astrodomeSpec, lm_astrodomePalettes, lm_astrodomeFootprints),
  entry(lm_athens_city_hallSpec, lm_athens_city_hallPalettes, lm_athens_city_hallFootprints),
  entry(lm_athens_towerSpec, lm_athens_towerPalettes, lm_athens_towerFootprints),
  entry(lm_avicii_arenaSpec, lm_avicii_arenaPalettes, lm_avicii_arenaFootprints),
  entry(lm_aviva_stadiumSpec, lm_aviva_stadiumPalettes, lm_aviva_stadiumFootprints),
  entry(lm_azrieli_centerSpec, lm_azrieli_centerPalettes, lm_azrieli_centerFootprints),
  entry(lm_bahai_house_worship_wilmetteSpec, lm_bahai_house_worship_wilmettePalettes, lm_bahai_house_worship_wilmetteFootprints),
  entry(lm_baltimore_city_hallSpec, lm_baltimore_city_hallPalettes, lm_baltimore_city_hallFootprints),
  entry(lm_baltimore_world_trade_centerSpec, lm_baltimore_world_trade_centerPalettes, lm_baltimore_world_trade_centerFootprints),
  entry(lm_bancolombia_medellinSpec, lm_bancolombia_medellinPalettes, lm_bancolombia_medellinFootprints),
  entry(lm_bank_of_georgia_hqSpec, lm_bank_of_georgia_hqPalettes, lm_bank_of_georgia_hqFootprints),
  entry(lm_basilica_saint_nicholas_amsterdamSpec, lm_basilica_saint_nicholas_amsterdamPalettes, lm_basilica_saint_nicholas_amsterdamFootprints),
  entry(lm_basilique_saint_frederic_drummondvilleSpec, lm_basilique_saint_frederic_drummondvillePalettes, lm_basilique_saint_frederic_drummondvilleFootprints),
  entry(lm_basilique_visitation_annecySpec, lm_basilique_visitation_annecyPalettes, lm_basilique_visitation_annecyFootprints),
  entry(lm_bass_performance_hallSpec, lm_bass_performance_hallPalettes, lm_bass_performance_hallFootprints),
  entry(lm_bd_bacataSpec, lm_bd_bacataPalettes, lm_bd_bacataFootprints),
  entry(lm_beetham_tower_manchesterSpec, lm_beetham_tower_manchesterPalettes, lm_beetham_tower_manchesterFootprints),
  entry(lm_beffroi_hotel_de_ville_lilleSpec, lm_beffroi_hotel_de_ville_lillePalettes, lm_beffroi_hotel_de_ville_lilleFootprints),
  entry(lm_bella_sky_copenhagenSpec, lm_bella_sky_copenhagenPalettes, lm_bella_sky_copenhagenFootprints),
  entry(lm_berlin_fernsehturmSpec, lm_berlin_fernsehturmPalettes, lm_berlin_fernsehturmFootprints),
  entry(lm_bibliotheque_nationale_francois_mitterrandSpec, lm_bibliotheque_nationale_francois_mitterrandPalettes, lm_bibliotheque_nationale_francois_mitterrandFootprints),
  entry(lm_bibliotheque_schoelcherSpec, lm_bibliotheque_schoelcherPalettes, lm_bibliotheque_schoelcherFootprints),
  entry(lm_big_chicken_mariettaSpec, lm_big_chicken_mariettaPalettes, lm_big_chicken_mariettaFootprints),
  entry(lm_biltmore_tbilisiSpec, lm_biltmore_tbilisiPalettes, lm_biltmore_tbilisiFootprints),
  entry(lm_bmw_headquartersSpec, lm_bmw_headquartersPalettes, lm_bmw_headquartersFootprints),
  entry(lm_braselton_brothers_storeSpec, lm_braselton_brothers_storePalettes, lm_braselton_brothers_storeFootprints),
  entry(lm_bt_tower_londonSpec, lm_bt_tower_londonPalettes, lm_bt_tower_londonFootprints),
  entry(lm_california_state_capitolSpec, lm_california_state_capitolPalettes, lm_california_state_capitolFootprints),
  entry(lm_california_theatre_san_bernardinoSpec, lm_california_theatre_san_bernardinoPalettes, lm_california_theatre_san_bernardinoFootprints),
  entry(lm_castel_sant_angeloSpec, lm_castel_sant_angeloPalettes, lm_castel_sant_angeloFootprints),
  entry(lm_cathedral_basilica_st_louisSpec, lm_cathedral_basilica_st_louisPalettes, lm_cathedral_basilica_st_louisFootprints),
  entry(lm_cathedral_blessed_sacrament_sacramentoSpec, lm_cathedral_blessed_sacrament_sacramentoPalettes, lm_cathedral_blessed_sacrament_sacramentoFootprints),
  entry(lm_cathedral_transfiguration_markhamSpec, lm_cathedral_transfiguration_markhamPalettes, lm_cathedral_transfiguration_markhamFootprints),
  entry(lm_cathedrale_clermont_ferrandSpec, lm_cathedrale_clermont_ferrandPalettes, lm_cathedrale_clermont_ferrandFootprints),
  entry(lm_cathedrale_notre_dame_reimsSpec, lm_cathedrale_notre_dame_reimsPalettes, lm_cathedrale_notre_dame_reimsFootprints),
  entry(lm_cathedrale_notre_dame_strasbourgSpec, lm_cathedrale_notre_dame_strasbourgPalettes, lm_cathedrale_notre_dame_strasbourgFootprints),
  entry(lm_cathedrale_saint_antoine_longueuilSpec, lm_cathedrale_saint_antoine_longueuilPalettes, lm_cathedrale_saint_antoine_longueuilFootprints),
  entry(lm_cathedrale_saint_denis_reunionSpec, lm_cathedrale_saint_denis_reunionPalettes, lm_cathedrale_saint_denis_reunionFootprints),
  entry(lm_cathedrale_saint_louis_fort_de_franceSpec, lm_cathedrale_saint_louis_fort_de_francePalettes, lm_cathedrale_saint_louis_fort_de_franceFootprints),
  entry(lm_chateau_elan_winerySpec, lm_chateau_elan_wineryPalettes, lm_chateau_elan_wineryFootprints),
  entry(lm_christiansborg_palaceSpec, lm_christiansborg_palacePalettes, lm_christiansborg_palaceFootprints),
  entry(lm_church_of_our_saviour_copenhagenSpec, lm_church_of_our_saviour_copenhagenPalettes, lm_church_of_our_saviour_copenhagenFootprints),
  entry(lm_cite_du_vin_bordeauxSpec, lm_cite_du_vin_bordeauxPalettes, lm_cite_du_vin_bordeauxFootprints),
  entry(lm_civil_courts_building_st_louisSpec, lm_civil_courts_building_st_louisPalettes, lm_civil_courts_building_st_louisFootprints),
  entry(lm_coimbra_university_towerSpec, lm_coimbra_university_towerPalettes, lm_coimbra_university_towerFootprints),
  entry(lm_collegiale_saint_andre_grenobleSpec, lm_collegiale_saint_andre_grenoblePalettes, lm_collegiale_saint_andre_grenobleFootprints),
  entry(lm_collegiate_saint_gertrude_nivellesSpec, lm_collegiate_saint_gertrude_nivellesPalettes, lm_collegiate_saint_gertrude_nivellesFootprints),
  entry(lm_comerica_bank_towerSpec, lm_comerica_bank_towerPalettes, lm_comerica_bank_towerFootprints),
  entry(lm_constanta_casinoSpec, lm_constanta_casinoPalettes, lm_constanta_casinoFootprints),
  entry(lm_coolray_fieldSpec, lm_coolray_fieldPalettes, lm_coolray_fieldFootprints),
  entry(lm_coquitlam_city_hallSpec, lm_coquitlam_city_hallPalettes, lm_coquitlam_city_hallFootprints),
  entry(lm_cosmodome_lavalSpec, lm_cosmodome_lavalPalettes, lm_cosmodome_lavalFootprints),
  entry(lm_cristo_rei_almadaSpec, lm_cristo_rei_almadaPalettes, lm_cristo_rei_almadaFootprints),
  entry(lm_dallas_hall_smuSpec, lm_dallas_hall_smuPalettes, lm_dallas_hall_smuFootprints),
  entry(lm_de_gooyerSpec, lm_de_gooyerPalettes, lm_de_gooyerFootprints),
  entry(lm_denver_union_stationSpec, lm_denver_union_stationPalettes, lm_denver_union_stationFootprints),
  entry(lm_donjon_de_niortSpec, lm_donjon_de_niortPalettes, lm_donjon_de_niortFootprints),
  entry(lm_eglise_purification_repentignySpec, lm_eglise_purification_repentignyPalettes, lm_eglise_purification_repentignyFootprints),
  entry(lm_eglise_saint_augustin_parisSpec, lm_eglise_saint_augustin_parisPalettes, lm_eglise_saint_augustin_parisFootprints),
  entry(lm_eglise_saint_hubert_longueuilSpec, lm_eglise_saint_hubert_longueuilPalettes, lm_eglise_saint_hubert_longueuilFootprints),
  entry(lm_eglise_saint_joachim_pointe_claireSpec, lm_eglise_saint_joachim_pointe_clairePalettes, lm_eglise_saint_joachim_pointe_claireFootprints),
  entry(lm_eglise_saint_lambertSpec, lm_eglise_saint_lambertPalettes, lm_eglise_saint_lambertFootprints),
  entry(lm_eglise_saint_pierre_saint_paul_pointe_a_pitreSpec, lm_eglise_saint_pierre_saint_paul_pointe_a_pitrePalettes, lm_eglise_saint_pierre_saint_paul_pointe_a_pitreFootprints),
  entry(lm_ellicott_city_stationSpec, lm_ellicott_city_stationPalettes, lm_ellicott_city_stationFootprints),
  entry(lm_emirates_stadiumSpec, lm_emirates_stadiumPalettes, lm_emirates_stadiumFootprints),
  entry(lm_esch_sur_alzette_town_hallSpec, lm_esch_sur_alzette_town_hallPalettes, lm_esch_sur_alzette_town_hallFootprints),
  entry(lm_faro_moncloaSpec, lm_faro_moncloaPalettes, lm_faro_moncloaFootprints),
  entry(lm_flagey_buildingSpec, lm_flagey_buildingPalettes, lm_flagey_buildingFootprints),
  entry(lm_fondation_vasarely_aixSpec, lm_fondation_vasarely_aixPalettes, lm_fondation_vasarely_aixFootprints),
  entry(lm_fort_chamblySpec, lm_fort_chamblyPalettes, lm_fort_chamblyFootprints),
  entry(lm_fort_langley_community_hallSpec, lm_fort_langley_community_hallPalettes, lm_fort_langley_community_hallFootprints),
  entry(lm_fortin_herediaSpec, lm_fortin_herediaPalettes, lm_fortin_herediaFootprints),
  entry(lm_gare_orienteSpec, lm_gare_orientePalettes, lm_gare_orienteFootprints),
  entry(lm_gas_south_arenaSpec, lm_gas_south_arenaPalettes, lm_gas_south_arenaFootprints),
  entry(lm_gasometro_romeSpec, lm_gasometro_romePalettes, lm_gasometro_romeFootprints),
  entry(lm_ghent_belfrySpec, lm_ghent_belfryPalettes, lm_ghent_belfryFootprints),
  entry(lm_grand_hotel_dieu_lyonSpec, lm_grand_hotel_dieu_lyonPalettes, lm_grand_hotel_dieu_lyonFootprints),
  entry(lm_grosse_cloche_bordeauxSpec, lm_grosse_cloche_bordeauxPalettes, lm_grosse_cloche_bordeauxFootprints),
  entry(lm_gur_sikh_templeSpec, lm_gur_sikh_templePalettes, lm_gur_sikh_templeFootprints),
  entry(lm_gwinnett_historic_courthouseSpec, lm_gwinnett_historic_courthousePalettes, lm_gwinnett_historic_courthouseFootprints),
  entry(lm_haney_houseSpec, lm_haney_housePalettes, lm_haney_houseFootprints),
  entry(lm_heritage_plaza_houstonSpec, lm_heritage_plaza_houstonPalettes, lm_heritage_plaza_houstonFootprints),
  entry(lm_hillsboro_inlet_lighthouseSpec, lm_hillsboro_inlet_lighthousePalettes, lm_hillsboro_inlet_lighthouseFootprints),
  entry(lm_honda_centerSpec, lm_honda_centerPalettes, lm_honda_centerFootprints),
  entry(lm_hotel_de_ville_grenobleSpec, lm_hotel_de_ville_grenoblePalettes, lm_hotel_de_ville_grenobleFootprints),
  entry(lm_hotel_okura_amsterdamSpec, lm_hotel_okura_amsterdamPalettes, lm_hotel_okura_amsterdamFootprints),
  entry(lm_houston_city_hallSpec, lm_houston_city_hallPalettes, lm_houston_city_hallFootprints),
  entry(lm_hypo_haus_munichSpec, lm_hypo_haus_munichPalettes, lm_hypo_haus_munichFootprints),
  entry(lm_iglesia_merced_san_joseSpec, lm_iglesia_merced_san_josePalettes, lm_iglesia_merced_san_joseFootprints),
  entry(lm_inntel_zaandamSpec, lm_inntel_zaandamPalettes, lm_inntel_zaandamFootprints),
  entry(lm_intercontinental_bucharestSpec, lm_intercontinental_bucharestPalettes, lm_intercontinental_bucharestFootprints),
  entry(lm_ito_towerSpec, lm_ito_towerPalettes, lm_ito_towerFootprints),
  entry(lm_jerusalem_ymcaSpec, lm_jerusalem_ymcaPalettes, lm_jerusalem_ymcaFootprints),
  entry(lm_jpmorgan_chase_tower_dallasSpec, lm_jpmorgan_chase_tower_dallasPalettes, lm_jpmorgan_chase_tower_dallasFootprints),
  entry(lm_kaknas_towerSpec, lm_kaknas_towerPalettes, lm_kaknas_towerFootprints),
  entry(lm_kansas_city_city_hallSpec, lm_kansas_city_city_hallPalettes, lm_kansas_city_city_hallFootprints),
  entry(lm_kauffman_center_kansas_citySpec, lm_kauffman_center_kansas_cityPalettes, lm_kauffman_center_kansas_cityFootprints),
  entry(lm_kista_science_towerSpec, lm_kista_science_towerPalettes, lm_kista_science_towerFootprints),
  entry(lm_koekelberg_basilicaSpec, lm_koekelberg_basilicaPalettes, lm_koekelberg_basilicaFootprints),
  entry(lm_la_rosaledaSpec, lm_la_rosaledaPalettes, lm_la_rosaledaFootprints),
  entry(lm_library_of_birminghamSpec, lm_library_of_birminghamPalettes, lm_library_of_birminghamFootprints),
  entry(lm_liege_guilleminsSpec, lm_liege_guilleminsPalettes, lm_liege_guilleminsFootprints),
  entry(lm_london_stadiumSpec, lm_london_stadiumPalettes, lm_london_stadiumFootprints),
  entry(lm_lviv_town_hallSpec, lm_lviv_town_hallPalettes, lm_lviv_town_hallFootprints),
  entry(lm_maison_carree_nimesSpec, lm_maison_carree_nimesPalettes, lm_maison_carree_nimesFootprints),
  entry(lm_maison_de_la_radioSpec, lm_maison_de_la_radioPalettes, lm_maison_de_la_radioFootprints),
  entry(lm_malaga_cathedralSpec, lm_malaga_cathedralPalettes, lm_malaga_cathedralFootprints),
  entry(lm_markham_civic_centreSpec, lm_markham_civic_centrePalettes, lm_markham_civic_centreFootprints),
  entry(lm_mausoleum_carol_parkSpec, lm_mausoleum_carol_parkPalettes, lm_mausoleum_carol_parkFootprints),
  entry(lm_meyerson_symphony_centerSpec, lm_meyerson_symphony_centerPalettes, lm_meyerson_symphony_centerFootprints),
  entry(lm_mission_san_juan_capistranoSpec, lm_mission_san_juan_capistranoPalettes, lm_mission_san_juan_capistranoFootprints),
  entry(lm_mississauga_civic_centreSpec, lm_mississauga_civic_centrePalettes, lm_mississauga_civic_centreFootprints),
  entry(lm_mondriaan_towerSpec, lm_mondriaan_towerPalettes, lm_mondriaan_towerFootprints),
  entry(lm_moshe_aviv_towerSpec, lm_moshe_aviv_towerPalettes, lm_moshe_aviv_towerFootprints),
  entry(lm_moulin_neuf_terrebonneSpec, lm_moulin_neuf_terrebonnePalettes, lm_moulin_neuf_terrebonneFootprints),
  entry(lm_mt_bank_stadium_baltimoreSpec, lm_mt_bank_stadium_baltimorePalettes, lm_mt_bank_stadium_baltimoreFootprints),
  entry(lm_museo_arte_costarricenseSpec, lm_museo_arte_costarricensePalettes, lm_museo_arte_costarricenseFootprints),
  entry(lm_namur_saint_aubinSpec, lm_namur_saint_aubinPalettes, lm_namur_saint_aubinFootprints),
  entry(lm_national_library_romaniaSpec, lm_national_library_romaniaPalettes, lm_national_library_romaniaFootprints),
  entry(lm_national_space_centreSpec, lm_national_space_centrePalettes, lm_national_space_centreFootprints),
  entry(lm_national_theatre_bucharestSpec, lm_national_theatre_bucharestPalettes, lm_national_theatre_bucharestFootprints),
  entry(lm_national_theatre_londonSpec, lm_national_theatre_londonPalettes, lm_national_theatre_londonFootprints),
  entry(lm_nhow_amsterdam_raiSpec, lm_nhow_amsterdam_raiPalettes, lm_nhow_amsterdam_raiFootprints),
  entry(lm_nottingham_council_houseSpec, lm_nottingham_council_housePalettes, lm_nottingham_council_houseFootprints),
  entry(lm_nrg_stadiumSpec, lm_nrg_stadiumPalettes, lm_nrg_stadiumFootprints),
  entry(lm_ohio_stadiumSpec, lm_ohio_stadiumPalettes, lm_ohio_stadiumFootprints),
  entry(lm_olympiaturm_munichSpec, lm_olympiaturm_munichPalettes, lm_olympiaturm_munichFootprints),
  entry(lm_olympic_stadium_amsterdamSpec, lm_olympic_stadium_amsterdamPalettes, lm_olympic_stadium_amsterdamFootprints),
  entry(lm_one_canada_squareSpec, lm_one_canada_squarePalettes, lm_one_canada_squareFootprints),
  entry(lm_oriole_park_camden_yardsSpec, lm_oriole_park_camden_yardsPalettes, lm_oriole_park_camden_yardsFootprints),
  entry(lm_padrao_descobrimentosSpec, lm_padrao_descobrimentosPalettes, lm_padrao_descobrimentosFootprints),
  entry(lm_palais_de_l_isle_annecySpec, lm_palais_de_l_isle_annecyPalettes, lm_palais_de_l_isle_annecyFootprints),
  entry(lm_palais_de_la_porte_doreeSpec, lm_palais_de_la_porte_doreePalettes, lm_palais_de_la_porte_doreeFootprints),
  entry(lm_palais_des_congres_parisSpec, lm_palais_des_congres_parisPalettes, lm_palais_des_congres_parisFootprints),
  entry(lm_palais_des_papes_avignonSpec, lm_palais_des_papes_avignonPalettes, lm_palais_des_papes_avignonFootprints),
  entry(lm_palazzo_civilta_italianaSpec, lm_palazzo_civilta_italianaPalettes, lm_palazzo_civilta_italianaFootprints),
  entry(lm_parc_des_princesSpec, lm_parc_des_princesPalettes, lm_parc_des_princesFootprints),
  entry(lm_parlement_europeen_louise_weissSpec, lm_parlement_europeen_louise_weissPalettes, lm_parlement_europeen_louise_weissFootprints),
  entry(lm_parus_business_centreSpec, lm_parus_business_centrePalettes, lm_parus_business_centreFootprints),
  entry(lm_perris_depotSpec, lm_perris_depotPalettes, lm_perris_depotFootprints),
  entry(lm_phare_de_verzenaySpec, lm_phare_de_verzenayPalettes, lm_phare_de_verzenayFootprints),
  entry(lm_philharmonie_luxembourgSpec, lm_philharmonie_luxembourgPalettes, lm_philharmonie_luxembourgFootprints),
  entry(lm_place_bell_lavalSpec, lm_place_bell_lavalPalettes, lm_place_bell_lavalFootprints),
  entry(lm_pontsteigerSpec, lm_pontsteigerPalettes, lm_pontsteigerFootprints),
  entry(lm_port_coquitlam_city_hallSpec, lm_port_coquitlam_city_hallPalettes, lm_port_coquitlam_city_hallFootprints),
  entry(lm_porte_cailhau_bordeauxSpec, lm_porte_cailhau_bordeauxPalettes, lm_porte_cailhau_bordeauxFootprints),
  entry(lm_porte_de_la_craffeSpec, lm_porte_de_la_craffePalettes, lm_porte_de_la_craffeFootprints),
  entry(lm_portland_union_stationSpec, lm_portland_union_stationPalettes, lm_portland_union_stationFootprints),
  entry(lm_prime_tower_zurichSpec, lm_prime_tower_zurichPalettes, lm_prime_tower_zurichFootprints),
  entry(lm_pyramid_cestiusSpec, lm_pyramid_cestiusPalettes, lm_pyramid_cestiusFootprints),
  entry(lm_rai_eliciumSpec, lm_rai_eliciumPalettes, lm_rai_eliciumFootprints),
  entry(lm_red_brick_courthouse_rockvilleSpec, lm_red_brick_courthouse_rockvillePalettes, lm_red_brick_courthouse_rockvilleFootprints),
  entry(lm_rembrandt_towerSpec, lm_rembrandt_towerPalettes, lm_rembrandt_towerFootprints),
  entry(lm_renaissance_tower_dallasSpec, lm_renaissance_tower_dallasPalettes, lm_renaissance_tower_dallasFootprints),
  entry(lm_rhodes_state_office_towerSpec, lm_rhodes_state_office_towerPalettes, lm_rhodes_state_office_towerFootprints),
  entry(lm_riverside_fox_theaterSpec, lm_riverside_fox_theaterPalettes, lm_riverside_fox_theaterFootprints),
  entry(lm_sage_gatesheadSpec, lm_sage_gatesheadPalettes, lm_sage_gatesheadFootprints),
  entry(lm_saint_paul_cathedral_liegeSpec, lm_saint_paul_cathedral_liegePalettes, lm_saint_paul_cathedral_liegeFootprints),
  entry(lm_san_bernardino_county_courthouseSpec, lm_san_bernardino_county_courthousePalettes, lm_san_bernardino_county_courthouseFootprints),
  entry(lm_san_giovanni_lateranoSpec, lm_san_giovanni_lateranoPalettes, lm_san_giovanni_lateranoFootprints),
  entry(lm_san_pedro_claver_cartagenaSpec, lm_san_pedro_claver_cartagenaPalettes, lm_san_pedro_claver_cartagenaFootprints),
  entry(lm_sanford_stadiumSpec, lm_sanford_stadiumPalettes, lm_sanford_stadiumFootprints),
  entry(lm_santa_justa_liftSpec, lm_santa_justa_liftPalettes, lm_santa_justa_liftFootprints),
  entry(lm_santa_maria_maggioreSpec, lm_santa_maria_maggiorePalettes, lm_santa_maria_maggioreFootprints),
  entry(lm_savage_millSpec, lm_savage_millPalettes, lm_savage_millFootprints),
  entry(lm_seven_foot_knoll_lighthouseSpec, lm_seven_foot_knoll_lighthousePalettes, lm_seven_foot_knoll_lighthouseFootprints),
  entry(lm_shrine_of_the_bookSpec, lm_shrine_of_the_bookPalettes, lm_shrine_of_the_bookFootprints),
  entry(lm_siegestor_munichSpec, lm_siegestor_munichPalettes, lm_siegestor_munichFootprints),
  entry(lm_skytower_bucharestSpec, lm_skytower_bucharestPalettes, lm_skytower_bucharestFootprints),
  entry(lm_spire_of_dublinSpec, lm_spire_of_dublinPalettes, lm_spire_of_dublinFootprints),
  entry(lm_st_louis_union_stationSpec, lm_st_louis_union_stationPalettes, lm_st_louis_union_stationFootprints),
  entry(lm_st_michaels_church_clujSpec, lm_st_michaels_church_clujPalettes, lm_st_michaels_church_clujFootprints),
  entry(lm_stade_des_alpesSpec, lm_stade_des_alpesPalettes, lm_stade_des_alpesFootprints),
  entry(lm_stade_mayol_toulonSpec, lm_stade_mayol_toulonPalettes, lm_stade_mayol_toulonFootprints),
  entry(lm_stade_pierre_mauroySpec, lm_stade_pierre_mauroyPalettes, lm_stade_pierre_mauroyFootprints),
  entry(lm_stockholm_city_hallSpec, lm_stockholm_city_hallPalettes, lm_stockholm_city_hallFootprints),
  entry(lm_stone_mountain_carillonSpec, lm_stone_mountain_carillonPalettes, lm_stone_mountain_carillonFootprints),
  entry(lm_strat_tower_las_vegasSpec, lm_strat_tower_las_vegasPalettes, lm_strat_tower_las_vegasFootprints),
  entry(lm_stuttgart_hauptbahnhof_towerSpec, lm_stuttgart_hauptbahnhof_towerPalettes, lm_stuttgart_hauptbahnhof_towerFootprints),
  entry(lm_surrey_city_hallSpec, lm_surrey_city_hallPalettes, lm_surrey_city_hallFootprints),
  entry(lm_tagblatt_turm_stuttgartSpec, lm_tagblatt_turm_stuttgartPalettes, lm_tagblatt_turm_stuttgartFootprints),
  entry(lm_tate_modernSpec, lm_tate_modernPalettes, lm_tate_modernFootprints),
  entry(lm_tbilisi_tv_towerSpec, lm_tbilisi_tv_towerPalettes, lm_tbilisi_tv_towerFootprints),
  entry(lm_temple_saint_martin_montbeliardSpec, lm_temple_saint_martin_montbeliardPalettes, lm_temple_saint_martin_montbeliardFootprints),
  entry(lm_texas_star_ferris_wheelSpec, lm_texas_star_ferris_wheelPalettes, lm_texas_star_ferris_wheelFootprints),
  entry(lm_the_o2_londonSpec, lm_the_o2_londonPalettes, lm_the_o2_londonFootprints),
  entry(lm_the_rock_amsterdamSpec, lm_the_rock_amsterdamPalettes, lm_the_rock_amsterdamFootprints),
  entry(lm_toronto_ontario_temple_bramptonSpec, lm_toronto_ontario_temple_bramptonPalettes, lm_toronto_ontario_temple_bramptonFootprints),
  entry(lm_torre_caliSpec, lm_torre_caliPalettes, lm_torre_caliFootprints),
  entry(lm_torre_reloj_cartagenaSpec, lm_torre_reloj_cartagenaPalettes, lm_torre_reloj_cartagenaFootprints),
  entry(lm_torres_paseo_colonSpec, lm_torres_paseo_colonPalettes, lm_torres_paseo_colonFootprints),
  entry(lm_torrespanaSpec, lm_torrespanaPalettes, lm_torrespanaFootprints),
  entry(lm_tour_altoSpec, lm_tour_altoPalettes, lm_tour_altoFootprints),
  entry(lm_tour_bretagne_nantesSpec, lm_tour_bretagne_nantesPalettes, lm_tour_bretagne_nantesFootprints),
  entry(lm_tour_carpe_diemSpec, lm_tour_carpe_diemPalettes, lm_tour_carpe_diemFootprints),
  entry(lm_tour_cma_cgmSpec, lm_tour_cma_cgmPalettes, lm_tour_cma_cgmFootprints),
  entry(lm_tour_d2Spec, lm_tour_d2Palettes, lm_tour_d2Footprints),
  entry(lm_tour_de_la_miotteSpec, lm_tour_de_la_miottePalettes, lm_tour_de_la_miotteFootprints),
  entry(lm_tour_de_leurope_mulhouseSpec, lm_tour_de_leurope_mulhousePalettes, lm_tour_de_leurope_mulhouseFootprints),
  entry(lm_tour_de_lilleSpec, lm_tour_de_lillePalettes, lm_tour_de_lilleFootprints),
  entry(lm_tour_des_archives_rouenSpec, lm_tour_des_archives_rouenPalettes, lm_tour_des_archives_rouenFootprints),
  entry(lm_tour_du_midiSpec, lm_tour_du_midiPalettes, lm_tour_du_midiFootprints),
  entry(lm_tour_elithis_dijonSpec, lm_tour_elithis_dijonPalettes, lm_tour_elithis_dijonFootprints),
  entry(lm_tour_firstSpec, lm_tour_firstPalettes, lm_tour_firstFootprints),
  entry(lm_tour_la_marseillaiseSpec, lm_tour_la_marseillaisePalettes, lm_tour_la_marseillaiseFootprints),
  entry(lm_tour_lanterne_rochelleSpec, lm_tour_lanterne_rochellePalettes, lm_tour_lanterne_rochelleFootprints),
  entry(lm_tour_lu_nantesSpec, lm_tour_lu_nantesPalettes, lm_tour_lu_nantesFootprints),
  entry(lm_tour_metallique_fourviereSpec, lm_tour_metallique_fourvierePalettes, lm_tour_metallique_fourviereFootprints),
  entry(lm_tour_oxygeneSpec, lm_tour_oxygenePalettes, lm_tour_oxygeneFootprints),
  entry(lm_tour_paradis_liegeSpec, lm_tour_paradis_liegePalettes, lm_tour_paradis_liegeFootprints),
  entry(lm_tour_perret_grenobleSpec, lm_tour_perret_grenoblePalettes, lm_tour_perret_grenobleFootprints),
  entry(lm_tour_pey_berlandSpec, lm_tour_pey_berlandPalettes, lm_tour_pey_berlandFootprints),
  entry(lm_tour_royale_toulonSpec, lm_tour_royale_toulonPalettes, lm_tour_royale_toulonFootprints),
  entry(lm_tour_saint_aubin_angersSpec, lm_tour_saint_aubin_angersPalettes, lm_tour_saint_aubin_angersFootprints),
  entry(lm_tour_saint_gobainSpec, lm_tour_saint_gobainPalettes, lm_tour_saint_gobainFootprints),
  entry(lm_tour_saint_nicolas_rochelleSpec, lm_tour_saint_nicolas_rochellePalettes, lm_tour_saint_nicolas_rochelleFootprints),
  entry(lm_tour_t1Spec, lm_tour_t1Palettes, lm_tour_t1Footprints),
  entry(lm_tour_total_coupoleSpec, lm_tour_total_coupolePalettes, lm_tour_total_coupoleFootprints),
  entry(lm_tour_trinitySpec, lm_tour_trinityPalettes, lm_tour_trinityFootprints),
  entry(lm_tovrea_castleSpec, lm_tovrea_castlePalettes, lm_tovrea_castleFootprints),
  entry(lm_trethewey_houseSpec, lm_trethewey_housePalettes, lm_trethewey_houseFootprints),
  entry(lm_tribunal_de_parisSpec, lm_tribunal_de_parisPalettes, lm_tribunal_de_parisFootprints),
  entry(lm_tustin_south_hangarSpec, lm_tustin_south_hangarPalettes, lm_tustin_south_hangarFootprints),
  entry(lm_ucr_bell_towerSpec, lm_ucr_bell_towerPalettes, lm_ucr_bell_towerFootprints),
  entry(lm_uga_archSpec, lm_uga_archPalettes, lm_uga_archFootprints),
  entry(lm_vinoly_tower_amsterdamSpec, lm_vinoly_tower_amsterdamPalettes, lm_vinoly_tower_amsterdamFootprints),
  entry(lm_walter_reed_tower_bethesdaSpec, lm_walter_reed_tower_bethesdaPalettes, lm_walter_reed_tower_bethesdaFootprints),
  entry(lm_walton_historic_courthouseSpec, lm_walton_historic_courthousePalettes, lm_walton_historic_courthouseFootprints),
  entry(lm_will_rogers_memorial_centerSpec, lm_will_rogers_memorial_centerPalettes, lm_will_rogers_memorial_centerFootprints),
  entry(lm_winspear_opera_houseSpec, lm_winspear_opera_housePalettes, lm_winspear_opera_houseFootprints),
  entry(lm_ziggo_domeSpec, lm_ziggo_domePalettes, lm_ziggo_domeFootprints),
  entry(lm_ziggurat_west_sacramentoSpec, lm_ziggurat_west_sacramentoPalettes, lm_ziggurat_west_sacramentoFootprints),
  entry(lm_aqueduc_de_roquefavourSpec, lm_aqueduc_de_roquefavourPalettes, lm_aqueduc_de_roquefavourFootprints),
  entry(lm_aqueduc_saint_clement_montpellierSpec, lm_aqueduc_saint_clement_montpellierPalettes, lm_aqueduc_saint_clement_montpellierFootprints),
  entry(lm_arbre_blanc_montpellierSpec, lm_arbre_blanc_montpellierPalettes, lm_arbre_blanc_montpellierFootprints),
  entry(lm_arc_de_triomphe_montpellierSpec, lm_arc_de_triomphe_montpellierPalettes, lm_arc_de_triomphe_montpellierFootprints),
  entry(lm_cathedrale_la_major_marseilleSpec, lm_cathedrale_la_major_marseillePalettes, lm_cathedrale_la_major_marseilleFootprints),
  entry(lm_chateau_du_haut_koenigsbourgSpec, lm_chateau_du_haut_koenigsbourgPalettes, lm_chateau_du_haut_koenigsbourgFootprints),
  entry(lm_koifhus_colmarSpec, lm_koifhus_colmarPalettes, lm_koifhus_colmarFootprints),
  entry(lm_maison_pfister_colmarSpec, lm_maison_pfister_colmarPalettes, lm_maison_pfister_colmarFootprints),
  entry(lm_stade_velodrome_marseilleSpec, lm_stade_velodrome_marseillePalettes, lm_stade_velodrome_marseilleFootprints),
  entry(lm_1250_rene_levesque_montrealSpec, lm_1250_rene_levesque_montrealPalettes, lm_1250_rene_levesque_montrealFootprints),
  entry(lm_abbaye_de_hautecombeSpec, lm_abbaye_de_hautecombePalettes, lm_abbaye_de_hautecombeFootprints),
  entry(lm_abbaye_saint_victor_marseilleSpec, lm_abbaye_saint_victor_marseillePalettes, lm_abbaye_saint_victor_marseilleFootprints),
  entry(lm_aerogare_du_bourgetSpec, lm_aerogare_du_bourgetPalettes, lm_aerogare_du_bourgetFootprints),
  entry(lm_aeroport_bordeaux_merignacSpec, lm_aeroport_bordeaux_merignacPalettes, lm_aeroport_bordeaux_merignacFootprints),
  entry(lm_aeroport_caen_carpiquetSpec, lm_aeroport_caen_carpiquetPalettes, lm_aeroport_caen_carpiquetFootprints),
  entry(lm_aeroport_chambery_savoieSpec, lm_aeroport_chambery_savoiePalettes, lm_aeroport_chambery_savoieFootprints),
  entry(lm_aeroport_de_perpignanSpec, lm_aeroport_de_perpignanPalettes, lm_aeroport_de_perpignanFootprints),
  entry(lm_aeroport_de_rennesSpec, lm_aeroport_de_rennesPalettes, lm_aeroport_de_rennesFootprints),
  entry(lm_aeroport_grenoble_alpes_isereSpec, lm_aeroport_grenoble_alpes_iserePalettes, lm_aeroport_grenoble_alpes_isereFootprints),
  entry(lm_aeroport_lille_lesquinSpec, lm_aeroport_lille_lesquinPalettes, lm_aeroport_lille_lesquinFootprints),
  entry(lm_aeroport_lyon_saint_exuperySpec, lm_aeroport_lyon_saint_exuperyPalettes, lm_aeroport_lyon_saint_exuperyFootprints),
  entry(lm_aeroport_marseille_provenceSpec, lm_aeroport_marseille_provencePalettes, lm_aeroport_marseille_provenceFootprints),
  entry(lm_aeroport_montpellierSpec, lm_aeroport_montpellierPalettes, lm_aeroport_montpellierFootprints),
  entry(lm_aeroport_nantes_atlantiqueSpec, lm_aeroport_nantes_atlantiquePalettes, lm_aeroport_nantes_atlantiqueFootprints),
  entry(lm_aeroport_nice_cote_d_azurSpec, lm_aeroport_nice_cote_d_azurPalettes, lm_aeroport_nice_cote_d_azurFootprints),
  entry(lm_aeroport_pau_pyreneesSpec, lm_aeroport_pau_pyreneesPalettes, lm_aeroport_pau_pyreneesFootprints),
  entry(lm_aeroport_quebec_jean_lesageSpec, lm_aeroport_quebec_jean_lesagePalettes, lm_aeroport_quebec_jean_lesageFootprints),
  entry(lm_aeroport_roland_garros_reunionSpec, lm_aeroport_roland_garros_reunionPalettes, lm_aeroport_roland_garros_reunionFootprints),
  entry(lm_aeroport_strasbourgSpec, lm_aeroport_strasbourgPalettes, lm_aeroport_strasbourgFootprints),
  entry(lm_aeroport_toulouse_blagnacSpec, lm_aeroport_toulouse_blagnacPalettes, lm_aeroport_toulouse_blagnacFootprints),
  entry(lm_aeroportul_henri_coandaSpec, lm_aeroportul_henri_coandaPalettes, lm_aeroportul_henri_coandaFootprints),
  entry(lm_aga_khan_museumSpec, lm_aga_khan_museumPalettes, lm_aga_khan_museumFootprints),
  entry(lm_allianz_rivieraSpec, lm_allianz_rivieraPalettes, lm_allianz_rivieraFootprints),
  entry(lm_american_cathedral_parisSpec, lm_american_cathedral_parisPalettes, lm_american_cathedral_parisFootprints),
  entry(lm_amphitheatre_de_frejusSpec, lm_amphitheatre_de_frejusPalettes, lm_amphitheatre_de_frejusFootprints),
  entry(lm_ancien_hotel_de_ville_saint_denisSpec, lm_ancien_hotel_de_ville_saint_denisPalettes, lm_ancien_hotel_de_ville_saint_denisFootprints),
  entry(lm_arco_da_rua_augustaSpec, lm_arco_da_rua_augustaPalettes, lm_arco_da_rua_augustaFootprints),
  entry(lm_arenes_d_arlesSpec, lm_arenes_d_arlesPalettes, lm_arenes_d_arlesFootprints),
  entry(lm_ascenseur_strepy_thieuSpec, lm_ascenseur_strepy_thieuPalettes, lm_ascenseur_strepy_thieuFootprints),
  entry(lm_bank_of_montreal_head_officeSpec, lm_bank_of_montreal_head_officePalettes, lm_bank_of_montreal_head_officeFootprints),
  entry(lm_barrage_vauban_strasbourgSpec, lm_barrage_vauban_strasbourgPalettes, lm_barrage_vauban_strasbourgFootprints),
  entry(lm_barriere_du_troneSpec, lm_barriere_du_tronePalettes, lm_barriere_du_troneFootprints),
  entry(lm_basilique_de_la_dauradeSpec, lm_basilique_de_la_dauradePalettes, lm_basilique_de_la_dauradeFootprints),
  entry(lm_basilique_notre_dame_de_la_victoire_saint_raphaelSpec, lm_basilique_notre_dame_de_la_victoire_saint_raphaelPalettes, lm_basilique_notre_dame_de_la_victoire_saint_raphaelFootprints),
  entry(lm_basilique_notre_dame_du_portSpec, lm_basilique_notre_dame_du_portPalettes, lm_basilique_notre_dame_du_portFootprints),
  entry(lm_basilique_saint_denisSpec, lm_basilique_saint_denisPalettes, lm_basilique_saint_denisFootprints),
  entry(lm_basilique_saint_epvre_nancySpec, lm_basilique_saint_epvre_nancyPalettes, lm_basilique_saint_epvre_nancyFootprints),
  entry(lm_basilique_saint_martin_d_ainaySpec, lm_basilique_saint_martin_d_ainayPalettes, lm_basilique_saint_martin_d_ainayFootprints),
  entry(lm_basilique_saint_michel_bordeauxSpec, lm_basilique_saint_michel_bordeauxPalettes, lm_basilique_saint_michel_bordeauxFootprints),
  entry(lm_basilique_saint_nicolas_de_nantesSpec, lm_basilique_saint_nicolas_de_nantesPalettes, lm_basilique_saint_nicolas_de_nantesFootprints),
  entry(lm_basilique_saint_patrick_montrealSpec, lm_basilique_saint_patrick_montrealPalettes, lm_basilique_saint_patrick_montrealFootprints),
  entry(lm_basilique_sainte_anne_varennesSpec, lm_basilique_sainte_anne_varennesPalettes, lm_basilique_sainte_anne_varennesFootprints),
  entry(lm_basilique_sainte_clotildeSpec, lm_basilique_sainte_clotildePalettes, lm_basilique_sainte_clotildeFootprints),
  entry(lm_basilique_sainte_therese_lisieuxSpec, lm_basilique_sainte_therese_lisieuxPalettes, lm_basilique_sainte_therese_lisieuxFootprints),
  entry(lm_bastille_grenobleSpec, lm_bastille_grenoblePalettes, lm_bastille_grenobleFootprints),
  entry(lm_beffroi_arrasSpec, lm_beffroi_arrasPalettes, lm_beffroi_arrasFootprints),
  entry(lm_beffroi_chambre_de_commerce_lilleSpec, lm_beffroi_chambre_de_commerce_lillePalettes, lm_beffroi_chambre_de_commerce_lilleFootprints),
  entry(lm_beffroi_de_bethuneSpec, lm_beffroi_de_bethunePalettes, lm_beffroi_de_bethuneFootprints),
  entry(lm_beffroi_de_charleroiSpec, lm_beffroi_de_charleroiPalettes, lm_beffroi_de_charleroiFootprints),
  entry(lm_beffroi_de_monsSpec, lm_beffroi_de_monsPalettes, lm_beffroi_de_monsFootprints),
  entry(lm_beffroi_douaiSpec, lm_beffroi_douaiPalettes, lm_beffroi_douaiFootprints),
  entry(lm_berlaymontSpec, lm_berlaymontPalettes, lm_berlaymontFootprints),
  entry(lm_biblioteca_centrala_universitara_bucurestiSpec, lm_biblioteca_centrala_universitara_bucurestiPalettes, lm_biblioteca_centrala_universitara_bucurestiFootprints),
  entry(lm_billy_bishop_airport_terminalSpec, lm_billy_bishop_airport_terminalPalettes, lm_billy_bishop_airport_terminalFootprints),
  entry(lm_biserica_kretzulescuSpec, lm_biserica_kretzulescuPalettes, lm_biserica_kretzulescuFootprints),
  entry(lm_bmo_fieldSpec, lm_bmo_fieldPalettes, lm_bmo_fieldFootprints),
  entry(lm_brussels_airportSpec, lm_brussels_airportPalettes, lm_brussels_airportFootprints),
  entry(lm_brussels_south_charleroi_airportSpec, lm_brussels_south_charleroi_airportPalettes, lm_brussels_south_charleroi_airportFootprints),
  entry(lm_butte_du_lion_waterlooSpec, lm_butte_du_lion_waterlooPalettes, lm_butte_du_lion_waterlooFootprints),
  entry(lm_canada_life_building_torontoSpec, lm_canada_life_building_torontoPalettes, lm_canada_life_building_torontoFootprints),
  entry(lm_carlton_cannesSpec, lm_carlton_cannesPalettes, lm_carlton_cannesFootprints),
  entry(lm_casino_de_deauvilleSpec, lm_casino_de_deauvillePalettes, lm_casino_de_deauvilleFootprints),
  entry(lm_casino_de_monte_carloSpec, lm_casino_de_monte_carloPalettes, lm_casino_de_monte_carloFootprints),
  entry(lm_casino_grand_cercleSpec, lm_casino_grand_cerclePalettes, lm_casino_grand_cercleFootprints),
  entry(lm_castillet_perpignanSpec, lm_castillet_perpignanPalettes, lm_castillet_perpignanFootprints),
  entry(lm_cathedrale_christ_church_montrealSpec, lm_cathedrale_christ_church_montrealPalettes, lm_cathedrale_christ_church_montrealFootprints),
  entry(lm_cathedrale_de_la_resurrection_evrySpec, lm_cathedrale_de_la_resurrection_evryPalettes, lm_cathedrale_de_la_resurrection_evryFootprints),
  entry(lm_cathedrale_de_nantesSpec, lm_cathedrale_de_nantesPalettes, lm_cathedrale_de_nantesFootprints),
  entry(lm_cathedrale_de_toulonSpec, lm_cathedrale_de_toulonPalettes, lm_cathedrale_de_toulonFootprints),
  entry(lm_cathedrale_notre_dame_et_saint_vaast_arrasSpec, lm_cathedrale_notre_dame_et_saint_vaast_arrasPalettes, lm_cathedrale_notre_dame_et_saint_vaast_arrasFootprints),
  entry(lm_cathedrale_notre_dame_grenobleSpec, lm_cathedrale_notre_dame_grenoblePalettes, lm_cathedrale_notre_dame_grenobleFootprints),
  entry(lm_cathedrale_saint_andre_bordeauxSpec, lm_cathedrale_saint_andre_bordeauxPalettes, lm_cathedrale_saint_andre_bordeauxFootprints),
  entry(lm_cathedrale_saint_etienne_de_meauxSpec, lm_cathedrale_saint_etienne_de_meauxPalettes, lm_cathedrale_saint_etienne_de_meauxFootprints),
  entry(lm_cathedrale_saint_etienne_toulouseSpec, lm_cathedrale_saint_etienne_toulousePalettes, lm_cathedrale_saint_etienne_toulouseFootprints),
  entry(lm_cathedrale_saint_francois_de_sales_chamberySpec, lm_cathedrale_saint_francois_de_sales_chamberyPalettes, lm_cathedrale_saint_francois_de_sales_chamberyFootprints),
  entry(lm_cathedrale_saint_hyacintheSpec, lm_cathedrale_saint_hyacinthePalettes, lm_cathedrale_saint_hyacintheFootprints),
  entry(lm_cathedrale_saint_jeromeSpec, lm_cathedrale_saint_jeromePalettes, lm_cathedrale_saint_jeromeFootprints),
  entry(lm_cathedrale_saint_louis_de_versaillesSpec, lm_cathedrale_saint_louis_de_versaillesPalettes, lm_cathedrale_saint_louis_de_versaillesFootprints),
  entry(lm_cathedrale_saint_maclou_de_pontoiseSpec, lm_cathedrale_saint_maclou_de_pontoisePalettes, lm_cathedrale_saint_maclou_de_pontoiseFootprints),
  entry(lm_cathedrale_saint_maurice_vienneSpec, lm_cathedrale_saint_maurice_viennePalettes, lm_cathedrale_saint_maurice_vienneFootprints),
  entry(lm_cathedrale_saint_nicolas_niceSpec, lm_cathedrale_saint_nicolas_nicePalettes, lm_cathedrale_saint_nicolas_niceFootprints),
  entry(lm_cathedrale_saint_pierre_de_lisieuxSpec, lm_cathedrale_saint_pierre_de_lisieuxPalettes, lm_cathedrale_saint_pierre_de_lisieuxFootprints),
  entry(lm_cathedrale_saint_pierre_de_rennesSpec, lm_cathedrale_saint_pierre_de_rennesPalettes, lm_cathedrale_saint_pierre_de_rennesFootprints),
  entry(lm_cathedrale_saint_pierre_montpellierSpec, lm_cathedrale_saint_pierre_montpellierPalettes, lm_cathedrale_saint_pierre_montpellierFootprints),
  entry(lm_cathedrale_saint_sauveur_aixSpec, lm_cathedrale_saint_sauveur_aixPalettes, lm_cathedrale_saint_sauveur_aixFootprints),
  entry(lm_cathedrale_saints_michel_et_guduleSpec, lm_cathedrale_saints_michel_et_gudulePalettes, lm_cathedrale_saints_michel_et_guduleFootprints),
  entry(lm_cathedrale_trois_rivieresSpec, lm_cathedrale_trois_rivieresPalettes, lm_cathedrale_trois_rivieresFootprints),
  entry(lm_cdg_terminal_1Spec, lm_cdg_terminal_1Palettes, lm_cdg_terminal_1Footprints),
  entry(lm_cdg_terminal_2Spec, lm_cdg_terminal_2Palettes, lm_cdg_terminal_2Footprints),
  entry(lm_centre_videotronSpec, lm_centre_videotronPalettes, lm_centre_videotronFootprints),
  entry(lm_chapelle_bon_secours_montrealSpec, lm_chapelle_bon_secours_montrealPalettes, lm_chapelle_bon_secours_montrealFootprints),
  entry(lm_chapelle_de_la_sorbonneSpec, lm_chapelle_de_la_sorbonnePalettes, lm_chapelle_de_la_sorbonneFootprints),
  entry(lm_chateau_borely_marseilleSpec, lm_chateau_borely_marseillePalettes, lm_chateau_borely_marseilleFootprints),
  entry(lm_chateau_d_annecySpec, lm_chateau_d_annecyPalettes, lm_chateau_d_annecyFootprints),
  entry(lm_chateau_d_eau_toulouseSpec, lm_chateau_d_eau_toulousePalettes, lm_chateau_d_eau_toulouseFootprints),
  entry(lm_chateau_d_ifSpec, lm_chateau_d_ifPalettes, lm_chateau_d_ifFootprints),
  entry(lm_chateau_de_beaucaireSpec, lm_chateau_de_beaucairePalettes, lm_chateau_de_beaucaireFootprints),
  entry(lm_chateau_de_chantillySpec, lm_chateau_de_chantillyPalettes, lm_chateau_de_chantillyFootprints),
  entry(lm_chateau_de_fontainebleauSpec, lm_chateau_de_fontainebleauPalettes, lm_chateau_de_fontainebleauFootprints),
  entry(lm_chateau_de_maisons_laffitteSpec, lm_chateau_de_maisons_laffittePalettes, lm_chateau_de_maisons_laffitteFootprints),
  entry(lm_chateau_de_pauSpec, lm_chateau_de_pauPalettes, lm_chateau_de_pauFootprints),
  entry(lm_chateau_de_rambouilletSpec, lm_chateau_de_rambouilletPalettes, lm_chateau_de_rambouilletFootprints),
  entry(lm_chateau_de_saint_germain_en_layeSpec, lm_chateau_de_saint_germain_en_layePalettes, lm_chateau_de_saint_germain_en_layeFootprints),
  entry(lm_chateau_de_sceauxSpec, lm_chateau_de_sceauxPalettes, lm_chateau_de_sceauxFootprints),
  entry(lm_chateau_de_tarasconSpec, lm_chateau_de_tarasconPalettes, lm_chateau_de_tarasconFootprints),
  entry(lm_chateau_de_vizilleSpec, lm_chateau_de_vizillePalettes, lm_chateau_de_vizilleFootprints),
  entry(lm_chateau_des_ducs_de_bretagneSpec, lm_chateau_des_ducs_de_bretagnePalettes, lm_chateau_des_ducs_de_bretagneFootprints),
  entry(lm_chateau_des_ducs_de_savoieSpec, lm_chateau_des_ducs_de_savoiePalettes, lm_chateau_des_ducs_de_savoieFootprints),
  entry(lm_chateau_montbeliardSpec, lm_chateau_montbeliardPalettes, lm_chateau_montbeliardFootprints),
  entry(lm_chateau_vaux_le_vicomteSpec, lm_chateau_vaux_le_vicomtePalettes, lm_chateau_vaux_le_vicomteFootprints),
  entry(lm_cinquantenaire_arcadeSpec, lm_cinquantenaire_arcadePalettes, lm_cinquantenaire_arcadeFootprints),
  entry(lm_cirque_d_hiverSpec, lm_cirque_d_hiverPalettes, lm_cirque_d_hiverFootprints),
  entry(lm_citadelle_de_quebecSpec, lm_citadelle_de_quebecPalettes, lm_citadelle_de_quebecFootprints),
  entry(lm_citadelle_lion_belfortSpec, lm_citadelle_lion_belfortPalettes, lm_citadelle_lion_belfortFootprints),
  entry(lm_cite_des_sciences_geodeSpec, lm_cite_des_sciences_geodePalettes, lm_cite_des_sciences_geodeFootprints),
  entry(lm_cite_radieuse_marseilleSpec, lm_cite_radieuse_marseillePalettes, lm_cite_radieuse_marseilleFootprints),
  entry(lm_cnit_la_defenseSpec, lm_cnit_la_defensePalettes, lm_cnit_la_defenseFootprints),
  entry(lm_coeur_defenseSpec, lm_coeur_defensePalettes, lm_coeur_defenseFootprints),
  entry(lm_collegiale_saint_martin_colmarSpec, lm_collegiale_saint_martin_colmarPalettes, lm_collegiale_saint_martin_colmarFootprints),
  entry(lm_collegiale_saint_thiebaut_thannSpec, lm_collegiale_saint_thiebaut_thannPalettes, lm_collegiale_saint_thiebaut_thannFootprints),
  entry(lm_colonne_vendomeSpec, lm_colonne_vendomePalettes, lm_colonne_vendomeFootprints),
  entry(lm_commerce_court_northSpec, lm_commerce_court_northPalettes, lm_commerce_court_northFootprints),
  entry(lm_court_philippe_chatrierSpec, lm_court_philippe_chatrierPalettes, lm_court_philippe_chatrierFootprints),
  entry(lm_croix_du_mont_royalSpec, lm_croix_du_mont_royalPalettes, lm_croix_du_mont_royalFootprints),
  entry(lm_ecole_militaire_parisSpec, lm_ecole_militaire_parisPalettes, lm_ecole_militaire_parisFootprints),
  entry(lm_edifice_aldredSpec, lm_edifice_aldredPalettes, lm_edifice_aldredFootprints),
  entry(lm_edifice_price_quebecSpec, lm_edifice_price_quebecPalettes, lm_edifice_price_quebecFootprints),
  entry(lm_eglise_de_la_trinite_parisSpec, lm_eglise_de_la_trinite_parisPalettes, lm_eglise_de_la_trinite_parisFootprints),
  entry(lm_eglise_du_val_de_graceSpec, lm_eglise_du_val_de_gracePalettes, lm_eglise_du_val_de_graceFootprints),
  entry(lm_eglise_saint_etienne_du_montSpec, lm_eglise_saint_etienne_du_montPalettes, lm_eglise_saint_etienne_du_montFootprints),
  entry(lm_eglise_saint_eustacheSpec, lm_eglise_saint_eustachePalettes, lm_eglise_saint_eustacheFootprints),
  entry(lm_eglise_saint_germain_des_presSpec, lm_eglise_saint_germain_des_presPalettes, lm_eglise_saint_germain_des_presFootprints),
  entry(lm_eglise_saint_nizier_lyonSpec, lm_eglise_saint_nizier_lyonPalettes, lm_eglise_saint_nizier_lyonFootprints),
  entry(lm_eglise_saint_paul_strasbourgSpec, lm_eglise_saint_paul_strasbourgPalettes, lm_eglise_saint_paul_strasbourgFootprints),
  entry(lm_eglise_saint_sulpiceSpec, lm_eglise_saint_sulpicePalettes, lm_eglise_saint_sulpiceFootprints),
  entry(lm_eglise_saint_vincent_de_paul_parisSpec, lm_eglise_saint_vincent_de_paul_parisPalettes, lm_eglise_saint_vincent_de_paul_parisFootprints),
  entry(lm_eglise_sainte_foy_selestatSpec, lm_eglise_sainte_foy_selestatPalettes, lm_eglise_sainte_foy_selestatFootprints),
  entry(lm_estacade_champlainSpec, lm_estacade_champlainPalettes, lm_estacade_champlainFootprints),
  entry(lm_estacao_do_rossioSpec, lm_estacao_do_rossioPalettes, lm_estacao_do_rossioFootprints),
  entry(lm_euroairport_basel_mulhouseSpec, lm_euroairport_basel_mulhousePalettes, lm_euroairport_basel_mulhouseFootprints),
  entry(lm_fontaine_de_la_rotonde_aixSpec, lm_fontaine_de_la_rotonde_aixPalettes, lm_fontaine_de_la_rotonde_aixFootprints),
  entry(lm_fontaine_des_elephantsSpec, lm_fontaine_des_elephantsPalettes, lm_fontaine_des_elephantsFootprints),
  entry(lm_fontaine_saint_michelSpec, lm_fontaine_saint_michelPalettes, lm_fontaine_saint_michelFootprints),
  entry(lm_fort_carre_antibesSpec, lm_fort_carre_antibesPalettes, lm_fort_carre_antibesFootprints),
  entry(lm_fort_saint_andre_villeneuveSpec, lm_fort_saint_andre_villeneuvePalettes, lm_fort_saint_andre_villeneuveFootprints),
  entry(lm_fort_saint_nicolas_marseilleSpec, lm_fort_saint_nicolas_marseillePalettes, lm_fort_saint_nicolas_marseilleFootprints),
  entry(lm_galeries_lafayette_haussmannSpec, lm_galeries_lafayette_haussmannPalettes, lm_galeries_lafayette_haussmannFootprints),
  entry(lm_gara_de_nord_bucurestiSpec, lm_gara_de_nord_bucurestiPalettes, lm_gara_de_nord_bucurestiFootprints),
  entry(lm_gare_aix_en_provence_tgvSpec, lm_gare_aix_en_provence_tgvPalettes, lm_gare_aix_en_provence_tgvFootprints),
  entry(lm_gare_avignon_tgvSpec, lm_gare_avignon_tgvPalettes, lm_gare_avignon_tgvFootprints),
  entry(lm_gare_belfort_montbeliard_tgvSpec, lm_gare_belfort_montbeliard_tgvPalettes, lm_gare_belfort_montbeliard_tgvFootprints),
  entry(lm_gare_d_aix_les_bainsSpec, lm_gare_d_aix_les_bainsPalettes, lm_gare_d_aix_les_bainsFootprints),
  entry(lm_gare_d_annecySpec, lm_gare_d_annecyPalettes, lm_gare_d_annecyFootprints),
  entry(lm_gare_d_arrasSpec, lm_gare_d_arrasPalettes, lm_gare_d_arrasFootprints),
  entry(lm_gare_d_austerlitzSpec, lm_gare_d_austerlitzPalettes, lm_gare_d_austerlitzFootprints),
  entry(lm_gare_de_bruxelles_midiSpec, lm_gare_de_bruxelles_midiPalettes, lm_gare_de_bruxelles_midiFootprints),
  entry(lm_gare_de_caenSpec, lm_gare_de_caenPalettes, lm_gare_de_caenFootprints),
  entry(lm_gare_de_cannesSpec, lm_gare_de_cannesPalettes, lm_gare_de_cannesFootprints),
  entry(lm_gare_de_chamberySpec, lm_gare_de_chamberyPalettes, lm_gare_de_chamberyFootprints),
  entry(lm_gare_de_charleroi_centralSpec, lm_gare_de_charleroi_centralPalettes, lm_gare_de_charleroi_centralFootprints),
  entry(lm_gare_de_colmarSpec, lm_gare_de_colmarPalettes, lm_gare_de_colmarFootprints),
  entry(lm_gare_de_douaiSpec, lm_gare_de_douaiPalettes, lm_gare_de_douaiFootprints),
  entry(lm_gare_de_grenobleSpec, lm_gare_de_grenoblePalettes, lm_gare_de_grenobleFootprints),
  entry(lm_gare_de_l_estSpec, lm_gare_de_l_estPalettes, lm_gare_de_l_estFootprints),
  entry(lm_gare_de_lensSpec, lm_gare_de_lensPalettes, lm_gare_de_lensFootprints),
  entry(lm_gare_de_luxembourgSpec, lm_gare_de_luxembourgPalettes, lm_gare_de_luxembourgFootprints),
  entry(lm_gare_de_lyon_part_dieuSpec, lm_gare_de_lyon_part_dieuPalettes, lm_gare_de_lyon_part_dieuFootprints),
  entry(lm_gare_de_lyon_perracheSpec, lm_gare_de_lyon_perrachePalettes, lm_gare_de_lyon_perracheFootprints),
  entry(lm_gare_de_marne_la_vallee_chessySpec, lm_gare_de_marne_la_vallee_chessyPalettes, lm_gare_de_marne_la_vallee_chessyFootprints),
  entry(lm_gare_de_monsSpec, lm_gare_de_monsPalettes, lm_gare_de_monsFootprints),
  entry(lm_gare_de_mulhouseSpec, lm_gare_de_mulhousePalettes, lm_gare_de_mulhouseFootprints),
  entry(lm_gare_de_namurSpec, lm_gare_de_namurPalettes, lm_gare_de_namurFootprints),
  entry(lm_gare_de_nancySpec, lm_gare_de_nancyPalettes, lm_gare_de_nancyFootprints),
  entry(lm_gare_de_nantesSpec, lm_gare_de_nantesPalettes, lm_gare_de_nantesFootprints),
  entry(lm_gare_de_nice_villeSpec, lm_gare_de_nice_villePalettes, lm_gare_de_nice_villeFootprints),
  entry(lm_gare_de_nimesSpec, lm_gare_de_nimesPalettes, lm_gare_de_nimesFootprints),
  entry(lm_gare_de_pauSpec, lm_gare_de_pauPalettes, lm_gare_de_pauFootprints),
  entry(lm_gare_de_perpignanSpec, lm_gare_de_perpignanPalettes, lm_gare_de_perpignanFootprints),
  entry(lm_gare_de_rennesSpec, lm_gare_de_rennesPalettes, lm_gare_de_rennesFootprints),
  entry(lm_gare_de_roubaixSpec, lm_gare_de_roubaixPalettes, lm_gare_de_roubaixFootprints),
  entry(lm_gare_de_saint_etienne_chateaucreuxSpec, lm_gare_de_saint_etienne_chateaucreuxPalettes, lm_gare_de_saint_etienne_chateaucreuxFootprints),
  entry(lm_gare_de_strasbourgSpec, lm_gare_de_strasbourgPalettes, lm_gare_de_strasbourgFootprints),
  entry(lm_gare_de_toulonSpec, lm_gare_de_toulonPalettes, lm_gare_de_toulonFootprints),
  entry(lm_gare_de_tourcoingSpec, lm_gare_de_tourcoingPalettes, lm_gare_de_tourcoingFootprints),
  entry(lm_gare_de_trouville_deauvilleSpec, lm_gare_de_trouville_deauvillePalettes, lm_gare_de_trouville_deauvilleFootprints),
  entry(lm_gare_de_valenciennesSpec, lm_gare_de_valenciennesPalettes, lm_gare_de_valenciennesFootprints),
  entry(lm_gare_de_versailles_chantiersSpec, lm_gare_de_versailles_chantiersPalettes, lm_gare_de_versailles_chantiersFootprints),
  entry(lm_gare_de_versailles_chateau_rive_gaucheSpec, lm_gare_de_versailles_chateau_rive_gauchePalettes, lm_gare_de_versailles_chateau_rive_gaucheFootprints),
  entry(lm_gare_du_nordSpec, lm_gare_du_nordPalettes, lm_gare_du_nordFootprints),
  entry(lm_gare_jean_talon_montrealSpec, lm_gare_jean_talon_montrealPalettes, lm_gare_jean_talon_montrealFootprints),
  entry(lm_gare_lille_europeSpec, lm_gare_lille_europePalettes, lm_gare_lille_europeFootprints),
  entry(lm_gare_lille_flandresSpec, lm_gare_lille_flandresPalettes, lm_gare_lille_flandresFootprints),
  entry(lm_gare_lyon_saint_exupery_tgvSpec, lm_gare_lyon_saint_exupery_tgvPalettes, lm_gare_lyon_saint_exupery_tgvFootprints),
  entry(lm_gare_matabiau_toulouseSpec, lm_gare_matabiau_toulousePalettes, lm_gare_matabiau_toulouseFootprints),
  entry(lm_gare_montparnasseSpec, lm_gare_montparnassePalettes, lm_gare_montparnasseFootprints),
  entry(lm_gare_montpellier_saint_rochSpec, lm_gare_montpellier_saint_rochPalettes, lm_gare_montpellier_saint_rochFootprints),
  entry(lm_gare_montpellier_sud_de_franceSpec, lm_gare_montpellier_sud_de_francePalettes, lm_gare_montpellier_sud_de_franceFootprints),
  entry(lm_gare_saint_charles_marseilleSpec, lm_gare_saint_charles_marseillePalettes, lm_gare_saint_charles_marseilleFootprints),
  entry(lm_gare_saint_jean_bordeauxSpec, lm_gare_saint_jean_bordeauxPalettes, lm_gare_saint_jean_bordeauxFootprints),
  entry(lm_gare_saint_lazareSpec, lm_gare_saint_lazarePalettes, lm_gare_saint_lazareFootprints),
  entry(lm_gare_windsor_montrealSpec, lm_gare_windsor_montrealPalettes, lm_gare_windsor_montrealFootprints),
  entry(lm_grand_theatre_bordeauxSpec, lm_grand_theatre_bordeauxPalettes, lm_grand_theatre_bordeauxFootprints),
  entry(lm_grand_theatre_de_quebecSpec, lm_grand_theatre_de_quebecPalettes, lm_grand_theatre_de_quebecFootprints),
  entry(lm_grand_trianonSpec, lm_grand_trianonPalettes, lm_grand_trianonFootprints),
  entry(lm_grande_bibliotheque_montrealSpec, lm_grande_bibliotheque_montrealPalettes, lm_grande_bibliotheque_montrealFootprints),
  entry(lm_grande_galerie_de_l_evolutionSpec, lm_grande_galerie_de_l_evolutionPalettes, lm_grande_galerie_de_l_evolutionFootprints),
  entry(lm_grande_halle_de_la_villetteSpec, lm_grande_halle_de_la_villettePalettes, lm_grande_halle_de_la_villetteFootprints),
  entry(lm_grande_mosquee_de_parisSpec, lm_grande_mosquee_de_parisPalettes, lm_grande_mosquee_de_parisFootprints),
  entry(lm_grande_pyramide_la_grande_motteSpec, lm_grande_pyramide_la_grande_mottePalettes, lm_grande_pyramide_la_grande_motteFootprints),
  entry(lm_groupama_stadiumSpec, lm_groupama_stadiumPalettes, lm_groupama_stadiumFootprints),
  entry(lm_grue_titan_jauneSpec, lm_grue_titan_jaunePalettes, lm_grue_titan_jauneFootprints),
  entry(lm_halle_aux_grains_toulouseSpec, lm_halle_aux_grains_toulousePalettes, lm_halle_aux_grains_toulouseFootprints),
  entry(lm_halle_olympique_albertvilleSpec, lm_halle_olympique_albertvillePalettes, lm_halle_olympique_albertvilleFootprints),
  entry(lm_halle_tony_garnierSpec, lm_halle_tony_garnierPalettes, lm_halle_tony_garnierFootprints),
  entry(lm_hamilton_go_centreSpec, lm_hamilton_go_centrePalettes, lm_hamilton_go_centreFootprints),
  entry(lm_hotel_d_assezatSpec, lm_hotel_d_assezatPalettes, lm_hotel_d_assezatFootprints),
  entry(lm_hotel_de_la_marineSpec, lm_hotel_de_la_marinePalettes, lm_hotel_de_la_marineFootprints),
  entry(lm_hotel_de_region_montpellierSpec, lm_hotel_de_region_montpellierPalettes, lm_hotel_de_region_montpellierFootprints),
  entry(lm_hotel_de_ville_de_bruxellesSpec, lm_hotel_de_ville_de_bruxellesPalettes, lm_hotel_de_ville_de_bruxellesFootprints),
  entry(lm_hotel_de_ville_de_rennesSpec, lm_hotel_de_ville_de_rennesPalettes, lm_hotel_de_ville_de_rennesFootprints),
  entry(lm_hotel_de_ville_lyonSpec, lm_hotel_de_ville_lyonPalettes, lm_hotel_de_ville_lyonFootprints),
  entry(lm_hotel_de_ville_marseilleSpec, lm_hotel_de_ville_marseillePalettes, lm_hotel_de_ville_marseilleFootprints),
  entry(lm_hotel_de_ville_montpellierSpec, lm_hotel_de_ville_montpellierPalettes, lm_hotel_de_ville_montpellierFootprints),
  entry(lm_hotel_de_ville_roubaixSpec, lm_hotel_de_ville_roubaixPalettes, lm_hotel_de_ville_roubaixFootprints),
  entry(lm_hotel_de_ville_saint_etienneSpec, lm_hotel_de_ville_saint_etiennePalettes, lm_hotel_de_ville_saint_etienneFootprints),
  entry(lm_hotel_dieu_saint_jacques_toulouseSpec, lm_hotel_dieu_saint_jacques_toulousePalettes, lm_hotel_dieu_saint_jacques_toulouseFootprints),
  entry(lm_hotel_le_concorde_quebecSpec, lm_hotel_le_concorde_quebecPalettes, lm_hotel_le_concorde_quebecFootprints),
  entry(lm_hotel_lutetiaSpec, lm_hotel_lutetiaPalettes, lm_hotel_lutetiaFootprints),
  entry(lm_l_tower_torontoSpec, lm_l_tower_torontoPalettes, lm_l_tower_torontoFootprints),
  entry(lm_la_piscine_roubaixSpec, lm_la_piscine_roubaixPalettes, lm_la_piscine_roubaixFootprints),
  entry(lm_la_samaritaineSpec, lm_la_samaritainePalettes, lm_la_samaritaineFootprints),
  entry(lm_la_seine_musicaleSpec, lm_la_seine_musicalePalettes, lm_la_seine_musicaleFootprints),
  entry(lm_la_station_ile_des_soeursSpec, lm_la_station_ile_des_soeursPalettes, lm_la_station_ile_des_soeursFootprints),
  entry(lm_ldlc_arenaSpec, lm_ldlc_arenaPalettes, lm_ldlc_arenaFootprints),
  entry(lm_le_bon_marcheSpec, lm_le_bon_marchePalettes, lm_le_bon_marcheFootprints),
  entry(lm_le_silo_marseilleSpec, lm_le_silo_marseillePalettes, lm_le_silo_marseilleFootprints),
  entry(lm_les_champs_libres_rennesSpec, lm_les_champs_libres_rennesPalettes, lm_les_champs_libres_rennesFootprints),
  entry(lm_les_horizons_rennesSpec, lm_les_horizons_rennesPalettes, lm_les_horizons_rennesFootprints),
  entry(lm_lisbon_airport_terminal_1Spec, lm_lisbon_airport_terminal_1Palettes, lm_lisbon_airport_terminal_1Footprints),
  entry(lm_louvre_lensSpec, lm_louvre_lensPalettes, lm_louvre_lensFootprints),
  entry(lm_manege_militaire_quebecSpec, lm_manege_militaire_quebecPalettes, lm_manege_militaire_quebecFootprints),
  entry(lm_matmut_atlantiqueSpec, lm_matmut_atlantiquePalettes, lm_matmut_atlantiqueFootprints),
  entry(lm_mc2_grenobleSpec, lm_mc2_grenoblePalettes, lm_mc2_grenobleFootprints),
  entry(lm_mcgill_arts_buildingSpec, lm_mcgill_arts_buildingPalettes, lm_mcgill_arts_buildingFootprints),
  entry(lm_meca_bordeauxSpec, lm_meca_bordeauxPalettes, lm_meca_bordeauxFootprints),
  entry(lm_mediatheque_jose_cabanisSpec, lm_mediatheque_jose_cabanisPalettes, lm_mediatheque_jose_cabanisFootprints),
  entry(lm_memorial_de_vimySpec, lm_memorial_de_vimyPalettes, lm_memorial_de_vimyFootprints),
  entry(lm_mont_sainte_odileSpec, lm_mont_sainte_odilePalettes, lm_mont_sainte_odileFootprints),
  entry(lm_montreal_trudeau_airportSpec, lm_montreal_trudeau_airportPalettes, lm_montreal_trudeau_airportFootprints),
  entry(lm_monument_a_la_republique_parisSpec, lm_monument_a_la_republique_parisPalettes, lm_monument_a_la_republique_parisFootprints),
  entry(lm_mosteiro_dos_jeronimosSpec, lm_mosteiro_dos_jeronimosPalettes, lm_mosteiro_dos_jeronimosFootprints),
  entry(lm_moulin_rougeSpec, lm_moulin_rougePalettes, lm_moulin_rougeFootprints),
  entry(lm_musee_de_grenobleSpec, lm_musee_de_grenoblePalettes, lm_musee_de_grenobleFootprints),
  entry(lm_musee_de_la_civilisationSpec, lm_musee_de_la_civilisationPalettes, lm_musee_de_la_civilisationFootprints),
  entry(lm_musee_de_la_romanite_nimesSpec, lm_musee_de_la_romanite_nimesPalettes, lm_musee_de_la_romanite_nimesFootprints),
  entry(lm_musee_unterlinden_colmarSpec, lm_musee_unterlinden_colmarPalettes, lm_musee_unterlinden_colmarFootprints),
  entry(lm_new_york_life_building_montrealSpec, lm_new_york_life_building_montrealPalettes, lm_new_york_life_building_montrealFootprints),
  entry(lm_notre_dame_de_la_treilleSpec, lm_notre_dame_de_la_treillePalettes, lm_notre_dame_de_la_treilleFootprints),
  entry(lm_nouvelle_route_littoral_reunionSpec, lm_nouvelle_route_littoral_reunionPalettes, lm_nouvelle_route_littoral_reunionFootprints, lm_nouvelle_route_littoral_reunionRoad),
  entry(lm_observatoire_de_parisSpec, lm_observatoire_de_parisPalettes, lm_observatoire_de_parisFootprints),
  entry(lm_opera_comedie_montpellierSpec, lm_opera_comedie_montpellierPalettes, lm_opera_comedie_montpellierFootprints),
  entry(lm_opera_de_lilleSpec, lm_opera_de_lillePalettes, lm_opera_de_lilleFootprints),
  entry(lm_opera_de_marseilleSpec, lm_opera_de_marseillePalettes, lm_opera_de_marseilleFootprints),
  entry(lm_opera_de_niceSpec, lm_opera_de_nicePalettes, lm_opera_de_niceFootprints),
  entry(lm_opera_de_rennesSpec, lm_opera_de_rennesPalettes, lm_opera_de_rennesFootprints),
  entry(lm_opera_de_toulonSpec, lm_opera_de_toulonPalettes, lm_opera_de_toulonFootprints),
  entry(lm_orly_terminal_4Spec, lm_orly_terminal_4Palettes, lm_orly_terminal_4Footprints),
  entry(lm_osgoode_hall_torontoSpec, lm_osgoode_hall_torontoPalettes, lm_osgoode_hall_torontoFootprints),
  entry(lm_palais_brongniartSpec, lm_palais_brongniartPalettes, lm_palais_brongniartFootprints),
  entry(lm_palais_d_ienaSpec, lm_palais_d_ienaPalettes, lm_palais_d_ienaFootprints),
  entry(lm_palais_de_justice_bruxellesSpec, lm_palais_de_justice_bruxellesPalettes, lm_palais_de_justice_bruxellesFootprints),
  entry(lm_palais_de_justice_historique_lyonSpec, lm_palais_de_justice_historique_lyonPalettes, lm_palais_de_justice_historique_lyonFootprints),
  entry(lm_palais_de_l_europe_strasbourgSpec, lm_palais_de_l_europe_strasbourgPalettes, lm_palais_de_l_europe_strasbourgFootprints),
  entry(lm_palais_de_la_bourse_lyonSpec, lm_palais_de_la_bourse_lyonPalettes, lm_palais_de_la_bourse_lyonFootprints),
  entry(lm_palais_de_la_bourse_marseilleSpec, lm_palais_de_la_bourse_marseillePalettes, lm_palais_de_la_bourse_marseilleFootprints),
  entry(lm_palais_de_la_mediterranee_niceSpec, lm_palais_de_la_mediterranee_nicePalettes, lm_palais_de_la_mediterranee_niceFootprints),
  entry(lm_palais_de_tokyoSpec, lm_palais_de_tokyoPalettes, lm_palais_de_tokyoFootprints),
  entry(lm_palais_des_beaux_arts_de_lilleSpec, lm_palais_des_beaux_arts_de_lillePalettes, lm_palais_des_beaux_arts_de_lilleFootprints),
  entry(lm_palais_des_festivals_cannesSpec, lm_palais_des_festivals_cannesPalettes, lm_palais_des_festivals_cannesFootprints),
  entry(lm_palais_des_rois_de_majorqueSpec, lm_palais_des_rois_de_majorquePalettes, lm_palais_des_rois_de_majorqueFootprints),
  entry(lm_palais_des_sports_grenobleSpec, lm_palais_des_sports_grenoblePalettes, lm_palais_des_sports_grenobleFootprints),
  entry(lm_palais_du_pharoSpec, lm_palais_du_pharoPalettes, lm_palais_du_pharoFootprints),
  entry(lm_palais_du_rhinSpec, lm_palais_du_rhinPalettes, lm_palais_du_rhinFootprints),
  entry(lm_palais_longchampSpec, lm_palais_longchampPalettes, lm_palais_longchampFootprints),
  entry(lm_palais_parlement_dauphineSpec, lm_palais_parlement_dauphinePalettes, lm_palais_parlement_dauphineFootprints),
  entry(lm_palais_rohan_bordeauxSpec, lm_palais_rohan_bordeauxPalettes, lm_palais_rohan_bordeauxFootprints),
  entry(lm_palais_rohan_strasbourgSpec, lm_palais_rohan_strasbourgPalettes, lm_palais_rohan_strasbourgFootprints),
  entry(lm_palais_royalSpec, lm_palais_royalPalettes, lm_palais_royalFootprints),
  entry(lm_palais_royal_de_bruxellesSpec, lm_palais_royal_de_bruxellesPalettes, lm_palais_royal_de_bruxellesFootprints),
  entry(lm_palais_saint_georges_rennesSpec, lm_palais_saint_georges_rennesPalettes, lm_palais_saint_georges_rennesFootprints),
  entry(lm_paris_la_defense_arenaSpec, lm_paris_la_defense_arenaPalettes, lm_paris_la_defense_arenaFootprints),
  entry(lm_parlement_de_bretagne_rennesSpec, lm_parlement_de_bretagne_rennesPalettes, lm_parlement_de_bretagne_rennesFootprints),
  entry(lm_passerelle_debillySpec, lm_passerelle_debillyPalettes, lm_passerelle_debillyFootprints),
  entry(lm_passerelle_deux_rives_strasbourgSpec, lm_passerelle_deux_rives_strasbourgPalettes, lm_passerelle_deux_rives_strasbourgFootprints),
  entry(lm_passerelle_palais_de_justice_lyonSpec, lm_passerelle_palais_de_justice_lyonPalettes, lm_passerelle_palais_de_justice_lyonFootprints),
  entry(lm_passerelle_simone_de_beauvoirSpec, lm_passerelle_simone_de_beauvoirPalettes, lm_passerelle_simone_de_beauvoirFootprints),
  entry(lm_philharmonie_de_parisSpec, lm_philharmonie_de_parisPalettes, lm_philharmonie_de_parisFootprints),
  entry(lm_place_de_la_bourse_bordeauxSpec, lm_place_de_la_bourse_bordeauxPalettes, lm_place_de_la_bourse_bordeauxFootprints),
  entry(lm_place_des_arts_montrealSpec, lm_place_des_arts_montrealPalettes, lm_place_des_arts_montrealFootprints),
  entry(lm_place_des_vosgesSpec, lm_place_des_vosgesPalettes, lm_place_des_vosgesFootprints),
  entry(lm_place_stanislas_nancySpec, lm_place_stanislas_nancyPalettes, lm_place_stanislas_nancyFootprints),
  entry(lm_plan_incline_de_ronquieresSpec, lm_plan_incline_de_ronquieresPalettes, lm_plan_incline_de_ronquieresFootprints),
  entry(lm_pont_au_changeSpec, lm_pont_au_changePalettes, lm_pont_au_changeFootprints, lm_pont_au_changeRoad),
  entry(lm_pont_bonaparte_lyonSpec, lm_pont_bonaparte_lyonPalettes, lm_pont_bonaparte_lyonFootprints, lm_pont_bonaparte_lyonRoad),
  entry(lm_pont_charles_de_gaulle_montrealSpec, lm_pont_charles_de_gaulle_montrealPalettes, lm_pont_charles_de_gaulle_montrealFootprints, lm_pont_charles_de_gaulle_montrealRoad),
  entry(lm_pont_d_austerlitzSpec, lm_pont_d_austerlitzPalettes, lm_pont_d_austerlitzFootprints, lm_pont_d_austerlitzRoad),
  entry(lm_pont_de_chevireSpec, lm_pont_de_chevirePalettes, lm_pont_de_chevireFootprints, lm_pont_de_chevireRoad),
  entry(lm_pont_de_la_cailleSpec, lm_pont_de_la_caillePalettes, lm_pont_de_la_cailleFootprints),
  entry(lm_pont_de_la_concorde_montrealSpec, lm_pont_de_la_concorde_montrealPalettes, lm_pont_de_la_concorde_montrealFootprints, lm_pont_de_la_concorde_montrealRoad),
  entry(lm_pont_de_la_guillotiereSpec, lm_pont_de_la_guillotierePalettes, lm_pont_de_la_guillotiereFootprints, lm_pont_de_la_guillotiereRoad),
  entry(lm_pont_de_leurope_strasbourgSpec, lm_pont_de_leurope_strasbourgPalettes, lm_pont_de_leurope_strasbourgFootprints, lm_pont_de_leurope_strasbourgRoad),
  entry(lm_pont_de_neuillySpec, lm_pont_de_neuillyPalettes, lm_pont_de_neuillyFootprints, lm_pont_de_neuillyRoad),
  entry(lm_pont_de_pierre_bordeauxSpec, lm_pont_de_pierre_bordeauxPalettes, lm_pont_de_pierre_bordeauxFootprints, lm_pont_de_pierre_bordeauxRoad),
  entry(lm_pont_de_saint_nazaireSpec, lm_pont_de_saint_nazairePalettes, lm_pont_de_saint_nazaireFootprints, lm_pont_de_saint_nazaireRoad),
  entry(lm_pont_de_sullySpec, lm_pont_de_sullyPalettes, lm_pont_de_sullyFootprints, lm_pont_de_sullyRoad),
  entry(lm_pont_de_tolbiacSpec, lm_pont_de_tolbiacPalettes, lm_pont_de_tolbiacFootprints, lm_pont_de_tolbiacRoad),
  entry(lm_pont_des_amours_annecySpec, lm_pont_des_amours_annecyPalettes, lm_pont_des_amours_annecyFootprints),
  entry(lm_pont_des_artsSpec, lm_pont_des_artsPalettes, lm_pont_des_artsFootprints),
  entry(lm_pont_du_gardSpec, lm_pont_du_gardPalettes, lm_pont_du_gardFootprints),
  entry(lm_pont_du_gariglianoSpec, lm_pont_du_gariglianoPalettes, lm_pont_du_gariglianoFootprints, lm_pont_du_gariglianoRoad),
  entry(lm_pont_francois_mitterrand_bordeauxSpec, lm_pont_francois_mitterrand_bordeauxPalettes, lm_pont_francois_mitterrand_bordeauxFootprints, lm_pont_francois_mitterrand_bordeauxRoad),
  entry(lm_pont_gouinSpec, lm_pont_gouinPalettes, lm_pont_gouinFootprints, lm_pont_gouinRoad),
  entry(lm_pont_ile_d_orleansSpec, lm_pont_ile_d_orleansPalettes, lm_pont_ile_d_orleansFootprints, lm_pont_ile_d_orleansRoad),
  entry(lm_pont_jacques_chaban_delmasSpec, lm_pont_jacques_chaban_delmasPalettes, lm_pont_jacques_chaban_delmasFootprints, lm_pont_jacques_chaban_delmasRoad),
  entry(lm_pont_lachapelleSpec, lm_pont_lachapellePalettes, lm_pont_lachapelleFootprints, lm_pont_lachapelleRoad),
  entry(lm_pont_lafayette_lyonSpec, lm_pont_lafayette_lyonPalettes, lm_pont_lafayette_lyonFootprints, lm_pont_lafayette_lyonRoad),
  entry(lm_pont_marieSpec, lm_pont_mariePalettes, lm_pont_marieFootprints, lm_pont_marieRoad),
  entry(lm_pont_mederic_martinSpec, lm_pont_mederic_martinPalettes, lm_pont_mederic_martinFootprints, lm_pont_mederic_martinRoad),
  entry(lm_pont_olivier_charbonneauSpec, lm_pont_olivier_charbonneauPalettes, lm_pont_olivier_charbonneauFootprints, lm_pont_olivier_charbonneauRoad),
  entry(lm_pont_saint_benezetSpec, lm_pont_saint_benezetPalettes, lm_pont_saint_benezetFootprints),
  entry(lm_pont_saint_jean_bordeauxSpec, lm_pont_saint_jean_bordeauxPalettes, lm_pont_saint_jean_bordeauxFootprints, lm_pont_saint_jean_bordeauxRoad),
  entry(lm_pont_viauSpec, lm_pont_viauPalettes, lm_pont_viauFootprints, lm_pont_viauRoad),
  entry(lm_pont_wilson_lyonSpec, lm_pont_wilson_lyonPalettes, lm_pont_wilson_lyonFootprints, lm_pont_wilson_lyonRoad),
  entry(lm_ponts_couverts_strasbourgSpec, lm_ponts_couverts_strasbourgPalettes, lm_ponts_couverts_strasbourgFootprints),
  entry(lm_porte_d_aix_marseilleSpec, lm_porte_d_aix_marseillePalettes, lm_porte_d_aix_marseilleFootprints),
  entry(lm_porte_d_auguste_nimesSpec, lm_porte_d_auguste_nimesPalettes, lm_porte_d_auguste_nimesFootprints),
  entry(lm_porte_de_bourgogne_bordeauxSpec, lm_porte_de_bourgogne_bordeauxPalettes, lm_porte_de_bourgogne_bordeauxFootprints),
  entry(lm_porte_de_hal_bruxellesSpec, lm_porte_de_hal_bruxellesPalettes, lm_porte_de_hal_bruxellesFootprints),
  entry(lm_porte_de_paris_lilleSpec, lm_porte_de_paris_lillePalettes, lm_porte_de_paris_lilleFootprints),
  entry(lm_porte_royale_citadelle_de_lilleSpec, lm_porte_royale_citadelle_de_lillePalettes, lm_porte_royale_citadelle_de_lilleFootprints),
  entry(lm_porte_saint_denisSpec, lm_porte_saint_denisPalettes, lm_porte_saint_denisFootprints),
  entry(lm_porte_saint_louis_quebecSpec, lm_porte_saint_louis_quebecPalettes, lm_porte_saint_louis_quebecFootprints),
  entry(lm_porte_saint_martinSpec, lm_porte_saint_martinPalettes, lm_porte_saint_martinFootprints),
  entry(lm_portes_mordelaisesSpec, lm_portes_mordelaisesPalettes, lm_portes_mordelaisesFootprints),
  entry(lm_prefecture_de_l_isereSpec, lm_prefecture_de_l_iserePalettes, lm_prefecture_de_l_isereFootprints),
  entry(lm_princes_gatesSpec, lm_princes_gatesPalettes, lm_princes_gatesFootprints),
  entry(lm_printemps_haussmannSpec, lm_printemps_haussmannPalettes, lm_printemps_haussmannFootprints),
  entry(lm_rc_harris_water_treatment_plantSpec, lm_rc_harris_water_treatment_plantPalettes, lm_rc_harris_water_treatment_plantFootprints),
  entry(lm_roazhon_parkSpec, lm_roazhon_parkPalettes, lm_roazhon_parkFootprints),
  entry(lm_rotonde_de_la_villetteSpec, lm_rotonde_de_la_villettePalettes, lm_rotonde_de_la_villetteFootprints),
  entry(lm_roy_thomson_hallSpec, lm_roy_thomson_hallPalettes, lm_roy_thomson_hallFootprints),
  entry(lm_royal_bank_building_montrealSpec, lm_royal_bank_building_montrealPalettes, lm_royal_bank_building_montrealFootprints),
  entry(lm_silo_no_5_montrealSpec, lm_silo_no_5_montrealPalettes, lm_silo_no_5_montrealFootprints),
  entry(lm_st_james_cathedral_torontoSpec, lm_st_james_cathedral_torontoPalettes, lm_st_james_cathedral_torontoFootprints),
  entry(lm_st_michaels_cathedral_torontoSpec, lm_st_michaels_cathedral_torontoPalettes, lm_st_michaels_cathedral_torontoFootprints),
  entry(lm_stade_bollaert_delelisSpec, lm_stade_bollaert_delelisPalettes, lm_stade_bollaert_delelisFootprints),
  entry(lm_stade_de_la_beaujoireSpec, lm_stade_de_la_beaujoirePalettes, lm_stade_de_la_beaujoireFootprints),
  entry(lm_stade_de_la_meinauSpec, lm_stade_de_la_meinauPalettes, lm_stade_de_la_meinauFootprints),
  entry(lm_stade_ernest_wallonSpec, lm_stade_ernest_wallonPalettes, lm_stade_ernest_wallonFootprints),
  entry(lm_stade_geoffroy_guichardSpec, lm_stade_geoffroy_guichardPalettes, lm_stade_geoffroy_guichardFootprints),
  entry(lm_stade_marcel_michelinSpec, lm_stade_marcel_michelinPalettes, lm_stade_marcel_michelinFootprints),
  entry(lm_stade_michel_d_ornanoSpec, lm_stade_michel_d_ornanoPalettes, lm_stade_michel_d_ornanoFootprints),
  entry(lm_stade_percival_molson_montrealSpec, lm_stade_percival_molson_montrealPalettes, lm_stade_percival_molson_montrealFootprints),
  entry(lm_stade_saputo_montrealSpec, lm_stade_saputo_montrealPalettes, lm_stade_saputo_montrealFootprints),
  entry(lm_stadium_de_toulouseSpec, lm_stadium_de_toulousePalettes, lm_stadium_de_toulouseFootprints),
  entry(lm_station_brossard_remSpec, lm_station_brossard_remPalettes, lm_station_brossard_remFootprints),
  entry(lm_sun_life_building_montrealSpec, lm_sun_life_building_montrealPalettes, lm_sun_life_building_montrealFootprints),
  entry(lm_temple_auguste_et_livie_vienneSpec, lm_temple_auguste_et_livie_viennePalettes, lm_temple_auguste_et_livie_vienneFootprints),
  entry(lm_temple_saint_etienne_mulhouseSpec, lm_temple_saint_etienne_mulhousePalettes, lm_temple_saint_etienne_mulhouseFootprints),
  entry(lm_terminal_yhu_saint_hubertSpec, lm_terminal_yhu_saint_hubertPalettes, lm_terminal_yhu_saint_hubertFootprints),
  entry(lm_theatre_antique_d_orangeSpec, lm_theatre_antique_d_orangePalettes, lm_theatre_antique_d_orangeFootprints),
  entry(lm_theatre_des_celestinsSpec, lm_theatre_des_celestinsPalettes, lm_theatre_des_celestinsFootprints),
  entry(lm_theatre_graslinSpec, lm_theatre_graslinPalettes, lm_theatre_graslinFootprints),
  entry(lm_toronto_pearson_terminal_1Spec, lm_toronto_pearson_terminal_1Palettes, lm_toronto_pearson_terminal_1Footprints),
  entry(lm_toronto_pearson_terminal_3Spec, lm_toronto_pearson_terminal_3Palettes, lm_toronto_pearson_terminal_3Footprints),
  entry(lm_tour_cibc_montrealSpec, lm_tour_cibc_montrealPalettes, lm_tour_cibc_montrealFootprints),
  entry(lm_tour_de_constance_aigues_mortesSpec, lm_tour_de_constance_aigues_mortesPalettes, lm_tour_de_constance_aigues_mortesFootprints),
  entry(lm_tour_de_l_horloge_aixSpec, lm_tour_de_l_horloge_aixPalettes, lm_tour_de_l_horloge_aixFootprints),
  entry(lm_tour_de_la_bourse_montrealSpec, lm_tour_de_la_bourse_montrealPalettes, lm_tour_de_la_bourse_montrealFootprints),
  entry(lm_tour_heklaSpec, lm_tour_heklaPalettes, lm_tour_heklaFootprints),
  entry(lm_tour_magne_nimesSpec, lm_tour_magne_nimesPalettes, lm_tour_magne_nimesFootprints),
  entry(lm_tour_majungaSpec, lm_tour_majungaPalettes, lm_tour_majungaFootprints),
  entry(lm_tour_saint_jacquesSpec, lm_tour_saint_jacquesPalettes, lm_tour_saint_jacquesFootprints),
  entry(lm_tour_swiss_life_lyonSpec, lm_tour_swiss_life_lyonPalettes, lm_tour_swiss_life_lyonFootprints),
  entry(lm_tour_thiers_nancySpec, lm_tour_thiers_nancyPalettes, lm_tour_thiers_nancyFootprints),
  entry(lm_tour_to_lyonSpec, lm_tour_to_lyonPalettes, lm_tour_to_lyonFootprints),
  entry(lm_tour_zamanskySpec, lm_tour_zamanskyPalettes, lm_tour_zamanskyFootprints),
  entry(lm_tours_duoSpec, lm_tours_duoPalettes, lm_tours_duoFootprints),
  entry(lm_tours_ile_verte_grenobleSpec, lm_tours_ile_verte_grenoblePalettes, lm_tours_ile_verte_grenobleFootprints),
  entry(lm_unionville_stationSpec, lm_unionville_stationPalettes, lm_unionville_stationFootprints),
  entry(lm_velodrome_national_saint_quentin_en_yvelinesSpec, lm_velodrome_national_saint_quentin_en_yvelinesPalettes, lm_velodrome_national_saint_quentin_en_yvelinesFootprints),
  entry(lm_viaduc_d_austerlitzSpec, lm_viaduc_d_austerlitzPalettes, lm_viaduc_d_austerlitzFootprints),
  entry(lm_viaduc_de_caronteSpec, lm_viaduc_de_carontePalettes, lm_viaduc_de_caronteFootprints),
  entry(lm_viaduc_de_nogent_sur_marneSpec, lm_viaduc_de_nogent_sur_marnePalettes, lm_viaduc_de_nogent_sur_marneFootprints),
  entry(lm_vieille_bourse_de_lilleSpec, lm_vieille_bourse_de_lillePalettes, lm_vieille_bourse_de_lilleFootprints),
  entry(lm_vieille_charite_marseilleSpec, lm_vieille_charite_marseillePalettes, lm_vieille_charite_marseilleFootprints),
]);

export const topCitiesLandmark = (id) => TOP_CITIES_LANDMARKS.find((l) => l.id === id) || null;
