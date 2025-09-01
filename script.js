// Função para atualizar o contador
function startCountdown(endDate) {
  const daysSpan = document.getElementById('dias');
  const hoursSpan = document.getElementById('horas');
  const minutesSpan = document.getElementById('minutos');
  const secondsSpan = document.getElementById('segundos');

  function update() {
    const now = new Date();
    const diff = endDate - now;

    if (diff <= 0) {
      clearInterval(timerInterval);
      document.getElementById('countdown').innerHTML = 'Já está disponível! 🦋';
      return;
    }

    const seconds = Math.floor((diff / 1000) % 60);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    daysSpan.textContent = days.toString().padStart(2, '0');
    hoursSpan.textContent = hours.toString().padStart(2, '0');
    minutesSpan.textContent = minutes.toString().padStart(2, '0');
    secondsSpan.textContent = seconds.toString().padStart(2, '0');
  }

  update();
  const timerInterval = setInterval(update, 1000);
}

// Aqui definimos a data de lançamento **fora** da função
const releaseDate = new Date(Date.UTC(2025, 8, 4, 14, 0, 0));
startCountdown(releaseDate);
