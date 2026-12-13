# Kyrol · Portfolio V3

Kyrol’s personal portfolio. Static HTML, CSS and JavaScript, with original canvas pixel art. This code-only edition omits the résumé, work history and private contact details.

## Local preview

Use a static HTTP server from a clean checkout, for example `python3 -m http.server 3000 --bind 127.0.0.1`. Open http://localhost:3000. No build, dependency installation, external font service or API key is needed.

## Editing

- `index.html` — bio, contact links, skills and timeline.
- `script.js` — gallery content, diagram labels, local clock, audio, navigation and a simulated terminal. Keep the terminal summary consistent with the HTML. All projects are curated static data.
- `landscape.js` — 720 × 300 scene and project art. Each illustration uses seeded pixel drawing.
- `style.css` — layout, contrast and breakpoints. Space Grotesk is included under the SIL Open Font License in `FONT-LICENSE.txt`.

## Interaction checks

1. Check navigation on a phone and test the GitHub profile link.
2. Filter by Work, Personal or Concept. Open a card, inspect the flow and dismiss it with Escape.
3. Open the terminal with / or the header button. Try `help`, `projects`, `open hybrid` and `go journey`. Input is matched against a fixed vocabulary and never passed to a command interpreter.
4. Click Night to reach Day, then Auto. Auto shows daytime from 07:00 to 18:59 Malaysia time. The clock always uses Asia/Kuala_Lumpur.
5. Toggle rain, animation and synthesized audio. Audio starts muted. Reduced-motion preferences start the animation paused. Leave the scene to pause drawing.

## Cloudflare Pages

For Git integration use the production branch selected in Pages, the repository root as the static output directory, and no build command. Preview a design branch before merging it. Domain configuration is separate. Do not include private materials in any branch of this public repository.
