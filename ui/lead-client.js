(() => {
  const explicit = new Set([
    'lead-form', 'quiz-consult-form', 'quiz-silent-form',
    'popular-capture-form', 'popular-consult-form', 'popular-silent-form',
    'materials-form'
  ]);
  const validPhone = value => {
    const digits = value.replace(/\D/g, '');
    return /^[\d\s()+-]+$/.test(value) && (digits.length === 10 || (digits.length === 11 && /^[78]/.test(digits)));
  };
  const clean = value => String(value || '').trim().replace(/\s+/g, ' ');
  const pending = new WeakSet();
  const completed = new WeakSet();
  const clientScript = document.currentScript;
  const thankYouURL = '/spasibo/index.html';
  const consentVersion = '2026-11-19';

  function markInvalid(field) {
    if (!field) return;
    field.classList.add('is-invalid');
    field.setAttribute('aria-invalid', 'true');
    if (field.type === 'checkbox') {
      const row = field.closest('label');
      row?.classList.remove('consent-error-bounce');
      if (row) { void row.offsetWidth; row.classList.add('consent-error-bounce'); }
    }
  }
  function clearInvalid(field) {
    field.classList.remove('is-invalid');
    field.removeAttribute('aria-invalid');
    field.closest('label')?.classList.remove('consent-error-bounce');
  }

  function qualifies(form) {
    if (!form) return false;
    if (form.closest('[class*="ws-chat"], [id^="envy"], [id^="wcb"]')) return false;
    if (explicit.has(form.id) || form.matches('[data-installed-form]')) return true;
    return !!(form.querySelector('input[type="tel"], input[type="email"]') &&
      form.querySelector('input[type="checkbox"][required]'));
  }

  function ensureConsent(form) {
    if (form.querySelector('input[type="checkbox"][required]')) return;
    const label = document.createElement('label');
    label.className = 'quiz-consent franmer-lead-consent';
    label.innerHTML = '<input type="checkbox" required><span>Даю согласие на <a href="/soglasie/" target="_blank" rel="noopener">обработку персональных данных</a></span>';
    form.append(label);
  }

  function errorNode(form) {
    let node = form.querySelector('.franmer-lead-status');
    if (!node) {
      node = document.createElement('p');
      node.className = 'franmer-lead-status';
      node.setAttribute('role', 'status');
      const consent = form.querySelector('.franmer-consents');
      (consent || form.querySelector('button[type="submit"]'))?.after(node);
    }
    return node;
  }

  const channelNames = {sms:'СМС', 'СМС':'СМС', 'По СМС':'СМС', max:'MAX', MAX:'MAX', telegram:'Telegram', Telegram:'Telegram', email:'Email'};
  const fieldNames = {phone:'Номер телефона',address:'Адрес участка',location:'Адрес участка',message:'Пожелания',budget:'Желаемый бюджет под ключ',model:'Модель чаши или размеры',visit_time:'Удобные день и время',wishes:'Что подготовить к встрече'};
  function fieldLabel(field) {
    if (field.type === 'radio') {
      return field.name === 'calculation_mode' ? 'Формат расчёта' : 'Канал связи';
    }
    if (fieldNames[field.name]) return fieldNames[field.name];
    const label = field.labels?.[0];
    const title = label && [...label.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent).join(' ');
    return clean(field.getAttribute('aria-label') || title?.trim() || label?.textContent || field.id || field.placeholder || field.type).slice(0, 120);
  }

  function selectedModels() {
    return [...document.querySelectorAll('.popular-select input:checked')]
      .map(input => clean(input.closest('.popular-card')?.dataset.selectionSummary || input.closest('.popular-card')?.querySelector('h3')?.textContent)).filter(Boolean).join(', ');
  }
  function selectedEquipment() {
    return [...document.querySelectorAll('#equipment-cards .equipment-add[aria-pressed="true"]')]
      .map(button => clean(button.closest('.equipment-card')?.querySelector('h3')?.textContent)).filter(Boolean).join(', ');
  }
  function buildPayload(form, contact) {
    const fields = {};
    for (const field of form.querySelectorAll('input, textarea, select')) {
      if (field.disabled || field.closest('[hidden]')) continue;
      if ((field.type === 'checkbox' || field.type === 'radio') && !field.checked) continue;
      if (['hidden','submit','checkbox'].includes(field.type) || !clean(field.value)) continue;
      const value = field.type === 'radio' && field.name !== 'calculation_mode'
        ? (channelNames[field.value] || field.value)
        : (field.selectedOptions?.[0]?.textContent || field.value);
      fields[fieldLabel(field)] = clean(value).slice(0, 1000);
    }
    const dialog = form.closest('dialog');
    const requestKind = dialog?.dataset.kind;
    const quiz = form.id.startsWith('quiz-');
    const popular = form.id.startsWith('popular-');
    const materials = form.id === 'materials-form';
    const nearby = form.matches('[data-installed-form]') || form.id === 'project-nearby-form';
    const project = form.id === 'lead-form' || ['cost','estimate','offer','selection'].includes(requestKind);
    if (quiz) {
      if (form.dataset.leadContext) fields['Ответы квиза'] = form.dataset.leadContext;
      if (form.dataset.selectedModels) fields['Подобранные модели'] = form.dataset.selectedModels;
      if (form.dataset.selectedOptions) fields['Выбранные опции'] = form.dataset.selectedOptions;
    } else if (materials) {
      if (form.dataset.selectedOptions) fields['Выбранные опции'] = form.dataset.selectedOptions;
      if (dialog?.dataset.context !== 'equipment') {
        if (form.dataset.coating) fields['Покрытие чаши'] = form.dataset.coating;
        if (form.dataset.borderStone) fields['Бордюрный камень'] = form.dataset.borderStone;
      }
    } else {
      const models = form.dataset.selectedModels || ((popular || form.id === 'lead-form') ? selectedModels() : '');
      if (models) fields['Выбранные модели'] = models;
      if (project && selectedEquipment()) fields['Выбранные опции'] = selectedEquipment();
      if (form.dataset.offerName) fields['Предложение'] = form.dataset.offerName;
      if (form.dataset.projectPlace) fields['Исходный проект'] = form.dataset.projectPlace;
    }
    if (nearby) {
      const region = form.id === 'project-nearby-form' ? document.querySelector('#project-map-region') :
        document.querySelector(form.id === 'desktop-nearby-form' ? '.project-map-desktop-filters .project-map-region' : '#installed .project-map-region');
      const model = form.id === 'project-nearby-form' ? document.querySelector('#project-map-model') :
        document.querySelector(form.id === 'desktop-nearby-form' ? '.project-map-desktop-filters .project-map-model' : '#installed .project-map-model');
      if (region) fields['Регион карты'] = clean(region.selectedOptions[0]?.textContent);
      if (model) fields['Фильтр моделей на карте'] = clean(model.selectedOptions[0]?.textContent);
    }
    if (form.dataset.catalogId) {
      fields['Направление каталога'] = form.dataset.catalogLabel;
      fields['Запрошенный каталог'] = form.dataset.catalogTitle;
    }
    const section = form.closest('dialog, section, [role="dialog"]');
    let source = clean(section?.querySelector('h2,h3')?.textContent || form.getAttribute('aria-label') || form.id || 'Форма на сайте');
    if (quiz) source = 'Квиз — ' + (fields['Формат расчёта'] || 'Расчёт бассейна');
    if (popular) source = 'Подбор похожих моделей';
    if (nearby) source = 'Подборка установленных бассейнов';
    if (form.dataset.catalogTitle) source = form.dataset.catalogTitle;
    return {
      source,
      contact,
      fields,
      consent: form.querySelector('[data-personal-consent]')?.checked === true,
      advertising_consent: form.querySelector('[data-advertising-consent]')?.checked === true,
      consent_version: consentVersion,
      page: location.href,
      website: ''
    };
  }

  async function submit(event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !qualifies(form)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (pending.has(form) || completed.has(form)) return;
    standardizeConsent(form);
    const status = errorNode(form);
    status.classList.remove('is-success');
    status.textContent = '';

    const contactField = form.querySelector('input[type="tel"]') ||
      form.querySelector('input[type="email"]') ||
      form.querySelector('input[id$="silent-value"], input[id$="silent-contact"]');
    const contact = clean(contactField?.value);
    const consent = form.querySelector('[data-personal-consent]');
    const activeFields = [...form.querySelectorAll('[required]')].filter(field => !field.disabled && !field.closest('[hidden]'));
    activeFields.forEach(clearInvalid);
    activeFields.forEach(field => {
      const invalid = field.type === 'checkbox' ? !field.checked : field.type === 'radio'
        ? ![...form.querySelectorAll('input[type="radio"]')].some(other => other.name === field.name && other.checked && !other.disabled)
        : !clean(field.value) || !field.validity.valid;
      if (invalid) {
        if (field.type === 'radio') form.querySelectorAll('input[type="radio"]').forEach(other => {if (other.name === field.name) markInvalid(other);});
        else markInvalid(field);
      }
    });
    if (form.matches('[data-installed-form]') && !consent?.checked) {
      status.textContent = 'Дайте согласие на обработку персональных данных';
      consent?.focus();
      return;
    }
    const radioGroups = [...form.querySelectorAll('input[type="radio"][required]')].filter(field => !field.disabled && !field.closest('[hidden]'));
    const missingChannel = radioGroups.find(field => ![...form.querySelectorAll('input[type="radio"]')].some(other => other.name === field.name && other.checked && !other.disabled));
    if (missingChannel) {
      status.textContent = 'Выберите канал связи';
      missingChannel.focus();
      return;
    }
    const required = [...form.querySelectorAll('[required]')].filter(field =>
      field.type !== 'radio' && field.type !== 'checkbox' && !field.closest('[hidden]'));
    const missing = required.find(field => !clean(field.value) || !field.validity.valid);
    if (missing) {
      status.textContent = 'Заполните обязательные поля';
      missing.focus();
      return;
    }
    if (!contact || (contactField?.type === 'tel' && !validPhone(contact)) ||
        (contactField?.type === 'email' && !contactField.validity.valid)) {
      markInvalid(contactField);
      status.textContent = 'Укажите корректный контакт';
      contactField?.focus();
      return;
    }
    if (contactField?.type === 'text') {
      const channel = form.querySelector('input[type="radio"]:checked')?.value;
      const valid = channel === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) :
        validPhone(contact) || (channel === 'telegram' && /^@[A-Za-z][A-Za-z0-9_]{4,31}$/.test(contact));
      if (!valid) {
        markInvalid(contactField);
        status.textContent = channel === 'email' ? 'Укажите корректную почту' :
          channel === 'telegram' ? 'Укажите телефон или @username в Telegram' : 'Укажите корректный номер телефона';
        contactField.focus();
        return;
      }
    }
    if (!consent?.checked) {
      status.textContent = 'Дайте согласие на обработку персональных данных';
      consent?.focus();
      return;
    }
    const submitButton = form.querySelector('button[type="submit"]');
    pending.add(form);
    if (submitButton) submitButton.disabled = true;
    status.textContent = 'Отправляем заявку…';
    try {
      const payload = window.FranmerIntegration ? await window.FranmerIntegration.prepare(form, buildPayload(form, contact)) : buildPayload(form, contact);
      const letter = window.FRANMER_FLAT ? window.FRANMER_FLAT(payload) : payload;
      if (window.FRANMER_OFIS) letter._cc = await window.FRANMER_OFIS();
      const response = await fetch('https://formsubmit.co/ajax/artem010@yandex.ru', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
        body: JSON.stringify(letter)
      });
      if (!response.ok) throw new Error('Не удалось отправить заявку. Позвоните нам: +7 (495) 187-48-04');
      completed.add(form);
      if (window.FRANMER_OFIS) window.FRANMER_OFIS.ushla();
      
      location.assign(thankYouURL);
    } catch (error) {
      status.textContent = error.message || 'Не удалось отправить заявку. Попробуйте ещё раз.';
      if (submitButton) submitButton.disabled = false;
    } finally {
      pending.delete(form);
    }
  }

  document.addEventListener('submit', submit, true);
  document.addEventListener('input', event => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || event.isComposing ||
        !input.matches('[name="budget"], #popular-budget, #quiz-budget-preference')) return;
    const original = input.value;
    if (!/^[\d.\s]*$/.test(original)) return;
    const digits = original.replace(/\D/g, '');
    const formatted = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    if (original === formatted) return;
    const atEnd = input.selectionStart === original.length;
    const digitsBeforeCaret = original.slice(0, input.selectionStart).replace(/\D/g, '').length;
    input.value = formatted;
    let offset = 0;
    if (atEnd) offset = formatted.length;
    else for (let count = 0; offset < formatted.length && count < digitsBeforeCaret; offset += 1) {
      if (/\d/.test(formatted[offset])) count += 1;
    }
    if (event.inputType === 'deleteContentForward' && formatted[offset] === '.') offset += 1;
    input.setSelectionRange(offset, offset);
  }, true);
  document.addEventListener('input', event => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== 'tel' || !qualifies(input.form)) return;
    const original = input.value;
    const digits = original.replace(/\D/g, '');
    const prefix = /^[78]/.test(digits);
    const local = (prefix ? digits.slice(1) : digits).slice(0, 10);
    const result = digits ? '+7' + (local.length ? ' (' + local.slice(0, 3) : '')
      + (local.length > 3 ? ') ' + local.slice(3, 6) : '')
      + (local.length > 6 ? '-' + local.slice(6, 8) : '')
      + (local.length > 8 ? '-' + local.slice(8, 10) : '') : '';
    if (original === result) return;
    const atEnd = input.selectionStart === original.length;
    const enteredDigits = original.slice(0, input.selectionStart).replace(/\D/g, '').length + (prefix ? 0 : 1);
    input.value = result;
    let offset = 0;
    if (atEnd) offset = result.length;
    else for (let count = 0; offset < result.length && count < enteredDigits; offset += 1) {
      if (/\d/.test(result[offset])) count += 1;
    }
    input.setSelectionRange(offset, offset);
  }, true);

  function standardizeConsent(form) {
    form.noValidate = true;
    if (form.querySelector('.franmer-consents')) return;
    ensureConsent(form);
    const checkbox = form.querySelector('input[type="checkbox"][required]');
    const label = checkbox?.closest('label');
    const submit = form.querySelector('button[type="submit"]');
    if (!label || !submit) return;
    checkbox.name = 'personal_consent';
    checkbox.dataset.personalConsent = '';
    checkbox.checked = false;
    checkbox.defaultChecked = false;
    checkbox.removeAttribute('checked');
    checkbox.setAttribute('aria-label', 'Даю согласие на обработку персональных данных');
    const text = document.createElement('span');
    text.innerHTML = 'Даю согласие на <a href="/soglasie/" target="_blank" rel="noopener">обработку персональных данных</a>';
    label.classList.add('franmer-consent-standard', 'franmer-consent-personal');
    submit.classList.add('franmer-lead-submit');
    label.replaceChildren(checkbox, text);
    const group = document.createElement('div');
    group.className = 'franmer-consents';
    if (label.classList.contains('desktop-nearby-consent')) {
      group.style.cssText = label.style.cssText;
      group.style.height = 'auto';
      label.removeAttribute('style');
      label.before(group);
    } else submit.after(group);
    group.append(label);

    const advertising = document.createElement('label');
    advertising.className = 'quiz-consent franmer-lead-consent franmer-consent-standard franmer-consent-advertising';
    advertising.innerHTML = '<input type="checkbox" name="advertising_consent" data-advertising-consent><span>Согласен получать <a href="/soglasie-rassylka/" target="_blank" rel="noopener">рекламную рассылку</a> <small>(необязательно)</small></span>';
    const notice = document.createElement('p');
    notice.className = 'franmer-privacy-notice';
    notice.innerHTML = 'Подробнее — в <a href="/politika/" target="_blank" rel="noopener">политике конфиденциальности</a>.';
    group.append(advertising, notice);
  }
  const clearCompleted = (form) => {
    if (!completed.has(form) || pending.has(form)) return;
    completed.delete(form);
    const status = form.querySelector('.franmer-lead-status');
    if (status) {
      status.textContent = '';
      status.classList.remove('is-success');
    }
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = false;
  };
  for (const eventName of ['input', 'change']) {
    document.addEventListener(eventName, event => {
      const form = event.target.form;
      if (form && qualifies(form)) {
        clearCompleted(form);
        clearInvalid(event.target);
        if (event.target.type === 'radio') form.querySelectorAll('input[type="radio"]').forEach(field => {
          if (field.name === event.target.name) clearInvalid(field);
        });
        const status = form.querySelector('.franmer-lead-status');
        if (status && !pending.has(form)) status.textContent = '';
      }
    }, true);
  }
  document.addEventListener('close', (event) => {
    if (event.target instanceof HTMLDialogElement) event.target.querySelectorAll('form').forEach(clearCompleted);
  }, true);
  document.addEventListener('franmer:lead-reset', event => clearCompleted(event.target));
  document.addEventListener('reset', (event) => {
    if (event.target instanceof HTMLFormElement) {
      clearCompleted(event.target);
      event.target.querySelectorAll('.is-invalid').forEach(clearInvalid);
      const status = event.target.querySelector('.franmer-lead-status');
      if (status) status.textContent = '';
    }
  }, true);
  const cleanDraftUI = () => {
    const dialog = document.getElementById('lead-dialog');
    if (!dialog) return;
    const note = dialog.querySelector('.form-note');
    note?.remove();
    const send = dialog.querySelector('button[type="submit"]');
    const isProject = ['Обсудить проект', 'Обсудим ваш бассейн'].includes(document.getElementById('dialog-title')?.textContent);
    const sendLabel = isProject ? 'Обсудить мой проект ↗' : 'Отправить заявку ↗';
    if (send && send.textContent !== sendLabel) send.textContent = sendLabel;
    const description = document.getElementById('dialog-desc');
    if (description && /черновик|не подключен/i.test(description.textContent)) description.textContent = 'Оставьте телефон и пожелания к бассейну. Мы свяжемся с вами для уточнения деталей.';
  };
  cleanDraftUI();
  for (const form of document.forms) if (qualifies(form)) standardizeConsent(form);
  const observer = new MutationObserver(() => {
    cleanDraftUI();
    for (const form of document.querySelectorAll('form')) {
      if (!qualifies(form)) continue;
      if (form.id === 'lead-form') ensureConsent(form);
      standardizeConsent(form);
      for (const note of form.querySelectorAll('.quiz-demo-note')) note.remove();
    }
    for (const note of document.querySelectorAll('.quiz-demo-note')) note.remove();
    const draft = document.querySelector('#dialog-desc');
    if (draft && /черновик|не подключен/i.test(draft.textContent)) draft.textContent = 'Оставьте телефон и пожелания к бассейну. Мы свяжемся с вами для уточнения деталей.';
  });
  observer.observe(document.documentElement, {childList: true, subtree: true});
})();
