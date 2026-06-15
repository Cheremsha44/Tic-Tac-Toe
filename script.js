const Player = (name, marker) => {
    const getName = () => name;
    const getMarker = () => marker;
    return{getName,getMarker};
}

const player1 = Player('cheremsha', 'X');
const player2 = Player('odin', 'O');

const gameboard = (function(){
    const board = ['','','','','','','','',''];
    const getBoard = () => [...board];
    const placeMarker = (index, marker) => board[index] === '' ? (board[index] = marker, true) : false
    const resetBoard = () => board.fill('');
    return{getBoard, placeMarker, resetBoard}
})()

const gamecontroller = (function(){
    const players = [player1, player2];
    let activePlayerIndex = 0;
    let activePlayer = players[activePlayerIndex];
    let isGameOver = false;
    const win = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const message = document.querySelector('#turn-message');
    const roundMessage = document.querySelector('#round-message');
    roundMessage.textContent = activePlayer.getName() + " is currently on the move";
    const resetGame = () => {
        isGameOver = false;
        activePlayerIndex = 0;
        activePlayer = players[activePlayerIndex];
        roundMessage.textContent = activePlayer.getName() + " is currently on the move";
        message.textContent = '';
    }
    const checkWin = () => {
        const board = gameboard.getBoard()
        for(let i = 0; i < win.length; i++){
            if ((board[ win[i][0] ] === board[ win[i][1] ]) && (board[ win[i][1] ] === board[ win[i][2] ]) && (board[ win[i][0] ] !== '') && (board[ win[i][1] ] !== '') && (board[ win[i][2] ] !== '')){
                isGameOver = true
                message.textContent = activePlayer.getName() + " viigral"
                roundMessage.textContent = ''
            }
        };
        if(!board.includes('') && (!isGameOver)){
            message.textContent = "Draw"
            isGameOver = true
        };
    };
    const playRound = (index) => {
        if(isGameOver) return console.log("123")
        if(gameboard.placeMarker(index, activePlayer.getMarker())){
            checkWin()
            if(!isGameOver){
                activePlayerIndex = activePlayerIndex === 0 ? 1 : 0;
                activePlayer = players[activePlayerIndex];
                roundMessage.textContent = `${activePlayer.getName()} is currently on the move`;
            }; 
        };
    };
    return{playRound, resetGame};
})()

const displayController = (function() {
    const gameboard1 = document.querySelector('#game-board')
    const resetbtn = document.querySelector('#restart-btn')
    
    resetbtn.addEventListener('click', () => {
        gameboard.resetBoard();
        gamecontroller.resetGame();
        render();
    });
    for(let i = 0; i < 9; i++){
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = i
        gameboard1.appendChild(cell);
    };
    const render = () => {
        const cells = document.querySelectorAll('.cell')
        const board = gameboard.getBoard()
        cells.forEach((cell, index) => {
            cell.textContent = board[index];
        })
    };
    gameboard1.addEventListener("click", (e) => {
        if (e.target.classList.contains('cell')) {
            const index = e.target.dataset.index;
            gamecontroller.playRound(index)
            render()
        }
    });
    render();
})()