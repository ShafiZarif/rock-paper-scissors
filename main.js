//console.log("Hello World!")

// Step 1

// create a function
function getComputerChoice() {
  
  // Generate a random number between 0 and 2
  let randomNumber = Math.floor(Math.random() * 3);

  // If it's 0, set the choice to "rock"
  if (randomNumber === 0) {
    return "rock";
  }
  // If it's 1, set the choice to  "paper"
  else if (randomNumber === 1) {
    return "paper";
  }
  // IF it's 2, set the choice to  "scissors"
  else {
    return "scissors";
  }
} // Return the computer's choice

//console.log(getComputerChoice())

// Step 2

// ask user for a choice in a prompt
// store that value in a variable
// turn these two into a function, so that it can be used whenever needed

function getHumanChoice() {
  const HumanChoice =  prompt("Enter your choice!");
  return HumanChoice;
} 


function playGame() {
  // Step 4

  // declare two variables and initialize them with 0
  // one variable is humanScore
  // another one is computerScore

  let humanScore = 0;
  let computerScore = 0;
  
  // Step 5

  // create a function named playRound
  // define two parameters for it: humanChoice, computerChoice
  // make humanChoice parameter case-insensitive
  // show the result on the console
  // increment the humanScore or computerScore variable based on the round winner.

  function playRound(humanChoice, computerChoice) {
    // your code here!
    humanChoice = humanChoice.toLowerCase(); 
    // this will make the humanChoice case-insensitive

    // conditionals for the game or u could say scoring rules?
    if (humanChoice === "rock" && computerChoice === "paper") {
      console.log("You lose! Paper beats Rock");
      computerScore++;
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
      console.log("You lose! Scissors beats Paper");
      computerScore++;
    } else if (humanChoice === "scissors" && computerChoice === "rock"){
      console.log("You lose! Rock beats Scissors");
      computerScore++;
    } else if (humanChoice === computerChoice) {
      console.log("It's a tie, hehehe");
    } else {
      console.log("You win! You have beaten the computer");
      humanScore++;
    }

  }
  
  // play the game for 5 rounds
  
  console.log("round 1");
  let humanSelection = getHumanChoice();
  let computerSelection = getComputerChoice();
  playRound(humanSelection, computerSelection);
  
  console.log("round 2");
  humanSelection = getHumanChoice();
  computerSelection = getComputerChoice();
  playRound(humanSelection, computerSelection);
  
  console.log("round 3");
  humanSelection = getHumanChoice();
  computerSelection = getComputerChoice();
  playRound(humanSelection, computerSelection);

  console.log("round 4");
  humanSelection = getHumanChoice();
  computerSelection = getComputerChoice();
  playRound(humanSelection, computerSelection);

  console.log("round 5");
  humanSelection = getHumanChoice();
  computerSelection = getComputerChoice();
  playRound(humanSelection, computerSelection);

  // compare humanScore and computerScore
  console.log("THE RESULT 😈");
  if (humanScore === computerScore) { 
    console.log("It's a tie!");
  } else if (humanScore > computerScore) {
    console.log("Whoa! You won, yayyy!😛🥳");
  } else {
    console.log("Ugh, noooo! You've lost the round!!😔");
  }
}

playGame();
