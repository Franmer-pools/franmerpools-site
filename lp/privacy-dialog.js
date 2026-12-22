(() => {
  const contentUrl = new URL('privacy-content.html?v=20261119-feedback', document.currentScript.src);
  const dialog = document.createElement('dialog');
  dialog.className = 'franmer-policy-dialog';
  dialog.setAttribute('aria-labelledby', 'franmer-policy-title');
  dialog.innerHTML = '<button type="button" aria-label="Закрыть политику конфиденциальности">×</button><div class="franmer-policy-content"></div>';
  document.body.append(dialog);
  let loaded;
  let opener;
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => opener?.focus({preventScroll: true}));
  document.addEventListener('click', async event => {
    const link = event.target.closest('a[href="/lp/policy/"]');
    if (!link) return;
    event.preventDefault();
    opener = link;
    const content = dialog.querySelector('.franmer-policy-content');
    dialog.showModal();
    dialog.scrollTop = 0;
    if (loaded) return;
    content.textContent = 'Загрузка политики конфиденциальности…';
    try {
      const response = await fetch(contentUrl);
      if (!response.ok) throw new Error('policy');
      content.innerHTML = await response.text();
      loaded = true;
    } catch (_) {
      content.innerHTML = '<h2 id="franmer-policy-title">Политика конфиденциальности</h2><p>Не удалось загрузить документ. Закройте окно и попробуйте ещё раз.</p>';
    }
  });
})();
