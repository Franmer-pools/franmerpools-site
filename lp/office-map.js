(() => {
  const src = 'https://yandex.ru/map-widget/v1/org/kompozitnyye_basseyny_franmer/231972252928/?ll=37.437143%2C55.635284&z=17';
  const make = () => {
    const frame = document.createElement('iframe');
    frame.className = 'franmer-office-map';
    frame.src = src;
    frame.title = 'Офис FRANMER: Киевское шоссе, 22-й км, БЦ «Румянцево», корпус Г';
    frame.loading = 'lazy';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.inert = true;
    const viewport = document.createElement('div');
    viewport.className = 'franmer-office-map-viewport';
    const activate = document.createElement('button');
    activate.type = 'button';
    activate.className = 'office-map-activate';
    activate.textContent = 'Управлять картой';
    activate.setAttribute('aria-pressed', 'false');
    viewport.append(frame, activate);
    function setEngaged(engaged) {
      viewport.classList.toggle('map-engaged', engaged);
      frame.inert = !engaged;
      activate.setAttribute('aria-pressed', String(engaged));
      activate.textContent = engaged ? 'Завершить работу с картой' : 'Управлять картой';
    }
    activate.addEventListener('click', event => {
      event.stopPropagation();
      setEngaged(!viewport.classList.contains('map-engaged'));
    });
    viewport.addEventListener('click', () => {
      if (!viewport.classList.contains('map-engaged')) setEngaged(true);
    });
    document.addEventListener('pointerdown', event => {
      if (viewport.classList.contains('map-engaged') && !viewport.contains(event.target)) setEngaged(false);
    }, true);
    return viewport;
  };
  const mobile = document.querySelector('#app .contacts-map');
  if (mobile) {
    mobile.append(make());
    const pin = mobile.querySelector('.contacts-pin');
    if (pin) pin.hidden = true;
    const route = document.querySelector('#app .contacts-links a[href*="yandex.ru/maps"]');
    if (route) route.href = 'https://yandex.ru/maps/?ll=37.437143%2C55.635284&z=16&mode=routes&rtext=~55.635284%2C37.437143&rtt=auto';
  }
  const desktop = document.querySelector('#figma-desktop [data-node-id="457:883"]');
  if (desktop && matchMedia('(min-width:1200px)').matches) desktop.append(make());
})();
