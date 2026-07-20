console.log("Hello World!")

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

console.log(getComputerChoice())

// Step 2

// ask user for a choice in a prompt
// store that value in a variable
// turn these two into a function, so that it can be used whenever needed

function getHumanChoice() {
  const HumanChoice =  prompt("Enter your choice!");
  //console.log(HumanChoice);
} 

// Step 4

// declare two variables and initialize them with 0
// one variable is humanScore
// another one is computerScore

let humanScore = 0;
let computerScore = 0;