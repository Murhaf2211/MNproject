# M&N Food

[English](README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

Responsive One-Page-Website für einen fiktiven Essens-Abo-Service — HTML, CSS und Vanilla JavaScript.

**Live-Demo:** https://murhaf2211.github.io/MNproject/ *(GitHub Pages, wird aktiviert)*

![M&N Food Screenshot](docs-screenshot.png)

## Über das Projekt

M&N Food ist ein Lernprojekt aus dem Jahr 2022, entstanden beim Lernen von modernem HTML und CSS. Es präsentiert einen fiktiven Essens-Abo-Service mit Hero-Bereich, Ablauf-Schritten, Beispielgerichten, Erfahrungsberichten, Galerie, Preismodellen und Anmelde-Formular. Es ist eine Front-End-Demo: kein Backend, keine echten Bestellungen und keine echten Kunden — Namen, Preise und Erfahrungsberichte sind Beispielinhalte.

2026 wurde das Projekt für die Portfolio-Präsentation aufgeräumt: Template-Reste entfernt, defekte Manifest-Icons repariert, Formular-Validierung mit Rückmeldung ergänzt und ein Sprachumschalter (English / Deutsch / العربية mit RTL) für die wichtigsten Oberflächentexte hinzugefügt.

## Funktionen

- Responsives Layout mit Flexbox, Grid und Media Queries (Desktop, Tablet, Mobil)
- Sticky Header nach dem Scrollen über den Hero-Bereich (IntersectionObserver)
- Mobiles Navigationsmenü und Smooth Scrolling
- Sprachumschalter EN/DE/AR für die Haupttexte, gespeichert im `localStorage`, Arabisch mit vollständiger RTL-Ausrichtung
- Anmelde-Formular mit clientseitiger Validierung und Erfolgs-/Fehlermeldung (nur Demo — nichts wird gesendet oder gespeichert)
- WebP-Hero-Bild mit PNG-Fallback

## Technologien

- HTML5 (semantische Abschnitte)
- CSS3 (Custom Properties, Flexbox, Grid, Media Queries)
- Vanilla JavaScript (DOM, IntersectionObserver, localStorage)
- Ionicons per CDN

## Lokal starten

`index.html` im Browser öffnen oder den Ordner servieren:

```bash
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

Mit `?lang=de` oder `?lang=ar` in der URL startet die Seite direkt auf Deutsch bzw. Arabisch.

## Gelerntes / mögliche Erweiterungen

Semantische HTML-Struktur, responsives Design ohne Framework, CSS-Grid-/Flexbox-Layouts und kleine DOM-Interaktionen in Vanilla JavaScript. Mögliche nächste Schritte: echtes Backend für das Formular, vollständige Übersetzung aller Texte und Bildoptimierung für die Galerie.
