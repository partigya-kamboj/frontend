alert("Welcome to our game");
let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const msg = document.querySelector("#msg");

// const playGame = (userChoice) =>{
//     console.log("user Choice =", userChoice);
const genCompChoice = () =>{
    const options = ["rock","paper", "scissors"];
 const randIdx = Math.floor(Math.random()*3);
 return options[randIdx];
};
const drawGame = ()=>{
    console.log("game was draw");
     msg.innerText = "Game was Draw. Play again!";
};
const shoWinner = (userWin, choiceId, compChoice) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        // console.log("you win");
        msg.innerText =`you win! Your ${choiceId} beats  your ${compChoice}`;
         msg.style.backgroundColor="green" ;
    }
    else{
         compScore++;
        compScorePara.innerText = compScore;
        
 msg.innerText =`you lose!  ${compChoice} beats  Your ${choiceId}`;
    
 msg.style.backgroundColor="red" ;
    }
};
const playGame = (choiceId) =>{
    
const compChoice = genCompChoice();
console.log("comp choice = ",compChoice);
if(choiceId===compChoice){
drawGame();
}
else{
    let userWin = true;
    if(choiceId==="rock"){
        userWin = compChoice === "paper" ? false : true;
    }
    else if(choiceId==="paper"){
        userWin = compChoice==="scissors"?false:true;
    }else{
        userWin = compChoice ==="rock"?false:true;
    }
    shoWinner(userWin, choiceId, compChoice);
}
};
choices.forEach((choice)=> {
    // console.log(choice);
    const choiceId = choice.getAttribute("id");
    choice.addEventListener("click",() => {
console.log("choice was clicked",choiceId);
playGame(choiceId);
    });
});