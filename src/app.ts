const catScreen: HTMLDivElement = document.querySelector('#screen') as HTMLDivElement;

/**
 * Catagotchi's state
 * Mood, Energy, Hunger
 * Alive, Status
 */

let catAlive: boolean = true;
let catStatus: string = 'Happy';
let catHunger: number = 0;
let catMood: number = 10;
let catEnergy: number = 10;

/**
 * Feed the Catagotchi
 */
function feed(): void {
  catHunger -= 1;
  if (catHunger < 0) {
    catHunger = 0;
  }

  catMood += 1;
  if (catMood > 10) {
    catMood = 10;
  }
}

/**
 * Play with the Catagotchi
 */
function play(): void {
  catEnergy -= 1;
  if (catEnergy < 0) {
    catEnergy = 0;
  }

  catMood += 1;
  if (catMood > 10) {
    catMood = 10;
  }
}

/**
 * Pet the Catagotchi
 */
function pet(): void {
  catEnergy += 1;
  catMood += 1;
  if (catEnergy > 10) {
    catEnergy = 10;
  }

  if (catMood > 10) {
    catMood = 10;
  }

  catHunger += 1;
  if (catHunger > 10) {
    catHunger = 10;
  }
}

/**
 * Check if the Catagotchi is dead
 */

function catDied(): void {
  if (catHunger >= 10 || catEnergy <= 0) {
    catAlive = false;
  }
}

/**
 * Update the state of Catagotchi according to rules
 */
function updateCat(): void {
  if (!catAlive) {
    return;
  }

  catEnergy -= 1;
  catHunger += 1;
  catMood -= 1;

  if (catEnergy < 2 && catMood < 2 && catHunger > 8 || catMood == 0) {
    catStatus = 'Unhappy';
  } else if (catEnergy < 4 && catMood < 4 && catHunger > 6) {
    catStatus = 'Okay';
  } else {
    catStatus = 'Happy';
  }

  catDied();
}

/**
 * Update the screen of the Catagotchi
 *
 * @returns String with the output for the screen
 */
function getScreen(): string {
  if (!catAlive) {
    return 'You killed <s>Kenny</s> cat!';
  } else {
    return `Status: ${catStatus}<br>
    Hunger: ${catHunger}<br>
    Mood: ${catMood}<br>
    Energy: ${catEnergy}`;
  }
}

/**
 * Update the Catagotchi every 1.5 seconds
 */
function gameTick(): void {
  console.log('Game Tick');
  updateCat();
  catScreen.innerHTML = getScreen();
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
    feed();
    catScreen.innerHTML = getScreen();
  });
}

const btnPlay: HTMLDivElement | null = document.querySelector('#btn-play');
if (btnPlay) {
  btnPlay.addEventListener('click', () => {
    play();
    catScreen.innerHTML = getScreen();
  });
}

const btnPet: HTMLDivElement | null = document.querySelector('#btn-pet');
if (btnPet) {
  btnPet.addEventListener('click', () => {
    pet();
    catScreen.innerHTML = getScreen();
  });
}
