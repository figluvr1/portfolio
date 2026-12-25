const publication = 'ashscaffeinatedthoughts.substack.com';
const status = document.querySelector('.essay-status');
const grid = document.querySelector('.essay-grid');
const loadMoreButton = document.querySelector('.load-more');
const cacheKey = `substack-feed:${publication}`;
const cacheDuration = 10 * 60 * 1000;
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let posts = null;
let loaded = 0;
let loading = false;
let finished = false;

async function readFeed() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
    if (cached?.expires > Date.now() && Array.isArray(cached.posts)) return cached.posts;
  } catch {
    // Storage can be disabled; the public feed can still load normally.
  }

  const feedUrl = `https://${publication}/feed`;
  const url = `https://proxy.cors.dev/${feedUrl}`;
  let response;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    } catch (error) {
      if (attempt === 0) {
        await pause(700);
        continue;
      }
      throw error;
    }
    if (response.status === 429 && attempt === 0) {
      await pause(1500);
      continue;
    }
    if (!response.ok) {
      const source = response.headers.get('X-Cors-Source');
      throw new Error(`Substack feed returned ${response.status}${source ? ` (${source})` : ''}`);
    }
    break;
  }

  if (!response?.ok) throw new Error('The Substack feed could not be reached.');

  const xml = new DOMParser().parseFromString(await response.text(), 'application/xml');
  if (xml.querySelector('parsererror')) throw new Error('Substack returned an invalid RSS feed.');
  const result = [...xml.querySelectorAll('item')].map((item, index) => {
    const text = (selector) => item.querySelector(selector)?.textContent?.trim() || '';
    const description = new DOMParser().parseFromString(text('description'), 'text/html').body.textContent.trim();
    const content = text('content\\:encoded, encoded');
    const contentDocument = new DOMParser().parseFromString(content, 'text/html');
    const cover = item.querySelector('enclosure')?.getAttribute('url')
      || contentDocument.querySelector('img')?.getAttribute('src')
      || '';

    return {
      id: text('guid') || `${index}-${text('title')}`,
      title: text('title'),
      canonical_url: text('link'),
      post_date: text('pubDate'),
      subtitle: description,
      cover_image: cover,
    };
  }).filter((post) => post.title && post.canonical_url);

  try {
    sessionStorage.setItem(cacheKey, JSON.stringify({ expires: Date.now() + cacheDuration, posts: result }));
  } catch {
    // Rendering does not depend on session storage.
  }
  return result;
}

function makeCard(post, index) {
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
    posts ||= await readFeed();
    const nextPosts = posts.slice(loaded, loaded + 10);
    nextPosts.forEach((post) => grid.append(makeCard(post, loaded++)));
    finished = loaded >= posts.length;
    status.hidden = grid.children.length > 0;
    if (!grid.children.length) status.textContent = 'No public essays found in this Substack archive.';
    loadMoreButton.hidden = finished;
  } catch (error) {
    console.error('Unable to load the Substack feed.', error);
    if (!grid.children.length) status.textContent = 'Essays could not be loaded right now. Try again below.';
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
