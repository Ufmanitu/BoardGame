# Lépések S091–S120 (Tartalom bővítés · Apex · Symbiosis · Kiadás)

Formátum: **ID Cím** · Olvasd: (a STATE.md-n felül) · Parancs · Teszt (automata).

---

## Tartalom – további fajok (sablon)

**S091 Faj sablon** · Olvasd: factions · Új faj hozzáadása: data-factions bejegyzés + data-cards-<id>.js (8–12 kártya) + passive + heroStats + tesztek. A sablon lépéssor minden további fajra.

**S092 Ants** · Olvasd: sablon · Gazdaság, infrastruktúra, skálázás. Kártyák + passive.

**S093 Bears** · Olvasd: sablon · Védelem, dominancia, fenntarthatóság.

**S094 Crows** · Olvasd: sablon · Dögevés, zavarás, opportunizmus.

**S095 Snakes** · Olvasd: sablon · Lesből, méreg, single-target.

**S096 Octopus** · Olvasd: sablon · Mimikri, menekülés, alkalmazkodás.

**S097–S100** · További 4 faj a listából (Dragonfly, Capybara, Electric Eel, Honey Badger) ugyanezzel a sablonnal.

---

## Rendszerek bővítése

**S101 Symbiosis Track** · Olvasd: GDD · game-symbiosis.js: közös ökoszisztéma-mérő, küszöbök, jutalmak / büntetések. Adatvezérelt. test-symbiosis.js.

**S102 Legacy** · Olvasd: – · Eliminált faj emléke: Legacy kártya / hatás a táblán marad. data-legacy.js.

**S103 Apex Predator teljes** · Olvasd: apex · Több Apex típus, célválasztás, mozgási szabályok, loot / biomassza hatás.

**S104 Environmental Events bővítés** · Olvasd: events · +10 esemény, régió / évszak függés (ha van).

**S105 Evolution slots** · Olvasd: hero · Hős Evolution: biomassza + kártya → stat / ability fejlesztés. data-evolution.js.

**S106 Küldetés skeleton** · Olvasd: – · data-quests.js + game-quest.js: egyszerű „érj el X biomasszát” / „kontrollálj Y hexet”. Opcionális.

---

## UI / UX / stabilitás

**S107 Teljes kontroller támogatás** · Olvasd: input · 2 Gamepad, kiosztás, focus.

**S108 Hozzáférhetőség** · Olvasd: ui · Szövegméret, kontraszt, színvak mód, feliratok.

**S109 Teljesítmény** · Olvasd: render · Profilozás, object pool, hex cache. test-perf.js.

**S110 Hibajavító kör 1** · Olvasd: STATE hibalista · Legsúlyosabb 5 hiba javítása.

**S111 Mentés migráció** · Olvasd: save · Régi schema betöltés, verzió-ugrás tesztek.

**S112 Balansz pass 2** · Olvasd: balance · 4+ faj szimuláció, biomassza in/out, harc winrate. balance.html output.

---

## Kiadás

**S113 PWA** · Olvasd: index · manifest + service worker, offline, verziózott cache.

**S114 README + kiadási szöveg** · Olvasd: GDD · README.md HU/EN, funkciólista, képernyőkép-lista, 1.0 checklist.

**S115 Zártkörű béta leírás** · Olvasd: – · Mit figyeljenek, visszajelzés sablon, in-game „hiba másolása” gomb.

**S116 Béta utáni javítás** · Olvasd: STATE · Prioritási lista a visszajelzésekből, legfontosabb javítások.

**S117 Credits jelenet** · Olvasd: attributions · Teljes credits a menüből / játék végén.

**S118 Lokalizáció ellenőrzés** · Olvasd: i18n · Hiányzó kulcsok, túl hosszú szövegek, tests.html jelzi.

**S119 Licenc ellenőrzés** · Olvasd: ATTRIBUTIONS · Minden asset (ha van) + saját kód.

**S120 Kiadás 1.0** · Olvasd: – · Verzió 1.0, patch-terv, végső STATE. # 🟢 KÉSZ: S120
