(() => {
  const cases = [
    {id:'corsica',name:'Корсика',node:'480:139'},
    {id:'horten',name:'Хортен',node:'480:144'},
    {id:'dijon',name:'Дижон',node:'480:149'}
  ];
  const addGallery = (container,image,index) => {
    if (!container || !image) return;
    let photo = 0;
    image.removeAttribute('srcset');
    image.removeAttribute('sizes');
    image.src = `assets/case-${cases[index].id}-1.webp`;
    image.alt = `Установленный бассейн ${cases[index].name}`;
    image.style.objectFit = 'cover';
    image.style.objectPosition = 'center';
    image.style.width = '100%';
    image.style.height = '100%';
    image.style.left = '0';
    image.style.top = '0';
    const controls = document.createElement('div');
    controls.className = 'case-gallery-controls';
    controls.innerHTML = `<button type="button" aria-label="Предыдущее фото: ${cases[index].name}">←</button><button type="button" aria-label="Следующее фото: ${cases[index].name}">→</button>`;
    container.append(controls);
    const selectPhoto = direction => {
      photo = (photo + direction + 3) % 3;
      image.src = `assets/case-${cases[index].id}-${photo+1}.webp`;
    };
    controls.querySelectorAll('button').forEach((button,direction) => button.addEventListener('click',() => selectPhoto(direction ? 1 : -1)));

  };
  document.querySelectorAll('.cases-section .case-card').forEach((card,index) => {
    if (!cases[index]) return;
    const photo = card.querySelector('.case-photo');
    photo?.querySelector('.case-photo-arrows')?.remove();
    addGallery(photo,photo?.querySelector('img'),index);
    card.querySelector('.case-stages')?.remove();
    const calculate = card.querySelector('[data-case]');
    calculate?.addEventListener('click', () => window.FranmerOpenRequest('estimate', {
      trigger: calculate,
      model: calculate.dataset.case,
      place: calculate.dataset.place
    }));
  });
  const canvas = document.getElementById('figma-desktop');
  if (canvas && matchMedia('(min-width:1200px)').matches) {
    cases.forEach((item,index) => {
      const photo = canvas.querySelector(`[data-node-id="${item.node}"]`);
      addGallery(photo,photo?.querySelector('img'),index);
    });

  }
})();
