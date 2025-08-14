let scores = {
  blue: 0,
  red: 0,
};

let seconds = 0;
let timerInterval = null;
let isRunning = false;
let half = 1;

function updateScore(team) {
  document.getElementById(`score-${team}`).innerText = scores[team];
}

function addPoint(team) {
  scores[team]++;
  updateScore(team);
}

function removePoint(team) {
  if (scores[team] > 0) {
    scores[team]--;
    updateScore(team);
  }
}

function updateTimerDisplay() {
  const min = String(Math.floor(seconds / 60)).padStart(2, '0');
  const sec = String(seconds % 60).padStart(2, '0');
  document.getElementById('timer').innerText = `${min}:${sec}`;
}

function toggleTimer() {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
  } else {
    timerInterval = setInterval(() => {
      seconds++;
      updateTimerDisplay();
    }, 1000);
    isRunning = true;
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  seconds = 0;
  isRunning = false;
  updateTimerDisplay();
}

function toggleHalf() {
  half = half === 1 ? 2 : 1;
  document.getElementById("half-time").innerText = `${half}º Tempo`;
}

function resetAll() {
  scores = { blue: 0, red: 0 };
  updateScore("blue");
  updateScore("red");
  resetTimer();
  half = 1;
  document.getElementById("half-time").innerText = "1º Tempo";
}
