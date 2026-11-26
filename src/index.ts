import { Calculator } from "./modules/calculator";
import "./styles.css"; // Импортируем стили!

// Создаём экземпляр калькулятора
const calc = new Calculator();

// Находим элементы DOM
const resultDisplay = document.getElementById("result") as HTMLSpanElement;
const addButton = document.getElementById("add") as HTMLButtonElement;
const subtractButton = document.getElementById("subtract") as HTMLButtonElement;
const resetButton = document.getElementById("reset") as HTMLButtonElement;

// Функция для обновления отображения результата
function updateDisplay(): void {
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
