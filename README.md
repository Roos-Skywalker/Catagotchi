# Assignment: Catagotchi

> Hi! You just spawned a new *Catagotchi*. Feed it or it will die. If you leave it, it will die. If it doesn't get enough sleep, it will die. Play with it or it will get bored and wreck your browser or format you hard drive. If you feed it too much it will get sick and ruin your computer. Have fun.

The **[Tamagotchi](https://en.wikipedia.org/wiki/Tamagotchi)** was all the rage in the late 1990s. Every child (and many adults) had have one of these virtual pets (remember fidget spinners?). Originally designed in Japan, the Tamagotchi craze quickly swept around the world. You had to feed it, play with it, and in return you could watch it grow until the battery died. Of course there were various knock-off Tamagotchis too. And that is what we will design today.

Since cats can be just as attention seeking and high maintenance as Tamagotchis, we will be designing a Catagotchi.

## Pragmatical Cats

You must build a procedural implementation of the Catagotchi.

In `src/app.ts` you will find a couple of functions already built. The most important function is the `gameTick()` function that will be called every 1.5 seconds.

1. Define the state variables.
2. Implement the defined functions.
3. Test test test.

### Demo

Look at a [demo](https://hz-hbo-ict.github.io/ts-catagotchi/) of what you will be creating.

### Metaphorical Cats

To get started, run the following commands.

1. `npm install`
2. `npm run build`

## Statistical Cats

Catagotchi lives in your browser. As long as the page is open (and it has not died, yet) it will continue to do its thing. Catagotchi has three major attributes, namely: energy, hunger, and mood. Each of these exist on a scale of 10. 

![catagotchi-scales.png](docs/catagotchi-scales.png)

Every game tick, Catagotchi's state will change. For example:

- If you **Play** with it, its `mood` will go up, but `energy` will go down.
- If you **Pet** it, it will fall asleep and its `energy` and `mood` will go up, but `hunger` will also go up.
- If you **Feed** it, its `hunger` will go down and its `mood` will go up.
- If you do nothing, its `energy` will go down, its `hunger` will go up, and its `mood` will go down.
  - The amounts by which it goes down can be random or fixed.

Feel free to change and experiment as you want.

### Dramatical Cats 
Based on the Catagotchi's state, it will have a status.

Your Catagotchi will be **Okay** if 
 - **Energy** is less than 4
 - **Mood** is less than 4
 - **Hunger** is more than 6

You Catagotchi will be **Unhappy** if
 - **Energy** is less than 2
 - **Mood** is less than 2
 - **Hunger** is more than 8

Otherwise your Catagotchi is **Happy**.

If your Catagotchi's hunger reaches **10** or its energy reaches **0**, your Catagotchi will die. If the mood reaches 0, it will just be extremely unhappy.

### Practical Cats

You need to implement the following properties and methods:

- `catAlive`, `catStatus`, `catMood`, `catEnergy`, `catHunger` are all variables that store the state of different attributes of the Catagotchi.
- `feed()`, `play()`, and `sleep()`. These functions affect the Catagotchi's energy, hunger, and mood. You can decide by how much.
- `catDied()` If you Catagotchi's hunger reaches 10, or its energy reaches 0, your Catagotchi will die. This function will then need to be called.
- `updateCat()` Catagotchi getting tired? Catagotchi getting hungry? Update the relevant attributes. Also update if the cat died.
- `getScreen()` Update the relevant display elements on the page.

## Classical Cats
### Day 2
You you are going to encapsulate the state in **a single class**, it must look as follows:

![](docs/day2/catagotchi-single.svg)

### Day 3
You you are going to encapsulate the state in **seperate classes**, it must look as follows:

![](docs/day3/catagotchi-composition.svg)


#### Sequence Diagrams
Here are some sequence diagrams to help you understand the interactions between the different classes.

##### Creation
The creation of the different classes.
![](docs/day3/sd-creation.svg)

##### Game Tick
The game tick interaction between the different classes.
![](docs/day3/sd-tick.svg)

##### Interaction
The feed interaction. Can also then be used for play and sleep.
![](docs/day3/sd-feed.svg)

## Fanatical Cats

Done already? Here are some ideas to improve your Catagotchi
- More interactions with your cat that might manipulate a more complex internal state.
- Make it more fun to play with the cat, instead of pushing a button.
- Improve visual representation of the cat and its state (for example, using images).