var questions = [
    {
        question: "What is your name?",
        options: ["Tayyab", "Zaman", "Hamza", "Ali"],
        correctAnswer: "Tayyab"
    },
    {
        question: "What is your age?",
        options: [16, 17, 18, 19],
        correctAnswer: 16
    },
    {
        question: "What is your nationality?",
        options: ["Afghanistan", "Pakistan", "China", "America"],
        correctAnswer: "Pakistan"
    },
    {
        question: "What is your qualification?",
        options: ["Middle", "Matric", "Inter", "Graduate"],
        correctAnswer: "Graduate"
    },
    {
        question: "What is your favorite programming language?",
        options: ["Python", "JavaScript", "C++", "HTML"],
        correctAnswer: "JavaScript"
    },
    {
        question: "What is your goal as a web developer?",
        options: ["To build responsive websites", "To play games online", "To use social media", "To design logos only"],
        correctAnswer: "To build responsive websites"
    },
    {
        question: "What is your preferred code editor?",
        options: ["Microsoft Word", "Notepad", "VS Code", "Adobe Photoshop"],
        correctAnswer: "VS Code"
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "Python", "CSS", "PHP"],
        correctAnswer: "CSS"
    },
    {
        question: "Which attribute is used to define a link's destination in HTML?",
        options: ["href", "src", "action", "method"],
        correctAnswer: "href"
    },
    {
        question: "Which of the following is a JavaScript framework?",
        options: ["Laravel", "Django", "React", "Bootstrap"],
        correctAnswer: "React"
    },
];
var currentQuestion = 0;
var score = 0;
var userAnswer = null;
var questionsElement = document.getElementById("questions");
var optionsElement = document.getElementById("options");
var scoreElement = document.getElementById("score");
var nextBtn = document.getElementById("next-btn");
var finishBtn = document.getElementById("finish-btn");
var restartBtn = document.getElementById("restart-btn");
function showQuestion() {
    if (currentQuestion >= questions.length)
        return;
    questionsElement.innerText = questions[currentQuestion].question;
    optionsElement.innerHTML = "";
    for (var _i = 0, _a = questions[currentQuestion].options; _i < _a.length; _i++) {
        var option = _a[_i];
        optionsElement.innerHTML += "<div onclick=\"SaveAnswer(event)\" class=\"option\">".concat(option, "</div>");
    }
    nextBtn.disabled = true;
    finishBtn.disabled = currentQuestion !== questions.length - 1;
}
function SaveAnswer(event) {
    var target = event.target;
    var options = document.getElementsByClassName("option");
    for (var i = 0; i < options.length; i++) {
        options[i].classList.remove("selected");
    }
    target.classList.add("selected");
    userAnswer = target.innerText;
    nextBtn.disabled = false;
    finishBtn.disabled = false;
}
function NextQuestion() {
    if (userAnswer === null) {
        alert("Please select an answer.");
        return;
    }
    if (userAnswer == questions[currentQuestion].correctAnswer) {
        score += 10;
    }
    currentQuestion++;
    userAnswer = null;
    scoreElement.textContent = "Score: " + score;
    showQuestion();
    if (currentQuestion === questions.length - 1) {
        nextBtn.style.display = "none";
        finishBtn.style.display = "inline-block";
    }
}
function FinishQuiz() {
    if (userAnswer === null) {
        alert("Please select an answer.");
        return;
    }
    if (userAnswer === questions[currentQuestion].correctAnswer) {
        score += 10;
    }
    questionsElement.textContent = "Quiz Completed!";
    optionsElement.innerHTML = "";
    scoreElement.textContent = "Final Score: " + score;
    nextBtn.style.display = "none";
    finishBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
}
function RestartQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswer = null;
    nextBtn.style.display = "inline-block";
    finishBtn.style.display = "inline-block";
    restartBtn.style.display = "none";
    scoreElement.textContent = "Score: 0";
    showQuestion();
}
window.SaveAnswer = SaveAnswer;
window.NextQuestion = NextQuestion;
window.FinishQuiz = FinishQuiz;
window.RestartQuiz = RestartQuiz;
showQuestion();
