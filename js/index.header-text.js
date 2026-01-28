const greetings = [
  'Привіт!',
  'Добрий день!',
  'Привіт, друже!',
  'Радий тебе бачити!',
  'Ласкаво просимо!',
  'Чудово, що ти тут!'
];

const colors = [
  'red',
  'blue',
  'green',
  'purple',
  'orange',
  'pink',
  'teal',
  'gold',
  'crimson',
  'magenta'
];

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

const h1 = document.querySelector('h1');
h1.innerText = getRandomElement(greetings);
h1.style.color = getRandomElement(colors);

