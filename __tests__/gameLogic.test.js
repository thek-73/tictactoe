import { checkWinner, switchPlayer } from '../gameLogic.js';

describe('gameLogic', () => {

    // Testsvit för checkWinner-funktionen
    describe('checkWinner', () => {

        test('ska returnera "X" för en horisontell vinst för X', () => {
            const boardState = ['X', 'X', 'X', '', '', '', '', 'O', 'O'];
            expect(checkWinner(boardState)).toBe('X');
        });

        test('ska returnera "O" för en vertikal vinst för O', () => {
            const boardState = ['O', 'X', '', 'O', 'X', '', 'O', '', 'X'];
            expect(checkWinner(boardState)).toBe('O');
        });

        test('ska returnera "X" för en diagonal vinst för X', () => {
            const boardState = ['X', 'O', '', 'O', 'X', '', '', '', 'X'];
            expect(checkWinner(boardState)).toBe('X');
        });

        test('ska returnera "draw" när spelplanen är full utan vinnare', () => {
            const boardState = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'];
            expect(checkWinner(boardState)).toBe('draw');
        });

        test('ska returnera null när spelet fortfarande pågår', () => {
            const boardState = ['X', 'O', 'X', '', '', '', '', '', ''];
            expect(checkWinner(boardState)).toBeNull();
        });
    });

    // Testsvit för switchPlayer-funktionen
    describe('switchPlayer', () => {

        test('ska byta spelare från X till O', () => {
            expect(switchPlayer('X')).toBe('O');
        });

        test('ska byta spelare från O till X', () => {
            expect(switchPlayer('O')).toBe('X');
        });
    });
});
