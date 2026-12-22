(() => {
  const desktop = matchMedia('(min-width: 1200px)').matches;
  const original = document.querySelector(desktop ? '#figma-desktop [data-node-id="457:881"]' : '#app #showroom');
  if (!original) return;

  const venues = [
    {
      key: 'office',
      title: 'Офис в «Румянцево»',
      description: 'Посмотрите образцы покрытий и оборудования, обсудите бассейн для вашего участка.',
      place: 'БЦ «Румянцево»',
      address: 'Киевское шоссе, 22-й км, корпус Г, этаж 2, павильон 308Г',
      photos: [
        ['457-881-imgOfficeInterior21-2d5be-800.webp', 'Демонстрационная чаша в салоне FRANMER'],
        ['457-881-imgOfficeInterior11-a47fc-800.webp', 'Чаша и оборудование в салоне FRANMER'],
        ['457-881-imgOfficeInterior31-1a5c7-800.webp', 'Стенды с образцами покрытий и оборудованием']
      ],
      actions: '<button class="visit-action" type="button" data-modal="visit" aria-haspopup="dialog">Записаться на встречу</button><a class="visit-map" href="https://yandex.ru/maps/?ll=37.437143%2C55.635284&amp;z=16&amp;mode=routes&amp;rtext=~55.635284%2C37.437143&amp;rtt=auto" target="_blank" rel="noopener" aria-label="Офис в Румянцево на Яндекс Картах">На карте ↗</a>',
      photoLabel: 'офиса'
    },
    {
      key: 'outdoor',
      title: 'Уличный шоурум',
      description: 'Посмотрите установленный композитный бассейн на открытой террасе.',
      place: 'Садовый центр «Империал Гарден»',
      address: 'Новорижское шоссе, 23 км от МКАД',
      photos: [
        ['visit-outdoor-1.webp', 'Композитный бассейн у террасы уличного шоурума'],
        ['visit-outdoor-2.webp', 'Вид на бассейн и павильон со стороны садового центра'],
        ['visit-outdoor-3.webp', 'Композитная чаша, бордюр и настил на открытой площадке']
      ],
      actions: '<a class="visit-action" href="https://yandex.ru/maps/org/imperial_garden/1063521593/?ll=37.014305%2C55.798179&amp;z=14" target="_blank" rel="noopener">Шоурум на карте ↗</a>',
      photoLabel: 'шоурума'
    }
  ];

  const section = document.createElement('section');
  section.id = desktop ? 'showroom-desktop' : 'showroom';
  section.className = 'franmer-visit';
  section.setAttribute('aria-labelledby', 'franmer-visit-title');
  section.innerHTML = `
    <div class="visit-inner">
      <header class="visit-heading">
        <h2 id="franmer-visit-title">Посмотрите бассейны FRANMER вживую</h2>
        <p>Выберите, куда вам удобнее приехать</p>
      </header>
      <div class="visit-grid">
        ${venues.map(venue => `
          <article class="visit-venue" aria-labelledby="franmer-visit-${venue.key}">
            <figure class="visit-gallery" data-place="${venue.key}" aria-label="Фотографии ${venue.photoLabel}">
              <img src="assets/${venue.photos[0][0]}" alt="${venue.photos[0][1]}" loading="lazy" decoding="async">
              <div class="visit-gallery-controls">
                <button type="button" data-photo-step="-1" aria-label="Предыдущее фото ${venue.photoLabel}"><span aria-hidden="true">‹</span></button>
                <output aria-live="polite">1 / ${venue.photos.length}</output>
                <button type="button" data-photo-step="1" aria-label="Следующее фото ${venue.photoLabel}"><span aria-hidden="true">›</span></button>
              </div>
            </figure>
            <div class="visit-body">
              <h3 id="franmer-visit-${venue.key}">${venue.title}</h3>
              <p class="visit-description">${venue.description}</p>
              <address class="visit-address"><strong>${venue.place}</strong><br>${venue.address}</address>
              <div class="visit-actions">${venue.actions}</div>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;
  original.replaceWith(section);

  for (const { key, photos } of venues) {
    const gallery = section.querySelector(`[data-place="${key}"]`);
    const image = gallery.querySelector('img');
    const count = gallery.querySelector('output');
    let index = 0;
    for (const button of gallery.querySelectorAll('[data-photo-step]')) {
      button.addEventListener('click', () => {
        index = (index + Number(button.dataset.photoStep) + photos.length) % photos.length;
        const [file, alt] = photos[index];
        image.src = `assets/${file}`;
        image.alt = alt;
        count.value = `${index + 1} / ${photos.length}`;
      });
    }
  }

  if (location.hash === '#showroom' || location.hash === '#showroom-desktop') {
    const scrollToSection = () => requestAnimationFrame(() => section.scrollIntoView({ block: 'start' }));
    if (document.readyState === 'complete') scrollToSection();
    else addEventListener('load', scrollToSection, { once: true });
  }
})();
