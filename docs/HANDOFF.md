# Übergabe

Stand: 2026-12-07 – Phase 2a inkl. zweitem Codex-Review umgesetzt,
wartet auf Freigabe für Phase 2b

## Erledigt

- **Phase 1:** `docs/SPEC.md`, `AGENTS.md`, `CLAUDE.md`, `.gitignore`, Git-Repo.
- **Phase 2a:** Rechner in `public/`, Testseite `tests/tests.html`.
- **Codex-Review 1 (zu `56c4ee4`):** umgesetzt in `dd84f1c` (Obergrenzen,
  Ganzzahlrechnung, Kopfzeile, Kontrast, aria-describedby, Bezeichner, Tests).
- **Nutzerwünsche:** Kurzüberblick (SPEC j), Sushi-Würzung Reis-/Weinessig (SPEC k).
- **Codex-Review 2 (zu `dd84f1c`):**
  - R1 Würzung bei Kleinstmengen: zuerst als „Mischung für 50 g, davon x %“ gelöst,
    danach auf Wunsch des Nutzers ersetzt: Würzung exakt für die Reismenge; exakte
    Menge unter 1 → „1 Prise“ (g) bzw. „1 Spritzer“ (ml) (SPEC k).
  - R2 Ansagen: Rezeptbereich ohne `aria-live`; kurze Statusregion
    (`role="status"`); Essigwechsel ersetzt nur die Würzmengen, Auswahl und Fokus
    bleiben im DOM (SPEC l).
  - R3 `-0.000` → Nachkommastellen-Hinweis (Minus zählt nur mit Ziffer ≠ 0).
  - R4 SPEC: `1.000` = drei Nachkommastellen (Hinweis), `1.00` = 1; Mindestmenge
    wird exakt genannt (Basmati 6,25 g, Jasmin 5,75 g, Sushi 5,5 g).
  - R5 Einweich-Schritt und -Kachel an derselben Bedingung; Portionsschritt in der
    Meldung aus den Daten; Essig-Zutat heißt wie die Variante.
  - R6 Obergrenzen exakt in Hundertstel verglichen.
  - R7 O6 prüft jede Aktion einzeln (Delta 1) und Nicht-Änderungen (Delta 0); in SPEC g dokumentiert.
  - R8 Testbezeichner eingedeutscht.
  - Zusätzlich: Rand des Mengenfelds mit ≥ 3:1 Kontrast; Hinweis „ungewürzter Essig“ in SPEC k.
- **Testergebnis:** 65 von 65 bestanden (54 Rechenfälle, 4 Konfigurationstests,
  7 Oberflächentests), lokal im Browser, 2026-12-07.

## Lokal starten

```bash
ruby -run -e httpd . -p 8123 -b 127.0.0.1
```

Dann `http://localhost:8123/public/` (App) und `http://localhost:8123/tests/tests.html` (Tests).

## Offen

- Startwerte (Wasser, Zeiten, Portionen, Würzung) in der Küche prüfen.
- Phase 2b: PWA und Veröffentlichung – nur nach Freigabe. Hinweise aus Review 2:
  - Manifest-`start_url` und Service-Worker-Scope relativ zum veröffentlichten `public/`.
  - HTML, `rezeptdaten.js`, `rechner.js`, `app.js`, `style.css` als **eine** Cache-Version
    (kein gemischter Cache aus alten Daten und neuem Code).
  - Abnahme: Offline-Kaltstart vom Home-Bildschirm **und** Update einer bereits
    installierten Vorgängerversion.
  - Fokus-Darstellung auf älteren iOS-Versionen prüfen (`:focus-visible` erst ab Safari 15.4).

## Bekannte Probleme

- Alle Mengen, Zeiten und Würzwerte sind ungeprüfte Startwerte. Garzeiten skalieren
  nicht mit der Menge (bei sehr großen Mengen ggf. unpassend).
- Auf einem echten iPhone nicht getestet: VoiceOver-Ansagen, Wisch-/Pfeilnavigation
  in der Essig-Auswahl, Bildschirmtastatur, Safe Area.
- `favicon.ico` fehlt (404 in der Konsole) – kommt mit dem Icon in Phase 2b.
