const cards = document.querySelectorAll('.fridge-card');
let topCardZ = 10;

cards.forEach((card) => {
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let cardX = 0;
  let cardY = 0;
  let moved = false;
  let raised = false;
  let suppressClick = false;

  card.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    cardX = Number(card.dataset.dragX || 0);
    cardY = Number(card.dataset.dragY || 0);
    moved = false;
    raised = false;
    card.setPointerCapture(pointerId);
  });

  card.addEventListener('dragstart', (event) => event.preventDefault());

  card.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointerId) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.abs(dx) + Math.abs(dy) > 5) moved = true;
    if (moved) {
      card.dataset.dragX = String(cardX + dx);
      card.dataset.dragY = String(cardY + dy);
      card.style.translate = `${cardX + dx}px ${cardY + dy}px`;
      if (!raised) {
        card.style.zIndex = String(++topCardZ);
        raised = true;
      }
      card.classList.add('is-dragging');
    }
  });

  const finishDrag = (event) => {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    card.classList.remove('is-dragging');
    if (moved) {
      suppressClick = true;
      card.classList.add('is-placed');
    }
  };

  card.addEventListener('pointerup', finishDrag);
  card.addEventListener('pointercancel', finishDrag);
  card.addEventListener('click', (event) => {
    if (suppressClick) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }
  });
});
