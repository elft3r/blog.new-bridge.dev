# blog.new-bridge.dev

Source of [blog.new-bridge.dev](https://blog.new-bridge.dev), built with [Hugo](https://gohugo.io)
and a newspaper-style theme based on [Hotnews](https://github.com/gitrust/hugo-hotnews) (see `themes/hotnews`).

## Write a post

```sh
hugo new content posts/2027-01-15-my-new-post/index.md
```

Each post is a folder (page bundle): put images next to `index.md` and reference them
relatively, e.g. `![Alt text](diagram.png "Optional caption")`. Hugo resizes them to WebP at build time.

Images don't need to be optimized by hand, but keep the source reasonable: at most about 1600 px wide
(larger sizes are never served) and without location data. For a small portrait floated next to the text,
use `{{< figure src="portrait.jpg" alt="..." class="portrait" >}}` (see the About page).

Write the post's sections as `# Heading` (one `#`): the page title is the only `<h1>`, and headings inside posts are shifted down one level automatically (`#` becomes `<h2>`, `##` becomes `<h3>`).

Tags get their display name from `content/tags/<tag>/_index.md` (for example `aws` is shown as "AWS"). Add a file there for each new tag; without it Hugo capitalises the tag name automatically.

Front matter:

```yaml
title: "My new post"
date: 2027-01-15
description: "Short summary (required, max ~160 characters): shown on cards, search, social previews and the feed"
tags: [platform-engineering, ai]
draft: true
```

## Preview locally

Requires Hugo **extended** (version pinned in `.github/workflows/hugo.yaml`).

```sh
hugo server --buildDrafts
```

## Deployment

Every push to `main` builds the site with GitHub Actions and deploys it to GitHub Pages.
Every pull request gets a preview on Cloudflare Pages (`pr-<number>.blog-new-bridge-dev.pages.dev`,
drafts and future posts included, marked noindex). The link is posted as a PR comment and
the preview is deleted when the PR is closed. This needs the repository secrets
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

- Settings > Pages > Source: **GitHub Actions**
- Custom domain: `blog.new-bridge.dev` (set in Settings > Pages)

Old Jekyll URLs (`/YYYY-MM-DD/slug`) and the feed (`/feed.xml`) are kept.
