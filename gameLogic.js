export const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

/**
 * Kontrollerar om ett drag är giltigt.
 * @param {number} index - Rutans index.
 * @param {string[]} boardState - Spelplanens tillstånd.
 * @returns {boolean} - True om draget är giltigt.
 */
export function isValidMove(index, boardState) {
    return boardState[index] === '';
}

/**
 * Uppdaterar spelplanen med ett nytt drag.
 * @param {number} index - Rutans index.
 * @param {string} player - Den aktuella spelaren.
 * @param {string[]} boardState - Spelplanens tillstånd.
 * @returns {string[]} - Den nya spelplanen.
 */
export function updateBoard(index, player, boardState) {
    const newBoardState = [...boardState];
    newBoardState[index] = player;
    return newBoardState;
}

/**
 * Kontrollerar om det finns en vinnare eller oavgjort.
 * @param {string[]} boardState - Spelplanens tillstånd.
 * @returns {string|null} - Vinnaren ('X' eller 'O'), 'draw', eller null om spelet fortsätter.
 */
export function checkWinner(boardState) {
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            return boardState[a]; // Returnerar 'X' eller 'O'
        }
    }

    if (!boardState.includes('')) {
        return 'draw'; // Returnerar 'draw' för oavgjort
    }

    return null; // Inget resultat än
}

/**
 * Byter spelare.
 * @param {string} currentPlayer - Den nuvarande spelaren.
 * @returns {string} - Den nya spelaren.
 */
export function switchPlayer(currentPlayer) {
    return currentPlayer === 'X' ? 'O' : 'X';
}
