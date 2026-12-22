(() => {
  const mobileWater = document.querySelector('#app .water-section');
  if (mobileWater) {
    const section = document.createElement('section');
    section.className = 'gydronix-mobile';
    section.setAttribute('aria-labelledby', 'gydronix-mobile-title');
    section.innerHTML = `
      <div class="container">
        <h2 id="gydronix-mobile-title">Всё важное о воде<br>в вашем телефоне</h2>
        <p>Для обеих систем настроим фильтрацию, обеззараживание и подогрев с автоматическим управлением</p>
        <div class="gydronix-mobile-tabs" role="tablist" aria-label="Экраны приложения GYDRONIX">
          <button type="button" role="tab" id="gydronix-mobile-parameters" aria-selected="true" aria-controls="gydronix-mobile-phone">Параметры воды</button>
          <button type="button" role="tab" id="gydronix-mobile-heating" aria-selected="false" aria-controls="gydronix-mobile-phone" tabindex="-1">Подогрев воды</button>
        </div>
        <figure>
          <div class="gydronix-mobile-phone" id="gydronix-mobile-phone" role="tabpanel" aria-labelledby="gydronix-mobile-parameters">
            <img class="gydronix-mobile-hand" src="assets/374-330-img2-b4195.webp" alt="Телефон с приложением управления бассейном" loading="lazy">
            <img class="gydronix-mobile-screen" src="assets/gydronix-parameters.svg" alt="Параметры воды в приложении GYDRONIX" loading="lazy">
            <img class="gydronix-mobile-screen" src="assets/gydronix-heating.jpg" alt="Подогрев воды в приложении GYDRONIX" loading="lazy" hidden>
          </div>
          <figcaption>Интерфейс приложения GYDRONIX. На изображении — пример показаний.</figcaption>
        </figure>
        <div class="gydronix-mobile-features">
          <article><img src="assets/374-330-imgVuesaxLinearDrop-fb1cd.svg" alt=""><h3>Качество воды</h3><p>Контроль pH и Rx, автоматическое обеззараживание</p></article>
          <article><img src="assets/374-330-imgVuesaxLinearCheck-7b0c2.svg" alt=""><h3>Фильтрация</h3><p>Управление насосом, таймер и контроль потока</p></article>
          <article><img src="assets/374-330-imgVuesaxLinearRadar-941a3.svg" alt=""><h3>Подогрев</h3><p>Включение обогрева и заданная температура воды</p></article>
          <article><img src="assets/374-330-imgVuesaxLinearWind2-5b783.svg" alt=""><h3>Уровень воды</h3><p>Контроль уровня и автоматический долив</p></article>
          <article><img src="assets/374-330-imgBrightness1BrightAdjustBrightnessAdjustmentSunRaiseControls-32b92.svg" alt=""><h3>Освещение</h3><p>Управление подключённой подсветкой бассейна</p></article>
          <article><img src="assets/374-330-imgVuesaxLinearScreenmirroring-6fddf.svg" alt=""><h3>Уведомления</h3><p>Сообщения на телефон при внештатной ситуации</p></article>
        </div>
      </div>`;
    mobileWater.after(section);
    const tabs = [...section.querySelectorAll('[role="tab"]')];
    const screens = [...section.querySelectorAll('.gydronix-mobile-screen')];
    const phonePanel = section.querySelector('[role="tabpanel"]');
    function selectScreen(index) {
      tabs.forEach((tab, item) => {
        tab.setAttribute('aria-selected', String(item === index));
        tab.tabIndex = item === index ? 0 : -1;
        screens[item].hidden = item !== index;
      });
      phonePanel.setAttribute('aria-labelledby', tabs[index].id);
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectScreen(index));
      tab.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - index;
        selectScreen(next);
        tabs[next].focus();
      });
    });
  }
  const canvas = document.querySelector('#figma-desktop');
  if (!canvas) return;
  const node = id => canvas.querySelector(`[data-node-id="${id}"]`);
  const phone = node('367:207');
  const parameterButton = node('390:531');
  const heatingButton = node('390:539');
  const parameterBackground = node('390:532');
  const heatingBackground = node('390:540');
  const parameterIcon = node('390:533');
  const heatingIcon = node('390:541');
  parameterIcon?.classList.add('franmer-state-check');
  heatingIcon?.classList.add('franmer-state-check');
  const parameterText = node('390:537');
  const heatingText = node('390:545');
  if (![phone, parameterButton, heatingButton, parameterBackground, heatingBackground, parameterText, heatingText].every(Boolean)) return;

  const screen = document.createElement('img');
  screen.className = 'gydronix-heating-screen';
  screen.src = 'assets/gydronix-heating.jpg';
  screen.alt = 'Экран приложения GYDRONIX: управление подогревом воды';
  screen.loading = 'eager';
  screen.hidden = true;
  const parameters = document.createElement('img');
  parameters.className = 'gydronix-parameter-screen';
  parameters.src = 'assets/gydronix-parameters.svg';
  parameters.alt = 'Параметры воды в приложении GYDRONIX';
  phone.append(parameters);
  const caption = [...canvas.querySelectorAll('p')].find(item => item.textContent.trim() === 'Реальный экран приложения');
  if (caption) caption.textContent = 'Интерфейс приложения';
  phone.append(screen);

  const controls = [parameterButton, heatingButton].map((item, index) => {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = 'gydronix-screen-control';
    control.style.cssText = `left:1500px;top:${19263 + index * 90}px;width:260px;height:80px`;
    control.setAttribute('aria-label', index ? 'Показать подогрев воды в приложении' : 'Показать параметры воды в приложении');
    canvas.append(control);
    return control;
  });

  const select = heating => {
    screen.hidden = !heating;
    parameters.hidden = heating;
    parameterBackground.style.backgroundColor = heating ? 'rgba(228,228,228,.2)' : '#fff';
    heatingBackground.style.backgroundColor = heating ? '#fff' : 'rgba(228,228,228,.2)';
    parameterButton.classList.toggle('is-current-screen', !heating);
    heatingButton.classList.toggle('is-current-screen', heating);
    parameterIcon?.classList.toggle('is-active', !heating);
    heatingIcon?.classList.toggle('is-active', heating);
    parameterText.style.color = heating ? '#fff' : '#111';
    heatingText.style.color = heating ? '#111' : '#fff';
    controls[0].setAttribute('aria-pressed', String(!heating));
    controls[1].setAttribute('aria-pressed', String(heating));
  };
  controls[0].addEventListener('click', () => select(false));
  controls[1].addEventListener('click', () => select(true));
  select(false);
})();
