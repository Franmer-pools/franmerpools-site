(() => {
  const panel = document.querySelector('.franmer-proof-dialog[data-kind="projects"]');
  const photos = new Map();
  panel.addEventListener('click', (event) => {
    const control = event.target.closest('button');
    if (!control) return;
    const { casePhotoPrev, casePhotoNext, turnkeyReference } = control.dataset;
    const model = casePhotoPrev || casePhotoNext;
    if (model) {
      const photo = (photos.get(model) ?? 0) + (casePhotoNext ? 1 : -1);
      const index = (photo + 3) % 3;
      photos.set(model, index);
      panel.querySelector('#case-photo-' + model).src = `assets/case-${model}-${index + 1}.webp`;
    }
    if (control.hasAttribute('data-close')) control.closest('dialog').close();
    if (turnkeyReference) {
      const model = control.closest('.estimate-case')?.querySelector('h3')?.textContent;
      window.FranmerOpenRequest('estimate', { trigger: control, model, place: turnkeyReference });
    }
  });
})();
