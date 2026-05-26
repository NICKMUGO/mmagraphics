const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 240;

const tileSize = 30;

let score = 0;
let gameOver = false;
let ghostTimer = 0;

const pacman = {
  x: 1,
  y: 1,
  size: tileSize,
  color: "yellow"
};

const ghost = {
  x: 10,
  y: 5,
  size: tileSize,
  color: "red"
};

const map = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,1,0,1,1,1,1,1,1,1,0,1,1,1,1,0,1],
  [1,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,1,0,1],
  [1,1,1,0,1,1,1,1,0,1,1,0,1,1,1,1,0,1,0,1],
  [1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

document.addEventListener("keydown", movePacman);

function movePacman(e) {

  if (gameOver) return;

  let newX = pacman.x;
  let newY = pacman.y;

  if (e.key === "ArrowUp") newY--;
  if (e.key === "ArrowDown") newY++;
  if (e.key === "ArrowLeft") newX--;
  if (e.key === "ArrowRight") newX++;

  if (map[newY][newX] !== 1) {

    pacman.x = newX;
    pacman.y = newY;

    if (map[newY][newX] === 0) {

      map[newY][newX] = 2;

      score++;

      document.getElementById("score").textContent = score;
    }
  }

  checkCollision();
}

function moveGhost() {

  let dx = 0;
  let dy = 0;

  if (pacman.x < ghost.x) {
    dx = -1;
  }

  else if (pacman.x > ghost.x) {
    dx = 1;
  }

  if (pacman.y < ghost.y) {
    dy = -1;
  }

  else if (pacman.y > ghost.y) {
    dy = 1;
  }

  if (
    dx !== 0 &&
    map[ghost.y][ghost.x + dx] !== 1
  ) {
    ghost.x += dx;
  }

  else if (
    dy !== 0 &&
    map[ghost.y + dy][ghost.x] !== 1
  ) {
    ghost.y += dy;
  }

  checkCollision();
}

function checkCollision() {

  if (
    ghost.x === pacman.x &&
    ghost.y === pacman.y
  ) {

    gameOver = true;

    setTimeout(() => {

      alert("GAME OVER");

      location.reload();

    }, 100);
  }
}

function drawMap() {

  for (let row = 0; row < map.length; row++) {

    for (let col = 0; col < map[row].length; col++) {

      if (map[row][col] === 1) {

        ctx.fillStyle = "blue";

        ctx.fillRect(
          col * tileSize,
          row * tileSize,
          tileSize,
          tileSize
        );
      }

      else if (map[row][col] === 0) {

        ctx.fillStyle = "white";

        ctx.beginPath();

        ctx.arc(
          col * tileSize + tileSize / 2,
          row * tileSize + tileSize / 2,
          4,
          0,
          Math.PI * 2
        );

        ctx.fill();
      }
    }
  }
}

function drawPacman() {

  ctx.fillStyle = pacman.color;

  ctx.beginPath();

  ctx.arc(
    pacman.x * tileSize + tileSize / 2,
    pacman.y * tileSize + tileSize / 2,
    tileSize / 2,
    0.2 * Math.PI,
    1.8 * Math.PI
  );

  ctx.lineTo(
    pacman.x * tileSize + tileSize / 2,
    pacman.y * tileSize + tileSize / 2
  );

  ctx.fill();
}

function drawGhost() {

  ctx.fillStyle = ghost.color;

  ctx.beginPath();

  ctx.arc(
    ghost.x * tileSize + tileSize / 2,
    ghost.y * tileSize + tileSize / 2,
    tileSize / 2,
    Math.PI,
    0
  );

  ctx.lineTo(
    ghost.x * tileSize + tileSize,
    ghost.y * tileSize + tileSize
  );

  ctx.lineTo(
    ghost.x * tileSize,
    ghost.y * tileSize + tileSize
  );

  ctx.closePath();

  ctx.fill();

  ctx.fillStyle = "white";

  ctx.beginPath();

  ctx.arc(
    ghost.x * tileSize + 10,
    ghost.y * tileSize + 12,
    3,
    0,
    Math.PI * 2
  );

  ctx.arc(
    ghost.x * tileSize + 20,
    ghost.y * tileSize + 12,
    3,
    0,
    Math.PI * 2
  );

  ctx.fill();
}

function checkWin() {

  let dotsLeft = 0;

  for (let row of map) {

    for (let tile of row) {

      if (tile === 0) {
        dotsLeft++;
      }
    }
  }

  if (dotsLeft === 0) {

    gameOver = true;

    setTimeout(() => {

      alert("YOU WIN!");

      location.reload();

    }, 100);
  }
}

function gameLoop() {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawMap();
  drawPacman();
  drawGhost();

  ghostTimer++;

  if (ghostTimer > 20) {

    moveGhost();

    ghostTimer = 0;
  }

  checkWin();

  requestAnimationFrame(gameLoop);
}

gameLoop();