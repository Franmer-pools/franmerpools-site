(() => {
  const quiz = window.franmerQuiz;
  const canvas = document.getElementById('figma-desktop');
  if (!quiz || !canvas) return;
  const get = id => canvas.querySelector(`[data-node-id="${id}"]`);
  const setText = (id, value) => { const element = get(id); if (element) element.textContent = value; };
  const titleIds = ['141:95', '141:73', '141:76', '141:81'];
  const detailIds = ['141:96', '141:74', '141:77', '141:82'];
  const checkIds = ['141:64', '141:83', '141:87', '141:91'];
  const photoIds = ['141:62', '141:71', '141:69', '141:79'];
  const activeCheck = get(checkIds[0])?.querySelector('img')?.getAttribute('src');
  const normalCheck = get(checkIds[1])?.querySelector('img')?.getAttribute('src');
  const selectedPreview = get('141:45')?.querySelector('img');
  const originalPreviewPhoto = selectedPreview?.getAttribute('src');
  const previewPhotos = photoIds.map(id => get(id)?.querySelector('img')?.getAttribute('src'));
  const state = quiz.state;

  const answerAt = (step, index) => {
    const option = quiz.questions[step]?.options[index];
    return typeof option === 'string' ? option : option?.title;
  };
  const update = () => {
    const step = state.step;
    const current = quiz.questions[Math.min(step, 3)];
    const completed = step === 4;
    setText('141:37', completed ? 'Ваши пожелания собраны' : current.title);
    setText('141:38', completed ? 'Обсудим модель и оснащение по вашим ответам' : (current.subtitle || 'Выберите подходящий вариант:'));
    setText('141:43', step === 0 ? 'Осталось 1 вопроса из 4' : completed ? 'Четыре ответа из четырёх' : `Шаг ${step + 1} из 4`);
    setText('141:20', ['1%', '2%', '3%', '5%', '5%'][step]);
    setText('141:36', completed ? 'Обсудить подбор' : step === 3 ? 'Завершить' : 'Перейти далее');
    const bar = get('141:42');
    if (bar) { bar.style.right = 'auto'; bar.style.width = [180, 300, 445, 594, 594][step] + 'px'; }
    ['141:21', '141:22', '141:23', '141:24'].forEach((id, index) => {
      const segment = get(id);
      if (segment) segment.style.opacity = index <= Math.min(step, 3) ? '1' : '.5';
    });
    for (let index = 0; index < 4; index++) {
      const option = current.options[index];
      const title = completed ? state.answers[index] || 'Не выбрано' : answerAt(step, index);
      setText(titleIds[index], title);
      setText(detailIds[index], completed ? quiz.questions[index].title : (typeof option === 'string' ? '' : option.detail));
      const check = get(checkIds[index])?.querySelector('img');
      if (check) check.src = title === state.answers[step] && !completed ? activeCheck : normalCheck;
    }
    const firstChoiceIndex = Math.max(0, quiz.questions[0].options.findIndex(option => option.title === state.answers[0]));
    const firstChoice = quiz.questions[0].options[firstChoiceIndex];
    if (selectedPreview) selectedPreview.src = firstChoiceIndex === 0 ? originalPreviewPhoto : (previewPhotos[firstChoiceIndex] || originalPreviewPhoto);
    setText('141:98', firstChoice.title);
    setText('141:99', firstChoice.detail);
    answerButtons.forEach((button, index) => {
      button.setAttribute('aria-pressed', String(!completed && answerAt(step, index) === state.answers[step]));
      button.setAttribute('aria-label', completed ? state.answers[index] || 'Не выбрано' : answerAt(step, index));
      button.disabled = completed;
    });
    backButton.disabled = step === 0;
    nextButton.disabled = !completed && !state.answers[step];
    quiz.renderMobile();
  };

  function hotspot(x, y, width, height, label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'figma-hotspot desktop-quiz-hotspot';
    button.setAttribute('aria-label', label);
    Object.assign(button.style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` });
    canvas.append(button);
    return button;
  }
  const answerButtons = [
    hotspot(255, 2013, 474, 218, 'Отдых всей семьёй'),
    hotspot(744, 2013, 475, 218, 'Спортивное плавание'),
    hotspot(255, 2246, 474, 218, 'Купель рядом с баней'),
    hotspot(744, 2246, 475, 218, 'Пока выбираю')
  ];
  const backButton = hotspot(715, 2513, 145, 101, 'Назад');
  const nextButton = hotspot(872, 2513, 347, 101, 'Перейти далее');
  answerButtons.forEach((button, index) => button.addEventListener('click', () => {
    if (state.step > 3) return;
    state.answers[state.step] = answerAt(state.step, index);
    update();
  }));
  backButton.addEventListener('click', () => { if (state.step > 0) { state.step--; update(); } });
  nextButton.addEventListener('click', () => {
    if (state.step === 4) {
      const dialog = document.getElementById('lead-dialog');
      document.getElementById('dialog-title').textContent = 'Ваш подбор бассейна';
      document.getElementById('lead-form').elements.message.value = state.answers.join('; ');
      dialog.showModal();
      return;
    }
    if (!state.answers[state.step]) return;
    state.step++;
    update();
  });
  const dialog = document.getElementById('lead-dialog');
  if (dialog) document.body.append(dialog);
  update();
})();
