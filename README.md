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

Requires Hugo **extended** (version pinned in `.github/actions/setup-hugo/action.yml`, used by every workflow).

```sh
hugo server --buildDrafts
```

## Deployment

Every push to `main` builds the site with GitHub Actions and deploys it to GitHub Pages.
Every pull request gets a preview on Cloudflare Pages (`pr-<number>.blog-new-bridge-dev.pages.dev`,
drafts and future posts included, marked noindex). The links are posted as a PR comment and
the preview is deleted when the PR is closed. `blog-preview.new-bridge.dev` always shows the PR
that was deployed last. The shared workflow `pages-preview.yml` in elft3r/elft3r does all this. It needs
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, both as Actions secrets and as Dependabot secrets.

- Settings > Pages > Source: **GitHub Actions**
- Custom domain: `blog.new-bridge.dev` (set in Settings > Pages)

Old Jekyll URLs (`/YYYY-MM-DD/slug`) and the feed (`/feed.xml`) are kept.

## Making changes

`main` is protected: every change goes through a pull request.

1. Create a branch, commit, push, and open a pull request.
2. The **build** check must pass (it fails on template errors, e.g. a post without a `description`),
   and every review conversation must be resolved. Check the preview link the bot comments.
3. Merge with **Squash and merge**. The branch is deleted automatically and the site deploys from `main`.

The GitHub settings behind this (ruleset, merge options, enabled features (issues on; wiki, projects, discussions off), secret scanning, private vulnerability
reporting, read-only Actions token, code scanning) are applied by `scripts/configure-repo.sh`.
Run it once as a repository admin with the GitHub CLI; the ruleset itself is in `.github/rulesets/main.json`.

Third-party actions are pinned to commit SHAs (`uses: owner/action@<sha> # vX.Y.Z`), so a moved tag can't
change what runs. Dependabot opens a weekly pull request that updates the SHA and the version comment together,
once a release is at least 7 days old (security updates come at once):

- **Patch and minor updates** come grouped in one PR that merges itself (squash) once the build check passes
  (`.github/workflows/dependabot-auto-merge.yml`).
- **Major updates** get one PR each and wait for you: check the release notes for breaking changes.

A merge done by auto-merge doesn't start the deploy workflow (GitHub doesn't start workflows from its own
token's actions). That's fine for action updates, which don't change the site: the next merge deploys with them.
To deploy at once, run **Actions > Deploy Hugo site to Pages > Run workflow**. For the same reason
the preview of such a PR is not deleted. Hugo is bumped by hand
in `.github/actions/setup-hugo/action.yml`.
