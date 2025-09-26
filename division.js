function generateDivisionTasks(count = 10) {
    const tasks = [];
    for (let i = 0; i < count; i++) {
        const answer = Math.floor(Math.random() * 9) + 2;
        const divisor = Math.floor(Math.random() * 9) + 2;
        const dividend = answer * divisor;
        if (dividend <= 100) {
            tasks.push({
                a: dividend,
                b: divisor,
                operator: '÷',
                answer: answer,
                expression: `${dividend} ÷ ${divisor} = `
            });
        } else {
            i--;
        }
    }
    return tasks;
}
const mathTasks = generateDivisionTasks(10);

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

