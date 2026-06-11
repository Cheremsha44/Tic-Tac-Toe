const Player = (name, marker) => {
    const getName = () => name;
    const getMarker = () => marker;
    return{getName,getMarker}
} 

const gameboard = (function(){
    const board = ['','','','','','','','',''];
    const getBoard = () => [...board];
    const placeMarker = (index, marker) => board[index] === '' ? (board[index] = marker, true) : false
    return{getBoard, placeMarker}
})()

const player1 = Player('cheremsha', 'X');
const player2 = Player('odin', 'O');

gameboard.placeMarker(0, 'x')

console.log(gameboard.getBoard())

gameboard.placeMarker(0, 'y')

console.log(gameboard.getBoard())

console.log(player2.getName())