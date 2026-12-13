# Absar Khattak | Portfolio

Personal portfolio of **Absar Khattak**, Local SEO & GMB Expert (AEO / GEO), Islamabad.

Live: https://absar-eng.github.io/portfolio/

## Stack
Plain HTML, CSS and JavaScript. No build step and no dependencies; it is hosted on GitHub Pages.

```
index.html          one-page site
404.html            not-found page
assets/css/         style.css (brand kit tokens at the top)
assets/js/          main.js (animations and interactions)
assets/img/         photo, proof screenshots, og-image
assets/*.pdf        downloadable CV
```

## Brand kit
| Token | Hex | Use |
|---|---|---|
| Midnight | `#070B18` | Background |
| Deep Navy | `#0F1630` | Cards, navbar |
| Electric Blue | `#2F6BFF` | Primary, buttons |
| Signal Cyan | `#22D3EE` | Highlights, links |
| Sunset Coral | `#FF6B57` | Accent |
| Cloud | `#EEF2FF` | Text |
| Slate | `#8B95B5` | Muted text |

Gradient: `#2F6BFF → #22D3EE`. Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (labels).

## Edit
- Text: `index.html`
- Colours and fonts: the `:root` block at the top of `assets/css/style.css`
- Swap a proof screenshot: replace the file in `assets/img/` with the same name

## Run locally
Open `index.html` in a browser, or run `python -m http.server` and visit http://localhost:8000.
