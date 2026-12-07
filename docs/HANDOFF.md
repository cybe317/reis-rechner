# Übergabe

Stand: 2026-12-07 – Phase 2a inkl. Codex-Review-Korrekturen und Nutzerwünschen,
wartet auf erneutes Review/Freigabe für Phase 2b

## Erledigt

- **Phase 1:** `docs/SPEC.md`, `AGENTS.md`, `CLAUDE.md`, `.gitignore`, Git-Repo.
- **Phase 2a:** Rechner in `public/` (`rezeptdaten.js`, `rechner.js`, `app.js`,
  `index.html`, `style.css`), Testseite `tests/tests.html`.
- **Codex-Review zu `56c4ee4` umgesetzt:**
  - Obergrenzen 10000 g gekocht / 50 Portionen, Überlauf („Infinity“) abgefangen.
  - Exakte Ganzzahlrechnung in Hundertstel statt Gleitkomma-Toleranz; höchstens
    zwei Nachkommastellen. 0,5er-Schritte und Rundungsgrenzen jetzt exakt
    (`1,0000000001` → Hinweis, `6,24` → zu klein, `6,25` → 5 g).
  - Kopfzeile normalisiert (`0500,00` → `500`); SPEC entsprechend präzisiert,
    `,5` und `5,` ausdrücklich erlaubt.
  - Akzentfarbe abgedunkelt (Kontrast ca. 5,8:1), Einheit per `aria-describedby`
    mit dem Eingabefeld verknüpft.
  - Englische Bezeichner eingedeutscht; genau eine Aktualisierung pro Änderung
    (Textfeld über `input`, Auswahl über `change`).
  - Tests erweitert: 35 Rechenfälle + 6 Oberflächentests in der echten Seite
    (Beispielrezept wortgleich, gültig → ungültig, Auswahlwechsel, Würzung,
    Anzahl Aktualisierungen).
- **Nutzerwünsche:**
  - Kurzüberblick unter den Mengen: große Kacheln Einweichen / Aufkochen /
    Garen / Ruhen mit Zeiten und Deckel-Hinweis (ohne Deckel / Deckel drauf /
    Deckel zu lassen), ausführliche Anleitung darunter (SPEC j).
  - Sushi-Würzung unter der Anleitung, Auswahl Reisessig oder Weinessig,
    Mengen passend zum Trockenreis (SPEC k). Aus „Spätere Erweiterungen“ übernommen.
- **Testergebnis:** 41 von 41 bestanden (lokal im Browser, 2026-12-07).

## Lokal starten

```bash
ruby -run -e httpd . -p 8123 -b 127.0.0.1
```

Dann `http://localhost:8123/public/` (App) und `http://localhost:8123/tests/tests.html` (Tests).

## Offen

- Erneutes Review durch Codex.
- Startwerte (inkl. Würzung) mit echtem Reis prüfen, ggf. in `public/rezeptdaten.js`
  anpassen und die Testerwartungen in `tests/tests.html` mitziehen.
- Phase 2b: PWA (Manifest, Icon, Service Worker) und Veröffentlichung – nur nach Freigabe.
  Manifest-Start-URL und Service-Worker-Geltungsbereich an den Veröffentlichungsort anpassen.

## Bekannte Probleme

- Alle Wassermengen, Kochfaktoren, Zeiten, Portionsgrößen und Würzmengen sind ungeprüfte Startwerte.
- Festlegungen über die ursprüngliche Vorgabe hinaus: Portionen außerhalb der
  0,5er-Schritte → Hinweis; Obergrenzen 10000 g / 50 Portionen; max. zwei Nachkommastellen.
- Auf einem echten iPhone (VoiceOver, Bildschirmtastatur, Safe Area) noch nicht getestet.
- Beim Wechsel der Essig-Auswahl wird die Ausgabe neu aufgebaut; der Fokus wird
  auf die gewählte Option zurückgesetzt, Bildschirmleser lesen die Ausgabe ggf. erneut vor.
