export default class Cattribute {
  private value: number;

  /**
   * constructor
   */
  public constructor(initialValue: number) {
    this.value = initialValue;
  }

  /**
   * increase
   */
  public increase(by:number): void {
    this.value += 1;
  }

  /**
   * decrease
   */
  public decrease(by:number): void {
    this.value -= 1;
  }

  /**
   * getValue
   */
  public getValue(): number {
    return this.value;
  }
}
