const computerText = document.getElementById('computerId');
const playerText = document.getElementById('playerId');
const resultText = document.getElementById('resultId');

let playersChoise = '';
let compChoise = ''; 
let playersChoiseMade = false;
let result = '';

//if the number is <1/3 => rock
//if the number >1/3 and <2/3 => paper
//if the number >2/3 and <3/3 => scissors
function computersChoise(){
    if(playersChoiseMade){
        const randomNum = Math.random();        //chooses a number from 0 to 1

        //1. Δημιουργουμε το στοιχειο <img> 
        const newImg = document.createElement('img');   

        if(randomNum >= 0 && randomNum <= 1/3){
            compChoise = 'rock';
            newImg.src = 'img/rock computer.png';
        }
        else if(randomNum > 1/3 && randomNum <= 2/3){ 
            compChoise = 'paper';
            newImg.src = 'img/paper computer.png';
        }
        else if(randomNum > 2/3 && randomNum <= 3/3){ 
            compChoise = 'scissors';
            newImg.src = 'img/scissors computer.png';   
        }

        //2. Βρίσκουμε την "υποδοχή" (container)
        const container = document.getElementById('computerImageContainer');
        newImg.classList.add('computer-choise-img');

        //3. ΚΑΘΑΡΙΣΜΟΣ: Σβήνουμε την παλιά εικόνα πριν βάλουμε την καινούργια
        container.innerHTML = '';
        //4.appendChild() τοποθετουμε την εικονα μεσα στο div
        container.appendChild(newImg);

        computerText.textContent = `Computer chose : ${compChoise}`;
        playersChoiseMade = false;
        finalResult();
    }
}

function rockChosen(){
    playersChoise = 'rock';
    playerText.textContent = `You chose : ${playersChoise}`;
    playersChoiseMade = true;
    computersChoise();
}
function paperChosen(){
    playersChoise = 'paper';
    playerText.textContent = `You chose : ${playersChoise}`;
    playersChoiseMade = true;
    computersChoise();
}
function scissorsChosen(){
    playersChoise = 'scissors';
    playerText.textContent = `You chose : ${playersChoise}`;
    playersChoiseMade = true;
    computersChoise();
}

function finalResult(){
    if(playersChoise == 'rock'){
        if(compChoise == 'scissors') result = 'You win!';
        if(compChoise == 'paper') result = 'Computer wins!';
        if(compChoise == 'rock') result = 'Draw!';
    }else if(playersChoise == 'paper'){
        if(compChoise == 'rock') result = 'You win!';
        if(compChoise == 'scissors') result = 'Computer wins!';
        if(compChoise == 'paper') result = 'Draw!';
    }else if(playersChoise == 'scissors'){
        if(compChoise == 'paper') result = 'You win!';
        if(compChoise == 'rock') result = 'Computer wins!';
        if(compChoise == 'scissors') result = 'Draw!';
    }

    resultText.textContent = `${result}`;
    console.log(result);
    playersChoise = '';
    playersChoiseMade = false;
    result = '';
}
