(() => {
  const phone = '+7 (495) 187-48-04';
  const telephone = 'tel:+74951874804';
  const channels = {
    Telegram: 'https://t.me/Franmer_Expo',
    MAX: 'https://max.ru/u/f9LHodD0cOL2Ip9S5RCrnpbHGJflEOG01QzcPxIX8SYpIDZP9cIlCNpHIZs'
  };
  const canvas = document.getElementById('figma-desktop');
  document.querySelectorAll('[data-node-id="141:276"], [data-node-id="459:1041"]').forEach(node => { node.textContent = phone; });
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.href = telephone;
    link.setAttribute('aria-label', `Позвонить FRANMER: ${phone}`);
    for (const node of link.childNodes) {
      if (node.nodeType === Node.TEXT_NODE && /\+\s?7/.test(node.textContent)) node.textContent = phone;
    }
  });
  function contactLink(button, url) {
    const link = document.createElement('a');
    for (const attribute of button.attributes) {
      if (attribute.name !== 'type') link.setAttribute(attribute.name, attribute.value);
    }
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(...button.childNodes);
    button.replaceWith(link);
  }
  for (const [channel, url] of Object.entries(channels)) {
    document.querySelectorAll(`button[data-contact-channel="${channel}"], button[aria-label="Написать FRANMER в ${channel}"]`).forEach(button => contactLink(button, url));
  }
  document.querySelectorAll('.figma-socials a').forEach(link => {
    link.href = link.classList.contains('tg') ? channels.Telegram : channels.MAX;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });
  function emphasize(link, label, menu = false) {
    if (!link || !label) return;
    link.classList.add('franmer-header-text-link');
    label.classList.add('franmer-link-label');
    if (menu) label.classList.add('franmer-menu-label');
    const set = active => label.classList.toggle('is-emphasized', active);
    link.addEventListener('pointerenter', () => set(true));
    link.addEventListener('pointerleave', () => set(false));
    link.addEventListener('focus', () => set(true));
    link.addEventListener('blur', () => set(false));
  }
  if (!canvas || !matchMedia('(min-width:1200px)').matches) return;
  for (const [channel, nodeId] of [['Telegram', '141:273'], ['MAX', '459:970']]) {
    const icon = canvas.querySelector(`[data-node-id="${nodeId}"]`);
    if (!icon) continue;
    const scale = canvas.getBoundingClientRect().width / 1920;
    const parent = canvas.getBoundingClientRect();
    const box = icon.getBoundingClientRect();
    const link = document.createElement('a');
    link.className = 'franmer-social-link';
    link.href = channels[channel];
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `Написать FRANMER в ${channel}`);
    Object.assign(link.style, {
      left: `${(box.left - parent.left) / scale}px`, top: `${(box.top - parent.top) / scale}px`,
      width: `${box.width / scale}px`, height: `${box.height / scale}px`
    });
    canvas.append(link);
  }
  for (const [name, nodeId] of [['Каталог', '141:270'], ['Выездной шоурум', '141:269'], ['О нас', '141:271'], ['Отзывы и проекты', '141:272']]) {
    emphasize(canvas.querySelector(`a[aria-label="${name}"]`), canvas.querySelector(`[data-node-id="${nodeId}"]`), true);
  }
  emphasize(canvas.querySelector('a[href^="tel:"]'), canvas.querySelector('[data-node-id="141:276"]'));
})();
