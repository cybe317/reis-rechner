# Reisrechner – Spezifikation (Version 1)

Mobile Web-App: Reissorte wählen, Menge eingeben (Gramm gekochter Reis **oder**
Portionen), Ergebnis ablesen: Gramm trockener Reis, Milliliter Wasser, ein
großer Kurzüberblick (Zeiten und Deckel) und eine vollständige Kochanleitung
nach der **Quellmethode** (Reis gart im abgemessenen Wasser, bis es vollständig
aufgenommen ist; es wird nichts abgegossen). Bei Sushi-Reis zusätzlich die
Würzung, passend zur Reismenge.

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
- Alle Zahlenwerte im Datenobjekt haben **höchstens zwei Nachkommastellen**
  (Voraussetzung für die exakte Ganzzahlrechnung in e).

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

Reihenfolge der Anzeige: Kopfzeile → Mengen → **Kurzüberblick** (groß, wenig
Text, siehe j) → ausführliche Anleitung → bei Sushi die Würzung (siehe k) → Fußnote.

```
Basmati · 2 Portionen Hauptgericht

240 g   Reis (trocken)
360 ml  Wasser

┌──────────────┬──────────────┐
│ Einweichen   │ Aufkochen    │
│ 20 min       │ hohe Hitze   │
│              │ ohne Deckel  │
├──────────────┼──────────────┤
│ Garen        │ Ruhen        │
│ 12 min       │ 10 min       │
│ kleinste     │ vom Herd     │
│ Stufe        │              │
│ Deckel drauf │ Deckel zu    │
│              │ lassen       │
└──────────────┴──────────────┘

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
  – „Portion“ nur bei genau 1, sonst „Portionen“ (also auch „0,5 Portionen“).
- Modus Gramm: `{Sorte} · {Menge} g gekochter Reis`.
- Die Zahl in der Kopfzeile wird **normalisiert** angezeigt: Dezimalkomma, ohne
  führende Nullen, ohne überflüssige Nachkommanullen
  (`0500,00` → `500`, `350.5` → `350,5`, `,5` → `0,5`).

Zahlen im Ergebnis werden ohne Tausendertrennzeichen angezeigt (`1200 g`).

## d) Portionsgrößen

Gelten für alle Sorten (Startwerte, im Datenobjekt anpassbar):

| Art          | g trockener Reis pro Portion |
|--------------|-----------------------------:|
| Beilage      | 70 *(Startwert)*             |
| Hauptgericht | 120 *(Startwert)*            |

Portionen sind in **0,5er-Schritten** erlaubt (0,5 / 1 / 1,5 / 2 …).
Andere Werte (z. B. 1,3 oder 1,01) erzeugen einen Hinweis, siehe f).

## e) Rechen- und Rundungsregeln

Reihenfolge ist verbindlich:

1. **Trockenen Reis berechnen und auf 5 g runden.**
   - Modus Gramm: `roh = gekochterReis ÷ kochfaktor`
   - Modus Portionen: `roh = portionen × portionsgröße(art)`
   - `trockenerReis = runde(roh / 5) × 5`
2. **Wasser aus der gerundeten Reismenge berechnen und auf 10 ml runden.**
   - `wasser = runde(trockenerReis × wasserProGramm / 10) × 10`

„runde“ = kaufmännisch, d. h. genau ,5 wird **aufgerundet** (7,5 g → 10 g; 15 ml → 20 ml).

**Exakte Rechnung:** Eingaben werden in Hundertstel umgerechnet (höchstens zwei
Nachkommastellen, siehe f), Werte aus dem Datenobjekt ebenfalls. Gerechnet und
gerundet wird ausschließlich mit ganzen Zahlen. Dadurch rundet ein exakter
,5-Wert immer auf, ein Wert knapp darunter immer ab – ohne Gleitkomma-Toleranz.

## f) Eingaberegeln

Prüfreihenfolge (der erste zutreffende Hinweis wird angezeigt):

| Schritt | Bedingung | Hinweis |
|---|---|---|
| 1 | leer (nach Entfernen von Leerzeichen am Anfang/Ende) | „Bitte gib eine Menge ein.“ |
| 2 | kein gültiges Zahlenformat | „Bitte gib eine Zahl ein, z. B. 250 oder 1,5.“ |
| 3 | negativ | „Bitte gib eine Menge größer als 0 ein.“ |
| 4 | mehr als zwei Nachkommastellen | „Bitte gib höchstens zwei Nachkommastellen ein.“ |
| 5 | genau 0 | „Bitte gib eine Menge größer als 0 ein.“ |
| 6 | über der Obergrenze (auch Zahlen, die zu groß zum Rechnen sind) | Gramm: „Das passt in keinen Topf. Bitte höchstens 10000 g gekochten Reis eingeben.“ · Portionen: „Das passt in keinen Topf. Bitte höchstens 50 Portionen eingeben.“ |
| 7 | Modus Portionen: kein Vielfaches von 0,5 | „Portionen gehen in 0,5er-Schritten, z. B. 1 oder 1,5.“ |
| 8 | Ergebnis rundet auf 0 g Trockenreis | „Diese Menge ist zu klein. Gib mindestens {min} g gekochten Reis ein.“ |

Gültiges Zahlenformat:

- Optional ein Minus, dann Ziffern mit **höchstens einem** Dezimaltrennzeichen.
  **Komma und Punkt** werden beide akzeptiert (`350,5` = `350.5`).
- Mindestens eine Ziffer. Randformen: `,5` gilt als 0,5; `5,` gilt als 5.
- Tausendertrennzeichen werden nicht unterstützt: `1.000` ist 1 (Dezimalpunkt),
  `1.000,5` und `1,,5` sind ungültig. Einheiten wie „500 g“ sind ungültig.

Obergrenzen (im Datenobjekt): **10000 g gekochter Reis**, **50 Portionen**.

Kleinste sinnvolle Menge (Schritt 8, nur im Modus Gramm möglich):
`{min}` = kleinste ganze Grammzahl gekochter Reis, die nach e) mindestens 5 g
Trockenreis ergibt = `aufrunden(2,5 × kochfaktor)`.
Startwerte: Basmati 7 g, Jasmin 6 g, Sushi 6 g.

Weitere Regeln:

- Hinweise ersetzen das Rezept vollständig (keine Teilausgabe).
- Sorten-, Modus- und Portionsartwechsel berechnen sofort mit der aktuellen Eingabe neu.
- Jede Änderung aktualisiert die Ausgabe genau einmal.

## g) Testfälle

Alle erwarteten Werte basieren auf den Startwerten aus a), d) und k).
Alle Fälle sind in `tests/tests.html` automatisiert.

### Rechenfälle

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
| 10 | Jasmin  | Gramm                  | `abc`    | Hinweis „Bitte gib eine Zahl ein …“ – kein Rezept |
| 11 | Sushi   | Gramm                  | `-200`   | Hinweis „… größer als 0 ein.“ – kein Rezept |
| 12 | Basmati | Portionen, Beilage     | `0`      | Hinweis „… größer als 0 ein.“ – kein Rezept |
| 13 | Basmati | Gramm                  | `5`      | rundet auf 0 g → Hinweis „… mindestens 7 g gekochten Reis ein.“ |
| 14 | Sushi   | Gramm                  | `6`      | 5 g Reis, 10 ml Wasser (6 ÷ 2,2 = 2,73 → 5) |
| 15 | Jasmin  | Portionen, Hauptgericht| `1,3`    | Hinweis „Portionen gehen in 0,5er-Schritten …“ |
| 16 | Basmati | Gramm                  | `␣␣500␣` | wie Test 1 (Leerzeichen werden ignoriert) |
| 17 | Jasmin  | Gramm                  | `1,,5`   | Hinweis „Bitte gib eine Zahl ein …“ |
| 18 | Jasmin  | Gramm                  | `1.000,5`| Hinweis „Bitte gib eine Zahl ein …“ |
| 19 | Basmati | Portionen, Beilage     | `,5`     | wie Test 4, Kopf „0,5 Portionen Beilage“ |
| 20 | Basmati | Portionen, Beilage     | `2,`     | 140 g Reis, 210 ml Wasser; Kopf „2 Portionen Beilage“ |
| 21 | Jasmin  | Gramm                  | `0500,00`| 215 g Reis, 300 ml Wasser; Kopf „Jasmin · 500 g gekochter Reis“ |
| 22 | Basmati | Gramm                  | `6,24`   | Hinweis „… mindestens 7 g …“ (2,496 → 0, knapp unter der Grenze) |
| 23 | Basmati | Gramm                  | `6,25`   | 5 g Reis, 10 ml Wasser (exakt 2,5 → 5) |
| 24 | Basmati | Portionen, Beilage     | `1,0000000001` | Hinweis „… höchstens zwei Nachkommastellen ein.“ |
| 25 | Basmati | Portionen, Beilage     | `1,01`   | Hinweis „Portionen gehen in 0,5er-Schritten …“ |
| 26 | Basmati | Gramm                  | `10000`  | 4000 g Reis, 6000 ml Wasser (Obergrenze erlaubt) |
| 27 | Basmati | Gramm                  | `10000,01` | Hinweis „… höchstens 10000 g gekochten Reis eingeben.“ |
| 28 | Sushi   | Gramm                  | 310 × `9` | Hinweis „… höchstens 10000 g …“ (kein „Infinity“) |
| 29 | Basmati | Portionen, Hauptgericht| `50`     | 6000 g Reis, 9000 ml Wasser |
| 30 | Basmati | Portionen, Hauptgericht| `50,5`   | Hinweis „… höchstens 50 Portionen eingeben.“ |
| 31 | Sushi   | Portionen, Hauptgericht| `2`, Reisessig | Würzung: 48 ml Reisessig, 17 g Zucker, 5 g Salz |
| 32 | Sushi   | Portionen, Hauptgericht| `2`, Weinessig | Würzung: 36 ml Weinessig, 19 g Zucker, 5 g Salz |
| 33 | Sushi   | Gramm                  | `6`, Reisessig | Würzung: 1 ml Reisessig, 1 g Zucker, 1 g Salz (Mindestwert 1) |
| 34 | Basmati | Gramm                  | `500`    | keine Würzung |
| 35 | Jasmin  | Gramm                  | `500`    | Kurzüberblick ohne „Einweichen“: Aufkochen, Garen 12 min, Ruhen 10 min |

Abdeckung: alle drei Sorten ✔ · beide Eingabemodi ✔ · halbe Portion (4, 19) ✔ ·
Dezimalkomma (5, 6, 8, 23) ✔ · leere Eingabe (9) ✔ · ungültige Eingabe (10–12, 15, 17, 18, 24, 25) ✔ ·
positive Eingabe rundet auf 0 g (13, 22) ✔ · Obergrenzen und Überlauf (26–30) ✔ · Würzung (31–34) ✔.

### Oberflächentests (in der echten Seite, per Testseite automatisiert)

| #  | Ablauf | Erwartet |
|----|--------|----------|
| O1 | Basmati, Portionen, Hauptgericht, `2` | Seite zeigt das Beispielrezept aus c) vollständig: Kopfzeile, 240 g, 360 ml, vier Überblick-Kacheln mit den Werten aus c), alle 8 Schritte wortgleich, Fußnote |
| O2 | Basmati, Gramm `500` → Eingabe auf `abc` ändern | Rezept verschwindet vollständig, nur der Hinweis ist sichtbar |
| O3 | Portionen, Beilage, `2`: Sorte Basmati → Sushi, Portionsart → Hauptgericht, Modus → Gramm | jeweils sofort neu: 140 g/210 ml → 140 g/170 ml → 240 g/290 ml → Hinweis „mindestens 6 g“ |
| O4 | Sushi, Portionen, Hauptgericht, `2`: Würzung Reisessig → Weinessig, danach Eingabe auf `3` | Werte wechseln auf Weinessig; Auswahl Weinessig bleibt bei neuer Eingabe erhalten (54 ml Weinessig) |
| O5 | Basmati, Portionen, Hauptgericht, `2` | kein Würzungsabschnitt |

## h) Abnahmekriterien

*Phase 2b in Phase 1 nur dokumentiert.*

- **Phase 2a:** Alle Testfälle aus g) liefern lokal im Browser das erwartete Ergebnis.
- **Phase 2b:** Nach einmaliger Online-Einrichtung lässt sich die App im
  Flugmodus vom iPhone-Home-Bildschirm neu starten. Sortenwechsel, beide
  Eingabemodi und Rezeptausgabe funktionieren offline.

## i) Spätere Erweiterungen (nicht in Version 1)

- Eigene Werte (Wasser, Kochfaktor, Zeiten, Portionsgrößen) in der App anpassen.
- Kombinierte Eingabe wie „500 g + 2 Portionen“.

*(Die Sushi-Würzung wurde nach Phase 2a in Version 1 übernommen, siehe k.)*

## j) Kurzüberblick

Direkt unter den Mengen, **groß und mit wenig Text**, als Kacheln (2 Spalten).
Jede Kachel: Titel, großer Wert, optional kurzer Zusatz, optional Deckel-Hinweis.

| Kachel     | Großer Wert        | Zusatz           | Deckel            | Nur wenn |
|------------|--------------------|------------------|-------------------|----------|
| Einweichen | `{einweichzeit} min` | –              | –                 | Einweichzeit > 0 |
| Aufkochen  | `hohe Hitze`       | –                | **ohne Deckel**   | immer |
| Garen      | `{garzeit} min`    | `kleinste Stufe` | **Deckel drauf**  | immer |
| Ruhen      | `{ruhezeit} min`   | `vom Herd`       | **Deckel zu lassen** | immer |

Deckel-Hinweise sind farblich unterschieden („ohne Deckel“ hell, „Deckel drauf“/„zu lassen“ kräftig).
Kacheltexte stehen im Datenobjekt.

## k) Sushi-Würzung

Nur bei Sorte Sushi, **unter der Anleitung**. Auswahl **Reisessig** (Standard) oder
**Weinessig** (heller Weißweinessig). Mengen werden aus dem *gerundeten* Trockenreis
berechnet und auf ganze ml bzw. g gerundet (kaufmännisch); kleinster angezeigter Wert ist 1.

> ⚠️ **Startwerte**, mit eigenem Geschmack prüfen; Anpassung nur im Datenobjekt.

| pro 100 g trockener Reis | Reisessig | Weinessig |
|--------------------------|----------:|----------:|
| Essig                    | 20 ml     | 15 ml     |
| Zucker                   | 7 g       | 8 g       |
| Salz                     | 2 g       | 2 g       |

Weinessig ist säuerlicher als Reisessig, daher weniger Essig und etwas mehr Zucker.

Anleitung (ein Absatz): „Essig, Zucker und Salz in einem kleinen Topf erwärmen,
bis sich alles gelöst hat (nicht kochen). Nach dem Ruhen über den heißen Reis
träufeln und mit einem Spatel vorsichtig unterheben.“

Die Essig-Auswahl bleibt erhalten, wenn sich Menge, Modus oder Portionsart ändern.

---

## Anhang: Datenobjekt

Alle Rezeptdaten stehen an genau einer Stelle: `public/rezeptdaten.js`
(`REZEPTDATEN`) – Sorten, Portionsgrößen, Rundung, Grenzen, Anleitungsschritte,
Kurzüberblick und Sushi-Würzung.
