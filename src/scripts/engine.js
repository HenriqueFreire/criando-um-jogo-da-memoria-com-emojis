const BEST_MOVES_KEY = "dio_emoji_memory_best_moves";

const emojis = [
  "😺", "😺",
  "🦝", "🦝",
  "🦊", "🦊",
  "🐶", "🐶",
  "🐵", "🐵",
  "🦁", "🦁",
  "🐯", "🐯",
  "🐮", "🐮",
];

const board = document.getElementById("game-board");
const elMoves = document.getElementById("moves");
const elTimer = document.getElementById("timer");
const elBest = document.getElementById("best-moves");
const elFinalMoves = document.getElementById("final-moves");
const elFinalTime = document.getElementById("final-time");
const elFinalBest = document.getElementById("final-best");
const overlayVictory = document.getElementById("overlay-victory");
const btnReset = document.getElementById("btn-reset");
const btnPlayAgain = document.getElementById("btn-play-again");
const btnMute = document.getElementById("btn-mute");

let openCards = [];
let moves = 0;
let seconds = 0;
let timerId = null;
let isLocked = false;
let isMuted = false;
let bestMoves = Number(localStorage.getItem(BEST_MOVES_KEY) || 0);

let audioCtx = null;

function playTone(freq, duration, type = "sine", volume = 0.08) {
  if (isMuted) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

function formatTime(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function updateStats() {
  elMoves.textContent = String(moves);
  elTimer.textContent = formatTime(seconds);
  elBest.textContent = bestMoves > 0 ? String(bestMoves) : "--";
}

function startTimer() {
  if (timerId !== null) return;
  timerId = setInterval(() => {
    seconds += 1;
    elTimer.textContent = formatTime(seconds);
  }, 1000);
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function checkVictory() {
  const matched = board.querySelectorAll(".boxMatch").length;
  if (matched !== emojis.length) return;

  stopTimer();
  playTone(523.25, 0.14, "triangle", 0.1);
  setTimeout(() => playTone(659.25, 0.14, "triangle", 0.1), 110);
  setTimeout(() => playTone(783.99, 0.25, "triangle", 0.1), 220);

  if (bestMoves === 0 || moves < bestMoves) {
    bestMoves = moves;
    localStorage.setItem(BEST_MOVES_KEY, String(bestMoves));
  }

  updateStats();
  elFinalMoves.textContent = String(moves);
  elFinalTime.textContent = formatTime(seconds);
  elFinalBest.textContent = String(bestMoves);
  overlayVictory.classList.remove("hidden");
}

function checkMatch() {
  const [first, second] = openCards;

  if (first.dataset.emoji === second.dataset.emoji) {
    first.classList.add("boxMatch");
    second.classList.add("boxMatch");
    playTone(587.33, 0.12, "sine", 0.08);
    openCards = [];
    isLocked = false;
    checkVictory();
  } else {
    playTone(220, 0.16, "sawtooth", 0.04);
    setTimeout(() => {
      first.classList.remove("boxOpen");
      second.classList.remove("boxOpen");
      openCards = [];
      isLocked = false;
    }, 550);
  }
}

function handleClick(card) {
  if (
    isLocked ||
    card.classList.contains("boxOpen") ||
    card.classList.contains("boxMatch")
  ) {
    return;
  }

  startTimer();
  card.classList.add("boxOpen");
  openCards.push(card);
  playTone(440, 0.06, "sine", 0.05);

  if (openCards.length === 2) {
    moves += 1;
    elMoves.textContent = String(moves);
    isLocked = true;
    setTimeout(checkMatch, 350);
  }
}

function buildBoard() {
  stopTimer();
  board.innerHTML = "";
  openCards = [];
  moves = 0;
  seconds = 0;
  isLocked = false;
  overlayVictory.classList.add("hidden");
  updateStats();

  const deck = shuffle(emojis);
  deck.forEach((emoji, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "item";
    card.dataset.emoji = emoji;
    card.textContent = emoji;
    card.setAttribute("aria-label", `Carta ${index + 1}`);
    card.addEventListener("click", () => handleClick(card));
    board.appendChild(card);
  });
}

function toggleMute() {
  isMuted = !isMuted;
  btnMute.textContent = isMuted ? "🔇" : "🔊";
}

btnReset.addEventListener("click", buildBoard);
btnPlayAgain.addEventListener("click", buildBoard);
btnMute.addEventListener("click", toggleMute);
document.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() === "m") toggleMute();
});

buildBoard();
