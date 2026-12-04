# Social Feed Implementation Plan
> Inline execution using superpowers:executing-plans.
**Goal:** Freigegebene plattformnahe Darstellung statt langer Dokumentseiten.
**Architecture:** Vorhandene Posts umstrukturieren; Instagram-Dialog mit progressivem JS, LinkedIn native details; CSS-Overrides für Profil/Feed.
**Tech Stack:** HTML/CSS/JavaScript und bestehende SG-Vorlagen.
**Spec:** docs/superpowers/specs/2026-12-04-social-feed-design.md
## Global Constraints
Keine Textverluste, sichtbare Demo, keine echten Interaktionen, lokale Assets, vorhandene Navigation/Warenkorb beibehalten.
## Review Focus
Dialogfokus/Escape; 320px Dialogscrollen; Volltexte bei LinkedIn; kein JS bei Instagram; Banner/Profilbilder ohne externe Abhängigkeit.
## Task 1
- [x] Backup und vorhandene Postinhalte sichern.
- [x] Profile, Raster, Feed und native/JS-Interaktionen umsetzen.
- [x] Browser 320/390/768/1280px: Postöffnung, Wechsel, Fokus, Escape, Details, Textidentität, keine Fehler/Überläufe; No-JS-Fallback.
- [x] Visuelle Kontrolle und abschließendes Review.
- [ ] Veröffentlichen und Liveprüfung.
