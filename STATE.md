# STATE
Utolsó kész lépés: S008 · Verzió: S008 · 2026-12-01

## Fájl-index (API)
- data-terrain.js: TERRAIN, TERRAIN_IDS, isValidTerrainId, getTerrain, validateTerrainTable
- board-map.js: createMap(seed), validateMap, hexesInRadius2, terrainCounts; HexCell {q,r,terrain,contested,key}; map.get/key/neighbors/setContested/isContested, radius=2 (19 hex)
- game-marker.js: createMarkerSystem(map) → {createMarker(playerId,hex), moveMarker, removeMarker, listOnHex(q,r), listByPlayer, contestedHexes, all, syncContested}; Marker {id,playerId,q,r}; contested = ≥2 different players on same hex (auto-written to map)
- game-hero.js: createHero(playerId, stats?, position?), moveHero, applyDamage, heal, isDead, DEFAULT_HERO_STATS; Hero {id,playerId,health,maxHealth,baseAttack,q,r}
- game-turn.js: PHASES, createTurn(playerCount?, startingPlayer?), onPhase, advancePhase, setPhase, isActionPhase, advanceFullTurn; TurnState {phaseIndex, phase, turnNumber, currentPlayer, playerCount, hooks}
- version.js: VERSION, VERSION_DATE

## Hangolt értékek
- forest biomass=3, underground=true, color=#2d6a4f
- flower biomass=2, underground=false, color=#e9c46a
- river biomass=2, underground=false, color=#457b9d
- marsh biomass=2, underground=true, color=#606c38
- open biomass=1, underground=true, color=#a8dadc
- map: radius=2, 19 hex, bag forest/flower/river/marsh=4, open=3; default seed=42
- hero defaults: health=10, baseAttack=2
- phases: Event → Production → Action → Danger → Maintenance (wrap + turn++ + player rotate)

## Ismert hibák
(nincs)

## Megjegyzés
S001–S003 még nincs kész. S004–S008 adat + map + marker + hero + turn. Következő: S009 vagy "Következő".
test-marker.js: 32/32 zöld. test-hero.js: 28/28 zöld. test-turn.js: 38/38 zöld (node).
