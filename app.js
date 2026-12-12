const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "None of these"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        answers: ["Java", "CSS", "Python", "PHP"],
        correct: 1
    },
    {
        question: "Which language adds interactivity to websites?",
        answers: ["HTML", "CSS", "JavaScript", "SQL"],
        correct: 2
    }
];

let currentQuestion = 0;
let userScore = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const progressElement = document.getElementById("progress");
const scoreElement = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    progressElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionElement.textContent = q.question;
    answersElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextBtn.hidden = true;

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;

    if (selectedIndex === correctAnswer) {
        userScore++;
        feedbackElement.textContent = "Correct Answer!";
        feedbackElement.style.color = "green";
    } else {
        feedbackElement.textContent = "Incorrect Answer!";
        feedbackElement.style.color = "red";
    }

    document.querySelectorAll(".answer-btn").forEach(button => {
        button.disabled = true;
    });

    if (currentQuestion < questions.length - 1) {
        nextBtn.hidden = false;
    } else {
        showResult();
    }
}

function showResult() {
    questionElement.textContent = "Quiz Completed!";
    progressElement.textContent = "All questions answered";
    answersElement.innerHTML = "";

    scoreElement.textContent =
        `Your Final Score: ${userScore}/${questions.length}`;

    restartBtn.hidden = false;
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;
    showQuestion();
});

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    userScore = 0;
    scoreElement.textContent = "";
    restartBtn.hidden = true;
    showQuestion();
});

showQuestion();