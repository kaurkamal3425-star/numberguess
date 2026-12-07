// NUMBER GUESSING GAME
const minNum = 1;
const maxNum = 100;

const answer = Math.floor(Math.random() * (maxNum - minNum + 1) + minNum);

const guessInput = document.querySelector("#guess");
const checkBtn = document.querySelector("#checkBtn");
const result = document.querySelector("#result");
const attempt = document.querySelector("#attempt");

let attempts = 0;

checkBtn.onclick = function(){

    let guess = Number(guessInput.value);

    if(isNaN(guess) || guess === 0){
        result.textContent = "Please enter a valid number.";
    }

    else if(guess < minNum || guess > maxNum){
        result.textContent = `Enter a number between ${minNum} and ${maxNum}.`;
    }

    else{

        attempts++;

        if(guess < answer){
            result.textContent = "TOO LOW! TRY AGAIN!";
        }

        else if(guess > answer){
            result.textContent = "TOO HIGH! TRY AGAIN!";
        }

        else{
            result.textContent = `🎉 CORRECT! The answer was ${answer}.`;
            attempt.textContent = `You guessed it in ${attempts} attempts.`;
            checkBtn.disabled = true;
            guessInput.disabled = true;
        }

    }

}




/* BRO CODE */
// let attempts = 0;
// let guess;
// let running = true; /*boolean variable*/

// while(running) {

//         guess = window.prompt(`Guess a number between ${minNum} - ${maxNum}`);
//         guess = Number(guess);

//         if(isNaN(guess)) {
//             window.alert("Please enter a valid number");
//         }
//         else if(guess < minNum || guess > maxNum) {
//             window.alert("Please enter a valid number");
//         }
//         else {
//             attempts++;
//             if(guess < answer) {
//                 window.alert("TOO LOW! TRY AGAIN!");
//             }
//             else if (guess > answer) {
//                 window.alert("TOO HIGH! TRY AGAIN!");
//             }
//             else {
//                 window.alert(`CORRECT! The answer was ${answer}. It took you ${attempts} attempts`);
//                 result.textContent = `CORRECT! The answer was ${answer}. It took you ${attempts} attempts`;
//                 running = false;
//             }
//         }
// }

// // console.log("DONE")