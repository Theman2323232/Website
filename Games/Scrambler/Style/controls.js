navBtn = document.getElementById('navBtn');
navBackground = document.getElementById('navBackground');
homeBtb = document.getElementById("homeBtn")

let gamePaused = false

navBtn.addEventListener('click', async function() {
    if (gamePaused)
    {
        navBackground.classList.add('hidden')
        gamePaused = false

    }
    else{
        gamePaused = true
        navBackground.classList.remove('hidden')
    }
    
    
});

homeBtn.addEventListener('click', async function(){
    window.location.href = '/Games/Scrambler/FrontPage/index.html';

});

