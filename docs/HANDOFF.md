# Übergabe

Stand: 2026-12-07 – Phase 1 (Fundament und Spezifikation)

## Erledigt

- `docs/SPEC.md`: Werte-Tabelle (Startwerte), Kochanleitungen, Beispielrezept,
  Portionsgrößen, Rechen-/Rundungsregeln, Eingaberegeln, 15 Testfälle,
  Abnahmekriterien, spätere Erweiterungen.
- `AGENTS.md` (Regeln für alle Agents), `CLAUDE.md` (verweist auf AGENTS.md).
- `.gitignore`, Git-Repo initialisiert, erster Commit.

## Offen

- Freigabe der Startwerte und des Beispielrezepts durch den Nutzer.
- Phase 2a: Rechner in `public/` bauen und alle Testfälle aus SPEC g) lokal prüfen.
- Phase 2b: PWA (Manifest, Icon, Service Worker) und Veröffentlichung – nur nach Freigabe.

## Bekannte Probleme

- Wassermengen, Kochfaktoren, Zeiten und Portionsgrößen sind ungeprüfte Startwerte.
- Festlegung, die über die Vorgabe hinausgeht: Portionseingaben, die kein
  Vielfaches von 0,5 sind (z. B. 1,3), ergeben einen Hinweis statt gerundet zu werden.
