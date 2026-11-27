# AGB und Widerruf Implementation Plan
> Execute inline using superpowers:executing-plans.

**Goal:** Zwei Muster-Rechtsseiten mit Footer-Links auf allen zehn Seiten.
**Architecture:** Impressum-HTML als Vorlage; lokale CSS-Datei nur für neue Rechtstexte. Root-Weiterleitungen für beide Seiten. Versionsparameter aktualisieren.
**Tech Stack:** HTML/CSS, bestehendes JavaScript, GitHub Pages.
**Spec:** docs/superpowers/specs/2026-11-27-agb-widerruf-design.md

## Global Constraints
Bestehende Gestaltung bewahren; keine echten Verträge; Verbraucher/Unternehmen unterscheiden; Anfragen bleiben unverbindlich.

## Review Focus
Footer auf kleinen Displays; root/preview Links; aria-current nur aktive Seite; Warenkorb auf neuen Seiten; keine externen Ressourcen.

## Task 1
- [x] Backup am aktuellen HEAD anlegen.
- [x] agb.html und widerruf.html in Vorschau aus Impressum-Vorlage erstellen, nur Titel/Meta/Hauptinhalt ändern.
- [x] css/rechtliches.css für lesbare Abstände ergänzen; neue Texte klar als Muster kennzeichnen, 14-Tage-Warenwiderruf und Musterformular erläutern.
- [x] Alle zehn Footer um AGB und Widerruf ergänzen. Root-Weiterleitungen und Versionsparameter konsistent aktualisieren.
- [x] Browserprüfung auf 390/1280px: Links, Bilder, ein h1, kein Überlauf, Warenkorb und Schließen; bestehende Hauptinhalte vergleichen.
- [ ] Diff prüfen, veröffentlichen und öffentliche Seiten erneut prüfen.
