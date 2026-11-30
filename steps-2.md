# Lépések S031–S060 (M3 Kártyák · M4 2 faj · M5 Struktúra+Aura+Trap)

Formátum: **ID Cím** · Olvasd: (a STATE.md-n felül) · Parancs · Teszt (automata).

---

## M3 – Kártyák alap

**S031 Kártya adatstruktúra** · Olvasd: – · data-cards.js: CardDef {id, faction, type: Action|Unit|..., cost, effectKey, textKey}. Validáció, registry. test-cards.js.

**S032 Kéz és pakli** · Olvasd: cards · game-deck.js: createDeck(faction), shuffle, draw, hand (max 5), discard. Tiszta. test-deck.js.

**S033 Action kártya végrehajtó** · Olvasd: cards, economy · game-card-exec.js: playAction(card, ctx) → biomassza költés + hatás (placeholder). test-exec.js.

**S034 Unit kártya harcban** · Olvasd: combat, cards · Harcban Unit kártya módosítja a baseAttack-ot vagy véd. Bekötés a resolution-be.

**S035 Kártya UI skeleton** · Olvasd: cards, input · ui-hand.js: kéz rajzolása alul, kiválasztás inputtal, play gomb. Greybox.

**S036 Költség és érvényesség** · Olvasd: economy, exec · canPlay(card, wallet, ctx), invalid okok (költség, fázis, cél).

**S037 M3 smoke** · Olvasd: – · test-smoke: pakli húzás, 1 Action kijátszás, biomassza csökken, kéz méret. Zöld.

---

## M4 – 2 faj teljes (Beavers + Wolves)

**S038 Faj adat** · Olvasd: – · data-factions.js: Beavers {id, nameKey, identity, passive, heroStats, startingCards[]}, Wolves hasonló. 

**S039 Beaver kártyák (8–10)** · Olvasd: cards, factions · data-cards-beaver.js: Action (gát építés → Flooded), Structure (gát), Unit, Ability. Valós biológia (hódgát vízjárás).

**S040 Wolf kártyák (8–10)** · Olvasd: cards · data-cards-wolf.js: Action (falka nyomás), Unit (skálázás), Aura (terület), Ability.

**S041 Fajválasztó** · Olvasd: factions, ui · ui-faction-select.js: 2 játékos választ fajt, előnézet, megerősítés. main.js indulás.

**S042 Passive passzívok** · Olvasd: factions, production · Beaver: víz-hexen +biomassza; Wolf: contested-en +attack. Bekötés.

**S043 Hős special placeholder** · Olvasd: hero, factions · Ability kártya / gomb → special effect (Beaver: gát, Wolf: howl).

**S044 M4 playteszt automata** · Olvasd: – · test-m4.js: Beaver vs Wolf 30 kör, mindkét faj kártyái kijátszhatók, production + combat lefut. Zöld.

---

## M5 – Struktúra, Aura, Trap

**S045 Structure kártya** · Olvasd: cards, map · Structure lerakása hexre, tartós hatás (termelés+/védelem). game-structure.js. test-structure.js.

**S046 Aura kezelés** · Olvasd: cards · Max 3 aktív Aura / játékos, kisugárzó hatás (pl. +1 biomassza szomszédoknak). stepAuras.

**S047 Trap kártya** · Olvasd: cards, contest · Face-down, bejelentett saját hexen. Ellenség belépésekor aktiválódik. game-trap.js. test-trap.js.

**S048 Ability kártya + CD** · Olvasd: hero, cards · Hős Ability: költség + cooldown. game-ability.js.

**S049 Teljes kártyatípus lefedés** · Olvasd: exec · Minden típusnak van legalább 1 működő példája a 2 fajban.

**S050 Kártya lokalizáció** · Olvasd: i18n · Minden kártya textKey HU/EN. data-texts.js.

**S051 M5 smoke** · Olvasd: – · test-smoke: Structure lerakás, Aura aktív, Trap trigger, Ability CD. Zöld.

**S052–S060** · Tartalék / 2 további faj előkészítés (Bees, Spiders adat skeleton).
