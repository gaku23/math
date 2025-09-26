
const testGenerators = {

    test1: function(count = 10) {
        const tasks = [];
        for (let i = 0; i < count; i++) {
            const isAddition = Math.random() > 0.5;
            
            if (isAddition) {
                const a = Math.floor(Math.random() * 90) + 1;
                const b = Math.floor(Math.random() * (100 - a)) + 1;
                tasks.push({
                    expression: `${a} + ${b} =`,
                    answer: a + b,
                    type: 'addition'
                });
            } else {
                const a = Math.floor(Math.random() * 99) + 2;
                const b = Math.floor(Math.random() * (a - 1)) + 1;
                tasks.push({
                    expression: `${a} - ${b} =`,
                    answer: a - b,
                    type: 'subtraction'
                });
            }
        }
        return tasks;
    },


    test2: function(count = 10) {
        const tasks = [];
        for (let i = 0; i < count; i++) {
            const isMultiplication = Math.random() > 0.5;
            
            if (isMultiplication) {
                const a = Math.floor(Math.random() * 10) + 1;
                const b = Math.floor(Math.random() * Math.floor(100/a)) + 1;
                tasks.push({
                    expression: `${a} × ${b} =`,
                    answer: a * b,
                    type: 'multiplication'
                });
            } else {
                const answer = Math.floor(Math.random() * 9) + 2;
                const b = Math.floor(Math.random() * 9) + 2;
                const a = answer * b;
                tasks.push({
                    expression: `${a} ÷ ${b} =`,
                    answer: answer,
                    type: 'division'
                });
            }
        }
        return tasks;
    },


    test3: function(count = 10) {
        const tasks = [];
        const exponents = {2: '²', 3: '³'};
        
        for (let i = 0; i < count; i++) {
            const base = Math.floor(Math.random() * 10) + 1;
            const exponent = Math.random() > 0.7 ? 3 : 2;
            const answer = Math.pow(base, exponent);
            
            if (answer <= 100) {
                tasks.push({
                    expression: `${base}${exponents[exponent]} =`,
                    answer: answer,
                    type: 'exponentiation'
                });
            } else {
                i--;
            }
        }
        return tasks;
    },


    test4: function(count = 10) {
        const tasks = [];
        const types = ['addition', 'subtraction', 'multiplication', 'division', 'exponentiation'];
        const exponents = {2: '²', 3: '³'};
        
        for (let i = 0; i < count; i++) {
            const type = types[Math.floor(Math.random() * types.length)];
            
            switch (type) {
                case 'addition':
                    const a1 = Math.floor(Math.random() * 90) + 1;
                    const b1 = Math.floor(Math.random() * (100 - a1)) + 1;
                    tasks.push({expression: `${a1} + ${b1} =`, answer: a1 + b1, type: type});
                    break;
                    
                case 'subtraction':
                    const a2 = Math.floor(Math.random() * 99) + 2;
                    const b2 = Math.floor(Math.random() * (a2 - 1)) + 1;
                    tasks.push({expression: `${a2} - ${b2} =`, answer: a2 - b2, type: type});
                    break;
                    
                case 'multiplication':
                    const a3 = Math.floor(Math.random() * 10) + 1;
                    const b3 = Math.floor(Math.random() * Math.floor(100/a3)) + 1;
                    tasks.push({expression: `${a3} × ${b3} =`, answer: a3 * b3, type: type});
                    break;
                    
                case 'division':
                    const answer4 = Math.floor(Math.random() * 9) + 2;
                    const b4 = Math.floor(Math.random() * 9) + 2;
                    const a4 = answer4 * b4;
                    tasks.push({expression: `${a4} ÷ ${b4} =`, answer: answer4, type: type});
                    break;
                    
                case 'exponentiation':
                    const base = Math.floor(Math.random() * 10) + 1;
                    const exponent = Math.random() > 0.7 ? 3 : 2;
                    const answer5 = Math.pow(base, exponent);
                    if (answer5 <= 100) {
                        tasks.push({expression: `${base}${exponents[exponent]} =`, answer: answer5, type: type});
                    } else {
                        i--;
                    }
                    break;
            }
        }
        return tasks;
    }
};


const testInfo = {
    test1: {
        title: "Тест 1: Сложение и вычитание",
        description: "Решите 10 примеров на сложение и вычитание чисел до 100",
        timeLimit: 10
    },
    test2: {
        title: "Тест 2: Умножение и деление", 
        description: "Решите 10 примеров на умножение и деление",
        timeLimit: 12
    },
    test3: {
        title: "Тест 3: Возведение в степень",
        description: "Решите 10 примеров на возведение в степень",
        timeLimit: 8
    },
    test4: {
        title: "Тест 4: Смешанный тест",
        description: "Решите 10 примеров разных типов",
        timeLimit: 15
    }
};

class MathTest {
    constructor() {
        this.currentTest = 'test1';
        this.tasks = [];
        this.startTime = null;
        this.timerInterval = null;
        this.timeLeft = 0;
        
        this.initializeEventListeners();
        this.updateTestInfo();
    }

    initializeEventListeners() {

        document.querySelectorAll('.test-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.test-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentTest = e.target.id;
                this.updateTestInfo();
            });
        });

        // Кнопки управления
        document.getElementById('startTest').addEventListener('click', () => this.startTest());
        document.getElementById('checkTest').addEventListener('click', () => this.checkTest());
        document.getElementById('resetTest').addEventListener('click', () => this.resetTest());
    }

    updateTestInfo() {
        const info = testInfo[this.currentTest];
        document.getElementById('testTitle').textContent = info.title;
        document.getElementById('testDescription').textContent = info.description;
        document.getElementById('timeLimit').textContent = `${info.timeLimit} минут`;
    }

    startTest() {
        this.tasks = testGenerators[this.currentTest]();
        this.renderTest();
        this.startTimer();
        
        document.getElementById('startTest').disabled = true;
        document.getElementById('checkTest').disabled = false;
        document.getElementById('results').classList.add('hidden');
    }

    renderTest() {
        const container = document.getElementById('testContainer');
        container.innerHTML = '';

        this.tasks.forEach((task, index) => {
            const taskElement = document.createElement('div');
            taskElement.className = 'task-item';
            taskElement.innerHTML = `
                <div class="task-number">${index + 1}.</div>
                <div class="task-expression">${task.expression}</div>
                <input type="number" class="answer-input" id="answer-${index}" 
                       placeholder="Ответ" min="0" max="100">
                <div class="task-type">${this.getTypeName(task.type)}</div>
            `;
            container.appendChild(taskElement);
        });
    }

    getTypeName(type) {
        const names = {
            'addition': 'Сложение',
            'subtraction': 'Вычитание', 
            'multiplication': 'Умножение',
            'division': 'Деление',
            'exponentiation': 'Степень'
        };
        return names[type];
    }

    startTimer() {
        const timeLimit = testInfo[this.currentTest].timeLimit * 60;
        this.timeLeft = timeLimit;
        
        document.getElementById('timer').classList.remove('hidden');
        this.updateTimerDisplay();

        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();

            if (this.timeLeft <= 0) {
                this.checkTest();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        document.getElementById('timeDisplay').textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (this.timeLeft <= 60) {
            document.getElementById('timer').style.background = '#e74c3c';
        }
    }

    checkTest() {
        clearInterval(this.timerInterval);
        document.getElementById('timer').classList.add('hidden');
        
        let correctCount = 0;
        const results = [];

        this.tasks.forEach((task, index) => {
            const input = document.getElementById(`answer-${index}`);
            const userAnswer = parseInt(input.value) || 0;
            const isCorrect = userAnswer === task.answer;
            
            if (isCorrect) correctCount++;
            
            results.push({
                expression: task.expression,
                userAnswer: userAnswer,
                correctAnswer: task.answer,
                isCorrect: isCorrect,
                type: task.type
            });

            // Подсвечиваем поле ввода
            input.style.borderColor = isCorrect ? '#27ae60' : '#e74c3c';
            input.style.backgroundColor = isCorrect ? '#d5f4e6' : '#fadbd8';
        });

        this.showResults(correctCount, results);
        document.getElementById('checkTest').disabled = true;
    }

    showResults(correctCount, results) {
        const scoreElement = document.getElementById('score');
        const percentage = Math.round((correctCount / this.tasks.length) * 100);
        
        let rating, color;
        if (percentage >= 90) { rating = "Отлично! 🎉"; color = "#27ae60"; }
        else if (percentage >= 70) { rating = "Хорошо! 👍"; color = "#3498db"; }
        else if (percentage >= 50) { rating = "Удовлетворительно 👌"; color = "#f39c12"; }
        else { rating = "Нужно повторить 📚"; color = "#e74c3c"; }

        scoreElement.innerHTML = `
            <div style="color: ${color}; font-size: 28px;">${rating}</div>
            <div>Правильных ответов: ${correctCount} из ${this.tasks.length}</div>
            <div>Процент выполнения: ${percentage}%</div>
        `;

        const timeSpent = testInfo[this.currentTest].timeLimit * 60 - this.timeLeft;
        const minutes = Math.floor(timeSpent / 60);
        const seconds = timeSpent % 60;
        document.getElementById('timeSpent').textContent = 
            `Затраченное время: ${minutes} мин ${seconds} сек`;

        const detailedResults = document.getElementById('detailedResults');
        detailedResults.innerHTML = '<h4>Детальные результаты:</h4>';
        
        results.forEach((result, index) => {
            const resultElement = document.createElement('div');
            resultElement.className = `detailed-result ${result.isCorrect ? 'correct' : 'incorrect'}`;
            resultElement.innerHTML = `
                <span>${index + 1}. ${result.expression} ${result.userAnswer}</span>
                <span>${result.isCorrect ? '✓' : `✗ (${result.correctAnswer})`}</span>
            `;
            detailedResults.appendChild(resultElement);
        });

        document.getElementById('results').classList.remove('hidden');
    }

    resetTest() {
        clearInterval(this.timerInterval);
        document.getElementById('timer').classList.add('hidden');
        
        document.getElementById('testContainer').innerHTML = '';
        document.getElementById('results').classList.add('hidden');
        
        document.getElementById('startTest').disabled = false;
        document.getElementById('checkTest').disabled = true;
        
        this.timeLeft = 0;
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new MathTest();
});