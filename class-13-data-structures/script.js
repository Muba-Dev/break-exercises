// Quiz Questions
const questions = [
    {
        text: "What does 'typeof null' return in JavaScript?",
        options: ["'null'", "'undefined'", "'object'", "'number'"],
        correct: 2
    },
    {
        text: "Which method adds one or more elements to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: 0
    },
    {
        text: "What is the correct way to check if a variable is an array?",
        options: ["typeof variable === 'array'", "variable.isArray()", "Array.isArray(variable)", "instanceof Array === true"],
        correct: 2
    },
    {
        text: "What does '===' operator do?",
        options: [
            "Assigns a value",
            "Compares values only",
            "Compares values and types",
            "Compares references"
        ],
        correct: 2
    },
    {
        text: "Which function is used to parse JSON in JavaScript?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.decode()", "JSON.toObject()"],
        correct: 1
    },
    {
        text: "What is a closure in JavaScript?",
        options: [
            "A function inside an object",
            "A function that has access to its outer scope",
            "A way to close a browser tab",
            "A type of loop"
        ],
        correct: 1
    },
    {
        text: "Which keyword is used to declare a constant variable?",
        options: ["let", "var", "const", "constant"],
        correct: 2
    },
    {
        text: "What does the 'map()' method return?",
        options: ["A new array", "The original array", "A boolean", "An object"],
        correct: 0
    },
    {
        text: "What is the purpose of 'localStorage'?",
        options: [
            "Store data temporarily",
            "Store data permanently in browser",
            "Store data on server",
            "Store cookies"
        ],
        correct: 1
    },
    {
        text: "Which symbol is used for template literals?",
        options: ["Single quotes ''", "Double quotes \"\"", "Backticks ``", "Parentheses ()"],
        correct: 2
    }
];

// Quiz State
let currentQuestionIndex = 0;
let userAnswers = new Array(10).fill(null);
let score = 0;
let bestScore = localStorage.getItem('quizBestScore') || 0;
let timer = null;
let timeLeft = 15;
let quizActive = true;

// DOM Elements
const questionText = document.getElementById('questionText');
const optionsList = document.getElementById('optionsList');
const currentQSpan = document.getElementById('currentQ');
const totalQSpan = document.getElementById('totalQ');
const progressBar = document.getElementById('progressBar');
const currentScoreSpan = document.getElementById('currentScore');
const bestScoreSpan = document.getElementById('bestScore');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const timerCircle = document.getElementById('timer');
const resultModal = document.getElementById('resultModal');
const finalScoreSpan = document.getElementById('finalScore');
const reviewListDiv = document.getElementById('reviewList');
const closeModalBtn = document.getElementById('closeModal');
const newBestMsg = document.getElementById('newBestMsg');

// Initialize
function init() {
    totalQSpan.textContent = questions.length;
    bestScoreSpan.textContent = `${bestScore}/${questions.length}`;
    loadQuestion();
    updateStats();
}

// Load Question
function loadQuestion() {
    if (!quizActive) return;
    
    stopTimer();
    const question = questions[currentQuestionIndex];
    questionText.textContent = question.text;
    
    // Render options
    optionsList.innerHTML = '';
    question.options.forEach((opt, idx) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        if (userAnswers[currentQuestionIndex] === idx) {
            optionDiv.classList.add('selected');
        }
        optionDiv.textContent = opt;
        optionDiv.onclick = () => selectAnswer(idx);
        optionsList.appendChild(optionDiv);
    });
    
    updateNavButtons();
    updateProgress();
    startTimer();
}

// Select Answer
function selectAnswer(selectedIdx) {
    if (!quizActive) return;
    
    userAnswers[currentQuestionIndex] = selectedIdx;
    highlightSelectedOption(selectedIdx);
    calculateScore();
    updateStats();
}

// Highlight Selected Option
function highlightSelectedOption(selectedIdx) {
    const options = document.querySelectorAll('.option');
    options.forEach((opt, idx) => {
        if (idx === selectedIdx) {
            opt.classList.add('selected');
        } else {
            opt.classList.remove('selected');
        }
    });
}

// Calculate Score
function calculateScore() {
    score = 0;
    for (let i = 0; i < userAnswers.length; i++) {
        if (userAnswers[i] !== null && userAnswers[i] === questions[i].correct) {
            score++;
        }
    }
    currentScoreSpan.textContent = `${score}/${questions.length}`;
}

// Update Stats
function updateStats() {
    currentScoreSpan.textContent = `${score}/${questions.length}`;
}

// Update Progress Bar
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    currentQSpan.textContent = currentQuestionIndex + 1;
}

// Update Nav Buttons
function updateNavButtons() {
    prevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = 'Finish ✨';
    } else {
        nextBtn.textContent = 'Next ▶';
    }
}

// Timer Functions
function startTimer() {
    timeLeft = 15;
    updateTimerDisplay();
    timerCircle.classList.remove('warning', 'danger');
    
    timer = setInterval(() => {
        if (!quizActive) return;
        
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 5 && timeLeft > 0) {
            timerCircle.classList.add('warning');
        }
        if (timeLeft <= 3) {
            timerCircle.classList.remove('warning');
            timerCircle.classList.add('danger');
        }
        
        if (timeLeft <= 0) {
            // Time's up - auto move to next if no answer
            if (userAnswers[currentQuestionIndex] === null) {
                selectAnswer(-1); // No answer selected
            }
            nextQuestion();
        }
    }, 1000);
}

function updateTimerDisplay() {
    timerCircle.textContent = timeLeft;
}

function stopTimer() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
}

// Navigation
function nextQuestion() {
    if (!quizActive) return;
    
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        // Quiz complete
        finishQuiz();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

// Finish Quiz
function finishQuiz() {
    quizActive = false;
    stopTimer();
    calculateScore();
    
    // Check for best score
    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('quizBestScore', bestScore);
        bestScoreSpan.textContent = `${bestScore}/${questions.length}`;
        newBestMsg.style.display = 'block';
    } else {
        newBestMsg.style.display = 'none';
    }
    
    // Show results
    finalScoreSpan.textContent = `${score}/${questions.length}`;
    displayReview();
    resultModal.classList.add('active');
}

// Display Review
function displayReview() {
    reviewListDiv.innerHTML = '';
    
    questions.forEach((q, idx) => {
        const userAnswer = userAnswers[idx];
        const isCorrect = userAnswer === q.correct;
        const reviewItem = document.createElement('div');
        reviewItem.className = `review-item ${isCorrect ? 'correct-review' : 'wrong-review'}`;
        
        reviewItem.innerHTML = `
            <div class="review-question">${idx + 1}. ${q.text}</div>
            <div class="review-answer">
                Your answer: ${userAnswer !== null ? q.options[userAnswer] : 'No answer'}
                ${!isCorrect ? `<br>Correct answer: ${q.options[q.correct]}` : ''}
            </div>
            <div class="review-status" style="color: ${isCorrect ? '#2ecc71' : '#e74c3c'}">
                ${isCorrect ? '✓ Correct' : '✗ Incorrect'}
            </div>
        `;
        
        reviewListDiv.appendChild(reviewItem);
    });
}

// Restart Quiz
function restartQuiz() {
    quizActive = true;
    currentQuestionIndex = 0;
    userAnswers = new Array(10).fill(null);
    score = 0;
    updateStats();
    loadQuestion();
    resultModal.classList.remove('active');
}

// Event Listeners
prevBtn.addEventListener('click', prevQuestion);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', () => {
    restartQuiz();
});
closeModalBtn.addEventListener('click', () => {
    restartQuiz();
});

// Start Quiz
init();