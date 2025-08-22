const cursor = document.querySelector(".cursor");
const holes = [...document.querySelectorAll(".hole")];
const scoreEl = document.querySelector(".score span");
const timerEl = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const progressFill = document.querySelector(".progress-fill");

let score = 0;
let time = 30;
let countdown;
let gameRunning = false;

const sound = new Audio("assets/smash.mp3");

function run() {
  if (!gameRunning) return;

  const i = Math.floor(Math.random() * holes.length);
  const hole = holes[i];
  let timer = null;

  const img = document.createElement("img");
  img.classList.add("mole");
  img.src = "assets/mole.png";

  img.addEventListener("click", () => {
    score += 10;
    sound.play();
    scoreEl.textContent = score;
    img.src = "assets/mole-whacked.png";
    clearTimeout(timer);
    setTimeout(() => {
      if (hole.contains(img)) hole.removeChild(img);
      run();
    }, 500);
  });

  hole.appendChild(img);

  timer = setTimeout(() => {
    if (hole.contains(img)) hole.removeChild(img);
    run();
  }, 1500);
}

function startGame() {
  if (gameRunning) return;

  score = 0;
  time = 30;
  scoreEl.textContent = score;
  timerEl.textContent = time;
  progressFill.style.width = "0%";
  gameRunning = true;

  run();

  countdown = setInterval(() => {
    time--;
    timerEl.textContent = time;
    progressFill.style.width = `${((30 - time) / 30) * 100}%`;

    if (time <= 0) {
      clearInterval(countdown);
      gameRunning = false;
      progressFill.style.width = "100%";
      alert(`⏰ Тоглоом дууслаа! Таны оноо: ${score}`);
    }
  }, 1000);
}

startBtn.addEventListener("click", startGame);

window.addEventListener("mousemove", (e) => {
  cursor.style.top = e.pageY + "px";
  cursor.style.left = e.pageX + "px";
});
window.addEventListener("mousedown", () => {
  cursor.classList.add("active");
});
window.addEventListener("mouseup", () => {
  cursor.classList.remove("active");
});
