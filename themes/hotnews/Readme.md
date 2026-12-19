# Hotnews (new-bridge edition)

Newspaper-style Hugo theme used by [blog.new-bridge.dev](https://blog.new-bridge.dev).

Based on [Hotnews](https://github.com/gitrust/hugo-hotnews) by gitrust (MIT, see `LICENSE`).
Changes compared with the original:

- Layouts restructured for Hugo ≥ 0.146 (`_partials`, `_shortcodes`, `_markup`).
- Plain CSS with custom properties instead of Sass, so no Dart Sass is needed. Includes dark mode.
- Fonts (Playfair Display, Noticia Text) are self-hosted under `static/fonts` (SIL OFL) instead of loaded from Google Fonts.
- Responsive images: page-bundle images are resized to WebP at build time (render hook, `figure` shortcode).
- Per-page description, Open Graph and Twitter tags for social previews.
- Full headlines (no truncation), lead story on the front page, multi-column card layout, archive grouped by year.

## Site parameters

```toml
[params]
  description = "Shown on the front page and as fallback description"
  tagline = "Optional line under the masthead"
  byline = true                # "By <author.name>" under the title
  frontpageCount = 10          # articles on the front page (lead + columns)
  ogLocale = "en_US"
  ogImage = "images/og-default.png"   # optional, from assets/
  [params.author]
    name = "Your Name"
  [params.edition]
    left = "Zurich, Switzerland"
    center = "Platform engineering, cloud and AI"
  [[params.social]]
    name = "LinkedIn"
    url = "https://www.linkedin.com/in/..."
```
