(() => {
  const canvas = document.getElementById('figma-desktop');
  if (!canvas) return;

  const anchor = document.createElement('span');
  anchor.id = 'contacts-desktop';
  anchor.style.cssText = 'position:absolute;left:0;top:32440px;width:1px;height:1px;pointer-events:none';
  canvas.append(anchor);

  const route = 'https://yandex.ru/maps/?ll=37.437143%2C55.635284&z=16&mode=routes&rtext=~55.635284%2C37.437143&rtt=auto';
  const hotspot = (tag, label, left, top, width, height, action) => {
    const el = document.createElement(tag);
    el.setAttribute('aria-label', label);
    el.style.cssText = `position:absolute;left:${left}px;top:${top}px;width:${width}px;height:${height}px;z-index:9;display:block;padding:0;border:0;background:transparent;cursor:pointer`;
    if (tag === 'button') {
      el.type = 'button';
      el.addEventListener('click', action);
    } else {
      el.href = action;
      if (action.startsWith('https:')) {
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      }
    }
    canvas.append(el);
  };

  const openDraft = (title, message) => {
    const dialog = document.getElementById('lead-dialog');
    if (!dialog) return;
    document.getElementById('dialog-title').textContent = title;
    document.getElementById('dialog-desc').textContent = 'Оставьте номер телефона. Команда FRANMER свяжется с вами.';
    dialog.querySelector('[name="message"]').value = message;
    document.getElementById('form-status').textContent = '';
    dialog.showModal();
  };

  hotspot('a', 'Позвонить FRANMER: +7 (495) 187-48-04', 1300, 32938, 410, 46, 'tel:+74951874804');
  hotspot('button', 'Написать FRANMER в Telegram', 1305, 33003, 200, 65, () => openDraft('Написать в Telegram', 'Хочу связаться с FRANMER через Telegram.'));
  hotspot('button', 'Написать FRANMER в MAX', 1530, 33003, 195, 65, () => openDraft('Написать в MAX', 'Хочу связаться с FRANMER через MAX.'));
  const requisitesDialog = document.createElement('dialog');
  requisitesDialog.className = 'franmer-company-dialog';
  requisitesDialog.innerHTML = `<form method="dialog"><button aria-label="Закрыть реквизиты">×</button></form><h2>Реквизиты компании</h2><h3>ООО «Франмэр-Пулс»</h3><dl>
<div><dt>Юридический адрес</dt><dd>127410, Москва, муниципальный округ Алтуфьевский, Алтуфьевское шоссе, д. 79А, стр. 25, помещ. 4/1</dd></div>
<div><dt>Фактический адрес</dt><dd>127410, Москва, муниципальный округ Алтуфьевский, Алтуфьевское шоссе, д. 79А, стр. 25, помещ. 4/1, этаж 3, № 3-015</dd></div>
<div><dt>ИНН</dt><dd>7709870617</dd></div><div><dt>КПП</dt><dd>774301001</dd></div>
<div><dt>Расчётный счёт</dt><dd>40702810902610001107</dd></div><div><dt>Банк</dt><dd>АО «АЛЬФА-БАНК», г. Москва</dd></div>
<div><dt>Корреспондентский счёт</dt><dd>30101810200000000593</dd></div><div><dt>БИК</dt><dd>044525593</dd></div>
</dl>`;
  document.body.append(requisitesDialog);
  hotspot('button', 'Реквизиты компании', 1300, 33126, 435, 44, () => requisitesDialog.showModal());
  const legal = document.createElement('nav');
  legal.className = 'franmer-desktop-legal';
  legal.setAttribute('aria-label', 'Правовая информация');
  legal.innerHTML = '<a href="/lp/policy/">Политика конфиденциальности</a><a href="/lp/personal-agreement/">Согласие на обработку персональных данных</a><a href="/lp/adv-agreement/">Согласие на рекламную рассылку</a>';
  const footer = canvas.querySelector('[data-node-id="459:1007"]');
  const footerNodes = footer?.querySelectorAll('p, a, [data-name="btn"]') || [];
  for (const element of footerNodes) {
    if (/^(Каталог|Выездной шоурум|О нас|Отзывы|Обсудить проект)$/.test(element.textContent.trim())) element.style.setProperty('display','none','important');
  }
  for (const id of ['459:1030','459:1028','459:1029']) {
    canvas.querySelector(`[data-node-id="${id}"]`)?.style.setProperty('display','none','important');
  }
  canvas.append(legal);
  hotspot('a', 'Построить маршрут к офису FRANMER на Яндекс.Карте', 1300, 33184, 435, 44, route);

  document.querySelectorAll('#app [data-contact-channel]').forEach(button => {
    button.addEventListener('click', () => {
      const channel = button.dataset.contactChannel;
      openDraft(`Написать в ${channel}`, `Хочу связаться с FRANMER через ${channel}.`);
    });
  });
  const requisites = document.querySelector('#app [data-contact-requisites]');
  requisites?.addEventListener('click', () => {
    const content = document.getElementById('contacts-requisites');
    content.hidden = !content.hidden;
    requisites.setAttribute('aria-expanded', String(!content.hidden));
    requisites.querySelector('b').textContent = content.hidden ? '+' : '−';
  });

  if (location.hash === '#contacts') {
    requestAnimationFrame(() => {
      (innerWidth >= 1200 ? anchor : document.getElementById('contacts'))?.scrollIntoView({ block: 'start' });
    });
  }
})();
