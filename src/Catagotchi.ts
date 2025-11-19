import Cattribute from './Cattribute.js';

export default class Catagotchi {
  private catAlive : boolean;

  private catStatus : string;

  private catHunger : Cattribute;

  private catMood : Cattribute;

  private catEnergy : Cattribute;

  public constructor() {
    this.catAlive = true;
    this.catStatus = 'Happy';
    this.catHunger = new Cattribute(0);
    this.catMood = new Cattribute(10);
    this.catEnergy = new Cattribute(10);
  }

  /**
   * Cool
   */
  public feed(): void {
    this.catHunger -= 1;
    if (this.catHunger < 0) {
      this.catHunger = 0;
    }

    this.catMood += 1;
    if (this.catMood > 10) {
      this.catMood = 10;
    }
  }

  /**
   * Cool
   */
  public play(): void {
    this.catEnergy -= 1;
    if (this.catEnergy < 0) {
      this.catEnergy = 0;
    }

    this.catMood += 1;
    if (this.catMood > 10) {
      this.catMood = 10;
    }
  }

  /**
   * Cool
   */
  public pet(): void {
    this.catEnergy += 1;
    this.catMood += 1;
    if (this.catEnergy > 10) {
      this.catEnergy = 10;
    }

    if (this.catMood > 10) {
      this.catMood = 10;
    }

    this.catHunger += 1;
    if (this.catHunger > 10) {
      this.catHunger = 10;
    }
  }

  /**
   * Cool
   */
  private catDied(): void {
    if (this.catHunger >= 10 || this.catEnergy <= 0) {
      this.catAlive = false;
    }
  }

  public getScreen(): string {
    if (!this.catAlive) {
      return 'You killed <s>Kenny</s> cat!';
    } else {
      return `Status: ${this.catStatus}<br>
      Hunger: ${this.catHunger}<br>
      Mood: ${this.catMood}<br>
      Energy: ${this.catEnergy}`;
    }
  }

  /**
   * Cool
   * @returns Cool things
   */
  public updateCat(): void {
    if (!this.catAlive) {
      return;
    }

    this.catEnergy -= 1;
    this.catHunger += 1;
    this.catMood -= 1;

    if (this.catEnergy < 2 && this.catMood < 2 && this.catHunger > 8 || this.catMood == 0) {
      this.catStatus = 'Unhappy';
    } else if (this.catEnergy < 4 && this.catMood < 4 && this.catHunger > 6) {
      this.catStatus = 'Okay';
    } else {
      this.catStatus = 'Happy';
    }

    this.catDied();
  }
}
