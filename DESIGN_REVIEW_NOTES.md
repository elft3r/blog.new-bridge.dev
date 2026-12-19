# Design review notes (PR 1, Hugo migration) — for the second pass

Source: review of the `hugo-migration` branch, built locally and checked at 1280px and 390px (light mode;
dark mode and `syntax.css` were not reviewed). The concept (newspaper style, Playfair + Noticia, double rules,
orange accent, ~70 character measure) is good. These are the improvements to work through.

## Layout and typography

1. **Front-page reading order.** `.columns` uses CSS multi-column, which fills each column top to bottom, so
   the chronology is hard to follow and column bottoms are ragged. Switch to a CSS grid (lead spanning the top).
2. **No justified text or auto-hyphenation in cards.** Narrow columns create gaps and breaks ("con-cept",
   "soft-ware"). Use left-aligned text with `hyphens: manual`; also for the centred lead summary.
3. **Real summaries instead of boilerplate.** Add a `description` to every post (see the first-pass answers).
   Teasers should end on a full sentence; today they cut off with " …" (note the space before the ellipsis).
4. **Drop cap.** It renders as a stray italic "I" when the first paragraph is the italic
   "I wrote this post originally…" note. Only apply it to a proper opening paragraph.
5. **Home page has no `<h1>`.** `.site-title` is a `<p>`; make it an `<h1>` on the home page only.

## Mobile

6. The nav wraps and leaves "About" alone on a second row: reduce gap/font size so it fits on one line.
7. Left-align the lead summary on small screens (a centred 10-line paragraph is tiring).
8. The theme toggle is ~28px; enlarge the touch target (44px guideline).

## Visual polish

9. The front page is text only (the latest post has no image, so the lead has none). Add a default image
   (`themes/hotnews/static/images/logo.png` exists but is unused) or hero images for posts.
10. Link affordance: dotted underlines are faint in body text and the hover state (full ink block) is heavy.
    Use a solid underline with a colour change on hover.
11. Dark mode: `--rule` equals the ink colour, so the double rules are very bright. Soften them.
12. Smaller ideas: more spacing between archive entries, a copy button on code blocks, pagination or
    "more by tag" once there are more posts.
