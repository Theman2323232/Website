button = document.getElementById('str_btn');
difficultyButton = document.getElementById('difficulty_btn');
settingsbtn = document.getElementById('Settings')
settingsPage = document.getElementById('settingsPage')


button.addEventListener('click' , async function() {
    window.location.href = '/Games/Scrambler/Game/game.html';
});



settingsbtn.addEventListener('click', async function() {
    if (settingsPage.classList.contains("hidden"))
    {
        settingsPage.classList.remove('hidden')
    }
    else{
        settingsPage.classList.add('hidden')
    }
});


document.addEventListener('DOMContentLoaded', fetchData);
