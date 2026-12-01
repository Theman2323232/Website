submitButton = document.getElementById('submit_btn');
userQuery = document.getElementById('user-section');
reScrambleButton = document.getElementById('rescramble_btn');
time = document.getElementById('displayTime');
hintButton = document.getElementById('hint_btn');
scoreDisplay = document.getElementById('score'); 
scoreCard = document.getElementById('scoreCard')
finalTime = document.getElementById('finalTime')
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let hint = 0;
let difficulty = 'easy';
let data = [];
let shuffledWordString = '';
let firstWord = '';
let score = 0;
let timer = null;
let startTime = 0;
let elapsedTime = 0;

async function fetchData() {
    console.log("Attemping Data Fetch")
    const response = await fetch('/Games/Scrambler/Storage/words.json');
    data = await response.json(); 
    console.log("Fetched Data")

}


async function wordScrambler(randomWord)
{
    for (let i =0; i <5; i++)
        if (i == 0){
            shuffledWord = randomWord.split('')
            shuffledWord.sort(() => 0.5 - Math.random());
            shuffledWordString = shuffledWord.join('');
        }
        else{
            shuffledWord = shuffledWordString.split('')
            shuffledWord.sort(() => 0.5 - Math.random());
            shuffledWordString = shuffledWord.join('');
        }
    return shuffledWordString;
}



async function compareAndScore(inputWord, wordToCheck) {
    if (inputWord.toLowerCase() === wordToCheck.toLowerCase()) {
        score++;
        scoreDisplay.textContent = score; 

        textInput = document.getElementById('word-input');
        textInput.value = '';
        backgroundColorChange('green');


        if (score == 6) {
            stopWatch();
            let totalSeconds = Math.floor(elapsedTime / 1000) + (hint * 10);
            let hours = Math.floor(totalSeconds / 3600);
            let minutes = Math.floor((totalSeconds % 3600) / 60);
            let seconds = totalSeconds % 60;

            let h = hours.toString().padStart(2, '0');
            let m = minutes.toString().padStart(2, '0');
            let s = seconds.toString().padStart(2, '0');

            finalTime.textContent = `${h}:${m}:${s}`;
            scoreCard.classList.remove('hidden');
            return;
            

            
        }
        await makeWord();
      
        }
    
    else{
        backgroundColorChange('darkred');
    }
}

async function backgroundColorChange(color) {
    if (textInput = document.getElementById('word-input').value === ''){
        return;
    }
    else{
        userQuery.style.backgroundColor = color;
        await wait(100);
        userQuery.style.backgroundColor = "blanchedalmond";
    }
}


reScrambleButton.addEventListener('click', async function() {
    await wordScrambler(untouchedWord);
    document.getElementById('scrambled-word').textContent = shuffledWordString;
});

hintButton.addEventListener('click', function() {
    alert('The ' + (hint+1) + ' letter of the word is: ' + untouchedWord.charAt(hint).toUpperCase());
    hint++;
});


async function makeWord()
{
    console.log("Attemping to make the word")
    const randomWord = data[Math.floor(Math.random() * data.length)];
    untouchedWord = randomWord;
    await wordScrambler(randomWord);
    document.getElementById('scrambled-word').textContent = shuffledWordString
    console.log("Word Made")
}

async function submit_Handle() {
    inputWord = document.getElementById('word-input');
    inputWord = inputWord.value.trim();

    await compareAndScore(inputWord, untouchedWord);
    
};


function startWatch() {
    console.log("Started watch")
            
            if (!timer) {
                startTime = Date.now() - elapsedTime;
                timer = setInterval(updateDisplay, 10);
            }
        }

function stopWatch() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
}


function updateDisplay() {
            elapsedTime = Date.now() - startTime;
            
            // Calculate hours, minutes, and seconds from total milliseconds
            let totalSeconds = Math.floor(elapsedTime / 1000);
            let hours = Math.floor(totalSeconds / 3600);
            let minutes = Math.floor((totalSeconds % 3600) / 60);
            let seconds = totalSeconds % 60;

            // Format numbers to ensure two digits (e.g., 05 instead of 5)
            let h = hours.toString().padStart(2, '0');
            let m = minutes.toString().padStart(2, '0');
            let s = seconds.toString().padStart(2, '0');

            document.getElementById("displayTime").textContent = `${h}:${m}:${s} + ` + (hint*10) + 's';
}

document.addEventListener('DOMContentLoaded', async () => {
    scoreDisplay.textContent = score; 
    await fetchData();   // 1. Wait for data to load completely
    await makeWord();    // 2. Generate the first scrambled word
    startWatch();        // 3. Start the timer loop
});

