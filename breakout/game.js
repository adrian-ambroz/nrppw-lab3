//konstante
const NUM_BRICK_ROWS = 5;
const NUM_BRICK_COLS = 10;
const INIT_BALL_SPEED = 3;
const BALL_WIDTH = 10;
const BALL_HEIGHT = 10;
const PADDLE_WIDTH = 80;
const PADDLE_HEIGHT = 20;
const PADDLE_SPEED = 6; //pikseli po okviru
const BRICK_WIDTH = 40; 
const BRICK_HEIGHT = 15;
const HORIZONTAL_BRICK_SPACING = 30;
const VERTICAL_BRICK_SPACING = 15;
const BRICK_OFFSET_TOP = 60;

const MAX_BALL_SPEED = 8;
const SPEED_INCREASE = 1.1;


const canvas = document.getElementById("breakoutCanvas");
const ctx = canvas.getContext("2d");

//redoslijed propisanih boja po retcima
const brickColors = ["rgb(153, 51, 0)", "rgb(255, 0, 0)", "rgb(255, 153, 204)", 
                    "rgb(0, 255, 0)", "rgb(255, 255, 153)"];


//varijable
let xBall = 0;
let yBall = 0;
let xPaddle = canvas.width / 2 - PADDLE_WIDTH / 2;
let yPaddle = canvas.height - PADDLE_HEIGHT - 10;
let leftPressed = false;
let rightPressed = false;
let dx; // brzina po x osi
let dy; // brzina po y osi
let score = 0;

//localStorage
let highScore = localStorage.getItem("gameHighScore");
if (highScore === null) {
    highScore = 0;
} else {
    highScore = Number(highScore);
}

// rowWidth i leftOffset služe za centriranje reda cigli
const rowWidth = NUM_BRICK_COLS * BRICK_WIDTH + (NUM_BRICK_COLS - 1) * HORIZONTAL_BRICK_SPACING;
const leftOffset = (canvas.width - rowWidth) / 2;


//funkcija za kreiranje cigli, kroz NUM_BRICK_ROWS redaka i NUM_BRICK_COLS stupaca, spremanje objekta u polje
let bricks = [];
function createBricks() {
    bricks = [];
    for (let row = 0; row < NUM_BRICK_ROWS; row++) {
        for (let col = 0; col < NUM_BRICK_COLS; col++){
            bricks.push({x : leftOffset + col * (BRICK_WIDTH + HORIZONTAL_BRICK_SPACING), 
                           y : BRICK_OFFSET_TOP + row * (BRICK_HEIGHT + VERTICAL_BRICK_SPACING),
                           color : brickColors[row],
                           alive : true      
            })
        }
    }
}

let state = "start"; // start, playing, gameover, win

//pomocna funkcija za provjeru preklapa li se loptica s pravokutnikom i vraća true ili false na temelju 4 uvjeta
function ballOverlapping(px, py, pWidth, pHeight) {
    const leftBall = xBall;
    const rightBall = xBall + BALL_WIDTH;
    const topBall = yBall;
    const bottomBall = yBall + BALL_HEIGHT;

    const leftRect = px;
    const rightRect = px + pWidth;
    const topRect = py;
    const bottomRect = py + pHeight;

    return (leftBall < rightRect) && (rightBall > leftRect) && (topBall < bottomRect)
            && (bottomBall > topRect)
}

//funkcija za postavljanje pocetnih vrijednosti za score, pozicije palice i loptice i brzine loptice, kreiranje svih cigli unutar canvasa
function initializeGame() { 
    score = 0;
    xPaddle = canvas.width / 2 - PADDLE_WIDTH / 2;
    xBall = xPaddle + PADDLE_WIDTH / 2 - BALL_WIDTH / 2;
    yBall = yPaddle - BALL_HEIGHT;
    dx = INIT_BALL_SPEED;
    dy = -INIT_BALL_SPEED;
    if (Math.random() < 0.5) { //računa random početni smjer loptice
        dx = -dx;
    }
    createBricks();
}

//funkcija za crtanje objekata (pravokutnika) u canvasu ovisno o stanju igre (state), pisanje teksta, konfiguracija teksta i objekata
// x i y parametri predstavljaju koordinate loptice
function draw(x, y) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (state === "start") {
        ctx.fillStyle = "white";
        ctx.font = "bold 36px Helvetica";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("BREAKOUT", canvas.width / 2, canvas.height / 2);
        ctx.font = "bold italic 18px Helvetica";
        ctx.fillText("Press SPACE to begin", canvas.width / 2, canvas.height / 2 + 37);
    } else if (state === "playing") {
        drawGame(x, y);
    } else if (state === "gameover") {
        drawGame(x, y);
        ctx.fillStyle = "yellow";
        ctx.font = "bold 40px Helvetica";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);
    } else if (state === "win") {
        drawGame(x, y);
        ctx.fillStyle = "yellow";
        ctx.font = "bold 40px Helvetica";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("YOU WIN!", canvas.width / 2, canvas.height / 2);
    }
}
// pomoćna funkcija za crtanje cigli, palice i loptice, ispis teksta za bodove
function drawGame(x, y) {
    for (let i = 0; i < bricks.length; i++) {
        if (bricks[i].alive) {
            draw3DEffect(bricks[i].x, bricks[i].y, BRICK_WIDTH, BRICK_HEIGHT, bricks[i].color, 3);
        }
    }
    draw3DEffect(x, y, BALL_WIDTH, BALL_HEIGHT, "rgb(220, 220, 220)", 2);
    draw3DEffect(xPaddle, yPaddle, PADDLE_WIDTH, PADDLE_HEIGHT, "rgb(220, 220, 220)", 3);
    
    ctx.fillStyle = "white";
    ctx.font = "bold 16px Helvetica";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("Score: " + score, 20, 20);

    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText("Highest score: " + highScore, canvas.width - 100, 20);
}

// pomoćna funkcija za dodavanje 3D efekta na objekte, lijevi i gornji rub su svijetli, a desni i donji rub tamniji
function draw3DEffect(x, y, width, height, color, thickness) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.fillRect(x, y, width, thickness);
    ctx.fillRect(x, y, thickness, height);

    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    ctx.fillRect(x, y + height - thickness, width, thickness);
    ctx.fillRect(x + width - thickness, y, thickness, height);
}

/* glavna petlja igre koja se poziva u svakom okviru, upravlja brzinom, 
 pozicijom objekata u canvasu, provjerava kolizije, pobjedu i poraz, spremanje rezultata u localStorage

*/
function update() {
    if (state === "playing") {
        xBall = (xBall + dx);
        yBall = (yBall + dy);
        if (xBall <= 0) { //lijevi rub canvasa
            dx = -dx;
            xBall = 0;
        }
        if (xBall + BALL_WIDTH >= canvas.width) { //desni rub canvasa
            dx = -dx;
            xBall = canvas.width - BALL_WIDTH;
        }
        if (yBall <= 0) { //gornji rub canvasa
            dy = -dy;
            yBall = 0;
        }

        if (ballOverlapping(xPaddle, yPaddle, PADDLE_WIDTH, PADDLE_HEIGHT) && dy > 0) {
            dy = -dy;
            yBall = yPaddle - BALL_HEIGHT;
        }

        for (let i = 0; i < bricks.length; i++) {
            const brick = bricks[i];

            if (brick.alive === false) {
                continue
            }

            if (ballOverlapping(brick.x, brick.y, BRICK_WIDTH, BRICK_HEIGHT)){
                brick.alive = false;
                score = score + 1;
            

                const overlapX = Math.min(xBall + BALL_WIDTH, brick.x + BRICK_WIDTH) - Math.max(xBall, brick.x);

                const overlapY = Math.min(yBall + BALL_HEIGHT, brick.y + BRICK_HEIGHT) - Math.max(yBall, brick.y);

                if (Math.abs(overlapX - overlapY) < 1) {
                    dx = -dx;
                    dy = -dy;
                    if (Math.abs(dx) < MAX_BALL_SPEED) {
                        dx = dx * SPEED_INCREASE;
                        dy = dy * SPEED_INCREASE;
                    }
                } else if (overlapX < overlapY) {
                    dx = -dx;
                } else {
                    dy = -dy;
                }
                break;
            }
        }
        if (score > highScore) {
            highScore = score;
            localStorage.setItem("gameHighScore", highScore);
        }
        if (score === NUM_BRICK_COLS * NUM_BRICK_ROWS) {
            state = "win";
        }

        if (yBall >= canvas.height) { //donji rub canvasa
            state = "gameover";
        
        }
        
        if (leftPressed) {
            xPaddle -= PADDLE_SPEED;
            if (xPaddle < 0) {
                xPaddle = 0;
            }
        }
        if (rightPressed) { //ako je pritisnuta tipka desno, x palice se pomice za PADDLE_SPEED udesno
            xPaddle += PADDLE_SPEED;
            if (xPaddle > canvas.width - PADDLE_WIDTH) {
                xPaddle = canvas.width - PADDLE_WIDTH;
            }
        }

    }
    draw(xBall, yBall);
    requestAnimationFrame(update);
}



document.addEventListener("keydown", function (event) {
    if (event.code === "Space" && state === "start" || (event.code === "Space" && (state === "gameover" || state === "win"))) {
        state = "playing";
        initializeGame();
    }
    if (event.code === "Space" || event.code === "ArrowLeft" || event.code === "ArrowRight") {
        event.preventDefault(); // sprječava pomicanje stranice prema dolje
    }
    if (event.code === "ArrowLeft") {
        leftPressed = true;
    }
    if (event.code === "ArrowRight") {
        rightPressed = true;
    }
});

document.addEventListener("keyup", function (event) { // ako se tipka otpusti
    if (event.code === "ArrowLeft") {
        leftPressed = false;
    }
    if (event.code === "ArrowRight") {
        rightPressed = false;
    }
});


requestAnimationFrame(update); //pokreće petlju igre