document.addEventListener("DOMContentLoaded", () => {
  const zombie = document.getElementById("zombie");
  const sound = document.getElementById("sound");
  const scoreBoard = document.getElementById("score");
  const restartBtn = document.getElementById("restart");

  const ZOMBIE_WIDTH = 150;
  const ZOMBIE_HEIGHT = 200;
  const MOVE_INTERVAL_MS = 2000;
  const EXPLOSION_DURATION_MS = 800;

  let explosionClicks = false;
  let score = 0;
  let moveIntervalId = null;

  // Setup
  zombie.src = "images/zombie.png";
  zombie.style.width = `${ZOMBIE_WIDTH}px`;
  zombie.style.height = `${ZOMBIE_HEIGHT}px`;
  zombie.style.position = "absolute";
  centerZombie();

  // Event listeners
  zombie.addEventListener("click", explosion);
  restartBtn.addEventListener("click", restart);

  // Start auto movement
  startMovement();

  function centerZombie() {
    const left = (window.innerWidth - ZOMBIE_WIDTH) / 2;
    const top = (window.innerHeight - ZOMBIE_HEIGHT) / 2;
    zombie.style.left = `${left}px`;
    zombie.style.top = `${top}px`;
  }

  function startMovement() {
    if (moveIntervalId) clearInterval(moveIntervalId);
    moveIntervalId = setInterval(moveZombie, MOVE_INTERVAL_MS);
  }

  function stopMovement() {
    if (moveIntervalId) clearInterval(moveIntervalId);
    moveIntervalId = null;
  }

  function explosion() {
    if (explosionClicks) return;

    explosionClicks = true;
    zombie.style.pointerEvents = "none";
    stopMovement(); // pause interval during explosion

    sound.currentTime = 0;
    sound.play().catch(() => {});
    zombie.src = "images/explosion.gif";
    countScore();

    setTimeout(() => {
      zombie.src = "images/zombie.png";
      moveZombieDirect(); // move once immediately after explosion
      explosionClicks = false;
      zombie.style.pointerEvents = "auto";
      startMovement(); // resume interval movement
    }, EXPLOSION_DURATION_MS);
  }

  function moveZombie() {
    if (explosionClicks) return;
    moveZombieDirect();
  }

  function moveZombieDirect() {
    const left = Math.random() * (window.innerWidth - ZOMBIE_WIDTH);
    const top = Math.random() * (window.innerHeight - ZOMBIE_HEIGHT);
    zombie.style.left = `${left}px`;
    zombie.style.top = `${top}px`;
  }

  function countScore() {
    score += 1;
    scoreBoard.textContent = `Score: ${score}`;
  }

  function restart() {
    stopMovement();
    window.location.reload();
  }
});
