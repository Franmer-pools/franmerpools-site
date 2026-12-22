(() => {
  const steps = [
    {
      name: 'Забор воды',
      title: 'Собираем воду из чаши',
      text: 'Вода поступает в систему через скиммеры или переливной желоб. Расположение водозаборов и возвратных форсунок продумываем под форму и объём бассейна.',
      focus: 'Скиммерная или переливная схема — под ваш проект',
      image: 'assets/354-104-imgMakeSimilarPhotoDifferentAngle97E771792K1-bc4c4.webp',
      alt: 'Забор воды из чаши бассейна'
    },
    {
      name: 'Фильтрация',
      title: 'Удаляем механические загрязнения',
      text: 'Вода проходит через фильтр, который задерживает песок, пыль и мелкие частицы. Производительность фильтра и насоса подбираем под объём чаши и режим купания.',
      focus: 'Чистая вода начинается с правильно подобранной фильтрации',
      image: 'assets/water-filter-queue2.webp',
      alt: 'Фильтр и циркуляционный насос бассейна'
    },
    {
      name: 'Обеззараживание',
      title: 'Поддерживаем качество воды автоматически',
      text: 'Система GYDRONIX контролирует pH и параметры обеззараживания. В зависимости от комплектации используем дозирование жидкого хлора или электролиз — автоматика поддерживает заданный режим.',
      focus: 'Контроль показателей воды и автоматическое обеззараживание',
      image: 'assets/water-treatment-queue2.webp',
      alt: 'Контроль параметров воды в бассейне'
    },
    {
      name: 'Подогрев',
      title: 'Готовим воду к комфортному купанию',
      text: 'Теплообменник, электронагреватель или тепловой насос поддерживает выбранную температуру. В приложении GYDRONIX можно включить обогрев заранее и задать желаемое значение.',
      focus: 'Источник тепла и управление под ваш бассейн',
      image: 'assets/water-heating-queue2.webp',
      alt: 'Теплообменник бассейна'
    }
  ];

  function flowDiagram(mobile = false) {
    const path = mobile
      ? 'M44 0 V7 Q44 14 51 14 H267 Q274 14 274 7 V0 M105 14 V23 M215 14 V23'
      : 'M77 2 V36 M154 92 H164 M315 92 H326 M477 92 H487 M563 36 V2';
    const arrows = mobile
      ? 'M151 10 l4 4 -4 4 M269 6 l5 -5 5 5'
      : 'M72 22 l5 5 5 -5 M558 14 l5 -5 5 5 M157 89 l3 3 -3 3 M319 89 l3 3 -3 3 M480 89 l3 3 -3 3';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'franmer-water-flow');
    svg.setAttribute('viewBox', mobile ? '0 0 320 24' : '0 0 640 101');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `<path class="water-flow-track" d="${path}"/><path class="water-flow-stream" d="${path}"/><path class="water-flow-arrow" d="${arrows}"/>`;
    return svg;
  }

  function initMobile() {
    const panel = document.querySelector('#app #water-detail');
    const buttons = [...document.querySelectorAll('#app [data-water]')];
    if (!panel || buttons.length !== 4) return;
    document.querySelector('#app .water-scheme-bowl')?.after(flowDiagram(true));
    panel.innerHTML = '<img width="760" height="380" decoding="async" loading="lazy"><div><h3></h3><p></p><small class="water-focus"></small></div>';
    buttons.forEach((button, index) => {
      button.id = 'water-step-' + index;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-controls', panel.id);
    });
    const select = index => {
      const step = steps[index];
      const image = panel.querySelector('img');
      image.src = step.image;
      image.alt = step.alt;
      panel.querySelector('h3').textContent = step.title;
      panel.querySelector('p').textContent = step.text;
      panel.querySelector('.water-focus').textContent = step.focus;
      panel.setAttribute('aria-labelledby', buttons[index].id);
      buttons.forEach((button, item) => {
        button.classList.toggle('active', item === index);
        button.setAttribute('aria-selected', String(item === index));
        button.tabIndex = item === index ? 0 : -1;
      });
    };
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => select(index));
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const offset = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2}[event.key];
        const target = event.key === 'Home' ? 0 : event.key === 'End' ? 3 : (index + offset + 4) % 4;
        select(target);
        buttons[target].focus();
      });
    });
    select(0);
  }

  function initDesktop() {
    const canvas = document.querySelector('#figma-desktop');
    if (!canvas) return;
    const node = id => canvas.querySelector(`[data-node-id="${id}"]`);
    const title = node('358:128');
    const description = node('358:129');
    const focus = node('358:131');
    const image = node('422:44')?.querySelector('img');
    const squares = ['354:109', '354:110', '354:111', '354:112'].map(node);
    if (!title || !description || !focus || !image || squares.some(square => !square)) return;
    const topChecks = ['349:59', '349:49', '349:68', '349:77'].map(node);
    const positions = [243, 404, 566, 727];
    const controls = [];
    const select = index => {
      const step = steps[index];
      title.textContent = step.title;
      description.textContent = step.text;
      focus.textContent = step.focus;
      image.removeAttribute('srcset');
      image.removeAttribute('sizes');
      image.src = step.image;
      image.alt = step.alt;
      image.loading = 'eager';
      squares.forEach((square, item) => {
        square.style.backgroundColor = item === index ? '#334cdb' : 'rgba(65,65,65,.2)';
        square.style.borderColor = item === index ? 'transparent' : 'rgba(255,255,255,.45)';
      });
      topChecks.forEach((check, item) => {
        check?.classList.toggle('franmer-water-check-active', item === index);
      });
      controls.forEach((button, item) => button.setAttribute('aria-pressed', String(item % 4 === index)));
    };
    canvas.append(flowDiagram());
    const addControl = (left, top, width, height, index) => {
      const button = document.createElement('button');
      button.className = 'water-hit-area';
      button.type = 'button';
      button.style.cssText = `left:${left}px;top:${top}px;width:${width}px;height:${height}px`;
      button.setAttribute('aria-label', steps[index].name);
      button.addEventListener('click', () => select(index));
      canvas.append(button);
      controls.push(button);
    };
    [427, 697, 967, 1237].forEach((left, index) => addControl(left, 17146, 260, 80, index));
    positions.forEach((left, index) => addControl(left, 17737, 151, 120, index));
    select(0);
  }

  const ready = () => { initMobile(); initDesktop(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, {once: true});
  else ready();
})();
