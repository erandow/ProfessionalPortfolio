---
name: portfolio-page-design
description: Design new visitor-facing pages, substantial homepage sections, and requested visual redesigns for ProfessionalPortfolio using its pastel themes, editorial illustrations, and accessible motion.
---

# Portfolio page design

## Design from the existing site

- Start with the closest existing page. For the approved example, read `components/technologies-section.tsx` and the technologies rules in `app/globals.css`. Notice the prominent heading, content-specific retro computer illustration, soft category colors, and restrained motion. Adapt those principles to the new content.
- Use the existing typography, `.shell` and `.section-space` for the page rhythm, and the theme tokens in `app/globals.css` for surfaces and text. Build pastel tints from `--accent`, `--paper`, and `--card` so Classic, Sage, and Wheat each retain their character.
- Give each new page a clear focal point and a little visual character. Choose an illustration or graphic that belongs to the subject and reuse suitable project artwork where available. If new art is useful, match the portfolio's illustrated style, optimize it for the web, and keep decorative art out of the accessibility tree.
- Let the content determine the layout. Use cards or chips when they help readers scan groups. Keep headings and links descriptive and add a call to action only when it leads to a useful destination.

## Add motion

- Give each new page a purposeful motion detail, such as a gentle entrance for a decorative accent, feedback on a card or control, or an animated illustration with a still alternative. Make movement brief and keep it secondary to the content.
- Prefer CSS transforms and opacity for simple motion. Gate animations with `prefers-reduced-motion: no-preference` and gate hover-only effects with `hover: hover`. For scroll-driven effects, use `@supports` and keep the default static view complete.

## Verify the page

- Add visitor-facing copy to the existing message dictionaries and use `localizedPath` for internal links. Use logical CSS properties and allow long translations to wrap. Check a narrow viewport and an Arabic or Persian right-to-left page alongside desktop.
- Run `npm run build` for page changes. When browser preview is available, check the page in Classic, Sage, and Wheat. Verify that links work and that reduced motion leaves the entire page usable.
