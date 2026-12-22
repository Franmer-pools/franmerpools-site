(() => {
  const canvas = document.getElementById('figma-desktop');
  if (!canvas) return;

  const cardIds = ['378:345', '385:436', '385:450', '385:464'];
  const cards = cardIds.map((id) => canvas.querySelector(`[data-node-id="${id}"]`));
  if (cards.some((card) => !card)) return;

  const thumb = canvas.querySelector('[data-node-id="385:432"]');
  const fourthDescription = canvas.querySelector('[data-node-id="385:475"]');
  const previousCircle = canvas.querySelector('[data-node-id="374:337"]');
  const nextCircle = canvas.querySelector('[data-node-id="374:341"]');
  const previousIcon = canvas.querySelector('[data-node-id="374:338"] img');
  const nextIcon = canvas.querySelector('[data-node-id="374:342"] img');
  if (![thumb, fourthDescription, previousCircle, nextCircle, previousIcon, nextIcon].every(Boolean)) return;

  const disabledIcon = previousIcon.src;
  const enabledIcon = nextIcon.src;
  const previousFill = previousCircle.firstElementChild;
  const nextFill = nextCircle.firstElementChild?.firstElementChild;
  if (!previousFill || !nextFill) return;

  const anchor = document.createElement('span');
  anchor.id = 'process-steps';
  anchor.style.cssText = 'position:absolute;left:0;top:20160px;width:1px;height:1px;pointer-events:none';
  canvas.append(anchor);

  const mask = document.createElement('div');
  mask.className = 'process-carousel-mask';
  mask.setAttribute('aria-hidden', 'true');
  canvas.append(mask);

  const createControl = (left, label) => {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = 'process-carousel-control';
    control.style.left = `${left}px`;
    control.setAttribute('aria-label', label);
    canvas.append(control);
    return control;
  };
  const previous = createControl(1616, 'Предыдущие этапы работы');
  const next = createControl(1688, 'Следующие этапы работы');

  let position = 0;
  const render = () => {
    canvas.style.setProperty('--process-shift', `${-540 * position}px`);
    fourthDescription.style.transform = `translateX(${-540 * position}px)`;
    thumb.style.transform = `translateX(${1334 * position}px)`;
    previous.disabled = position === 0;
    next.disabled = position === 1;
    previousFill.style.backgroundColor = position ? '#212121' : '#fff';
    nextFill.style.backgroundColor = position ? '#fff' : '#212121';
    previousIcon.src = position ? enabledIcon : disabledIcon;
    nextIcon.src = position ? disabledIcon : enabledIcon;
  };

  previous.addEventListener('click', () => { position = 0; render(); });
  next.addEventListener('click', () => { position = 1; render(); });
  render();

  if (location.hash === '#process-steps' && innerWidth >= 1200) {
    requestAnimationFrame(() => anchor.scrollIntoView({ block: 'start' }));
  }
})();
