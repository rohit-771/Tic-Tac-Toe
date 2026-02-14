const statusText = document.getElementById("status");

const cells = document.querySelectorAll(".cell");

let currentPlayer = "X";

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],  
    [0, 3, 6], [1, 4, 7], [2, 5, 8],   
    [0, 4, 8], [2, 4, 6]              
];
cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {
        if (cell.textContent !== "") return;

        cell.textContent = currentPlayer;
        if (isWinner()) {
            statusText.textContent = `${currentPlayer} wins 🎉`;

            resetGame();
            return;
        }
        if (isDraw()) {
            statusText.textContent = "Match Draw 😐";
            resetGame();
            return;
        }
        currentPlayer = currentPlayer === "X" ? "O" : "X";
    });
});

function isWinner() {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;

        if (
            cells[a].textContent &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent
        ) {
            return true;
        }
    }
    return false;
}
function isDraw() {
    for (let cell of cells) {
        if (cell.textContent === "") {
            return false;
        }
    }
    return true;
}

function resetGame() {
    cells.forEach(cell => {
        cell.textContent = "";
    });
    currentPlayer = "X";
}







