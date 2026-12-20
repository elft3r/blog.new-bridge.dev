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

## Decisions so far (not yet applied in code unless marked)

- **Finding 1 (grid):** applied on `hugo-migration`.
- **Finding 2 (justified text):**
  - Cards: variant B = justified + `hyphens: auto` + `text-wrap: pretty`, card minimum width 20rem.
  - Article body: justify normal paragraphs only (`.story-body > p`, not lists, quotes, captions or tables) at all widths,
    with `hyphens: auto`, `text-wrap: pretty` and `hyphenate-limit-chars`.
  - Content fix needed: add a blank line before/after images in posts, otherwise the line before an image is
    stretched when justified (seen in "Blog setup: Domain Name").
  - Lead summary: unchanged (centred).
- **Finding 3 (summaries):** descriptions already added. Remove the space before the ellipsis in the fallback summary.
  Fail the build when a published post has no `description` (`errorf` in the single-post template; drafts are exempt).
- **"I wrote this post originally for…" note (5 posts):** move to front matter (`originalSource: {name, url}`) and render it
  from the template. Keep our own URL as canonical (no canonical link to the original).
- **Finding 4 (drop cap):** keep it. Revisit after the "originally published" note is moved to front matter
  (check all ten posts, including posts that start with an image).
- **Finding 5 (h1):** render the site title as `<h1>` on the home page only; keep `<p>` elsewhere (pages have their own `<h1>`).
  Same look, only the tag changes.
- **Finding 6 (mobile nav):** fit all links on one line with a smaller gap/font on small screens; fall back to a 2x2 grid
  below ~22rem. Rename the menu label "Presentations" to "Talks" (keep "Front page"). Only the label changes: URL
  `/presentations/` stays; decide separately whether the page title should become "Talks" too.
- **Finding 7 (lead summary on mobile):** leave as is (centred, 400-character cap). The short descriptions made the problem go away.
- **Finding 8 (touch targets):** keep the current look, enlarge the tappable area to ~44px on touchscreens only
  (`@media (pointer: coarse)`) for both the theme toggle and the top-line RSS link. Measured at 390px: RSS 22x20px,
  toggle 31x26px, 16px gap between them, so widen the gap on touchscreens (about 1.25rem) to keep the two enlarged areas
  from overlapping.
- **Finding 9 (images on the front page):** no image for now. A default image will be generated in a separate session;
  tracked in a GitHub issue.
- **Finding 10 (link style):** tried the accent colour for the dotted underline, did not like it, reverted on
  `hugo-migration` (back to the original link style). Thickness, solid vs dotted and the inverted-block hover are still open.
- **Finding 11 (dark mode rules):** soften `--rule` in dark mode only (both places in the CSS: the `data-theme="dark"` block
  and the `prefers-color-scheme` block), to a mid-light grey around `#8a857a`. Check a dark-mode before/after render when applying.
- **Finding 12 (smaller ideas):** follow the recommendations. More space between archive entries: do it.
  Copy button on code blocks: worth doing (small JavaScript, optional). Pagination / "more by tag": defer until there are
  around 30 posts.

## Status

All decisions above are applied on `hugo-migration` (commit "Apply design review decisions"), except:
- Finding 10 settled: article links (`.story-body`, and the "Originally published" link) use a soft solid underline
  (45% ink) with orange text and underline on hover. Navigation, titles, cards and footer keep the old style.
- Deferred: pagination (finding 12).
- To revisit: the drop cap, now that the "Originally published" note is gone from the post text.
- Applied: posts use `# Heading` for sections, so a render hook shifts post headings down one level (every page now has
  exactly one `<h1>`). Tags also got proper display names (`content/tags/<tag>/_index.md`).
- Default image: tracked in issue 3.
