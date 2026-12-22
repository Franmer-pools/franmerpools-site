(() => {
  const data = window.FranmerTeam;
  if (!data?.roles?.length || !data?.staff?.length) return;
  const esc = (value) => String(value || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const make = (className) => {
    const section = document.createElement('section');
    section.className = `team-departments ${className}`;
    section.innerHTML = `<div class="team-departments-tabs" role="tablist" aria-label="Отделы FRANMER"></div><p class="team-departments-instruction"><span aria-hidden="true">☞</span> Переключайся между блоками</p><div class="team-departments-tooltip" role="tooltip" hidden></div><div class="team-departments-summary"></div><div class="team-departments-viewport"><div class="team-departments-grid"></div></div>`;
    const tabs = section.querySelector('.team-departments-tabs');
    const summary = section.querySelector('.team-departments-summary');
    const grid = section.querySelector('.team-departments-grid');
    const viewport = section.querySelector('.team-departments-viewport');
    let active = 0;
    const tooltip = section.querySelector('.team-departments-tooltip');
    tabs.innerHTML = data.roles.map((role, i) => `<div class="team-department-option" role="presentation">
      <button type="button" role="tab" data-dept="${i}" aria-selected="${i === 0}"><i class="franmer-check" aria-hidden="true"></i>${esc(role.name)}</button>
      <button class="team-department-info" type="button" data-info="${i}" aria-label="О направлении «${esc(role.name)}»" aria-expanded="false">i</button>
    </div>`).join('');
    const closeInfo = () => {
      tooltip.hidden = true;
      tabs.querySelectorAll('[data-info]').forEach(button => button.setAttribute('aria-expanded','false'));
    };
    tabs.querySelectorAll('[data-info]').forEach((button, index) => {
      const show = () => {
        closeInfo();
        const role = data.roles[index];
        tooltip.innerHTML = `<strong>${esc(role.name)}</strong><p>${esc(role.text)}</p>`;
        tooltip.hidden = false;
        const origin = section.getBoundingClientRect();
        const anchor = button.getBoundingClientRect();
        const scale = origin.width / section.offsetWidth;
        if (scale > 0) {
          const center = (anchor.left + anchor.width / 2 - origin.left) / scale;
          const left = Math.max(0, Math.min(section.clientWidth - tooltip.offsetWidth, center - tooltip.offsetWidth / 2));
          tooltip.style.left = left + 'px';
          tooltip.style.top = (anchor.bottom - origin.top) / scale + 9 + 'px';
        }
        button.setAttribute('aria-expanded', 'true');
      };
      button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') show(); });
      button.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') closeInfo(); });
      button.addEventListener('click', event => {
        if (event.pointerType === 'mouse') show();
        else if (button.getAttribute('aria-expanded') === 'true') closeInfo();
        else show();
      });
      button.addEventListener('blur', closeInfo);
      button.addEventListener('keydown', event => { if (event.key === 'Escape') closeInfo(); });
    });
    tabs.addEventListener('scroll', closeInfo, {passive: true});
    section.addEventListener('focusout', event => {
      if (!section.contains(event.relatedTarget)) closeInfo();
    });
    viewport.tabIndex = 0;
    viewport.setAttribute('aria-label', 'Сотрудники отдела, горизонтальная прокрутка');
    const render = () => {
      const role = data.roles[active];
      const staff = data.staff.filter((person) => person.group === role.id);
      tabs.querySelectorAll('[role="tab"]').forEach((button, i) => { button.setAttribute('aria-selected', String(i === active)); button.tabIndex = i === active ? 0 : -1; });
      summary.innerHTML = `<strong>${esc(role.title)}</strong><p>${esc(role.text)}</p>`;
      viewport.classList.toggle('is-compact-team', staff.length <= 3);
      grid.innerHTML = staff.map(person => {
        const portrait = person.id.split('-').at(-1).padStart(2, '0');
        return `<article class="team-person"><img class="team-portrait" src="assets/q4-staff-${portrait}.webp" alt="${esc(person.name)}" width="570" height="860" loading="lazy" decoding="async"><div><h3>${esc(person.name)}</h3><p>${esc(person.role)}</p><small>${esc(person.experience)}</small>${person.stat ? `<small>${esc(person.stat)}</small>` : ''}</div></article>`;
      }).join('');
      viewport.scrollLeft = 0;
    };
    tabs.addEventListener('click', event => {
      const button = event.target.closest('[data-dept]');
      if (!button) return;
      closeInfo();
      active = Number(button.dataset.dept);
      render();
    });
    tabs.addEventListener('keydown', event => {
      if (!event.target.matches('[data-dept]') || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      closeInfo();
      active = event.key === 'Home' ? 0 : event.key === 'End' ? data.roles.length - 1 : (active + (event.key === 'ArrowRight' ? 1 : -1) + data.roles.length) % data.roles.length;
      render();
      tabs.querySelectorAll('[role="tab"]')[active].focus();
    });
    render();
    return section;
  };
  const mobile = document.querySelector('.team-section .team-grid');
  if (mobile) { mobile.replaceWith(make('team-departments-mobile')); }
  const canvas = document.getElementById('figma-desktop');
  if (canvas && matchMedia('(min-width:1200px)').matches) {
    const oldIds = ['468:1187', '468:1194', '468:1201', '468:1208', '468:1216', '468:1223', '468:1138', '480:154', '473:1270', '481:155', '473:1271', '481:162', '481:167', '481:172', '481:173', '481:175', '481:176', '481:177', '481:178', '481:183', '481:184', '481:185', '481:188', '481:189', '481:190', '473:1275'];
    oldIds.forEach((id) => canvas.querySelector(`[data-node-id="${id}"]`)?.style.setProperty('display', 'none', 'important'));
    const section = make('team-departments-desktop');
    canvas.append(section);
    canvas.querySelectorAll('.team-carousel-mask,.team-carousel-range').forEach((node) => node.style.setProperty('display', 'none', 'important'));
  }
})();
