(() => {
  const canvas = document.getElementById('figma-desktop');
  if (!canvas) return;

  const anchor = document.createElement('span');
  anchor.id = 'installed-desktop';
  anchor.style.cssText = 'position:absolute;left:0;top:26250px;width:1px;height:1px;pointer-events:none';
  canvas.append(anchor);

  const form = document.createElement('form');
  form.id = 'desktop-nearby-form';
  form.className = 'desktop-nearby-form';
  form.dataset.installedForm = '';
  form.noValidate = true;
  form.setAttribute('aria-label', 'Подборка установленных бассейнов');
  form.style.display = 'contents';
  canvas.append(form);

  const place = (element, x, y, width, height) => {
    Object.assign(element.style, {
      position: 'absolute', left: `${x}px`, top: `${y}px`,
      width: `${width}px`, height: `${height}px`, zIndex: '9'
    });
    form.append(element);
    return element;
  };
  const address = document.createElement('input');
  address.name = 'address';
  address.required = true;
  address.placeholder = 'Адрес или название посёлка';
  address.autocomplete = 'street-address';
  address.setAttribute('aria-label', 'Адрес или название посёлка');
  place(address, 1305, 27056, 407, 90);

  const phone = document.createElement('input');
  phone.type = 'tel';
  phone.name = 'phone';
  phone.required = true;
  phone.placeholder = '+7 (___) ___-__-__';
  phone.autocomplete = 'tel';
  phone.inputMode = 'tel';
  phone.setAttribute('aria-label', 'Номер телефона');
  place(phone, 1309, 27292, 407, 90);
  for (const id of ['447:466','447:500','447:490','447:494','447:471','447:472','447:473','447:475','447:480','447:487','447:476','447:481','447:488','447:328','447:333']) {
    canvas.querySelector(`[data-node-id="${id}"]`)?.style.setProperty('visibility', 'hidden');
  }

  for (const [value, x, text] of [['sms', 1306, 'По смс'], ['max', 1445, 'MAX'], ['telegram', 1584, 'Telegram']]) {
    const label = document.createElement('label');
    label.className = 'desktop-nearby-channel';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'channel';
    input.value = value;
    input.required = true;
    input.setAttribute('aria-label', `Прислать подборку: ${text}`);
    const caption = document.createElement('span');
    caption.textContent = text;
    const icon = document.createElement('i');
    icon.setAttribute('aria-hidden', 'true');
    icon.className = 'franmer-channel-icon channel-' + value;
    caption.append(icon);
    label.append(input, caption);
    place(label, x, 27198, 129, 42);
  }

  const consent = document.createElement('input');
  consent.type = 'checkbox';
  consent.name = 'consent';
  consent.required = true;
  consent.checked = false;
  consent.setAttribute('aria-label', 'Принимаю условия политики конфиденциальности');
  const privacy = document.createElement('label');
  privacy.className = 'desktop-nearby-consent';
  privacy.innerHTML = '<span>Я принимаю условия <a href="/lp/policy/" target="_blank" rel="noopener">политики конфиденциальности</a></span>';
  privacy.prepend(consent);
  place(privacy, 1309, 27520, 407, 42);
  canvas.querySelector('[data-node-id="447:500"]')?.setAttribute('hidden', '');

  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.disabled = false;
  submit.textContent = 'Получить адреса ближайших\nустановленных бассейнов';
  place(submit, 1309, 27412, 407, 96);


  if (location.hash === '#installed') {
    requestAnimationFrame(() => anchor.scrollIntoView({block: 'start'}));
  }
})();
