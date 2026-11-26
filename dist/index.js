import { Calculator } from "./modules/calculator";
import "./styles.css"; // Импортируем стили!
// Создаём экземпляр калькулятора
const calc = new Calculator();
// Находим элементы DOM
const resultDisplay = document.getElementById("result");
const addButton = document.getElementById("add");
const subtractButton = document.getElementById("subtract");
const resetButton = document.getElementById("reset");
// Функция для обновления отображения результата
function updateDisplay() {
    if (resultDisplay) {
        resultDisplay.textContent = calc.getResult().toString();
    }
}
// Обработчики событий
addButton?.addEventListener("click", () => {
    calc.add(1);
    updateDisplay();
});
subtractButton?.addEventListener("click", () => {
    calc.subtract(1);
    updateDisplay();
});
resetButton?.addEventListener("click", () => {
    calc.reset();
    updateDisplay();
});
// Инициализация отображения
updateDisplay();
// Небольшой пример для демонстрации HMR (Hot Module Replacement)
console.log("Initial application loaded.");
