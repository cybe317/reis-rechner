# Regeln für alle Coding-Agents

Projekt: **Reisrechner** – mobile Web-App. Spezifikation: [`docs/SPEC.md`](docs/SPEC.md).

## Tech-Stack

- Nur HTML, CSS und JavaScript (Vanilla).
- Keine Frameworks, keine Bibliotheken, kein Build-Schritt, kein Python.
- Die App muss direkt aus den Dateien im Browser laufen.

## Code-Regeln

- Variablen- und Funktionsnamen auf **Deutsch** (z. B. `berechneTrockenreis`, `wasserProGramm`).
- **DRY:** keine doppelte Logik, keine doppelten Werte.
- **Alle Rezeptdaten stehen an genau einer Stelle** – in einem zentralen Datenobjekt
  (Wassermengen, Kochfaktoren, Zeiten, Portionsgrößen, Anleitungsschritte).
  Nirgendwo sonst dürfen diese Werte hart codiert sein.
- Rechen- und Eingaberegeln exakt wie in `docs/SPEC.md` (Abschnitte e und f).

## Ordnerstruktur

- `public/` – alle App-Dateien. **Nur dieser Ordner wird später veröffentlicht.**
- `docs/` – Spezifikation und Übergabe-Notizen (wird nicht veröffentlicht).
- `tests/` – Testseite `tests.html` mit allen Testfällen aus SPEC g) (wird nicht veröffentlicht).
  Muss nach jeder Änderung an Daten oder Logik vollständig grün sein.

## PWA und Cache-Version

- **Jede Änderung an einer App-Datei in `public/` erhöht die Cache-Version**
  in `public/sw.js` (`CACHE_VERSION`: `reisrechner-v1` → `reisrechner-v2` …).
  Sonst liefert der Service Worker auf installierten Geräten weiter die alte Version aus.
- Neue App-Dateien müssen in `APP_DATEIEN` in `public/sw.js` eingetragen werden.
- **Nur relative Pfade** (`./`, `icons/…`), nie mit `/` beginnend: Die App läuft
  später unter `<nutzer>.github.io/reis-rechner/`, nicht im Domain-Root.
- Beim lokalen Entwickeln kann der Service Worker alte Dateien liefern:
  Cache-Version erhöhen oder in den Entwicklertools „Update on reload“ nutzen.

## Rollen

- **Claude Code baut.**
- **Codex reviewt.**

## Nach jeder Aufgabe

`docs/HANDOFF.md` aktualisieren mit:
- **Erledigt**
- **Offen**
- **Bekannte Probleme**

## Freigaben

- **Nie ohne ausdrückliche Freigabe des Nutzers pushen oder veröffentlichen.**
- Phasen beginnen erst nach Freigabe des Nutzers.
