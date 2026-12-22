(() => {
  const projects = [
    { model: 'Корсика', place: 'КП Гайд Парк', x: 200 },
    { model: 'Хортен', place: 'Тишково Парк - Ярославское шоссе', x: 740 },
    { model: 'Дижон', place: 'КП Новорижский', x: 1280 },
  ];

  const openProject = (trigger, model, place) => window.FranmerOpenRequest('estimate', { trigger, model, place });

  const canvas = document.getElementById('figma-desktop');
  if (canvas) {
    const anchor = document.createElement('span');
    anchor.id = 'cases-desktop';
    anchor.style.cssText = 'position:absolute;left:0;top:27720px;width:1px;height:1px;pointer-events:none';
    canvas.append(anchor);

    for (const id of ['447:507','448:617','448:653']) {
      canvas.querySelector(`[data-node-id="${id}"]`)?.style.setProperty('height','762px');
    }
    for (const id of ['448:607','448:618','448:654']) {
      canvas.querySelector(`[data-node-id="${id}"]`)?.style.setProperty('display', 'none', 'important');
    }
    for (const project of projects) {
      const calculate = document.createElement('button');
      calculate.type = 'button';
      calculate.className = 'case-project-button';
      calculate.setAttribute('aria-label', `Рассчитать похожий проект: ${project.model}, ${project.place}`);
      calculate.style.cssText = `position:absolute;left:${project.x}px;top:28531px;width:440px;height:90px;z-index:9`;
      calculate.innerHTML = '<span class="case-project-label">Рассчитать похожий проект</span><span class="case-project-arrow" aria-hidden="true">↗</span>';
      calculate.addEventListener('click', () => openProject(calculate, project.model, project.place));
      canvas.append(calculate);


    }
  }

  document.querySelectorAll('.cases-section [data-case]').forEach(button => {
    button.addEventListener('click', () => openProject(button, button.dataset.case, button.dataset.place));
  });

  if (location.hash === '#cases') {
    requestAnimationFrame(() => {
      const target = innerWidth >= 1200 ? document.getElementById('cases-desktop') : document.getElementById('cases');
      target?.scrollIntoView({ block: 'start' });
    });
  }
})();
