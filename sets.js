class SetTheoryTest {
    constructor() {
        this.questions = [
            {
                question: "Что такое множество в математике?",
                options: [
                    "Совокупность различных объектов, рассматриваемая как единое целое",
                    "Упорядоченная последовательность элементов",
                    "Математическая операция",
                    "Геометрическая фигура"
                ],
                correct: 0
            },
            {
                question: "Какая операция соответствует пересечению множеств A и B?",
                options: [
                    "A ∪ B",
                    "A ∩ B", 
                    "A \\ B",
                    "A × B"
                ],
                correct: 1
            },
            {
                question: "Если A = {1, 2, 3} и B = {3, 4, 5}, то чему равно A ∩ B?",
                options: [
                    "{1, 2, 3, 4, 5}",
                    "{3}",
                    "{1, 2}",
                    "∅"
                ],
                correct: 1
            },
            {
                question: "Что означает символ ∅ в теории множеств?",
                options: [
                    "Универсальное множество",
                    "Множество натуральных чисел",
                    "Пустое множество",
                    "Бесконечное множество"
                ],
                correct: 2
            },
            {
                question: "Какое из следующих утверждений верно для любого множества A?",
                options: [
                    "A ∩ ∅ = A",
                    "A ∪ ∅ = ∅",
                    "A ∩ ∅ = ∅",
                    "A ∪ A = ∅"
                ],
                correct: 2
            }
        ];

        this.currentQuestion = 0;
        this.score = 0;
        this.userAnswers = new Array(this.questions.length).fill(null);
        this.timeLeft = 300; // 5 минут
        this.timer = null;

        this.initializeEventListeners();
    }

    initializeEventListeners() {
        document.getElementById('start-btn').addEventListener('click', () => this.startTest());
        document.getElementById('next-btn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('prev-btn').addEventListener('click', () => this.prevQuestion());
        document.getElementById('submit-btn').addEventListener('click', () => this.submitTest());
        document.getElementById('restart-btn').addEventListener('click', () => this.restartTest());
    }

    startTest() {
        this.showScreen('test-screen');
        this.startTimer();
        this.displayQuestion();
    }

    startTimer() {
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();

            if (this.timeLeft <= 0) {
                this.submitTest();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        document.getElementById('timer').textContent = 
            `Время: ${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestion];
        
        document.getElementById('question-number').textContent = 
            `Вопрос ${this.currentQuestion + 1}/${this.questions.length}`;
        document.getElementById('question-text').textContent = question.question;

        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            if (this.userAnswers[this.currentQuestion] === index) {
                optionElement.classList.add('selected');
            }
            optionElement.textContent = option;
            optionElement.addEventListener('click', () => this.selectOption(index));
            optionsContainer.appendChild(optionElement);
        });

        this.updateNavigationButtons();
    }

    selectOption(optionIndex) {
        this.userAnswers[this.currentQuestion] = optionIndex;
        this.displayQuestion();
    }

    updateNavigationButtons() {
        document.getElementById('prev-btn').style.display = 
            this.currentQuestion > 0 ? 'block' : 'none';
        
        document.getElementById('next-btn').style.display = 
            this.currentQuestion < this.questions.length - 1 ? 'block' : 'none';
        
        document.getElementById('submit-btn').style.display = 
            this.currentQuestion === this.questions.length - 1 ? 'block' : 'none';
    }

    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.displayQuestion();
        }
    }

    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.displayQuestion();
        }
    }

    submitTest() {
        clearInterval(this.timer);
        this.calculateScore();
        this.showResults();
        this.showScreen('result-screen');
    }

    calculateScore() {
        this.score = 0;
        this.userAnswers.forEach((answer, index) => {
            if (answer === this.questions[index].correct) {
                this.score++;
            }
        });
    }

    showResults() {
        const percentage = (this.score / this.questions.length * 100).toFixed(1);
        
        document.getElementById('score').innerHTML = `
            <div>Правильных ответов: ${this.score}/${this.questions.length}</div>
            <div>Результат: ${percentage}%</div>
        `;

        const resultsContainer = document.getElementById('results-details');
        resultsContainer.innerHTML = '';

        this.questions.forEach((question, index) => {
            const resultItem = document.createElement('div');
            resultItem.className = `result-item ${this.userAnswers[index] === question.correct ? 'correct' : 'incorrect'}`;
            
            resultItem.innerHTML = `
                <div class="question-text">${index + 1}. ${question.question}</div>
                <div class="user-answer">Ваш ответ: ${question.options[this.userAnswers[index]] || 'Нет ответа'}</div>
                <div class="correct-answer">Правильный ответ: ${question.options[question.correct]}</div>
            `;
            
            resultsContainer.appendChild(resultItem);
        });
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    restartTest() {
        this.currentQuestion = 0;
        this.score = 0;
        this.userAnswers.fill(null);
        this.timeLeft = 300;
        
        this.showScreen('start-screen');
        this.updateTimerDisplay();
    }
}

// Инициализация теста при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new SetTheoryTest();
});
