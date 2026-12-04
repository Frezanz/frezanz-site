# FREZANZ

A personal digital environment for Uttam Jit Chakma — independent builder, technologist, and curious systems thinker.

**Understand the mechanisms. Question the assumptions. Build the systems.**

## Run locally

This is a lightweight static site. Open `index.html` in a browser or serve this folder with any static HTTP server, for example:

```bash
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Structure

- `index.html` — semantic page structure, metadata, and structured Person data.
- `styles.css` — design tokens, responsive layout, and interaction states.
- `data.js` — projects, interests, capabilities, research questions, notes, and focus data.
- `script.js` — navigation, exploration tabs, project details, research disclosures, contact handoff, scroll reveals, and canvas network.

## Editing content

Add or edit entries in `data.js`. The page renders projects, capabilities, research questions, notes, and current focus from those data collections.

Project links currently point to known public repositories. Descriptions intentionally avoid claiming unverified implementation details. Project visuals are original abstract diagrams, not screenshots of working products.

## Contact behaviour

No backend endpoint is configured. The contact form validates input and prepares an email using the visitor's configured mail application; it does not send or store messages. A public email address should be added before replacing the empty `mailto:` links.

## Accessibility and performance

- Semantic landmarks, skip link, visible keyboard focus, labelled form inputs, and live status region.
- Keyboard-operable exploration tabs and project detail dialog; Escape closes the mobile navigation and dialog.
- Canvas visualization has no content dependency and is decorative; the rest of the site works if canvas/WebGL is unavailable.
- Reduced-motion preference disables continuous animation and reveals content without scroll transitions.
- No application framework or runtime dependencies; a single lightweight script powers interactions.

## Deployment

Deploy this repository root as a static site on Vercel, Netlify, or GitHub Pages. No build command is required; output directory is `.`.