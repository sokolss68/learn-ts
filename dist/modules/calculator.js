export class Calculator {
    constructor(initialValue = 0) {
        this.currentResult = initialValue;
    }
    add(value) {
        this.currentResult += value;
        return this; // Возвращаем this для чейнинга (calculator.add(5).multiply(2))
    }
    subtract(value) {
        this.currentResult -= value;
        return this;
    }
    multiply(value) {
        this.currentResult *= value;
        return this;
    }
    divide(value) {
        if (value === 0) {
            throw new Error("Division by zero is not allowed.");
        }
        this.currentResult /= value;
        return this;
    }
    getResult() {
        return this.currentResult;
    }
    reset() {
        this.currentResult = 0;
    }
}
