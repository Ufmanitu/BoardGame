# Lépések S061–S090 (M6 Underground+Event · M7 UI+mentés · M8 4 faj + polish)

Formátum: **ID Cím** · Olvasd: (a STATE.md-n felül) · Parancs · Teszt (automata).

---

## M6 – Underground + Environmental Event

**S061 Underground réteg** · Olvasd: map, marker · board-map bővítés: Forest/Marsh/Open hexeken surface + underground. Marker layer flag. Két játékos kontrollálhatja külön. test-underground.js.

**S062 Réteg váltás / mozgás** · Olvasd: underground, marker · Mozgás surface ↔ underground költséggel vagy feltétellel (burrowing faj).

**S063 Environmental Event adat** · Olvasd: – · data-events.js: 5–8 esemény (árvíz, szárazság, migráció, ragadozó megjelenés…). Hatás kulcsok.

**S064 Event fázis** · Olvasd: turn, events · stepEvent: 1 véletlen esemény / kör, hatás alkalmazása (biomassza, hex típus, marker). test-event.js.

**S065 Apex Predator placeholder** · Olvasd: events · 1 Apex token, ami random hexre mozog, sebzi a markereket / hősöket. Egyszerű AI.

**S066 Danger fázis** · Olvasd: turn, apex · Timer-ek, mérgek, Apex lépés. 

**S067 M6 smoke** · Olvasd: – · test-smoke: underground contested, event lefut, Apex mozog. Zöld.

---

## M7 – Teljes UI + mentés

**S068 i18n alap** · Olvasd: – · i18n.js: t(key), nyelvváltás HU/EN, registerTexts. Minden UI szöveg kulcs.

**S069 HUD teljes** · Olvasd: economy, hero, turn · ui-hud.js: biomassza, HP, fázis, kézméret, aktív Aurák, játékosonként sarokban.

**S070 Menü + beállítások** · Olvasd: input · ui-menu.js: új játék, mentés, betöltés, nyelv, hangerő placeholder.

**S071 Mentés rendszer** · Olvasd: – · game-save.js: verziózott JSON (schema_version), localStorage, export/import szövegként. Ment: map, markers, heroes, wallets, decks, turn, structures. test-save.js.

**S072 Mentés bővítés** · Olvasd: save · + traps, auras, events state, underground. Betöltés után folytatható.

**S073 Teljes kör integráció** · Olvasd: turn, összes · main.js: Event → Production → Action (mozgás + kártya + Fight) → Danger → Maintenance. 1 teljes kör automata.

**S074 Debug overlay bővítés** · Olvasd: debug · Fázis, contested lista, biomassza log, másolható report.

**S075 M7 playteszt automata** · Olvasd: – · test-m7.js: 20 teljes kör, mentés-betöltés azonos állapot, nincs NaN. Zöld.

---

## M8 – 4 faj + polish

**S076 Bees adat + kártyák** · Olvasd: factions, cards · data-factions + data-cards-bee.js: termelés, kaptárvédelem, áldozat. 8–10 kártya.

**S077 Spiders adat + kártyák** · Olvasd: – · data-cards-spider.js: csapdák, területkontroll, lassítás. 8–10 kártya.

**S078 4 faj választó** · Olvasd: faction-select · Bármelyik vs bármelyik kombináció.

**S079 Balansz pass 1** · Olvasd: production, combat · Hangolt biomassza értékek, attack, cost. test-balance.js (szimuláció).

**S080 UI polish** · Olvasd: hud, hand · Kártya hover, érvénytelen jelzés, fázis animáció placeholder, hex highlight.

**S081 Hang skeleton** · Olvasd: – · audio-manager.js: WebAudio, SFX csatornák (play, draw, combat), hangerő. 3 szintetizált hang.

**S082 Credits + licenc** · Olvasd: – · ATTRIBUTIONS.md, credits a menüben.

**S083 M8 smoke + 4 faj** · Olvasd: – · test-smoke: mind a 4 faj paklija, 1 full játék 4 kombinációval. Zöld.

**S084–S090** · Tartalék / dokumentáció frissítés / ismert hibák tisztítás.
