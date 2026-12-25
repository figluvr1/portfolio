document.querySelectorAll('.bubble-heading[data-word], .card-hover-word[data-word]').forEach((heading) => {
  const word = heading.dataset.word.toUpperCase();
  const assetBase = heading.dataset.assetBase || '../assets/bubble-letters/';
  let seed = [...word].reduce((value, letter) => (value * 31 + letter.charCodeAt(0)) >>> 0, 17);
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  [...word].forEach((letter, index) => {
    const glyph = document.createElement('img');
    glyph.src = `${assetBase}${letter}.png`;
    glyph.alt = '';
    glyph.draggable = false;
    glyph.setAttribute('aria-hidden', 'true');
    const tilt = index % 4 === 1 ? 0 : Math.round(random() * 12 - 6);
    const rise = Math.round(random() * 10 - 5);
    glyph.style.setProperty('--letter-tilt', `${tilt}deg`);
    glyph.style.setProperty('--letter-rise', `${rise}px`);
    heading.append(glyph);
  });
});
