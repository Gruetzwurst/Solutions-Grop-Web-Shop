# Webservice-Boxen Implementation Plan
> Inline execution using superpowers:executing-plans.
**Goal:** Sechs passende Dienstleistungspakete mit korrekten Preisbestandteilen.
**Architecture:** Zwei statische Kartengruppen mit progressivem Umschalter; zentraler bestehender Anfragekatalog erhält neue stabile IDs und Preiszusammenfassungen.
**Tech Stack:** HTML/CSS/JavaScript, GitHub Pages.
**Spec:** docs/superpowers/specs/2026-12-14-webservice-boxen.md
## Global Constraints
Netto 3000/2900 einmalig und 64/99 monatlich für Longlive; 19% USt.; Premium auf Anfrage; keine echte Bestellung.
## Review Focus
Keine Vermischung monatlich/einmalig; Sichtbarkeit beider Modi ohne JS; alte gespeicherte Anfragen; Neu-IDs über Seitenwechsel; Mobilansicht.
## Task 1
- [x] Backup sichern und neue Karten/Preise/Katalog umsetzen.
- [x] Browser: Preisbeträge, Moduswechsel, sechs Anfragen, Erhalt alter Auswahl, Seitenwechsel, Möbel-Checkout, No-JS und 390/1280px prüfen.
- [x] Bestehende Warenkorbtests an neue Auswahl anpassen und ausführen; Review.
- [ ] Veröffentlichung und öffentliche Prüfung.
