document.getElementById('copyright-year').textContent = new Date().getFullYear();
function updateClock() {
    const now = new Date();
    
    document.getElementById('current-time').textContent = now.toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);
