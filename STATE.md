# STATE
Utolsó kész lépés: S005 · Verzió: S005 · 2026-12-01

## Fájl-index (API)
- data-terrain.js: TERRAIN, TERRAIN_IDS, isValidTerrainId, getTerrain, validateTerrainTable
- board-map.js: createMap(seed), validateMap, hexesInRadius2, terrainCounts; HexCell {q,r,terrain,contested,key}; map.get/key/neighbors/setContested/isContested, radius=2 (19 hex)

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
S001–S003 még nincs kész. S004–S005 adat + map. Következő: S006 vagy "Következő".
