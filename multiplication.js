function generateMultiplicationTasks(count = 10) {
    const tasks = [];
    for (let i = 0; i < count; i++) {
        const maxFirst = 10;
        const first = Math.floor(Math.random() * maxFirst) + 1;
        const maxSecond = Math.floor(100 / first);
        const second = Math.floor(Math.random() * maxSecond) + 1;
        const answer = first * second;
        tasks.push({
            a: first,
            b: second,
            operator: '×',
            answer: answer,
            expression: `${first} × ${second} = `
        });
    }
    return tasks;
}
const mathTasks = generateMultiplicationTasks(10);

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

