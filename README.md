# Ashley Chang — personal website

A small, static portfolio site. Open `index.html` in a browser to preview it; there is no build step or package install.

## Personalize it

- The home page uses a fridge-board layout: a pinned profile sheet and scattered clickable photo cards for Essays, Projects, and Gatherings.
- The profile sheet links to `about/index.html`; its small figurine magnet is `assets/magnet-girl.png`.
- The Essays, Projects, Gatherings, and About headers use individual transparent glyphs in `assets/bubble-letters/`.
- `assets/profile-sheet.png` is the cleaned embossed sheet; the portrait crop, replacement lettering, and inset pearl magnet are layered in HTML and CSS.
- The home photo cards keep their category names visible in the bubble-letter tiles. The girl figurine and pink lamp remain as magnets.
- Drag the home photo cards around the fridge; their authored positions return when the page is reloaded.
- The site background uses the new close-up metal sheet, rotated on wide screens and upright on narrow screens.
- Add a project by copying a `.project-paper-card` in `projects/index.html` and changing its image, title, and link.
- The Essays link opens `essays/index.html`. It loads ten public Substack posts at a time, newest to oldest, and each card opens that specific post.
- Essay cards use the supplied paper cutout and a varied blueberry pin; the pin image and position vary by post.
- Add hosted events to `gatherings/index.html`.
- Edit the short introduction and category links in `about/index.html` as your bio takes shape.
- Change `hello@ashleychang.com` to the email address you want to publish.

The Essays gallery reads the 20 latest posts from Ashley's public Substack RSS feed through a CORS proxy, showing ten at a time. It caches the feed for ten minutes per browser session and loads cover images lazily. Substack's RSS feed is limited to 20 posts; its older archive endpoint is undocumented and can be rate-limited.

## Publish with GitHub Pages

Create a GitHub repository, commit these files, then choose **Settings → Pages** and publish the `main` branch from its root folder. GitHub Pages can serve this static site directly.
