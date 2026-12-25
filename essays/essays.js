const publication = 'ashscaffeinatedthoughts.substack.com';
const status = document.querySelector('.essay-status');
const grid = document.querySelector('.essay-grid');
const loadMoreButton = document.querySelector('.load-more');
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let cursor = '';
let loading = false;
let finished = false;
let shown = 0;

async function readArchivePage(pageCursor) {
  // The public Substack archive reliably serves newest-first pages.
  const params = new URLSearchParams({ sort: 'new', limit: '10' });
  if (pageCursor) params.set('cursor', pageCursor);
  const target = `https://${publication}/api/v1/archive?${params}`;
  const url = `https://proxy.cors.dev/${target}`;

  for (let attempt = 0; attempt < 2; attempt++) {
    let response;
    try {
      response = await fetch(url, { cache: 'force-cache', signal: AbortSignal.timeout(12000) });
    } catch (error) {
      if (attempt === 0) {
        await pause(500);
        continue;
      }
      throw error;
    }
    if ((response.status === 429 || response.status >= 500) && attempt === 0) {
      await pause(900);
      continue;
    }
    if (!response.ok) throw new Error(`Archive returned ${response.status}`);
    const result = await response.json();
    if (!Array.isArray(result.posts)) throw new Error('Substack returned an invalid archive page.');
    return result;
  }
  throw new Error('Substack is rate limiting the archive right now.');
}

function makeCard(post, index) {
  if (!post.canonical_url || !post.title) return null;
  const card = document.createElement('a');
  card.className = 'essay-card';
  card.href = post.canonical_url;
  card.target = '_blank';
  card.rel = 'noreferrer';

  let hash = 0;
  for (const char of String(post.id || post.title)) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  const pin = document.createElement('img');
  pin.className = 'essay-pin';
  pin.src = `../assets/blueberry-${(hash % 6) + 1}.png`;
  pin.alt = '';
  pin.draggable = false;
  card.style.setProperty('--pin-x', `${35 + (hash % 31)}%`);
  card.append(pin);

  if (post.cover_image) {
    const image = document.createElement('img');
    image.className = 'essay-cover';
    image.src = post.cover_image;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    card.append(image);
  }

  const info = document.createElement('div');
  info.className = 'essay-info';
  const date = new Date(post.post_date || '');
  const dateNode = document.createElement('span');
  dateNode.className = 'essay-date';
  dateNode.textContent = Number.isNaN(date.getTime())
    ? `ESSAY ${String(index + 1).padStart(2, '0')}`
    : date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }).toUpperCase();
  const titleNode = document.createElement('h2');
  titleNode.textContent = post.title;
  const subtitleNode = document.createElement('p');
  subtitleNode.className = 'essay-subtitle';
  subtitleNode.textContent = post.subtitle || '';
  info.append(dateNode, titleNode, subtitleNode);
  card.append(info);
  return card;
}

async function loadNextPage() {
  if (loading || finished) return;
  loading = true;
  loadMoreButton.disabled = true;
  loadMoreButton.textContent = 'LOADING…';
  if (!grid.children.length) status.textContent = 'Loading essays…';

  try {
    const page = await readArchivePage(cursor);
    page.posts.forEach((post) => {
      const card = makeCard(post, shown);
      if (card) {
        grid.append(card);
        shown += 1;
      }
    });
    cursor = page.nextCursor || '';
    finished = !cursor || page.posts.length === 0;
    status.hidden = grid.children.length > 0;
    if (!grid.children.length && finished) status.textContent = 'No public essays found in this Substack archive.';
    loadMoreButton.hidden = finished;
  } catch (error) {
    console.error('Unable to load a Substack archive page.', error);
    if (!grid.children.length) status.textContent = 'Essays could not be loaded right now. Try refreshing this page.';
    loadMoreButton.hidden = false;
    loadMoreButton.textContent = 'TRY AGAIN';
  } finally {
    loading = false;
    loadMoreButton.disabled = false;
    if (!finished && loadMoreButton.textContent === 'LOADING…') loadMoreButton.textContent = 'LOAD MORE';
  }
}

loadMoreButton.addEventListener('click', loadNextPage);
loadNextPage();
