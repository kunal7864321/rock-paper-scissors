let userScore = 0;
let computerScore = 0;

const choices = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

function getComputerChoice() {
    const options = ['rock', 'paper', 'scissors'];
    return options[Math.floor(Math.random() * 3)];
}

function determineWinner(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return 'tie';
    }

    if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'win';
    }

    return 'lose';
}

function playGame(userChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(userChoice, computerChoice);

    // Update display
    document.getElementById('userChoice').textContent = choices[userChoice];
    document.getElementById('computerChoice').textContent = choices[computerChoice];

    // Update result message
    const resultElement = document.getElementById('result');
    resultElement.classList.remove('win', 'lose', 'tie');

    if (result === 'win') {
        resultElement.textContent = '🎉 You Win!';
        resultElement.classList.add('win');
        userScore++;
    } else if (result === 'lose') {
        resultElement.textContent = '😢 You Lose!';
        resultElement.classList.add('lose');
        computerScore++;
    } else {
        resultElement.textContent = '🤝 It\'s a Tie!';
        resultElement.classList.add('tie');
    }

    // Update scores
    document.getElementById('userScore').textContent = userScore;
    document.getElementById('computerScore').textContent = computerScore;
}

function resetGame() {
    userScore = 0;
    computerScore = 0;
    document.getElementById('userScore').textContent = '0';
    document.getElementById('computerScore').textContent = '0';
    document.getElementById('userChoice').textContent = '❓';
    document.getElementById('computerChoice').textContent = '❓';
    document.getElementById('result').textContent = '';
    document.getElementById('result').classList.remove('win', 'lose', 'tie');
}
