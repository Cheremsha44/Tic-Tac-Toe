const Player = (name, marker) => {
    const getName = () => name;
    const getMarker = () => marker;
    return{getName,getMarker}
}

const player1 = Player('cheremsha', 'X');
const player2 = Player('odin', 'O');

const gameboard = (function(){
    const board = ['','','','','','','','',''];
    const getBoard = () => [...board];
    const placeMarker = (index, marker) => board[index] === '' ? (board[index] = marker, true) : false
    return{getBoard, placeMarker}
})()

const gamecontroller = (function(){
    const players = [player1, player2]
    let activePlayerIndex = 0;
    let activePlayer = players[activePlayerIndex]
    let isGameOver = false
    const win = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]

    const checkWin = () => {
        const board = gameboard.getBoard()
        for(let i = 0; i < win.length; i++){
            if ((board[ win[i][0] ] === board[ win[i][1] ]) && (board[ win[i][1] ] === board[ win[i][2] ]) && (board[ win[i][0] ] !== '') && (board[ win[i][1] ] !== '') && (board[ win[i][2] ] !== '')){
                isGameOver = true
                console.log(activePlayer.getName() + " viigral")
            }
        }
    }
    const playRound = (index) => {
        if(isGameOver) return console.log("123")
        if(gameboard.placeMarker(index, activePlayer.getMarker())){
            checkWin()
            activePlayerIndex = activePlayerIndex === 0 ? 1 : 0;
            activePlayer = players[activePlayerIndex]; 
        } 
    }

    return{playRound}
})()

gamecontroller.playRound(0)
gamecontroller.playRound(4)
gamecontroller.playRound(1)
gamecontroller.playRound(6)
gamecontroller.playRound(2)
gamecontroller.playRound(7)


console.log(gameboard.getBoard());