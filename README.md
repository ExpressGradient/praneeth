# Praneeth

Personal Website -> [saipraneeth.in](https://saipraneeth.in)

## Local development

Use Bun 1.4.4 to install dependencies and start the dev server.

```sh
bun install --frozen-lockfile
bun run dev
```

Run `bun run lint` to lint the code, `bun run build` to build the site, and `bun run start` to serve the production build locally.

## Writing

Add a file at `content/writing/<slug>.md` with a title, a quoted date
(`date: "2026-11-07"`), and an optional description in its frontmatter.
The homepage lists all entries newest first. Articles live at
`/writing/<slug>`. Old blog and lab links redirect permanently.

## Page descriptions

Edit `description` in the frontmatter at the top of `content/about.md` or any Markdown file in `content/writing/`.

```yaml
description: "A short summary of this page."
```

Edit `content/descriptions.json` for the 404 page and site-wide fallback. The site uses the description for its HTML metadata and social previews. Missing or blank descriptions use the fallback.

## Social previews

Run `bun run cards` to refresh the 1200 × 630 PNGs under
`public/og/` after changing Markdown during development. Development
startup and production builds run this automatically. The generator reads
article frontmatter and uses uncompressed copies of the site fonts
for ImageResponse. See `public/fonts/geist/LICENSE.txt` for their license.

## Bookshelf

Edit `content/bookshelf.json` to update the homepage shelf. Entries appear
in file order. Set `status` to a short label such as `reading` or a completion
month such as `Dec 2026`. An empty array hides the section.
