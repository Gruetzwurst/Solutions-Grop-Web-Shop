# Zahlung und Versand Implementation Plan
> Inline execution using superpowers:executing-plans.
**Goal:** Informationsseite und einheitliche Versandregeln.
**Architecture:** Bestehende FAQ-Vorlage und rechtliches.css verwenden, Footer und Root-Weiterleitungen erweitern, calculateTotals ändern.
**Tech Stack:** HTML/CSS/JavaScript, GitHub Pages.
**Spec:** docs/superpowers/specs/2026-11-27-zahlung-versand-design.md
## Global Constraints
Design bewahren, 4,95 € unter 50 € nach Rabatt, ab 50 € kostenlos, leer kostenlos; reine Serviceanfragen ohne Versand.
## Review Focus
Grenze 49/50/51; Rabatt senkt unter Grenze; leere Auswahl; Footer auf Handy; gleiche Regeln in AGB/FAQ.
## Task 1
- [x] Backup und fehlschlagenden Versandtest anlegen.
- [x] Berechnung, Texte, neue Seite und Footer umsetzen.
- [x] Versandtest und vorhandene Warenkorbtests ausführen; Browser 390/1280px, Banner und Links prüfen.
- [ ] Abschließende Kontrolle, Veröffentlichung und Liveprüfung.
