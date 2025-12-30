console.log("Welcome to Tic Tac Toe");


let music = new Audio("Assests/music.mp3");
let audioTurn = new Audio("Assests/ting.mp3");
let gameover = new Audio("Assests/game over.mp3");
let musicStarted = false;


let isgameover = false;

const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

const checkWin = () => {
    let boxtexts = document.getElementsByClassName("boxtext");

    for (let e of wins) {
        if (
            boxtexts[e[0]].innerText !== "" &&
            boxtexts[e[0]].innerText === boxtexts[e[1]].innerText &&
            boxtexts[e[1]].innerText === boxtexts[e[2]].innerText
        ) {
            document.querySelector(".info").innerText =
                boxtexts[e[0]].innerText + " Won 🎉";

            isgameover = true;

            document.querySelector(".imagebox img").style.width = "150px";

            gameover.play();
            return;
        }
    }

    // 🤝 DRAW CHECK
    let filled = Array.from(boxtexts).every(b => b.innerText !== "");
    if (filled) {
        document.querySelector(".info").innerText = "Match Draw 🤝";
        isgameover = true;
    }
};

// 🤖 COMPUTER MOVE
const computerMove = () => {
    if (isgameover) return;

    let boxes = document.getElementsByClassName("box");
    let empty = [];

    Array.from(boxes).forEach((box, i) => {
        if (box.querySelector(".boxtext").innerText === "") {
            empty.push(i);
        }
    });

    if (empty.length > 0) {
        let rand = empty[Math.floor(Math.random() * empty.length)];
        boxes[rand].querySelector(".boxtext").innerText = "O";
        audioTurn.play();
        checkWin();

        if (!isgameover) {
            document.querySelector(".info").innerText = "Your Turn (X)";
        }
    }
};

// 🧩 PLAYER CLICK
let boxes = document.getElementsByClassName("box");

Array.from(boxes).forEach(box => {
    let boxtext = box.querySelector(".boxtext");

    box.addEventListener("click", () => {

        // ▶️ START BACKGROUND MUSIC AFTER FIRST CLICK
        if (!musicStarted) {
           // music.play().catch(()=>{});
            musicStarted = true;
        }

        if (boxtext.innerText === "" && !isgameover) {
            boxtext.innerText = "X";
            audioTurn.play();
            checkWin();

            if (!isgameover) {
                document.querySelector(".info").innerText =
                    "Computer Thinking...";
                setTimeout(computerMove, 600);
            }
        }
    });
});

// 🔄 RESET
let reset = document.getElementById("reset");

reset.addEventListener("click", () => {
    let boxtexts = document.querySelectorAll(".boxtext");

    boxtexts.forEach(b => b.innerText = "");

    isgameover = false;
    document.querySelector(".info").innerText = "Your Turn (X)";
    document.querySelector(".imagebox img").style.width = "0";
});
