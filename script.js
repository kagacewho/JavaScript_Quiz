const quizData = [
    {
        question: "Какой социальной сети принадлежит логотип в виде синей птицы?",
        answers: ["Facebook", "Instagram", "Twitter", "VK"],
        correct: 2
    },
    {
        question: "Какое приложение для обмена сообщениями имеет логотип в виде белого призрака?",
        answers: ["WhatsApp", "Telegram", "Snapchat", "Signal"],
        correct: 2
    },
    {
        question: "Какая компания разработала операционную систему Android?",
        answers: ["Apple", "Microsoft", "Google", "Samsung"],
        correct: 2
    },
    {
        question: "Какой фильм стал самым кассовым в истории?",
        answers: ["Титаник", "Аватар", "Мстители: Финал", "Звездные войны"],
        correct: 1
    },
    {
        question: "Какая платформа для видео стала самой популярной в мире?",
        answers: ["TikTok", "YouTube", "Instagram", "Twitch"],
        correct: 1
    },
    {
        question: "Какая компания производит iPhone?",
        answers: ["Samsung", "Apple", "Xiaomi", "Google"],
        correct: 1
    },
    {
        question: "Какой сериал стал самым популярным на Netflix за все время?",
        answers: ["Очень странные дела", "Игра в кальмара", "Бумажный дом", "Корона"],
        correct: 1
    },
    {
        question: "Какая игра стала самой скачиваемой мобильной игрой в истории?",
        answers: ["Candy Crush Saga", "Subway Surfers", "PUBG Mobile", "Clash of Clans"],
        correct: 1
    },
    {
        question: "Какой музыкальный сервис стал самым популярным в мире?",
        answers: ["Apple Music", "YouTube Music", "Spotify", "SoundCloud"],
        correct: 2
    },
    {
        question: "Какая социальная сеть известна своими короткими вертикальными видео?",
        answers: ["Instagram", "TikTok", "Facebook", "Twitter"],
        correct: 1
    }
];

class QuizGame {
    constructor() {
        this.currentQuestion = 0;
        this.score = 0;
        this.timeLeft = 30;
        this.timer = null;
        
        this.elements = {
            startBlock: document.getElementById('start-block'),
            quizBlock: document.getElementById('quiz-block'),
            resultBlock: document.getElementById('result-block'),
            startBtn: document.getElementById('start-btn'),
            nextBtn: document.getElementById('next-btn'),
            tryAgainBtn: document.getElementById('try-again-btn'),
            quitBtn: document.getElementById('quit-btn'),
            playerName: document.getElementById('player-name'),
            questionText: document.getElementById('question-text'),
            answersContainer: document.getElementById('answers-container'),
            timeDisplay: document.getElementById('time'),
            currentQuestionDisplay: document.getElementById('current-question'),
            finalScore: document.getElementById('final-score'),
            playersList: document.getElementById('players-list')
        };

        this.setupEventListeners();
        this.loadRating();
    }

    setupEventListeners() {
        this.elements.startBtn.addEventListener('click', () => this.startGame());
        this.elements.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.elements.tryAgainBtn.addEventListener('click', () => this.tryAgain());
        this.elements.quitBtn.addEventListener('click', () => this.quitGame());
    }

    startGame() {
        const name = this.elements.playerName.value.trim() || 'Аноним';
        if (name) {
            this.playerName = name;
            this.showBlock(this.elements.quizBlock);
            this.currentQuestion = 0;
            this.score = 0;
            this.loadQuestion();
        } else {
            alert('Пожалуйста, введите ваше имя.');
        }
    }

    showBlock(block) {
        [this.elements.startBlock, this.elements.quizBlock, this.elements.resultBlock]
            .forEach(b => b.classList.remove('active'));
        block.classList.add('active');
    }

    loadQuestion() {
        this.stopTimer();
        this.startTimer();

        const question = quizData[this.currentQuestion];
        this.elements.questionText.textContent = question.question;
        this.elements.currentQuestionDisplay.textContent = this.currentQuestion + 1;

        this.elements.answersContainer.innerHTML = '';
        question.answers.forEach((answer, i) => {
            const btn = document.createElement('button');
            btn.textContent = answer;
            btn.className = 'answer-btn';
            btn.onclick = () => this.selectAnswer(i);
            this.elements.answersContainer.appendChild(btn);
        });

        this.elements.nextBtn.classList.add('btn-hidden');
    }

    startTimer() {
        this.timeLeft = 30;
        this.elements.timeDisplay.textContent = this.timeLeft;
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.elements.timeDisplay.textContent = this.timeLeft;
            if (this.timeLeft <= 0) this.handleTimeUp();
        }, 1000);
    }

    stopTimer() {
        clearInterval(this.timer);
    }

    handleTimeUp() {
        this.stopTimer();
        this.showCorrectAnswer();
        this.disableAnswers();
        this.showNextButton();
    }

    selectAnswer(selectedIndex) {
        this.stopTimer();
        this.disableAnswers();
        
        const correctIndex = quizData[this.currentQuestion].correct;
        const selectedBtn = this.elements.answersContainer.children[selectedIndex];
        const correctBtn = this.elements.answersContainer.children[correctIndex];

        if (selectedIndex === correctIndex) {
            selectedBtn.classList.add('correct');
            this.score++;
        } else {
            selectedBtn.classList.add('incorrect');
            correctBtn.classList.add('correct');
        }

        this.showNextButton();
    }

    disableAnswers() {
        const buttons = this.elements.answersContainer.querySelectorAll('.answer-btn');
        buttons.forEach(btn => btn.disabled = true);
    }

    showCorrectAnswer() {
        const correctIndex = quizData[this.currentQuestion].correct;
        this.elements.answersContainer.children[correctIndex].classList.add('correct');
    }

    showNextButton() {
        this.elements.nextBtn.classList.remove('btn-hidden');
    }

    nextQuestion() {
        this.currentQuestion++;
        if (this.currentQuestion < quizData.length) {
            this.loadQuestion();
        } else {
            this.finishGame();
        }
    }

    finishGame() {
        this.stopTimer();
        this.showBlock(this.elements.resultBlock);
        this.elements.finalScore.textContent = `${this.score} / ${quizData.length}`;
        this.saveToRating();
        this.displayRating();
    }

    saveToRating() {
        let rating = JSON.parse(localStorage.getItem('quizRating')) || [];
        rating.push({ name: this.playerName, score: this.score });
        rating.sort((a, b) => b.score - a.score);
        rating = rating.slice(0, 5);
        localStorage.setItem('quizRating', JSON.stringify(rating));
    }

    loadRating() {
        this.displayRating();
    }

    displayRating() {
        const rating = JSON.parse(localStorage.getItem('quizRating')) || [];
        this.elements.playersList.innerHTML = rating.map((player, i) => 
            `<li><span>${i + 1}. ${player.name}</span> <span>${player.score}/${quizData.length}</span></li>`
        ).join('');
    }

    tryAgain() {
        this.showBlock(this.elements.startBlock);
        this.elements.playerName.value = '';
    }

    quitGame() {
        this.showBlock(this.elements.startBlock);
        this.elements.playerName.value = '';
    }
}

document.addEventListener('DOMContentLoaded', () => new QuizGame());