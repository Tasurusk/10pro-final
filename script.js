const timerView = document.getElementById("timer-view");

const startButton = document.getElementById("statrt");
const stopButton = document.getElementById("stop");
const recordButton = document.getElementById("record");

let timerId = 0;
let presentTime = 0;

startButton.addEventListener('click', ()=>{  
    timerId = setInterval(()=>{
        presentTime += 1000;
        timerView.textContent = presentTime;
    }, 1000);
});

stopButton.addEventListener('click', ()=>{
    clearInterval(timerId);
});

