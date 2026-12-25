# Ashley Chang — personal website

A small, static portfolio site. Open `index.html` in a browser to preview it; there is no build step or package install.

## Personalize it

- The home page uses a fridge-board layout: a pinned profile sheet and scattered clickable photo cards for Essays, Projects, and Events.
- The profile sheet links to `about/index.html`; its small figurine magnet is `assets/magnet-girl.png`.
- Essays and Projects use individual transparent glyphs in `assets/bubble-letters/`.
- The profile sheet, portrait, figurine magnet, name, and type-in role text are layered in `index.html` and `styles.css`.
- The home fridge has movable tomato, blueberry, and pink-star character magnets. Their authored positions return when the page is reloaded.
- The small Miffy cursor is `assets/cursor-miffy.png`.
- Drag the home photo cards around the fridge; their authored positions return when the page is reloaded.
- The About page has a pinned paper panel and a reading log below it.
- The Pottery page is a photo grid; add photos in `assets/pottery/` and update `projects/pottery/index.html`.
- Unused character and star source sheets are kept in `assets/magnets-for-later/`.
- Add a project by copying a `.project-paper-card` in `projects/index.html` and changing its image, title, and link.
- The Essays link opens `essays/index.html`. It loads ten public Substack posts at a time, newest to oldest, and each card opens that specific post.
- Essay cards use the supplied paper cutout and a varied blueberry pin; the pin image and position vary by post.
- Add event details to `gatherings/index.html`.
- Change `hello@ashleychang.com` to the email address you want to publish.

The Essays gallery reads the 20 latest posts from Ashley's public Substack RSS feed through a CORS proxy, showing ten at a time. It caches the feed for ten minutes per browser session and loads cover images lazily. Substack's RSS feed is limited to 20 posts; its older archive endpoint is undocumented and can be rate-limited.

## Publish with GitHub Pages

Create a GitHub repository, commit these files, then choose **Settings → Pages** and publish the `main` branch from its root folder. GitHub Pages can serve this static site directly.
