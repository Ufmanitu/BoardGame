# Lépések S001–S030 (M0 Hex+kör · M1 Termelés · M2 Harc)

Formátum: **ID Cím** · Olvasd: (a STATE.md-n felül) · Parancs · Teszt (csak ha van; automata).

---

## M0 – Hex tábla + marker + kör skeleton

**S001 Projektváz** · Olvasd: – · Hozd létre: index.html (canvas, modulbetöltés), main.js (fix 60 Hz loop + render), core-screen.js (1280x720 virtuális, egész skálázás, pixelated), core-input.js (billentyűzet + Gamepad, 2 játékos, konfigurálható), core-debug.js (hibák képernyőn, másolás, FPS), version.js, tests.html + test-index.js (minimális futó), STATE.md. Teszt: /tests.html zöld; a canvas látszik a verzióval.

**S002 Hex grid logika** · Olvasd: screen · tiszta modul board-hex.js: axial/cube koordináta, szomszédok, távolság, pixel↔hex konverzió, hex poligon pontok. Nincs DOM. test-hex.js.

**S003 Hex render** · Olvasd: hex, screen · render-hex.js: hexek rajzolása, terep szín (placeholder), kamera (pan), egész pixel. Greybox.

**S004 Tereptípusok adat** · Olvasd: – · data-terrain.js: 5 MVP típus (Forest, Flower, River, Marsh, Open) + biomassza, underground flag, szín. Validáció.

**S005 Tábla generálás** · Olvasd: hex, terrain · board-map.js: fix seed, kis Catan-szerű elrendezés (közép + 2 gyűrű), terep kiosztás, contested flag. test-map.js.

**S006 Unit marker** · Olvasd: map · game-marker.js: createMarker(playerId, hex), moveMarker, listOnHex, contestedHexes(). Tiszta logika. test-marker.js.

**S007 Hős entitás** · Olvasd: marker · game-hero.js: createHero(playerId, stats), health, baseAttack, position. Nincs még képesség. test-hero.js.

**S008 Kör skeleton** · Olvasd: – · game-turn.js: fázisok felsorolása (Event, Production, Action, Danger, Maintenance), currentPlayer, advancePhase, onPhase hooks. Tiszta. test-turn.js.

**S009 Két játékos + input** · Olvasd: input, marker · main.js: 2 játékos, P1/P2 marker + hős a táblán, mozgás inputból (hex-szomszédra), körönként 1 mozgás placeholder.

**S010 M0 smoke** · Olvasd: – · test-smoke.js: betölt minden M0 modult, 100 kör szimuláció, invariánsok (nincs NaN, hex érvényes). Teszt: node test-index.js zöld.

---

## M1 – Termelés + contested

**S011 Biomassza számláló** · Olvasd: – · game-economy.js: createWallet(playerId), add/spend, canAfford. Tiszta. test-economy.js.

**S012 Production fázis** · Olvasd: map, marker, economy · stepProduction(map, markers, wallets): minden hex termel a rajta álló(k)nak; contested + nincs deal → 0. test-production.js.

**S013 Negotiate / Fight döntés** · Olvasd: turn, marker · game-contest.js: contested hexeken döntés (Negotiate = megosztás, Fight = harc indítás). Állapotgép. test-contest.js.

**S014 Contested production szabály** · Olvasd: production, contest · Ha Negotiate → biomassza felezve; ha Fight → a harc után dől el. Bekötés a Production fázisba.

**S015 Kéz feltöltés placeholder** · Olvasd: turn · Production végén kéz 5-re feltöltés (még üres kártyákkal). data-cards.js skeleton.

**S016 M1 playteszt automata** · Olvasd: – · test-m1.js: 50 kör, contested esetek, biomassza ≥ 0, production helyes. Teszt: zöld.

---

## M2 – Harc mag

**S017 DamageInfo + Health** · Olvasd: hero · game-health.js: applyDamage, heal, isDead, DamageInfo {amount, type, source}. Tiszta. test-health.js.

**S018 Harc indítás** · Olvasd: contest, hero · game-combat.js: startCombat(hex, heroes), állapot (pending → resolve). 

**S019 Harc resolution** · Olvasd: combat, health · Egyszerű: baseAttack vs baseAttack + véletlen, vesztes sebzést kap. test-combat.js.

**S020 Retreat / Withdraw** · Olvasd: combat, marker · Vesztes: Retreat (szomszédos szabad hex) vagy Withdraw (le a tábláról). Alap = Retreat. test-retreat.js.

**S021 Aftermath** · Olvasd: combat, marker · Győztes kontrollálja a hexet (vesztes marker elmozdul). Contested feloldva.

**S022 Harc a körben** · Olvasd: turn, combat · Action fázisban Fight döntés → combat resolution → aftermath. 

**S023 Hős HP HUD** · Olvasd: hero, screen · Egyszerű sáv a hős mellett / sarokban.

**S024 M2 smoke + invariáns** · Olvasd: – · test-smoke bővítés: harc után biomassza, marker pozíció, HP ≥ 0, nincs dupla contested. Teszt: zöld.

**S025–S030** · Tartalék / finomhangolás M0–M2-re (ha kell). Ha kész, a "Következő" az S031-et adja.
