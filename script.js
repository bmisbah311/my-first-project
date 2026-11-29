
let Boxes = document.querySelectorAll(".Box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-Container");
let msg = document.querySelector("#msg");

let TurnO = true;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    TurnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

Boxes.forEach((Box) => {
    Box.addEventListener("click", () => {
        if (TurnO) {
            Box.innerText = "O";
            TurnO = false;
        } else {
            Box.innerText = "X";
            TurnO = true;
        }

        Box.disabled = true;
        checkWinner();
    });
});

const showWinner = (winner) => {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = Boxes[pattern[0]].innerText;
        let pos2Val = Boxes[pattern[1]].innerText;
        let pos3Val = Boxes[pattern[2]].innerText;

        if (
            pos1Val !== "" &&
            pos2Val !== "" &&
            pos3Val !== ""
        ) {
            if (
                pos1Val === pos2Val &&
                pos2Val === pos3Val
            ) {
                showWinner(pos1Val);
                return;
            }
        }
    }
};

const disableBoxes = () => {
    for (let Box of Boxes) {
        Box.disabled = true;
    }
};

const enableBoxes = () => {
    for (let Box of Boxes) {
        Box.disabled = false;
        Box.innerText = "";
    }
};
