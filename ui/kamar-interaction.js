(() => {
  const dialog = document.createElement('dialog');
  dialog.className = 'kamar-info-dialog';
  dialog.setAttribute('aria-labelledby', 'kamar-info-title');
  dialog.innerHTML = `<button class="kamar-info-close" type="button" aria-label="Закрыть">×</button><div class="kamar-info-head"><span>ЗИМНЯЯ ЗАЩИТА ЧАШИ</span><h2 id="kamar-info-title">KA’MAR: меньше давления подо льдом</h2><p>Устройство помогает снизить давление льда на стенки и дно бассейна во время зимней консервации.</p></div><div class="kamar-info-body"><figure><img src="assets/kamar-device.webp" alt="Устройство KA’MAR: поплавок, греющий и сетевой кабели" loading="lazy"><figcaption>Греющий кабель · Поплавок · Питание</figcaption></figure><div><ol><li><strong>Кабель размещают в воде</strong><p>Поплавок удерживает устройство в чаше. Греющий кабель прогревает зону вокруг себя.</p></li><li><strong>Подлёдная вода получает выход</strong><p>Прогретая зона позволяет воде выходить к поверхности и сбрасывать избыточное давление.</p></li><li><strong>На поверхности появляется наледь</strong><p>По описанию производителя, это положительный результат работы устройства.</p></li></ol><p>KA’MAR дополняет подготовку труб и оборудования к зиме. Подбор и установку согласуют при консервации бассейна.</p></div></div>`;
  document.body.append(dialog);
  let opener;
  const open = (button) => { opener = button; dialog.showModal(); };
  dialog.querySelector('.kamar-info-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
  const mobile = document.querySelectorAll('.service-section .service-card')[2];
  if (mobile) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'kamar-info-trigger';
    button.textContent = 'Подробнее о системе ↗';
    mobile.querySelector('div')?.append(button);
    button.addEventListener('click', () => open(button));
  }
  const canvas = document.getElementById('figma-desktop');
  if (canvas && matchMedia('(min-width:1200px)').matches) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'kamar-info-desktop-trigger';
    button.textContent = 'Подробнее о системе ↗';
    canvas.querySelector('[data-node-id="385:518"]')?.style.setProperty('display','none','important');
    canvas.append(button);
    button.addEventListener('click', () => open(button));
  }
})();
