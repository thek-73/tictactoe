import { isValidMove, updateBoard, checkWinner, switchPlayer } from './gameLogic.js';

document.addEventListener('DOMContentLoaded', () => {
    const cells = document.querySelectorAll('.cell');
    const statusText = document.querySelector('.status');
    const restartBtn = document.querySelector('.restart-btn');

    let currentPlayer = 'X';
    let gameActive = true;
    let boardState = ['', '', '', '', '', '', '', '', ''];

    function handleCellClick(event) {
        const clickedCellIndex = parseInt(event.target.getAttribute('data-index'));

        if (!gameActive || !isValidMove(clickedCellIndex, boardState)) {
            return;
        }

        // Uppdatera tillståndet med den rena logikfunktionen
        boardState = updateBoard(clickedCellIndex, currentPlayer, boardState);
        
        // Uppdatera UI
        renderBoard();

        const winner = checkWinner(boardState);
        if (winner) {
            endGame(winner);
        } else {
            // Byt spelare med den rena logikfunktionen
            currentPlayer = switchPlayer(currentPlayer);
            statusText.textContent = `Det är spelare ${currentPlayer}s tur`;
        }
    }

    function endGame(winner) {
        gameActive = false;
        if (winner === 'draw') {
            statusText.textContent = 'Oavgjort!';
        } else {
            statusText.textContent = `Spelare ${winner} har vunnit!`;
        }
    }

    function restartGame() {
        currentPlayer = 'X';
        gameActive = true;
        boardState = ['', '', '', '', '', '', '', '', ''];
        statusText.textContent = `Spelare ${currentPlayer} börjar`;
        renderBoard();
    }

    function renderBoard() {
        cells.forEach((cell, index) => {
            cell.textContent = boardState[index];
            cell.classList.remove('x', 'o');
            if (boardState[index]) {
                cell.classList.add(boardState[index].toLowerCase());
            }
        });
    }

    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    restartBtn.addEventListener('click', restartGame);
});