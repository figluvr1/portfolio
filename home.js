const cards = document.querySelectorAll('.fridge-card');
let topCardZ = 10;

function typeProfileLines() {
  const lines = [...document.querySelectorAll('.profile-sheet-name .typewriter-text, .profile-sheet-role .typewriter-text')];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let startDelay = 0;
  lines.forEach((line) => {
    const text = line.textContent;
    line.textContent = '';
    line.classList.add('is-typing');
    [...text].forEach((character, index) => {
      window.setTimeout(() => {
        line.textContent += character;
        if (index === text.length - 1) line.classList.remove('is-typing');
      }, startDelay + index * 55);
    });
    startDelay += text.length * 55 + 250;
  });
}

typeProfileLines();

function rotationOf(element) {
  const transform = getComputedStyle(element).transform;
  if (!transform || transform === 'none') return 0;
  const matrix = new DOMMatrixReadOnly(transform);
  return Math.atan2(matrix.b, matrix.a);
}

function attachMagnetsAbovePhotos() {
  const home = document.querySelector('.fridge-home');
  if (!home) return;

  let layer = home.querySelector('.magnet-layer');
  if (!layer) {
    layer = document.createElement('div');
    layer.className = 'magnet-layer';
    layer.setAttribute('aria-hidden', 'true');
    home.append(layer);
  }

  const anchors = [...home.querySelectorAll('.rock-magnet, .profile-sheet-figure')]
    .map((magnet) => {
      const owner = magnet.closest('.fridge-card');
      if (!owner || !owner.offsetWidth || !owner.offsetHeight) return null;

      const width = magnet.offsetWidth;
      const height = magnet.offsetHeight;
      const origin = getComputedStyle(owner).transformOrigin.split(' ').map(parseFloat);
      const ownerOriginX = origin[0] || owner.offsetWidth / 2;
      const ownerOriginY = origin[1] || owner.offsetHeight / 2;
      const ownAngle = rotationOf(magnet);
      const ownerAngle = rotationOf(owner);
      const centerX = magnet.offsetLeft + width / 2;
      const centerY = magnet.offsetTop + height / 2;

      magnet.classList.add('global-magnet');
      layer.append(magnet);

      return {
        magnet,
        owner,
        centerXRatio: centerX / owner.offsetWidth,
        centerYRatio: centerY / owner.offsetHeight,
        widthRatio: width / owner.offsetWidth,
        heightRatio: height / owner.offsetHeight,
        ownerOriginXRatio: ownerOriginX / owner.offsetWidth,
        ownerOriginYRatio: ownerOriginY / owner.offsetHeight,
        combinedAngle: ownerAngle + ownAngle,
      };
    })
    .filter(Boolean);

  const updatePositions = () => {
    anchors.forEach((anchor) => {
      const { magnet, owner } = anchor;
      const width = owner.offsetWidth * anchor.widthRatio;
      const height = owner.offsetHeight * anchor.heightRatio;
      const originX = owner.offsetWidth * anchor.ownerOriginXRatio;
      const originY = owner.offsetHeight * anchor.ownerOriginYRatio;
      const localX = owner.offsetWidth * anchor.centerXRatio;
      const localY = owner.offsetHeight * anchor.centerYRatio;
      const cos = Math.cos(rotationOf(owner));
      const sin = Math.sin(rotationOf(owner));
      const rotatedX = originX + cos * (localX - originX) - sin * (localY - originY);
      const rotatedY = originY + sin * (localX - originX) + cos * (localY - originY);
      const dragX = Number(owner.dataset.dragX || 0);
      const dragY = Number(owner.dataset.dragY || 0);

      magnet.style.width = `${width}px`;
      magnet.style.height = `${height}px`;
      magnet.style.left = `${owner.offsetLeft + rotatedX - width / 2 + dragX}px`;
      magnet.style.top = `${owner.offsetTop + rotatedY - height / 2 + dragY}px`;
      magnet.style.transform = `rotate(${anchor.combinedAngle}rad)`;
    });
  };

  updatePositions();
  window.addEventListener('resize', updatePositions);
  const observer = new ResizeObserver(updatePositions);
  anchors.forEach(({ owner }) => observer.observe(owner));
  home._updateMagnetPositions = updatePositions;

  layer.querySelectorAll('.free-magnet').forEach((magnet) => {
    if (magnet.dataset.dragReady) return;
    magnet.dataset.dragReady = 'true';
    magnet.addEventListener('dragstart', (event) => event.preventDefault());

    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let startLeft = 0;
    let startTop = 0;

    magnet.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      startLeft = magnet.offsetLeft;
      startTop = magnet.offsetTop;
      magnet.style.zIndex = String(++topCardZ);
      magnet.classList.add('is-moving');
      magnet.setPointerCapture(pointerId);
    });

    magnet.addEventListener('pointermove', (event) => {
      if (event.pointerId !== pointerId) return;
      const maxLeft = Math.max(0, layer.clientWidth - magnet.offsetWidth);
      const maxTop = Math.max(0, layer.clientHeight - magnet.offsetHeight);
      magnet.style.left = `${Math.max(0, Math.min(maxLeft, startLeft + event.clientX - startX))}px`;
      magnet.style.top = `${Math.max(0, Math.min(maxTop, startTop + event.clientY - startY))}px`;
    });

    const stopMoving = (event) => {
      if (event.pointerId !== pointerId) return;
      pointerId = null;
      magnet.classList.remove('is-moving');
    };
    magnet.addEventListener('pointerup', stopMoving);
    magnet.addEventListener('pointercancel', stopMoving);
  });
}

if (document.readyState === 'complete') attachMagnetsAbovePhotos();
else window.addEventListener('load', attachMagnetsAbovePhotos, { once: true });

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
      document.querySelector('.fridge-home')?._updateMagnetPositions?.();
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
