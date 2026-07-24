const yearElement = document.getElementById('copyright-year');
const timeElement = document.getElementById('current-time');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

function updateClock() {
    const now = new Date();

    if (timeElement) {
        timeElement.textContent = now.toLocaleTimeString();
    }
}

updateClock();
setInterval(updateClock, 1000);
