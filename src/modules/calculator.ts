export class Calculator {
  private currentResult: number;

  constructor(initialValue: number = 0) {
    this.currentResult = initialValue;
  }

  add(value: number): this {
    this.currentResult += value;
    return this; // Возвращаем this для чейнинга (calculator.add(5).multiply(2))
  }

  subtract(value: number): this {
    this.currentResult -= value;
    return this;
  }

  multiply(value: number): this {
    this.currentResult *= value;
    return this;
  }

  divide(value: number): this {
    if (value === 0) {
      throw new Error("Division by zero is not allowed.");
    }
    this.currentResult /= value;
    return this;
  }

  getResult(): number {
    return this.currentResult;
  }

  reset(): void {
    this.currentResult = 0;
  }
}
