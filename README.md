# CRINO public site

The public website for CRINO. Plain static files, no build step. The app itself lives elsewhere (Lovable) and is not part of this repository.

- `index.html` is the home page; its scrolling map sequence is `site/home.js`.
- `analyst.html`, `who-it-serves.html`, `how-we-grade.html` and `about.html` are the inner pages.
- `site/site.css` holds every style. `site/crest.svg` and `site/wm.svg` are the approved crest and lettering.
- `vercel.json` sets clean addresses and security headers. It also sends a noindex header, and `robots.txt` blocks crawlers. Remove both at launch.

Brand rules: six colours only (navy #131D2E, cream #F7F3EE, gold #C5A552, red #E24B4A, amber #EF9F27, green #639922); grades are Reported, Credible and Verified; never state how many sources CRINO tracks; founders are not named.
