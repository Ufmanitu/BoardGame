# STATE
Utolsó kész lépés: S003 · Verzió: S003 · 2026-12-01

## Fájl-index (API)
- index.html: canvas#game 1280×720, modul ./main.js, pixelated, fekete keret
- version.js: VERSION='S003', VERSION_DATE='2026-12-01'
- core-screen.js: VIRTUAL_W=1280, VIRTUAL_H=720, computeScale(w,h)->egész ≥1, createScreen(canvas)->{canvas,ctx,scale,width,height,resize}
- core-input.js: ACTIONS, DEFAULT_KEYS[2], DEFAULT_PAD {interact:0, ability1:2, ability2:1, menu:9}, DEADZONE=0.3, Input(target?, gamepads?). setKeys(p,map), setPadButtons(map), update(), get(p)->{x,y, interact,ability1,ability2,menu, *Pressed}. x− bal (A), x+ jobb (D), y− fel, y+ le. Ellentétes billentyű kiolt; |v|>1 normalizál. Gamepad tengely a billentyűt felülírja, ha nem 0. Élek: *Pressed csak a lenyomás képkockáján.
- core-debug.js: TEXTS.hu/en, t(kulcs), getLang(), setLang('hu'|'en'), initDebug() (window error, unhandledrejection, L váltja a nyelvet), logError(msg), showReport(title, lines, ok), copyText(t), createFps()->{value, sample(dt)} 0.5 s ablak
- board-hex.js: HEX_SIZE=48 (középpont→csúcs), pointy-top. axialToCube(q,r), cubeToAxial(x,y,z), cubeDistance(a,b), axialDistance(a,b), AXIAL_DIRS[6], neighbors(q,r), neighbor(q,r,dir), cubeRound(x,y,z), hexToPixel(q,r,size?), pixelToHex(px,py,size?), hexCorners(cx,cy,size?), hexKey(q,r), hexRing(cq,cr,radius), hexSpiral(cq,cr,radius). Tiszta logika, nincs DOM.
- render-hex.js: TERRAIN_COLORS (placeholder), worldToScreen(wx,wy,cam), drawHex(ctx,q,r,fill,cam,size?,stroke?), drawHexGrid(ctx,cam,radius=2,terrainMap?), createCamera(viewW?,viewH?), panCamera(cam,dx,dy). Egész pixel, greybox.
- main.js: STEP=1/60, max keret 0.25 s, max 8 lépés/képkocka, fix lépés + rAF render. P1 WASD pan kamera. Verzió és FPS a vászon sarkában. drawHexGrid radius 2.
- test-index.js: test(), assert(), eq(), near(), runAll(), formatResults(); FILES=['./test-hex.js']. Node: node test-index.js
- test-hex.js: axial/cube round-trip, távolság, 6 szomszéd, cubeRound, pixel↔hex round-trip, corners, ring/spiral, HEX_SIZE
- tests.html: runAll + showReport (zöld/piros)

## Hangolt értékek
- Virtuális felbontás: 1280×720. Skála: egész, kis ablakban törtszámú CSS-méret, buffer nem nő.
- Logika: 60 Hz. Gamepad deadzone: 0.3.
- Nyelv alap: hu. Billentyű: L.
- Hex: size 48 px (pointy-top), Catan-stílus. Greybox radius 2.
- Kamera: pan WASD, kezdet 0,0 hex középen.

## Ismert hibák
(nincs)

## Megjegyzés
A "Következő" az S004-et indítja (data-terrain.js).
Nincs beégetett felhasználói szöveg: ui.* / debug.* kulcs, core-debug.js TEXTS.
