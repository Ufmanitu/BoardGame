# STATE
Utolsó kész lépés: S006 · Verzió: S006 · 2026-12-01

## Fájl-index (API)
- data-terrain.js: TERRAIN, TERRAIN_IDS, isValidTerrainId, getTerrain, validateTerrainTable
- board-map.js: createMap(seed), validateMap, hexesInRadius2, terrainCounts; HexCell {q,r,terrain,contested,key}; map.get/key/neighbors/setContested/isContested, radius=2 (19 hex)
- game-marker.js: createMarkerSystem(map) → {createMarker(playerId,hex), moveMarker, removeMarker, listOnHex(q,r), listByPlayer, contestedHexes, all, syncContested}; Marker {id,playerId,q,r}; contested = ≥2 different players on same hex (auto-written to map)
- version.js: VERSION, VERSION_DATE

## Hangolt értékek
- forest biomass=3, underground=true, color=#2d6a4f
- flower biomass=2, underground=false, color=#e9c46a
- river biomass=2, underground=false, color=#457b9d
- marsh biomass=2, underground=true, color=#606c38
- open biomass=1, underground=true, color=#a8dadc
- map: radius=2, 19 hex, bag forest/flower/river/marsh=4, open=3; default seed=42

## Ismert hibák
(nincs)

## Megjegyzés
S001–S003 még nincs kész. S004–S006 adat + map + marker. Következő: S007 vagy "Következő".
test-marker.js: 32/32 zöld (node).
