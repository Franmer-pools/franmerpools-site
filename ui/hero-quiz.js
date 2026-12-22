(() => {
  const triggers = document.querySelectorAll('a[aria-label="Сконфигурировать бассейн за 4 шага"], .figma-hero-actions .figma-primary');
  if (!triggers.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'franmer-quiz-dialog';
  dialog.setAttribute('aria-labelledby', 'quiz-question');
  dialog.innerHTML = '<button type="button" aria-label="Закрыть квиз">×</button><div class="hero-quiz-content"></div>';
  document.body.append(dialog);
  const content = dialog.querySelector('.hero-quiz-content');
  const placeholder = document.createComment('Quiz returns here when its dialog closes');
  let opener, section, waiting;
  let pageScroll = 0;
  function open() {
    section = document.querySelector('.franmer-site-quiz#quiz');
    if (!section?.querySelector('#quiz-options input, #quiz-models .quiz-recommended-model')) {
      if (!waiting) {
        waiting = new MutationObserver(() => {
          if (document.querySelector('.franmer-site-quiz#quiz #quiz-options input, .franmer-site-quiz#quiz #quiz-models .quiz-recommended-model')) {
            waiting.disconnect(); waiting = null; open();
          }
        });
        waiting.observe(document.body, {childList:true, subtree:true});
      }
      return;
    }
    pageScroll = window.scrollY;
    section.before(placeholder);
    content.append(section);
    dialog.showModal();
    dialog.scrollTop = 0;
    sizeQuiz();
  }

  function sizeQuiz() {
    if (!dialog.open || innerWidth < 1200) {
      content.style.removeProperty('zoom');
      content.style.removeProperty('width');
      dialog.style.removeProperty('width');
      return;
    }
    const designWidth = 1240;
    content.style.width = designWidth + 'px';
    content.style.zoom = '1';
    const naturalHeight = content.scrollHeight;
    const questionVisible = !section.querySelector('#pool-quiz-form').hidden;
    const heightScale = questionVisible ? innerHeight * .83 / naturalHeight : 1;
    const scale = Math.min(1, (innerWidth * .85 - 16) / designWidth, heightScale);
    content.style.zoom = String(Math.max(.45, scale));
    dialog.style.width = (designWidth * Math.max(.45, scale) + 16) + 'px';
  }
  new MutationObserver(() => requestAnimationFrame(sizeQuiz)).observe(content, {childList:true,subtree:true});
  addEventListener('resize', sizeQuiz, {passive:true});

  triggers.forEach(trigger => trigger.addEventListener('click', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    opener = trigger;
    open();
  }, true));
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (section && placeholder.parentNode) placeholder.replaceWith(section);
    window.scrollTo({top:pageScroll,behavior:'instant'});
    opener?.focus({preventScroll:true});
  });
})();
