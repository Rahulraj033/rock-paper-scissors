let userScore = 0;
let compScore = 0;

const choose = document.querySelectorAll(".choose");
const msg = document.querySelector("#winn");
const userScorepara = document.querySelector("#user-score")
const compScorepara = document.querySelector("#comp-score")


const drawGame = () => {
    msg.innerText = "Game was draw "
    msg.style.backgroundColor = "grey"

}

const showwinner = (userwin, userchoice, compchoice) => {
    if(userwin) {
        userScore++;
        userScorepara.innerText = userScore;
        msg.innerText = `you won! ${userchoice} beats ${compchoice}`
        msg.style.backgroundColor = "green";
        
    } else {
        compScore++;
        compScorepara.innerText = compScore;
        msg.innerText = `You lost noob! hahhaha! ${compchoice} beats ${userchoice}`
        msg.style.backgroundColor = "red"

    }
}
const getcompchoice = () => {
    const options = ["rock", "paper", "scissors"]
    const randidx = (Math.floor(Math.random() * 3 ))
    return options[randidx]
}

const playGame = (userchoice)=> {
    const compchoice = getcompchoice()
    

    if(userchoice == compchoice)  {
        drawGame();
    } else {
        let userwin = true;
        if(userchoice === "rock") {
            //scissores, paper
         userwin =  compchoice === "paper" ? false : true;
        } else if (userchoice  === "paper") {
            //scissors, rock
           userwin =  compchoice === "scissors" ? false:true;
        } else  {
            //rock paper      if (userchoice  === "scissors")
            userwin = compchoice === "rock" ? false: true;
        }
        showwinner(userwin, userchoice, compchoice);
       
    }
}

choose.forEach((choose) => {
    choose.addEventListener("click" , () => {
        const userchoice = choose.getAttribute("id");
      playGame(userchoice);
    })
}) 