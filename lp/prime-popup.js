(() => {
  const desktopHeading = document.querySelector('[data-node-id="141:249"]');
  const heading = desktopHeading || document.querySelector('.figma-hero-content h1');
  if (!heading || heading.children.length < 3) return;

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'hero-prime-trigger';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', 'hero-prime');
  const [firstLine, secondLine] = heading.children;
  const lines = [firstLine, secondLine].map((line) => {
    const span = document.createElement('span');
    span.className = line.className;
    span.append(...line.childNodes);
    line.remove();
    return span;
  });
  trigger.append(lines[0], ' ', lines[1]);
  heading.prepend(trigger);

  const dialog = document.createElement('dialog');
  dialog.id = 'hero-prime';
  dialog.className = 'hero-prime';
  dialog.setAttribute('aria-labelledby', 'hero-prime-title');
  dialog.innerHTML = `
    <form method="dialog"><button class="hero-prime-close" aria-label="Закрыть">×</button></form>
    <h2 id="hero-prime-title">Долговечность бассейна<br>обеспечивает конструкция PRIME</h2>
    <div class="prime-tabs" role="tablist" aria-label="Элементы конструкции PRIME"></div>
    <div class="prime-layout">
      <figure class="prime-visual">
        <div><strong>PRIME</strong><span>Элементы конструкции</span></div>
        <div class="prime-art"></div>
        <figcaption>Условная схема. Исполнение уточняется по документации выбранной чаши.</figcaption>
      </figure>
      <div class="prime-detail" id="hero-prime-panel" role="tabpanel">
        <p class="prime-index"></p><h3></h3><p class="prime-description"></p>
        <strong class="prime-function"></strong>
        <div class="prime-thickness" hidden>
          <span>Толщина утепления</span>
          <div role="group" aria-label="Толщина TermoPool">
            <button type="button" data-thickness="3">3 см</button>
            <button type="button" data-thickness="5">5 см</button>
          </div>
        </div>
        <ul></ul><p class="prime-note"></p>
      </div>
    </div>`;
  document.body.append(dialog);
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));

  const layers = window.FranmerComposite;
  const tabs = dialog.querySelector('.prime-tabs');
  const panel = dialog.querySelector('.prime-detail');
  const art = dialog.querySelector('.prime-art');
  const thickness = panel.querySelector('.prime-thickness');
  const options = [...thickness.querySelectorAll('button')];
  let active = 0;
  let selectedThickness = 3;

  const showLayer = (index) => {
    active = index;
    const layer = layers[index];
    for (const [i, tab] of [...tabs.children].entries()) {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    }
    panel.setAttribute('aria-labelledby', tabs.children[index].id);
    panel.querySelector('.prime-index').textContent = `${String(index + 1).padStart(2, '0')} / ${layer.name}`;
    panel.querySelector('h3').textContent = layer.title;
    panel.querySelector('.prime-description').textContent = layer.text;
    panel.querySelector('.prime-function').textContent = layer.function;
    panel.querySelector('.prime-note').textContent = layer.note;
    panel.querySelector('ul').replaceChildren(...layer.points.map((point) => {
      const item = document.createElement('li');
      item.textContent = point;
      return item;
    }));
    thickness.hidden = layer.id !== 'termo';
    const materialCaption = art.querySelector('.prime-active-material');
    if (materialCaption) materialCaption.textContent = `${String(index + 1).padStart(2, '0')} · ${layer.name}${layer.id === 'termo' ? ' · ' + selectedThickness + ' см' : ''}`;
    for (const option of options) option.setAttribute('aria-pressed', String(Number(option.dataset.thickness) === selectedThickness));
    for (const part of art.querySelectorAll('[data-prime-diagram]')) {
      part.classList.toggle('is-active', part.dataset.primeDiagram === layer.id);
      part.setAttribute('aria-pressed', String(part.dataset.primeDiagram === layer.id));
      part.classList.toggle('is-thick', part.dataset.primeDiagram === 'termo' && selectedThickness === 5);
    }
  };

  for (const [index, layer] of layers.entries()) {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.id = `hero-prime-tab-${layer.id}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    tab.textContent = layer.name;
    tab.addEventListener('click', () => showLayer(index));
    tab.addEventListener('keydown', (event) => {
      const positions = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: layers.length - 1 };
      if (!Object.hasOwn(positions, event.key)) return;
      event.preventDefault();
      const next = (positions[event.key] + layers.length) % layers.length;
      showLayer(next);
      tabs.children[next].focus();
    });
    tabs.append(tab);
  }

  for (const option of options) option.addEventListener('click', () => {
    selectedThickness = Number(option.dataset.thickness);
    showLayer(active);
  });

  showLayer(0);
  art.innerHTML = `
    <div class="prime-render">
      <img src="assets/prime-premium-20261109.webp" alt="Объёмная иллюстрация семи материалов конструкции PRIME" width="1536" height="1024">
      <div class="prime-markers"></div>
    </div>
    <p class="prime-active-material" aria-live="polite"></p>`;
  const markerPositions = [[21,53],[35,47],[44,42],[57,37],[65,32],[76,27],[86,22]];
  layers.forEach((layer, index) => {
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = 'prime-layer-marker';
    marker.dataset.primeDiagram = layer.id;
    marker.style.left = markerPositions[index][0] + '%';
    marker.style.top = markerPositions[index][1] + '%';
    marker.textContent = String(index + 1).padStart(2, '0');
    marker.setAttribute('aria-label', layer.name);
    marker.addEventListener('click', () => showLayer(index));
    art.querySelector('.prime-markers').append(marker);
  });
  showLayer(active);
  trigger.addEventListener('click', () => {
    dialog.showModal();

  });
})();
