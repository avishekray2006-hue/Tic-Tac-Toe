let boxes = document.querySelectorAll(".box");

let resetGameBtn = document.querySelector("#reset");

let newGameBtn = document.querySelector("#newBtn");

let msgContainer = document.querySelector(".msg-container");

let msg = document.querySelector("#msg");

/* Player Turn */

let turnO = true;

/* Game Status */

let gameOver = false;

/* Winning Patterns */

const winPattern = [


[0, 1, 2],

[3, 4, 5],

[6, 7, 8],

[0, 3, 6],

[1, 4, 7],

[2, 5, 8],

[0, 4, 8],

[2, 4, 6]


];

/* =========================
RESET GAME
========================= */

const resetGame = () => {


turnO = true;

gameOver = false;

enableBoxes();

msgContainer.classList.add("hide");


};

/* =========================
BOX CLICK
========================= */

boxes.forEach((box) => {


box.addEventListener("click", () => {

    /* Game already finished */

    if (gameOver) {

        return;

    }


    /* Player O */

    if (turnO) {

        box.innerText = "O";

        turnO = false;

    }


    /* Player X */

    else {

        box.innerText = "X";

        turnO = true;

    }


    /* Disable clicked box */

    box.disabled = true;


    /* Check Winner */

    checkWinner();

});

});

/* =========================
DISABLE BOXES
========================= */

const disableBoxes = () => {

for (let box of boxes) {

    box.disabled = true;

}


};

/* =========================
ENABLE BOXES
========================= */

const enableBoxes = () => {


for (let box of boxes) {

    box.disabled = false;

    box.innerText = "";

}


};

/* =========================
SHOW WINNER
========================= */

const showWinner = (winner) => {


gameOver = true;


msg.innerText =
    `🎉 Congratulations!

Winner is: ${winner}`;

msgContainer.classList.remove("hide");


disableBoxes();



/* =========================
   CONFETTI
========================= */

const duration = 3000;

const animationEnd = Date.now() + duration;


(function frame() {

    confetti({

        particleCount: 8,

        angle: 60,

        spread: 80,

        startVelocity: 60,

        origin: {
            x: 0,
            y: 1
        }

    });


    confetti({

        particleCount: 8,

        angle: 120,

        spread: 80,

        startVelocity: 60,

        origin: {
            x: 1,
            y: 1
        }

    });


    if (Date.now() < animationEnd) {

        requestAnimationFrame(frame);

    }

})();

};

/* =========================
SHOW DRAW
========================= */

const showDraw = () => {

gameOver = true;


msg.innerText = "😐 Game Draw!";


msgContainer.classList.remove("hide");


disableBoxes();

};

/* =========================
CHECK WINNER
========================= */

const checkWinner = () => {

/* Check all winning patterns */

for (let pattern of winPattern) {


    let pos1val =
        boxes[pattern[0]].innerText;


    let pos2val =
        boxes[pattern[1]].innerText;


    let pos3val =
        boxes[pattern[2]].innerText;



    /* Make sure boxes are not empty */

    if (
        pos1val !== "" &&
        pos2val !== "" &&
        pos3val !== ""
    ) {


        /* Check same values */

        if (
            pos1val === pos2val &&
            pos2val === pos3val
        ) {


            console.log(
                "Winner:",
                pos1val
            );


            showWinner(pos1val);


            return;

        }

    }

}



/* =========================
   CHECK DRAW
========================= */

let allFilled = true;


for (let box of boxes) {

    if (box.innerText === "") {

        allFilled = false;

        break;

    }

}


if (allFilled) {

    showDraw();

}

};

/* =========================
BUTTONS
========================= */

resetGameBtn.addEventListener(
"click",
resetGame
);

newGameBtn.addEventListener(
"click",
resetGame
);
