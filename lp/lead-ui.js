(() => {
  let dialog = document.getElementById('lead-dialog');
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.id = 'lead-dialog';
    dialog.setAttribute('aria-labelledby', 'dialog-title');
    dialog.innerHTML = `<form class="lead-form" id="lead-form" novalidate>
      <button class="dialog-close" type="button" aria-label="Закрыть">×</button>
      <span class="eyebrow">FRANMER</span>
      <h2 id="dialog-title">Обсудить проект</h2>
      <p id="dialog-desc">Оставьте телефон и пожелания к бассейну. Мы свяжемся с вами для уточнения деталей.</p>
      <label>Ваш телефон<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="+7 (___) ___-__-__"></label>
      <label>Что важно для проекта<textarea name="message" rows="3" placeholder="Размер, участок, оснащение"></textarea></label>
      <button class="btn" type="submit">Отправить заявку ↗</button>
      <p id="form-status" role="status"></p>
      <label class="franmer-lead-consent"><input type="checkbox" required><span>Согласен на <a href="/lp/personal-agreement/" target="_blank" rel="noopener">обработку персональных данных</a></span></label>
    </form>`;
    document.body.append(dialog);
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }

  const form = dialog.querySelector('#lead-form');
  const messageField = form.elements.message;
  const phoneField = form.elements.phone;
  const messageLabel = messageField.closest('label');
  const phoneLabel = phoneField.closest('label');
  const submitButton = form.querySelector('button[type="submit"]');
  const budgetLabel = document.createElement('label');
  budgetLabel.className = 'lead-project-budget';
  budgetLabel.innerHTML = 'Желаемый бюджет под ключ<input name="budget" type="text" maxlength="120" placeholder="Необязательно">';
  form.insertBefore(budgetLabel, messageLabel);
  form.insertBefore(phoneLabel, submitButton);
  messageLabel.firstChild.textContent = 'Что хотите обсудить?';
  messageField.placeholder = 'Модель, участок, сроки или ваши пожелания';
  phoneLabel.firstChild.textContent = 'Номер телефона';

  const updateProjectMode = () => {
    const title = document.getElementById('dialog-title');
    const isProject = ['Обсудить проект', 'Обсудим ваш бассейн'].includes(title.textContent);
    dialog.classList.toggle('is-project-discussion', isProject);
    budgetLabel.hidden = !isProject;
    budgetLabel.querySelector('input').disabled = !isProject;
    const eyebrow = form.querySelector('.eyebrow');
    if (eyebrow) eyebrow.textContent = isProject ? 'Начнём с вашей идеи' : 'FRANMER';
    if (isProject) {
      title.textContent = 'Обсудим ваш бассейн';
      document.getElementById('dialog-desc').textContent = 'Расскажите, какой отдых вы представляете. Подберём модель, оснащение и состав работ под ваш участок.';
    }
  };
  dialog.addEventListener('toggle', () => {
    if (dialog.open) updateProjectMode();
  });

  const open = (title, message = '') => {
    document.getElementById('dialog-title').textContent = title;
    document.getElementById('dialog-desc').textContent = 'Оставьте телефон и пожелания к бассейну. Мы свяжемся с вами для уточнения деталей.';
    dialog.querySelector('[name="message"]').value = message;
    document.getElementById('form-status').textContent = '';
    updateProjectMode();
    dialog.showModal();
  };

  const requestDialog = document.createElement('dialog');
  requestDialog.className = 'franmer-request-dialog';
  requestDialog.setAttribute('aria-labelledby', 'franmer-request-title');
  requestDialog.innerHTML = '<button type="button" aria-label="Закрыть форму">×</button><div class="franmer-request-content"></div>';
  document.body.append(requestDialog);
  requestDialog.querySelector('button').addEventListener('click', () => requestDialog.close());
  let requestTrigger;
  requestDialog.addEventListener('close', () => requestTrigger?.focus({ preventScroll: true }));
  const choice = {
    family: ['Кто будет пользоваться бассейном?', ['Взрослые и дети', 'Только взрослые', 'Пока не определились']],
    swim: ['Как планируете плавать?', ['Регулярные тренировки', 'Любительское плавание', 'Плавание с противотоком']],
    spa: ['Что важно для отдыха?', ['Подводные сиденья и лежаки', 'Гидромассаж', 'Хочу сравнить варианты']],
    sauna: ['Где будет купель?', ['На улице рядом с баней', 'Внутри помещения', 'Пока не определились']],
    compact: ['Сколько места есть на участке?', ['До 6 метров в длину', 'До 8 метров в длину', 'Нужно обследование участка']]
  };
  const selectionTitles = {
    family: 'семейный отдых', swim: 'плавание и тренировки', spa: 'отдых и SPA',
    sauna: 'рядом с баней', compact: 'небольшой участок'
  };
  const select = (name, label, options) => `<label>${label}<select name="${name}">${options.map(option => `<option>${option}</option>`).join('')}</select></label>`;
  window.FranmerOpenRequest = (kind, { trigger, scenario, model, place, image } = {}) => {
    if (requestDialog.open) return;
    requestTrigger = trigger || document.activeElement;
    requestDialog.dataset.kind = kind;
    let title, description, fields, submit, caption;
    if (kind === 'cost') {
      title = 'Рассчитаем стоимость установки бассейна ' + model.name;
      const note = String(model.note || '').trim();
      description = [`${model.size} · Глубина ${model.depth}.`, note && (/[.!?]$/.test(note) ? note : `${note}.`), 'Рассчитаем чашу, оборудование, доставку и установку под ваш участок.'].filter(Boolean).join(' ');
      fields = '<label>Желаемый бюджет под ключ<input name="budget" maxlength="120" placeholder="Необязательно"></label>'
        + '<label>Участок и пожелания<textarea name="message" rows="2" maxlength="600" placeholder="Где планируете установить бассейн?"></textarea></label>';
      submit = 'Рассчитать стоимость';
      caption = model.name + ' · ' + model.size;
    } else if (kind === 'offer') {
      title = scenario.title;
      description = scenario.description;
      fields = '<label>Модель чаши или размеры<input name="model" maxlength="120" placeholder="Если уже определились"></label>'
        + '<label>Участок и пожелания<textarea name="message" rows="2" maxlength="600" placeholder="Место установки, сроки и ваши пожелания"></textarea></label>';
      submit = scenario.action;
      caption = scenario.title;
    } else if (kind === 'selection') {
      const [label, options] = choice[scenario?.id] || choice.family;
      title = 'Подберём бассейн: ' + (selectionTitles[scenario?.id] || 'семейный отдых');
      description = scenario?.id === 'family' ? 'Подберём бассейн для вашей семьи: удобный вход, глубину и пространство для совместного отдыха.' : scenario?.description;
      fields = select('usage', label, options) + '<label>Желаемый бюджет под ключ<input name="budget" maxlength="120" placeholder="Необязательно"></label>';
      submit = 'Получить подбор под мой участок';
      caption = 'Ваш отдых начинается с правильного выбора';
    } else if (kind === 'estimate') {
      title = 'Этапы и смета под ваш участок';
      description = 'Уточним чашу, условия участка и состав работ. Подробную смету и сроки согласуем после проверки исходных данных.';
      fields = '<label>Модель чаши или размеры<input name="model" maxlength="120" placeholder="Например, Марсель или 8 × 4 м"></label>'
        + select('budget', 'Ориентир бюджета под ключ', ['Пока не определён', 'До 2 млн ₽', '2–3 млн ₽', '3–5 млн ₽', 'От 5 млн ₽'])
        + '<label>Участок и пожелания<textarea name="message" rows="3" maxlength="600" placeholder="Расположение, грунт и важные детали проекта"></textarea></label>';
      submit = 'Обсудить мой проект';
    } else {
      title = 'Встретимся в офисе FRANMER';
      description = 'Покажем чаши, покрытия и оборудование. Укажите удобные день и время, чтобы мы подготовились к встрече.';
      fields = '<label>Удобные день и время<input name="visit_time" maxlength="120" placeholder="Например, в субботу после 14:00"></label>';
      image = 'assets/457-881-imgOfficeInterior31-1a5c7.webp';
      caption = 'Шоурум FRANMER';
      submit = 'Согласовать встречу';
    }
    const content = requestDialog.querySelector('.franmer-request-content');
    content.innerHTML = `
      ${image ? '<figure><img alt=""><figcaption></figcaption></figure>' : ''}
      <form novalidate class="franmer-request-form">
        <span class="eyebrow">FRANMER</span><h2 id="franmer-request-title"></h2><p class="franmer-request-description"></p>
        ${fields}
        <label>Номер телефона<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" required></label>
        <button class="btn" type="submit">${submit} <span aria-hidden="true">↗</span></button>
        <label class="franmer-lead-consent"><input type="checkbox" required><span>Я принимаю условия <a href="/lp/policy/" target="_blank" rel="noopener">политики конфиденциальности</a></span></label>
      </form>`;
    requestDialog.classList.toggle('has-request-photo', !!image);
    if (image) {
      content.querySelector('img').src = image;
      content.querySelector('figcaption').textContent = caption || '';
    }
    content.querySelector('h2').textContent = title;
    content.querySelector('.franmer-request-description').textContent = description;
    const requestForm = content.querySelector('form');
    if (kind === 'estimate') {
      requestForm.elements.model.value = model?.name || model || '';
      if (model) requestForm.dataset.selectedModels = model?.name || model;
      if (place) requestForm.dataset.projectPlace = place;
    } else if (model) requestForm.dataset.selectedModels = model.name;
    if (kind === 'offer') requestForm.dataset.offerName = scenario.title;
    requestDialog.showModal();
    if (kind === 'selection' && !description) content.querySelector('.franmer-request-description').textContent = 'Подберём модель, оснащение и состав работ под ваш участок.';
    requestDialog.scrollTop = 0;
  };
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-modal="visit"], [aria-label^="Записаться на встречу в офис"]');
    if (!trigger) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    window.FranmerOpenRequest('office', { trigger });
  }, true);

  const makeShuttleCard = () => {
    const card = document.createElement('section');
    card.className = 'franmer-shuttle-card';
    card.innerHTML = `<h3>Пригласите SHUTTLE</h3>
      <p>Укажите, где находится участок и что хотите посмотреть. Согласуем время и подготовим нужные образцы.</p>
      <form id="shuttle-lead-form" aria-label="Выезд FRANMER SHUTTLE" novalidate>
        <label>Номер телефона<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" required></label>
        <label>Где находится ваш участок?<input name="location" type="text" autocomplete="street-address" placeholder="Город, посёлок или адрес" maxlength="200" required></label>
        <label>Что подготовить к встрече?<input name="wishes" type="text" placeholder="Модели, цвета, камень, оборудование" maxlength="500"></label>
        <button type="submit">Согласовать выезд SHUTTLE ↗</button>
        <label class="franmer-shuttle-consent"><input type="checkbox" required><span>Согласен на <a href="/lp/personal-agreement/" target="_blank" rel="noopener">обработку персональных данных</a></span></label>
      </form>`;
    return card;
  };

  const canvas = document.getElementById('figma-desktop');
  if (matchMedia('(min-width:1200px)').matches) {
    canvas.querySelector('[data-node-id="322:60"]')?.remove();
    const shuttle = makeShuttleCard();
    shuttle.classList.add('franmer-shuttle-desktop');
    canvas.append(shuttle);

    const header = canvas.querySelector('[aria-label="Обсудить проект"]');
    header?.addEventListener('click', event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      open('Обсудить проект');
    }, true);

    for (const [id, textId, title] of [
      ['325:242', '325:243', 'Рассчитать зимнее предложение'],
      ['325:258', '325:259', 'Рассчитать с подсветкой'],
      ['325:268', '325:269', 'Рассчитать с консервацией']
    ]) {
      const visual = canvas.querySelector(`[data-node-id="${id}"]`);
      if (!visual) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = visual.className + ' franmer-promo-request';
      button.style.cssText = visual.style.cssText;
      button.style.pointerEvents = 'auto';
      button.setAttribute('data-node-id', id);
      button.setAttribute('aria-label', title);
      button.append(...visual.childNodes);
      visual.replaceWith(button);
      canvas.querySelector(`[data-node-id="${textId}"]`)?.style.setProperty('pointer-events', 'none');
      button.addEventListener('click', () => open(title, title));
    }
  } else {
    const mobileNavigation = document.querySelector('#app .figma-nav');
    const projectButton = document.querySelector('#app .figma-nav-cta');
    if (mobileNavigation && projectButton && matchMedia('(max-width:760px)').matches) {
      mobileNavigation.append(projectButton);
      projectButton.addEventListener('click', () => {
        mobileNavigation.classList.remove('open');
        document.querySelector('#app .menu-toggle')?.setAttribute('aria-expanded', 'false');
      });
    }
    const banner = document.querySelector('.shuttle-banner');
    banner?.querySelector('[data-modal="shuttle"]')?.remove();
    banner?.append(makeShuttleCard());
    document.querySelector('[data-installed-form] [type=submit]')?.removeAttribute('disabled');
    document.querySelectorAll('.promo-card [data-modal]').forEach(button => {
      button.addEventListener('click', event => {
        event.stopImmediatePropagation();
        const title = button.textContent.replace('↗', '').trim();
        open(title, title);
      }, true);
    });
  }
})();
