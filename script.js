const wordText = document.querySelector(".word"),
hintText = document.querySelector(".hint span"),
timeText = document.querySelector(".time b"),
inputField = document.querySelector("input"),
refreshBtn = document.querySelector(".refresh-word"),
checkBtn = document.querySelector(".check-word");

let correctWord,timer;
const initTimer = maxTime => {
    clearInterval(timer);
    timer = setInterval(() => {
        if(maxTime > 0) {
            maxTime--;
            timeText.innerText = maxTime < 10 ? `0${maxTime}` : maxTime;
            return;
        }
        clearInterval(timer);
        alert(`Time out! ${correctWord.toUpperCase()} was the correct word`)
        initGame()
    },1000);
}
const initGame = () => {
    initTimer(30);
    let randomObj = words[Math.floor(Math.random()*words.length)];
    let wordsArray = randomObj.word.split("");
    for(let i = wordsArray.length-1;i>0;i--){
       let j = Math.floor(Math.random()*(i+1));
       [wordsArray[i],wordsArray[j]] = 
       [wordsArray[j],wordsArray[i]]
    }
    wordText.innerText = wordsArray.join("");
    hintText.innerText = randomObj.hint;
    correctWord = randomObj.word.toLowerCase();
    inputField.value = "";
    inputField.setAttribute("maxlength",correctWord.length);
    console.log(randomObj)
}
initGame()
const checkWord = () => {
    let userWord = inputField.value.toLocaleLowerCase();
    if(!userWord) return alert("Please enter a word")
    if(userWord !== correctWord) return alert(`Oops! ${userWord} is not correct`)
    alert(`Good! ${correctWord.toUpperCase()} is correct`)
    initGame();
}
refreshBtn.addEventListener("click",initGame)
checkBtn.addEventListener("click",checkWord)