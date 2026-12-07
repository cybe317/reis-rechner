# Reisrechner – Spezifikation (Version 1)

Mobile Web-App: Reissorte wählen, Menge eingeben (Gramm gekochter Reis **oder**
Portionen), Ergebnis ablesen: Gramm trockener Reis, Milliliter Wasser und eine
vollständige Kochanleitung nach der **Quellmethode** (Reis gart im abgemessenen
Wasser, bis es vollständig aufgenommen ist; es wird nichts abgegossen).

Tech-Stack: HTML, CSS, JavaScript – keine Frameworks, kein Build-Schritt, kein Python.

---

## a) Werte-Tabelle pro Sorte

> ⚠️ **Alle Wassermengen, Kochfaktoren und Zeiten sind STARTWERTE.**
> Sie müssen mit dem tatsächlich verwendeten Reis (Marke, Alter, Topf, Herd)
> überprüft werden. In Version 1 werden sie **ausschließlich im zentralen
> Datenobjekt im Code** angepasst – nicht in der App.

| Sorte   | Wasser (ml pro g trockenem Reis) | Kochfaktor (gekocht ÷ trocken) | Garzeit | Ruhezeit | Waschen / Einweichen |
|---------|---------------------------------:|-------------------------------:|--------:|---------:|----------------------|
| Basmati | 1,5 *(Startwert)*                | 2,5 *(Startwert)*              | 12 min *(Startwert)* | 10 min *(Startwert)* | Waschen, bis das Wasser fast klar ist (ca. 3×); **20 min einweichen** *(Startwert)*, abtropfen lassen |
| Jasmin  | 1,4 *(Startwert)*                | 2,3 *(Startwert)*              | 12 min *(Startwert)* | 10 min *(Startwert)* | Kurz waschen (2–3×); **nicht einweichen** |
| Sushi   | 1,2 *(Startwert)*                | 2,2 *(Startwert)*              | 13 min *(Startwert)* | 15 min *(Startwert)* | Gründlich waschen, bis das Wasser klar ist (4–5×); **30 min einweichen** *(Startwert)*, gut abtropfen lassen |

Erläuterungen:

- **Wasser pro g** bezieht sich auf das Gewicht des *trockenen* Reises vor dem
  Waschen. Die Werte gehen davon aus, dass eingeweichter Reis gut abgetropft ist.
- **Kochfaktor** wird nur im Eingabemodus „Gramm gekochter Reis“ gebraucht:
  `trockener Reis = gekochter Reis ÷ Kochfaktor`.
- Die Wassermenge ist vom Kochfaktor unabhängig (sie wird immer aus der
  gerundeten Trockenreis-Menge berechnet, siehe e).

## b) Kochanleitung pro Sorte

Platzhalter in `{…}` werden von der App mit den berechneten bzw. hinterlegten
Werten gefüllt. Alle Zeiten stammen aus dem Datenobjekt (Startwerte).

### Basmati

1. **Waschen:** {reis} g Reis in einem Sieb unter kaltem Wasser spülen, bis das Wasser fast klar ist (ca. 3×).
2. **Einweichen:** Den Reis {einweichzeit} Minuten in kaltem Wasser einweichen, dann gut abtropfen lassen.
3. **Aufkochen:** Reis und {wasser} ml Wasser in einen Topf mit passendem Deckel geben und ohne Deckel bei hoher Hitze aufkochen.
4. **Hitze reduzieren:** Sobald es sprudelnd kocht, einmal umrühren und die Hitze auf die niedrigste Stufe stellen.
5. **Deckel:** Deckel auflegen und ab jetzt nicht mehr öffnen.
6. **Garen:** {garzeit} Minuten bei niedrigster Hitze garen.
7. **Ruhen:** Topf vom Herd nehmen und {ruhezeit} Minuten geschlossen ruhen lassen.
8. **Servieren:** Mit einer Gabel auflockern.

### Jasmin

1. **Waschen:** {reis} g Reis in einem Sieb kurz unter kaltem Wasser spülen (2–3×), gut abtropfen lassen. Nicht einweichen.
2. **Aufkochen:** Reis und {wasser} ml Wasser in einen Topf mit passendem Deckel geben und ohne Deckel bei hoher Hitze aufkochen.
3. **Hitze reduzieren:** Sobald es sprudelnd kocht, einmal umrühren und die Hitze auf die niedrigste Stufe stellen.
4. **Deckel:** Deckel auflegen und ab jetzt nicht mehr öffnen.
5. **Garen:** {garzeit} Minuten bei niedrigster Hitze garen.
6. **Ruhen:** Topf vom Herd nehmen und {ruhezeit} Minuten geschlossen ruhen lassen.
7. **Servieren:** Mit einer Gabel auflockern.

### Sushi

1. **Waschen:** {reis} g Reis in einer Schüssel mit kaltem Wasser waschen, dabei mit der Hand bewegen; Wasser abgießen und wiederholen, bis es klar ist (4–5×).
2. **Einweichen:** Den Reis {einweichzeit} Minuten in kaltem Wasser einweichen, dann in einem Sieb gut abtropfen lassen.
3. **Aufkochen:** Reis und {wasser} ml Wasser in einen Topf mit passendem Deckel geben und ohne Deckel bei hoher Hitze aufkochen.
4. **Hitze reduzieren:** Sobald es sprudelnd kocht, die Hitze auf die niedrigste Stufe stellen. Nicht umrühren.
5. **Deckel:** Deckel auflegen und ab jetzt nicht mehr öffnen.
6. **Garen:** {garzeit} Minuten bei niedrigster Hitze garen.
7. **Ruhen:** Topf vom Herd nehmen und {ruhezeit} Minuten geschlossen ruhen lassen.
8. **Servieren:** Vorsichtig mit einem angefeuchteten Spatel auflockern.

## c) Beispielrezept (genau so in der App angezeigt)

Eingabe: Sorte **Basmati**, Modus **Portionen**, Art **Hauptgericht**, Eingabe **2**.
Rechnung: 2 × 120 g = 240 g trocken → 240 × 1,5 = 360 ml Wasser.

```
Basmati · 2 Portionen Hauptgericht

240 g   Reis (trocken)
360 ml  Wasser

So geht's
1. Waschen: 240 g Reis in einem Sieb unter kaltem Wasser spülen,
   bis das Wasser fast klar ist (ca. 3×).
2. Einweichen: Den Reis 20 Minuten in kaltem Wasser einweichen,
   dann gut abtropfen lassen.
3. Aufkochen: Reis und 360 ml Wasser in einen Topf mit passendem
   Deckel geben und ohne Deckel bei hoher Hitze aufkochen.
4. Hitze reduzieren: Sobald es sprudelnd kocht, einmal umrühren und
   die Hitze auf die niedrigste Stufe stellen.
5. Deckel: Deckel auflegen und ab jetzt nicht mehr öffnen.
6. Garen: 12 Minuten bei niedrigster Hitze garen.
7. Ruhen: Topf vom Herd nehmen und 10 Minuten geschlossen ruhen lassen.
8. Servieren: Mit einer Gabel auflockern.

Wassermenge und Zeiten sind Startwerte – bitte mit deinem Reis prüfen.
```

Format der Kopfzeile:

- Modus Portionen: `{Sorte} · {Anzahl} Portion(en) {Beilage|Hauptgericht}`
  – Anzahl mit Dezimalkomma (`1,5`), „Portion“ nur bei genau 1, sonst „Portionen“
  (also auch „0,5 Portionen“).
- Modus Gramm: `{Sorte} · {Eingabe} g gekochter Reis` – Eingabe wie eingegeben,
  aber mit Dezimalkomma (`350,5 g gekochter Reis`).

Zahlen im Ergebnis werden ohne Tausendertrennzeichen angezeigt (`1200 g`).

## d) Portionsgrößen

Gelten für alle Sorten (Startwerte, im Datenobjekt anpassbar):

| Art          | g trockener Reis pro Portion |
|--------------|-----------------------------:|
| Beilage      | 70 *(Startwert)*             |
| Hauptgericht | 120 *(Startwert)*            |

Portionen sind in **0,5er-Schritten** erlaubt (0,5 / 1 / 1,5 / 2 …).
Andere Werte (z. B. 1,3) erzeugen einen Hinweis, siehe f).

## e) Rechen- und Rundungsregeln

Reihenfolge ist verbindlich:

1. **Trockenen Reis berechnen und auf 5 g runden.**
   - Modus Gramm: `roh = gekochterReis ÷ kochfaktor`
   - Modus Portionen: `roh = portionen × portionsgröße(art)`
   - `trockenerReis = runde(roh / 5) × 5`
2. **Wasser aus der gerundeten Reismenge berechnen und auf 10 ml runden.**
   - `wasser = runde(trockenerReis × wasserProGramm / 10) × 10`

„runde“ = kaufmännisch, d. h. genau ,5 wird **aufgerundet** (7,5 g → 10 g; 15 ml → 20 ml).
Gleitkommafehler (z. B. 5,5 ÷ 2,2 = 2,4999…) müssen abgefangen werden
(z. B. mit kleinem Epsilon), damit mathematisch exakte ,5-Werte aufrunden.

## f) Eingaberegeln

- Führende/nachgestellte Leerzeichen werden ignoriert.
- **Komma und Punkt** werden beide als Dezimaltrennzeichen akzeptiert
  (`350,5` = `350.5`). Tausendertrennzeichen werden nicht unterstützt;
  mehr als ein Trennzeichen (`1.000,5`) gilt als ungültig.
- Erlaubt sind nur Ziffern mit höchstens einem Trennzeichen (keine Einheiten wie „500 g“).
- **Leere, negative, nicht-numerische Eingaben und 0** → freundlicher Hinweis statt Rezept:
  - leer: „Bitte gib eine Menge ein.“
  - nicht-numerisch: „Bitte gib eine Zahl ein, z. B. 250 oder 1,5.“
  - negativ oder 0: „Bitte gib eine Menge größer als 0 ein.“
- Modus Portionen, kein Vielfaches von 0,5 → „Portionen gehen in 0,5er-Schritten, z. B. 1 oder 1,5.“
- **Positive Eingabe rundet auf 0 g Trockenreis** (nur im Modus Gramm möglich)
  → Hinweis statt Rezept mit der kleinsten sinnvollen Menge:
  „Diese Menge ist zu klein. Gib mindestens {min} g gekochten Reis ein.“
  - `{min}` = kleinste ganze Grammzahl gekochter Reis, die nach Regel e) mindestens
    5 g Trockenreis ergibt = `aufrunden(2,5 × kochfaktor)`.
  - Startwerte: Basmati 7 g, Jasmin 6 g, Sushi 6 g.
- Hinweise ersetzen das Rezept vollständig (keine Teilausgabe).
- Sortenwechsel und Moduswechsel berechnen sofort mit der aktuellen Eingabe neu.

## g) Testfälle

Alle erwarteten Werte basieren auf den Startwerten aus a) und d).

| #  | Sorte   | Modus                  | Eingabe  | Erwartetes Ergebnis |
|----|---------|------------------------|----------|---------------------|
| 1  | Basmati | Gramm                  | `500`    | 200 g Reis, 300 ml Wasser (500 ÷ 2,5 = 200) |
| 2  | Jasmin  | Portionen, Beilage     | `3`      | 210 g Reis, 290 ml Wasser (210 × 1,4 = 294 → 290) |
| 3  | Sushi   | Portionen, Hauptgericht| `2`      | 240 g Reis, 290 ml Wasser (240 × 1,2 = 288 → 290) |
| 4  | Basmati | Portionen, Beilage     | `0,5`    | 35 g Reis, 50 ml Wasser (35 × 1,5 = 52,5 → 50); Kopf „0,5 Portionen Beilage“ |
| 5  | Sushi   | Portionen, Hauptgericht| `1,5`    | 180 g Reis, 220 ml Wasser (180 × 1,2 = 216 → 220) |
| 6  | Jasmin  | Gramm                  | `350,5`  | 150 g Reis, 210 ml Wasser (350,5 ÷ 2,3 = 152,4 → 150) |
| 7  | Jasmin  | Gramm                  | `350.5`  | identisch zu Test 6 |
| 8  | Basmati | Gramm                  | `18,75`  | 10 g Reis, 20 ml Wasser (7,5 → 10; 15 → 20: Aufrunden bei ,5) |
| 9  | Basmati | Gramm                  | *(leer)* | Hinweis „Bitte gib eine Menge ein.“ – kein Rezept |
| 10 | Jasmin  | Gramm                  | `abc`    | Hinweis „Bitte gib eine Zahl ein, z. B. 250 oder 1,5.“ – kein Rezept |
| 11 | Sushi   | Gramm                  | `-200`   | Hinweis „Bitte gib eine Menge größer als 0 ein.“ – kein Rezept |
| 12 | Basmati | Portionen, Beilage     | `0`      | Hinweis „Bitte gib eine Menge größer als 0 ein.“ – kein Rezept |
| 13 | Basmati | Gramm                  | `5`      | rundet auf 0 g (5 ÷ 2,5 = 2 → 0) → Hinweis „… mindestens 7 g gekochten Reis ein.“ – kein Rezept |
| 14 | Sushi   | Gramm                  | `6`      | 5 g Reis, 10 ml Wasser (Grenzfall direkt über Test 13: 6 ÷ 2,2 = 2,73 → 5) |
| 15 | Jasmin  | Portionen, Hauptgericht| `1,3`    | Hinweis „Portionen gehen in 0,5er-Schritten …“ – kein Rezept |

Abdeckung: alle drei Sorten ✔ · beide Eingabemodi ✔ · halbe Portion (4) ✔ ·
Dezimalkomma (5, 6, 8) ✔ · leere Eingabe (9) ✔ · ungültige Eingabe (10, 11, 12, 15) ✔ ·
positive Eingabe rundet auf 0 g (13) ✔.

## h) Abnahmekriterien

*In Phase 1 nur dokumentiert.*

- **Phase 2a:** Alle Testfälle aus g) liefern lokal im Browser das erwartete Ergebnis.
- **Phase 2b:** Nach einmaliger Online-Einrichtung lässt sich die App im
  Flugmodus vom iPhone-Home-Bildschirm neu starten. Sortenwechsel, beide
  Eingabemodi und Rezeptausgabe funktionieren offline.

## i) Spätere Erweiterungen (nicht in Version 1)

- Sushi-Würzung (Essig, Zucker, Salz) passend zur Reismenge.
- Eigene Werte (Wasser, Kochfaktor, Zeiten, Portionsgrößen) in der App anpassen.
- Kombinierte Eingabe wie „500 g + 2 Portionen“.

---

## Anhang: Vorschlag Datenobjekt

Alle Rezeptdaten stehen an genau einer Stelle (siehe `AGENTS.md`). Vorschlag für die Struktur:

```js
const REZEPTDATEN = {
  portionen: { beilage: 70, hauptgericht: 120 },        // g trocken, Startwerte
  sorten: {
    basmati: { name: "Basmati", wasserProGramm: 1.5, kochfaktor: 2.5,
               garzeitMinuten: 12, ruhezeitMinuten: 10, einweichzeitMinuten: 20 },
    jasmin:  { name: "Jasmin",  wasserProGramm: 1.4, kochfaktor: 2.3,
               garzeitMinuten: 12, ruhezeitMinuten: 10, einweichzeitMinuten: 0 },
    sushi:   { name: "Sushi",   wasserProGramm: 1.2, kochfaktor: 2.2,
               garzeitMinuten: 13, ruhezeitMinuten: 15, einweichzeitMinuten: 30 },
  },
};
```

Die Anleitungstexte aus b) gehören ebenfalls in dieses Objekt (als Schritt-Vorlagen mit Platzhaltern).
