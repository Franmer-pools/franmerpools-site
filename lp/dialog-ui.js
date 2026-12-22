(() => {
  function prepareDialog(dialog) {
    if (dialog.dataset.responsiveDialog) return;
    dialog.dataset.responsiveDialog = 'true';

    let close = [...dialog.querySelectorAll('button[aria-label^="Закрыть"]')]
      .find(button => button.closest('dialog') === dialog);
    if (!close) {
      close = document.createElement('button');
      close.type = 'button';
      close.textContent = '×';
      close.setAttribute('aria-label', 'Закрыть окно');
      close.addEventListener('click', () => dialog.close());
      dialog.prepend(close);
    }

    const slot = document.createElement('div');
    slot.className = 'franmer-dialog-close-slot';
    close.before(slot);
    slot.append(close);
    close.classList.add('franmer-dialog-close');
  }

  function prepareDialogs() {
    document.querySelectorAll('dialog').forEach(prepareDialog);
  }

  let pressedOutside = null;
  const outside = (dialog, event) => {
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
  };
  document.addEventListener('pointerdown', event => {
    const dialog = event.target;
    pressedOutside = dialog instanceof HTMLDialogElement && dialog.open && outside(dialog, event) ? dialog : null;
  }, true);
  document.addEventListener('click', event => {
    const dialog = event.target;
    if (!(dialog instanceof HTMLDialogElement) || !dialog.open) return;
    event.stopImmediatePropagation();
    if (pressedOutside === dialog && outside(dialog, event)) dialog.close();
    pressedOutside = null;
  }, true);

  prepareDialogs();
  new MutationObserver(prepareDialogs).observe(document.body, {
    childList: true,
    subtree: true
  });
})();
