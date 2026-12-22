(() => {
  const desktop = matchMedia('(min-width:1200px)').matches;
  function apply() {
    for (const image of document.querySelectorAll('img[src*="431-68-img-42ef1"]')) {
      image.src = desktop ? 'assets/project-leads-originals66-dijon-1536.webp' : 'assets/project-leads-originals66-dijon-mobile.webp';
      image.srcset = desktop ? 'assets/project-leads-originals66-dijon-800.webp 800w, assets/project-leads-originals66-dijon-1536.webp 1536w' : 'assets/project-leads-originals66-dijon-mobile.webp 864w';
    }
    document.querySelector('#app #shuttle .section-head .eyebrow')?.remove();
    for (const heading of document.querySelectorAll('#app #shuttle .section-head h2, #figma-desktop [data-node-id="303:29"]')) {
      const title = 'Franmer Shuttle — выбор бассейна у вас на участке';
      if (heading.textContent !== title) heading.textContent = title;
    }
    document.querySelectorAll('.promo-card:first-child h3').forEach(title => {
      if (title.textContent.includes('Зимние скидки') && !title.querySelector('.winter-reduction.mobile-offer-saving')) {
        title.innerHTML = 'Зимние скидки на бассейны <span class="winter-reduction mobile-offer-saving">FRANMER — до 25%</span>';
      }
    });
    document.querySelectorAll('.project-map-reset,#project-map-reset').forEach(button => {
      if (button.querySelector('.reset-label')) return;
      const label = document.createElement('span'); label.className='reset-label'; label.textContent='Сбросить фильтр';
      const icon = document.createElement('i'); icon.setAttribute('aria-hidden','true');
      button.replaceChildren(label,icon);
    });
    const brand = 'assets/459-1007-imgLogo-dc4eb.svg';
    document.querySelectorAll('[data-node-id="459:1008"] img,.mobile-footer-brand img').forEach(img => {
      if (img.getAttribute('src') !== brand) {img.removeAttribute('srcset'); img.src=brand;}
    });
    document.querySelectorAll('[data-node-id="459:1018"],.mobile-footer-credit').forEach(credit => {
      let link = credit.closest('a.franmer-footer-credit-link');
      if (!link) {
        link = document.createElement('a');
        link.className = 'franmer-footer-credit-link';
        link.href = 'https://t-f-a.agency/lp/';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', 'TFA - development agency');
        credit.replaceWith(link);
        link.append(credit);
      }
      const footer = credit.closest('#figma-desktop') || credit.closest('.footer-inner');
      const legal = footer?.querySelector('.franmer-desktop-legal, nav[aria-label="Правовая информация"]');
      const policy = legal?.querySelector('a[href="/lp/policy/"]');
      if (!policy) return;
      let group = policy.closest('.franmer-footer-policy-group');
      if (!group) {
        group = document.createElement('div');
        group.className = 'franmer-footer-policy-group';
        policy.replaceWith(group);
        group.append(policy);
      }
      if (!credit.classList.contains('franmer-footer-credit-content')) {
        const logo = document.createElement('img');
        logo.src = 'assets/459-1007-imgGroup-41d45.svg';
        logo.alt = 'ТФА';
        const caption = document.createElement('span');
        caption.textContent = 'Разработка сайта';
        credit.classList.add('franmer-footer-credit-content');
        credit.replaceChildren(logo, caption);
      }
      link.classList.add('franmer-footer-credit-below-policy');
      if (link.parentElement !== group) group.append(link);
    });
  }
  apply();
  new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});
})();
