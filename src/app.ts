import Catagotchi from './Catagotchi.js';
const cat : Catagotchi = new Catagotchi();
const catScreen: HTMLDivElement = document.querySelector('#screen') as HTMLDivElement;

/**
 * Update the Catagotchi every 1.5 seconds
 */
function gameTick(): void {
  console.log('Game Tick');
  cat.updateCat();
  catScreen.innerHTML = cat.getScreen();
}


window.addEventListener('load', () => {
  gameTick();
  setInterval(gameTick, 1500);
});


/**
 * Event listeners for three buttons.
 * After performing the action, the cat's screen is updated.
 */
const btnFeed: HTMLDivElement | null = document.querySelector('#btn-feed');
if (btnFeed) {
  btnFeed.addEventListener('click', () => {
    cat.feed();
    catScreen.innerHTML = cat.getScreen();
  });
}

const btnPlay: HTMLDivElement | null = document.querySelector('#btn-play');
if (btnPlay) {
  btnPlay.addEventListener('click', () => {
    cat.play();
    catScreen.innerHTML = cat.getScreen();
  });
}

const btnPet: HTMLDivElement | null = document.querySelector('#btn-pet');
if (btnPet) {
  btnPet.addEventListener('click', () => {
    cat.pet();
    catScreen.innerHTML = cat.getScreen();
  });
}
