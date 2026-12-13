//konstante
const NUM_BRICK_ROWS = 5;
const NUM_BRICK_COLS = 10;
const INIT_BALL_SPEED = 1;
const BALL_WIDTH = 10;
const BALL_HEIGHT = 10;
const PADDLE_WIDTH = 80;
const PADDLE_HEIGHT = 20;
const PADDLE_SPEED = 5;
const BRICK_WIDTH = 40;
const BRICK_HEIGHT = 15;
//varijable
let x = 0;
let y = 0;

const canvas = document.getElementById("breakoutCanvas");
const ctx = canvas.getContext("2d");


function draw(x, y) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "red";
    ctx.fillRect(x, y, BALL_WIDTH, BALL_HEIGHT);
}
function update() {
    x = (x + 1) % canvas.width;
    y = (y + 1) % canvas.height;
    draw(x, y);
    requestAnimationFrame(update);
}


requestAnimationFrame(update); // pomiče se pravokutnik po canvasu