# Godly K Mathews

A web résumé featuring Godly K Mathews’s software projects, skills, and technical notes.

[Portfolio](https://godlykmathews.tech) · [GitHub](https://github.com/godlykmathews)

## Run locally

Requires Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

## Validate and build

```sh
npm test
npm run build
npm run check:build
```

Deploy `dist/` as a replacement for the previous static output. An incremental upload can leave retired files such as the old RSS feed, sitemap, and downloads on the host. The build generates entry documents for current pages and supported legacy `.html` URLs.

## Content

- `src/projects.js` holds project descriptions, live websites, and source links.
- `public/godly-k-mathews-resume.pdf` is the downloadable résumé.
- `src/pages/Profile.jsx` renders the home, work, and about pages.
- `blog/*.md` contains published notes. The build sanitizes each article before bundling it for the read-only blog.
- `src/site.js` defines the domain and page routes.

## Privacy and security

The portfolio publishes a work email, project details, and a downloadable résumé. Build verification checks the published PDF and scans the site for retired downloads, contact pages, and previously removed personal details.

`robots.txt` asks every crawler to skip the site. Every HTML entry also carries `noindex, nofollow`. Crawlers can ignore these requests and read public pages. The production Content Security Policy restricts scripts, styles, images, fonts, and network connections to the same origin and blocks form submissions. Outbound links use a no-referrer policy.

## Stack

React, React Router, Vite, plain CSS, and self-hosted typography. The blog uses Marked, YAML, and sanitize-html.
