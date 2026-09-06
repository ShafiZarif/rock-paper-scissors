function getComputerChoice() {
  const choice = ['rock', 'paper', 'scissors'];
  let randomNumber = Math.floor(Math.random() * choice.length);
  return choice[randomNumber];
}

// buttons for user
const rockBtn = document.querySelector('#rock');
const paperBtn = document.querySelector('#paper');
const scissorsBtn = document.querySelector('#scissors');

// global score counter
let humanScore = 0;
let computerScore = 0;

// result div from HTML
const resultDiv = document.querySelector('#resultholder');

function playRound(playerSelection) {
  // if anyone has reached 5 points, stop the game
  if (humanScore === 5 || computerScore === 5) {
    return;
  }

  let computerChoice = getComputerChoice();

  let roundResult = '';

  // comparing the result to find winner
  if (playerSelection === computerChoice) {
    roundResult = "It's a tie! lol";
  } else if (
    (playerSelection === 'rock' && computerChoice === 'scissors') ||
    (playerSelection === 'paper' && computerChoice === 'rock') ||
    (playerSelection === 'scissors' && computerChoice === 'paper')
  ) {
    humanScore += 1;
    roundResult = 'You win! You have beaten the computer';
  } else {
    computerScore += 1;
    roundResult = "Ugh, noooo! You've lost the round!!😔";
  }

  // display the running score
  resultDiv.textContent =
    roundResult +
    '( You: ' +
    humanScore +
    ' | Computer: ' +
    computerScore +
    ')';

  // announce winner if someone reaches 5 points
  if (humanScore === 5) {
    resultDiv.textContent =
      resultDiv.textContent + ' 🎉 GAME OVER: You won the game!';
  } else if (computerScore === 5) {
    resultDiv.textContent =
      resultDiv.textContent + ' 💻 GAME OVER: Computer won the game!';
  }
}

// add event listener to the buttons
rockBtn.addEventListener('click', () => {
  playRound('rock');
});

paperBtn.addEventListener('click', () => {
  playRound('paper');
});

scissorsBtn.addEventListener('click', () => {
  playRound('scissors');
});
