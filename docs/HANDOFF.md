# Übergabe

Stand: 2026-12-07 – live unter https://cybe317.github.io/reis-rechner/ (v2, offline auf dem
iPhone bestätigt). Würzung in EL/TL/Prise (v3) lokal fertig und committet, **nicht gepusht**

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
- **Phase 2a abgenommen** durch den Nutzer.
- **Phase 2b (PWA), lokal:**
  - `public/manifest.webmanifest`: Name „Reisrechner“, `display: standalone`,
    `start_url` und `scope` = `./`, Theme- und Hintergrundfarbe `#f6f1e7` (wie die App).
  - Icon: `public/icons/icon.svg` (Quelle, vollflächig, Motiv in der sicheren Zone
    für „maskable“) und PNGs 180 (apple-touch-icon), 192, 512. PNGs mit macOS
    `qlmanage` aus dem SVG gerendert, 192/180 mit `sips` verkleinert.
  - `index.html`: Manifest, Icons, iOS-Meta-Tags für den Home-Bildschirm.
  - `public/sw.js`: Cache `reisrechner-v1`; Installation legt ALLE 11 App-Dateien
    ab (am HTTP-Cache vorbei, alles oder nichts); Aktivieren löscht alte
    `reisrechner-*`-Caches; Auslieferung Cache-first, Seitenaufrufe ohne Treffer
    → `index.html`. Registrierung in `app.js` mit `./sw.js`.
  - `AGENTS.md`: Regel „jede Änderung an App-Dateien erhöht die Cache-Version“,
    neue Dateien in `APP_DATEIEN`, nur relative Pfade.
- **Test Phase 2b (lokal, Chrome im eingebauten Browser, 2026-12-07):**
  - Über `http://localhost:8123/public/` (Unterordner wie später `/reis-rechner/`):
    Service Worker aktiv und steuert die Seite, Scope `/public/`.
  - Cache `reisrechner-v1` enthält alle 11 Dateien.
  - Server gestoppt → Seite lädt neu aus dem Cache; alle 11 Dateien und
    `./?quelle=homescreen` liefern 200; **65 von 65 Tests bestanden** offline
    (Testcode vorher online in den Sitzungsspeicher gelegt und in der gecachten App ausgeführt).
- **Würzung in Löffelmaßen (Wunsch des Nutzers, v3):** statt g/ml jetzt EL, TL und Prise
  (SPEC k). Unter ⅛ TL → „1 Prise“ bzw. „1 Spritzer“; unter 1 EL → TL in Vierteln;
  sonst EL in Hälften. Löffelmaße als Startwerte in `zutatArten` (1 TL = 5 ml Essig =
  4 g Zucker = 6 g Salz) und `teeloeffelProEssloeffel: 3`; `kleinmengenEinheiten` entfällt.
  Tests 31–33, 44–46, 54, O4 angepasst, neu 55 (genau 1 EL) und 56 (2 ¾ TL).
  Cache-Version `reisrechner-v3`. **67 von 67 Tests bestanden** (frischer Ursprung
  `http://127.0.0.1:8123`, 2026-12-07). Anzeige im Browser geprüft (3 EL / 1 ½ EL / ¾ TL).

## Lokal starten

```bash
ruby -run -e httpd . -p 8123 -b 127.0.0.1
```

Dann `http://localhost:8123/public/` (App) und `http://localhost:8123/tests/tests.html` (Tests).

## Offen

- Startwerte (Wasser, Zeiten, Portionen, Würzung) in der Küche prüfen.
- Push der Würzung in Löffelmaßen (v3) nur nach Freigabe des Nutzers; danach auf dem
  iPhone App einmal online öffnen, damit v3 übernommen wird.
- Codex-Review der Löffelmaß-Umstellung.
- Löffelmaße (g pro TL für Zucker/Salz) in der Küche prüfen.
- Abnahme Phase 2b auf dem iPhone: Offline-Kaltstart vom Home-Bildschirm im
  Flugmodus **und** Update einer bereits installierten Vorgängerversion (v2 → v3).
  - Fokus-Darstellung auf älteren iOS-Versionen prüfen (`:focus-visible` erst ab Safari 15.4).

## Bekannte Probleme

- Alle Mengen, Zeiten und Würzwerte sind ungeprüfte Startwerte. Garzeiten skalieren
  nicht mit der Menge (bei sehr großen Mengen ggf. unpassend).
- Auf einem echten iPhone nicht getestet: VoiceOver-Ansagen, Wisch-/Pfeilnavigation
  in der Essig-Auswahl, Bildschirmtastatur, Safe Area.
- Der lokale Ruby-Server liefert `manifest.webmanifest` als `application/octet-stream`;
  GitHub Pages liefert den richtigen Typ. Lokal unkritisch.
- Beim lokalen Entwickeln liefert der registrierte Service Worker Dateien aus dem
  Cache: nach Code-Änderungen Cache-Version erhöhen (Regel in AGENTS.md), sonst sieht
  man im Browser und im Test-Iframe alten Stand.
- Kein Install-Banner auf iOS: Installation dort über Teilen → „Zum Home-Bildschirm“.
- Im eingebauten Browser liess sich der Service Worker beim v3-Test nicht laden
  („unknown error when fetching the script“, auch bei Neuregistrierung); alle 11
  App-Dateien lieferten 200, `sw.js` ändert sich nur in der Versionszeile. Update v2 → v3
  daher erst nach dem Push auf dem Gerät prüfbar.
- Bei sehr großen Mengen viele EL (50 Portionen Hauptgericht → 80 EL Reisessig).

## Veröffentlichung und Sicherheit (2026-12-07)

- Öffentliches Repository `cybe317/reis-rechner`, GitHub Pages über Actions,
  veröffentlicht wird **nur `public/`**: https://cybe317.github.io/reis-rechner/
- Sicherheitsprüfung:
  - Keine Geheimnisse (Tokens, Passwörter, Schlüssel) im Repo oder Verlauf.
  - Die Seite liefert nur `public/` aus; `docs/`, `tests/`, `.git`, `.github`,
    `.claude`, `AGENTS.md` → 404. HTTPS erzwungen (HTTP → 301).
  - App: keine fremden Adressen, kein `innerHTML`/`eval`, Service Worker nur für
    eigene GET-Anfragen. Keine Eingaben verlassen das Gerät.
  - Repo: Secret Scanning und Push-Schutz aktiv; Workflow-Standardrechte nur Lesen.
- Härtung (lokal vorbereitet, Push nach Freigabe):
  - Content-Security-Policy und `no-referrer` in `index.html`; Cache-Version → `reisrechner-v2`
    (Update v1 → v2 lokal getestet: alter Cache gelöscht, 11 Dateien in v2, 65/65 Tests).
  - Actions im Workflow auf feste Commit-SHAs festgelegt.
  - Commit-Autor-Mail: Apple-Relay-Adresse durch GitHub-Noreply-Adresse ersetzt
    (für dieses Repo als `user.email` gesetzt; Verlauf umgeschrieben).
- Lokal: GitHub-CLI in `~/.local/gh/gh`, Anmeldung im macOS-Schlüsselbund,
  Git nutzt gh als Anmeldehelfer für github.com. Abmelden: `~/.local/gh/gh auth logout`.
