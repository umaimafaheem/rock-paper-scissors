let userScore = 0;
let computerScore = 0;

function play(userChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";

    if (userChoice === computerChoice) {
        result = "It's a Tie 😐";
    } 
    else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = "You Win 🎉";
        userScore++;
    } 
    else {
        result = "Computer Wins 🤖";
        computerScore++;
    }

    document.getElementById("resultText").textContent =
        `You chose ${userChoice}, Computer chose ${computerChoice}. ${result}`;

    document.getElementById("userScore").textContent = userScore;
    document.getElementById("computerScore").textContent = computerScore;
}

function resetGame() {
    userScore = 0;
    computerScore = 0;
    document.getElementById("userScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;
    document.getElementById("resultText").textContent = "Make your move!";
}
