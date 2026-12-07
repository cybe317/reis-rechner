# Übergabe

Stand: 2026-12-07 – Phase 2a (Rechner lokal) abgeschlossen, wartet auf Review/Freigabe

## Erledigt

- **Phase 1:** `docs/SPEC.md`, `AGENTS.md`, `CLAUDE.md`, `.gitignore`, Git-Repo.
- **Phase 2a:** Rechner in `public/`:
  - `rezeptdaten.js` – zentrales Datenobjekt `REZEPTDATEN` (alle Startwerte,
    Portionsgrößen, Rundung, Anleitungsschritte). Einzige Stelle für Rezeptdaten.
  - `rechner.js` – reine Logik ohne DOM (`berechneRezept`, Eingabe-Parsing,
    Rundung mit Toleranz gegen Gleitkommafehler, Hinweistexte).
  - `app.js` – Oberfläche (Sorten/Portionsarten werden aus den Daten erzeugt,
    Neuberechnung bei jeder Änderung).
  - `index.html`, `style.css` – mobile Oberfläche, Hell/Dunkel-Modus, Safe-Area fürs iPhone.
- `tests/tests.html` – führt alle 15 Testfälle aus SPEC g) im Browser aus.
  **Ergebnis: 15 von 15 bestanden** (lokal, 2026-12-07).
- Oberfläche manuell geprüft (375 px Breite): Beispielrezept aus SPEC c)
  wird exakt so angezeigt; Sortenwechsel rechnet sofort neu.

## Lokal starten

Skripte laden nicht über `file://` in jeder Umgebung, daher über einen lokalen Server:

```bash
ruby -run -e httpd . -p 8123 -b 127.0.0.1
```

Dann `http://localhost:8123/public/` (App) und `http://localhost:8123/tests/tests.html` (Tests).
`.claude/launch.json` hängt die Vorschau der Claude-App an diesen laufenden Server an.

## Offen

- Review durch Codex.
- Startwerte mit echtem Reis prüfen und ggf. in `public/rezeptdaten.js` anpassen
  (Testerwartungen in `tests/tests.html` dann mit anpassen).
- Phase 2b: PWA (Manifest, Icon, Service Worker) und Veröffentlichung – nur nach Freigabe.

## Bekannte Probleme

- Alle Wassermengen, Kochfaktoren, Zeiten und Portionsgrößen sind ungeprüfte Startwerte.
- Festlegung über die Vorgabe hinaus: Portionseingaben, die kein Vielfaches
  von 0,5 sind (z. B. 1,3), ergeben einen Hinweis statt gerundet zu werden.
- Keine Obergrenze für die Eingabe (z. B. 100000 g wird normal berechnet).
- Auf einem echten iPhone noch nicht getestet (nur Browser-Emulation).
