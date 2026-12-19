# M&N Food

[English](README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

Responsive one-page website for a fictional food-subscription service — HTML, CSS and vanilla JavaScript.

**Live demo:** https://murhaf2211.github.io/MNproject/ *(GitHub Pages, to be enabled)*

![M&N Food screenshot](docs-screenshot.png)

## About the project

M&N Food is a learning project from 2022, built while studying modern HTML and CSS. It presents a fictional meal-subscription service with a hero section, how-it-works steps, sample meals, testimonials, a gallery, pricing plans and a sign-up call to action. It is a front-end demo: there is no backend, no real orders and no real customers — the names, prices and testimonials are sample content.

In 2026 the project was cleaned up for portfolio presentation: leftover template branding removed, broken manifest icons fixed, form validation with feedback added, and a language switcher (English / Deutsch / العربية with RTL) added for the main interface text.

## Features

- Responsive layout with Flexbox, Grid and media queries (desktop, tablet, mobile)
- Sticky header that appears after scrolling past the hero (IntersectionObserver)
- Mobile navigation menu and smooth scrolling
- Language switcher EN/DE/AR for the main UI text, persisted in `localStorage`, Arabic with full RTL direction
- Sign-up form with client-side validation and success/error feedback (demo only — nothing is sent or stored)
- WebP hero image with PNG fallback

## Technologies

- HTML5 (semantic sections)
- CSS3 (custom properties, Flexbox, Grid, media queries)
- Vanilla JavaScript (DOM, IntersectionObserver, localStorage)
- Ionicons via CDN

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Add `?lang=de` or `?lang=ar` to the URL to open it directly in German or Arabic.

## What I learned / possible extensions

Semantic HTML structure, responsive design without a framework, CSS Grid/Flexbox layouts, and small DOM interactions in vanilla JavaScript. Possible next steps: a real backend for the form, full translation of all body text, and image optimization for the gallery.
