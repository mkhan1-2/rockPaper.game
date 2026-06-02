function getComputerChoice() {
    let select = Number(Math.floor(Math.random() * 10));

    if (select <= 3) {
        return 'ROCK';
    } else if (select >= 4 && select < 7) {
        return 'PAPER';
    } else if (select >= 7) {
        return 'SCISSOR'
    }
}

let getHumanChoice;

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        alert(`It's a draw! Play next round.`)
    } else if (humanChoice === 'ROCK' && computerChoice === 'SCISSOR') {
        alert(`You won! Rock beats Scissor. Play next round.`);
        humanScore += 1;
    } else if (humanChoice === 'PAPER' && computerChoice === 'ROCK') {
        alert(`You won! Paper beats Rock. Play next round.`)
        humanScore += 1;
    } else if (humanChoice === 'SCISSOR' && computerChoice === 'PAPER') {
        alert(`You won! Scissor beats Paper. Play next round.`)
        humanScore += 1;
    } else {
        alert(`You lost! Play next round.`);
        computerScore += 1;
    }
}

let buttons = document.querySelectorAll('button');

buttons.forEach((button) =>
button.addEventListener('click', () => {
    getHumanChoice = button.id;
    playRound(getHumanChoice, getComputerChoice())}
))
