# Website design rules

Use this as the art direction and interaction reference for future updates.

## Visual direction

- Keep the site feeling like a personal fridge collage: brushed metal background, pinned photographs, handmade magnets, and occasional overlap.
- Keep the composition playful and a little irregular, but make every category name easy to read.
- Let cards overlap each other when it helps the collage. Do not let a title cover another card's title or the main subject in its own photograph.
- Place lettering in quieter parts of a photograph where contrast is good. It can sit near an edge or extend slightly beyond the photo.
- Keep shadows soft and material-specific. The lamp magnet needs a light shadow; the worm magnet can have a slightly stronger one.
- Use the supplied cutout assets as they are. Preserve their hard edges and transparent backgrounds; don't add a fuzzy halo or extra border.

## Home collage and dragging

- Keep each draggable photo, its magnet, and its bubble-letter category title inside the same `.fridge-card` element. Drag the wrapper so all three stay together.
- Magnets may be crooked or partly outside the photo, but must stay attached to their photo and avoid the photo's main subject.
- On drag, raise the moved card above the others and leave it there for the current page session. A refresh returns every card to its authored position and stacking order; don't save drag positions to local storage.
- Keep the profile sheet, Essays, Projects, and Events spaced across the page on desktop. At phone sizes, make a deliberate staggered layout with enough room for every card and title.
- Check magnet and title placement at mobile sizes as well as desktop. Don't shrink the lettering until it becomes hard to recognize.

## Type and content

- Use the individual transparent bubble-letter PNGs for page and home category headings. Let their placement vary slightly so the lettering feels handmade, while keeping the word legible.
- Set the profile name and role in an elegant, high-contrast printed serif, with restrained uppercase tracking to match the scrapbook reference.
- The home page browser and share title should read only “Ashley Chang.” Keep the visible role on the profile sheet separate from that metadata.
- Use Ashley's supplied photos for personal projects. Don't use a placeholder image as if it were her work.
- Keep projects on their own pages. A project without its photos or details should say “Coming soon.”

## Page behavior

- Keep category cards as links to their separate pages.
- Keep fridge magnets in a top-level overlay so they can be dragged freely over the fridge and cards without breaking their position relative to a card when they are card-attached. Freely placed magnets reset to their authored positions on refresh.
- When publishing stylesheet edits, update the stylesheet query version in each HTML page so browsers fetch the latest CSS instead of reusing a cached copy.
- Keep home photos in optimized display-size JPEG copies so the full-resolution supplied originals don't need to load on the landing page. Keep local system font stacks to avoid blocking first paint on external font requests.
- Essay cards should open the specific Substack post. Show the first ten posts, then show “Load more” only when additional posts are available.
- Keep the home icon on interior pages so visitors can return to the fridge.
- Preserve accessible link names and useful image alt text when moving or restyling elements.
- When Ashley asks to deploy, commit and push the current workspace, wait for the Pages build and deploy jobs to succeed, then verify the live URL reflects that commit before saying it is deployed.
