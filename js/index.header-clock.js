const clockContainer = document.querySelector('.header__clock');

function updateClock() {
  const now = new Date();
  const timeString = now.toLocaleTimeString('uk-UA');
  clockContainer.innerText = timeString;
}

setInterval(updateClock, 1000);
updateClock();