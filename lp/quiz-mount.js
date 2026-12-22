(() => {
  const canvas = document.getElementById('figma-desktop');
  const desktop = matchMedia('(min-width:1200px)').matches;
  const original = desktop ? canvas.querySelector('[data-node-id="141:3"]') : document.querySelector('#app #quiz');
  if (!original) return;

  const script = (src) => new Promise((resolve, reject) => {
    const tag = document.createElement('script');
    tag.src = src;
    tag.onload = resolve;
    tag.onerror = reject;
    document.head.append(tag);
  });

  const load = async () => {
    try {
      const response = await fetch('quiz-content.html?v=20261119-feedback');
      if (!response.ok) throw new Error('quiz content unavailable');
      const section = document.createElement('div');
      section.className = 'franmer-site-quiz';
      section.innerHTML = await response.text();
      original.replaceWith(section);
      section.id = 'quiz';
      try {
        await script('quiz-models.js?v=20261126-swimtrack-jovik');
        await script('quiz-flow.js?v=20261126-swimtrack-jovik');
        if (!section.querySelector('#quiz-options input, #quiz-models .quiz-recommended-model')) throw new Error('quiz failed to initialize');
      } catch (error) {
        section.replaceWith(original);
        throw error;
      }
      if (location.hash === '#quiz') section.scrollIntoView();
    } catch (error) {
      console.error('Не удалось загрузить обновлённый квиз', error);
      if (desktop) await script('desktop-quiz.js');
    }
  };

  const dialog = desktop && document.getElementById('lead-dialog');
  if (dialog) document.body.append(dialog);
  load();
})();
