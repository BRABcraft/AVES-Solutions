# AVES Solutions website

Static site: `index.html` (CANARY), `about.html`, `contact.html`, one stylesheet (`site.css`), one script (`site.js`) and the chart data (`data.js`). There is no build step.

Preview it with `py -m http.server 8123` in this folder, then open http://localhost:8123. The YouTube player needs a web address, so opening `index.html` by double-clicking sends the play button to YouTube instead.

To publish on GitHub Pages: Settings > Pages > Deploy from a branch > `main`, root folder.
