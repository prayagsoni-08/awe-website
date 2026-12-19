# awe website

The product landing page for [awe](https://github.com/prayagsoni-08/awe), a local-first knowledge library for Windows and its browser extension.

## Development

The site uses plain HTML, CSS and JavaScript. There is no build step or dependency installation.

```bash
python -m http.server 8000 --directory dist
```

Open `http://localhost:8000` to preview.

## Deployment

The `dist` directory contains the complete static site. For Cloudflare Pages, use the `main` branch, no framework/build command, and `dist` as the output directory.

The walkthrough uses real screenshots of awe, and the DM Sans font license is included in `dist/assets`.

For the desktop app, releases, issues, and source code, see the [main awe repository](https://github.com/prayagsoni-08/awe).
