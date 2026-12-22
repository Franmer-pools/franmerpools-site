const QUIZ_MODELS = [
  {
    "id": 67,
    "name": "Лион",
    "url": "https://new.franmerpools.ru/product-67/",
    "image": "assets/quiz-model-67.webp",
    "length": "4,5",
    "width": "3",
    "depth": "1,48"
  },
  {
    "id": 75,
    "name": "Мартиника",
    "url": "https://new.franmerpools.ru/product-75/",
    "image": "assets/quiz-model-75.webp",
    "length": "5,66",
    "width": "2,76",
    "depth": "1,62"
  },
  {
    "id": 68,
    "name": "Марсель",
    "url": "https://new.franmerpools.ru/product-68/",
    "image": "assets/quiz-model-68.webp",
    "length": "7,86",
    "width": "3,66",
    "depth": "1,25–1,72"
  },
  {
    "id": 57,
    "name": "Авиньон",
    "url": "https://new.franmerpools.ru/product-57/",
    "image": "assets/quiz-model-57.webp",
    "length": "7,1",
    "width": "3,6",
    "depth": "1,3–1,8"
  },
  {
    "id": 52,
    "name": "Нарбонн",
    "url": "https://new.franmerpools.ru/product-52/",
    "image": "assets/quiz-model-52.webp",
    "length": "9",
    "width": "3",
    "depth": "1,2–2"
  },
  {
    "id": 62,
    "name": "Монако",
    "url": "https://new.franmerpools.ru/product-62/",
    "image": "assets/model-photo49-monaco.webp",
    "visualization": true,
    "length": "8,6",
    "width": "3,7",
    "depth": "1,18–1,72"
  },
  {
    "id": 32,
    "name": "Йовик",
    "url": "https://new.franmerpools.ru/product-32/",
    "image": "assets/model-real-20261126-jovik-960.webp",
    "visualization": true,
    "length": "2,36",
    "width": "1,96",
    "depth": "1,8"
  },
  {
    "id": 41,
    "name": "Фурако",
    "url": "https://new.franmerpools.ru/product-41/",
    "image": "assets/model-photo49-furako.webp",
    "visualization": true,
    "length": "2,19",
    "width": "2,19",
    "depth": "1,17"
  }
];

for (const model of QUIZ_MODELS) {
  if (window.FranmerApplyModelMedia) Object.assign(model,window.FranmerApplyModelMedia(model,model.id));
}
