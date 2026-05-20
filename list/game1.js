let userscore =0;
let computerscore=0;
const msg = document.querySelector("#msg");
const choices = document.querySelectorAll(".choice");
const userscorepara = document.querySelector("#user-score");
const computerscorepara = document.querySelector("#computer-score");


    
    const gencomputerchoice=() => {
        const options = ["rock","paper","scissors"];
       const randidx = Math.floor(Math.random()*3);
       return options[randidx];
    };
    const drawgame =()=>{
        
        msg.innerText = "its a draw!";
                    msg.style.backgroundColor = "#081b31";
    }
    const showwinner = (userwin,userchoice,computerchoice )=>{
        if(userwin){
            userscore++;
            userscorepara.innerText= userscore;
            msg.innerText = "You win!";
            msg.style.backgroundColor = "green";
        }else{
            computerscore++;
            computerscorepara.innerText = computerscore;
            msg.innerText = "You lose!";
            msg.style.backgroundColor = "red";
        }
    };
    const playgame= (userchoice)=>{
    console.log("user choice =",userchoice);
    const computerchoice = gencomputerchoice();
    console.log("computer choice =",computerchoice);
    if(userchoice === computerchoice){
        drawgame();
    }else {
        let userwin = true;
        if(userchoice === "rock"){
         userwin = computerchoice === "paper" ? false:true;

        }else if(userchoice === "paper"){
            userwin= computerchoice === "scissors"? false: true;
        }else{
            userwin = computerchoice === "rock"? false: true;
        }
        showwinner(userwin, userchoice, computerchoice);
    }
    
        
    };

    

choices.forEach((choice)=>{

    choice.addEventListener("click",()=>{
      const userchoice=  choice.getAttribute("id");
       
       playgame(userchoice);
    });
});