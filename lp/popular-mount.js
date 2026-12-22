(async () => {
  const desktop = matchMedia('(min-width:1200px)').matches;
  const anchor = document.getElementById('catalog');
  if (!anchor) return;
  try {
    const response = await fetch('popular-content.html?v=20261119-feedback');
    if (!response.ok) throw new Error('popular content unavailable');
    const template = document.createElement('template');
    template.innerHTML = await response.text();
    const section = template.content.querySelector('#popular-pools');
    const dialogs = [...template.content.querySelectorAll('dialog')];
    for (const dialog of dialogs) {
      dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
      document.body.append(dialog);
    }
    anchor.after(section);
    if (desktop) {
      section.style.visibility = 'hidden';
    }
    const script = document.createElement('script');
    script.src = 'popular-flow.js?v=20261119-real-models';
    script.onload = () => {
      if (!section.querySelector('.popular-card')) {
        section.remove();
        dialogs.forEach(dialog => dialog.remove());
        return;
      }
      if (desktop) {
        for (const id of ['179:112', '179:113', '293:102']) {
          document.querySelector(`[data-node-id="${id}"]`)?.remove();
        }
        section.style.visibility = '';
      }
    };
    script.onerror = () => {
      section.remove();
      dialogs.forEach(dialog => dialog.remove());
    };
    document.head.append(script);
  } catch (error) {
    console.error('Не удалось загрузить популярные модели', error);
  }
})();
