(() => {
  const storageKey = 'franmer.cookies.notice.v1';
  try {
    if (localStorage.getItem(storageKey) === 'acknowledged') return;
  } catch (_) {}

  const notice = document.createElement('aside');
  notice.className = 'cookie-notice';
  notice.setAttribute('aria-label', 'Использование cookies');
  notice.innerHTML = `
    <p>Используем cookies для работы сайта и аналитики.
      <a href="/lp/policy/" target="_blank" rel="noopener">Подробнее</a>
    </p>
    <button type="button">Понятно</button>`;
  notice.querySelector('button').addEventListener('click', () => {
    try { localStorage.setItem(storageKey, 'acknowledged'); } catch (_) {}
    notice.remove();
  });
  document.body.append(notice);
})();
