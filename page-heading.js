document.querySelectorAll('.bubble-heading[data-word], .card-hover-word[data-word]').forEach((heading) => {
  const word = heading.dataset.word.toUpperCase();
  const assetBase = heading.dataset.assetBase || '../assets/bubble-letters/';
  const isOverlay = heading.classList.contains('card-hover-word');
  let seed = [...word].reduce((value, letter) => (value * 31 + letter.charCodeAt(0)) >>> 0, 17);
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  [...word].forEach((letter, index) => {
    if (letter === ' ') {
      const gap = document.createElement('span');
      gap.className = 'bubble-heading-space';
      gap.setAttribute('aria-hidden', 'true');
      heading.append(gap);
      return;
    }
    const glyph = document.createElement('img');
    glyph.src = `${assetBase}${letter}.png`;
    glyph.alt = '';
    glyph.draggable = false;
    glyph.setAttribute('aria-hidden', 'true');
    const maxTilt = isOverlay ? 10 : 7;
    const maxRise = isOverlay ? 8 : 5;
    const tilt = index % 4 === 1 ? 0 : Math.round(random() * maxTilt * 2 - maxTilt);
    const rise = Math.round(random() * maxRise * 2 - maxRise);
    glyph.style.setProperty('--letter-tilt', `${tilt}deg`);
    glyph.style.setProperty('--letter-rise', `${rise}px`);
    heading.append(glyph);
  });
});
