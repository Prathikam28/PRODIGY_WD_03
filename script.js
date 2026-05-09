const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');

let currentPlayer = 'X';
let gameActive = true;

const winningCombinations = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];

cells.forEach(cell => {
    cell.addEventListener('click', handleClick);
});

function handleClick() {

    if (this.textContent !== '' || !gameActive) {
        return;
    }

    this.textContent = currentPlayer;

    if (checkWinner()) {

        statusText.textContent = `Player ${currentPlayer} Wins!`;
        gameActive = false;
        return;
    }

    if (checkDraw()) {

        statusText.textContent = "Match Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {

    return winningCombinations.some(combination => {

        return combination.every(index => {

            return cells[index].textContent === currentPlayer;

        });

    });

}

function checkDraw() {

    return [...cells].every(cell => {

        return cell.textContent !== '';

    });

}

function restartGame() {

    cells.forEach(cell => {

        cell.textContent = '';

    });

    currentPlayer = 'X';
    gameActive = true;

    statusText.textContent = "Player X's Turn";
}