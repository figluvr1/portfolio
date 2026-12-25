document.querySelectorAll('.bubble-heading[data-word]').forEach((heading) => {
  const word = heading.dataset.word.toUpperCase();
  for (const letter of word) {
    const glyph = document.createElement('img');
    glyph.src = `../assets/bubble-letters/${letter}.png`;
    glyph.alt = '';
    glyph.draggable = false;
    glyph.setAttribute('aria-hidden', 'true');
    heading.append(glyph);
  }
});
