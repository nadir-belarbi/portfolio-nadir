# Study Notes — Portfolio Website (`portfolio-nadir`)

## How It Works (Interview Summary)
1. **Bilingual Switcher (`js/main.js`):** Each translatable HTML element has a `data-i18n="key"` attribute. When the user clicks the EN/ES button, JavaScript loops through `document.querySelectorAll('[data-i18n]')`, swaps the text from the `translations` object, updates `document.documentElement.lang`, and saves the choice in `localStorage`.
2. **Responsive Layout (`css/styles.css`):** Uses CSS Custom Properties (`:root` variables) for colors and spacing, and `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))` so project and service cards wrap automatically on mobile without complex media queries.
3. **Accessibility:** Includes a keyboard skip-link (`.skip-link`), `aria-pressed` states on the language toggle buttons, and semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`).
