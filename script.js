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

function getHumanChoice() {
   return prompt('Choose anyone option of these three: "Rock", "Paper", "Scissor".').toUpperCase();
}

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
        alert(`You lost! ${computerChoice} beats ${humanChoice}. Play next round.`);
        computerScore += 1;
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }
    return (humanScore > computerScore) ? alert(`You are the WINNER! You won ${humanScore} rounds.`) : alert(`You lost! You lost ${computerScore} rounds. Good luck next time.`);
}

playGame();