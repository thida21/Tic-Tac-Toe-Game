const X_ClASS ='x';
const O_ClASS ='o';
const WINNING_COMBINATION =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const cellElements= document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const winningMessageElement =document.getElementById('winningMessage');
const winningMessageTextElement= document.getElementById('winningMessageText');
const restartButton =document.getElementById('restartButton');
let oTurn;

startGame();

restartButton.addEventListener('click',startGame);

function startGame(){
    oTurn = false;
    cellElements.forEach(cell => {
        cell.classList.remove(X_ClASS);
        cell.classList.remove(O_ClASS);
        cell.removeEventListener('click', handleClick);
        cell.addEventListener('click', handleClick, {once: true});
    });
    winningMessageElement.classList.remove('show');
}
function handleClick(e){
    const cell=e.target;
    const currentClass= oTurn ? O_ClASS : X_ClASS;
    placeMask(cell, currentClass);
    if(checkwin(currentClass)){
        endGame(false);
    }else if(isDraw()){
        endGame(ture);
    }else{
        swapTurns();
    }
}

function placeMask(cell, currentClass){
    cell.classList.add(currentClass);
}

function swapTurns(){
    oTurn = !oTurn;
}

function checkwin(currentClass){
    return WINNING_COMBINATION.some(combination =>{
        return combination.every(index => {
            return cellElements[index].classList.contains(currentClass);
        });
    });
}

function isDraw(){
    return[...cellElements].every(cell => {
        return cell.classList.contains(X_ClASS) ||
        cell.classList.contains(O_ClASS);
    });
}

function endGame(draw){
    if(draw) {
        winningMessageTextElement.innerText ='Draw!';
    }else{
        winningMessageTextElement.innerText = ` ${oTurn ? "O's" : "X's"} Wins!`;
    }
    winningMessageElement.classList.add('show');
}
