function generateMathTasks(count = 10) {
  const tasks = [];
  for (let i = 0; i < count; i++) {
    const isAddition = Math.random() > 0.5; 
    if (isAddition) {
      const num1 = Math.floor(Math.random() * 90) + 1;
      const num2 = Math.floor(Math.random() * (100 - num1)) + 1;
      const answer = num1 + num2;
      tasks.push({
        firstNumber: num1,
        secondNumber: num2,
        operator: '+',
        answer: answer,
        expression: `${num1} + ${num2} = `
      });
    } else {
      const num1 = Math.floor(Math.random() * 99) + 2;
      const num2 = Math.floor(Math.random() * (num1 - 1)) + 1;
      const answer = num1 - num2;
      tasks.push({
        firstNumber: num1,
        secondNumber: num2,
        operator: '-',
        answer: answer,
        expression: `${num1} - ${num2} = `
      });
    }
  }
  return tasks;
}
const mathTasks = generateMathTasks(10);

let productList = document.querySelector('.quests__list')

mathTasks.forEach((element,input) => {
    productList.innerHTML += `
        <li>
            <div class="quest__wrapper">
                <h2>Задача ${input+1}</h2>
                <p>${element.expression}<input class="answer-inp" type="text"></p>
                <button class="check-btn">Проверить ответ</button>
            </div>
            <p class="resultElement"></p>
        </li>

    `
});

let check = document.querySelectorAll('.check-btn')
let answer_inp = document.querySelectorAll('.answer-inp')

check.forEach((element, index) => {
    element.addEventListener("click", () => {
        const isCorrect = mathTasks[index].answer == answer_inp[index].value;
        
        const resultElement = document.querySelectorAll('.resultElement');
        resultElement[index].textContent = `Задача ${index + 1}: ${isCorrect ? 'Верный ответ' : 'Неверный ответ'}`;
        resultElement[index].style.color = isCorrect ? 'green' : 'red';
        
        // Отключаем кнопку после нажатия
        element.disabled = true;
        element.style.opacity = '0.5';
    });
}); 

