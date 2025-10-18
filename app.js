// Select all boxes
const boxes = document.querySelectorAll('.box');

// Example questions
const questions = [
    // --- General Knowledge ---
    { q: "What is the capital of France?", a: "paris" },
    { q: "Who wrote 'Hamlet'?", a: "shakespeare" },
    { q: "Which animal is known as the king of the jungle?", a: "lion" },
    { q: "What color is the sky on a clear day?", a: "blue" },
    { q: "Which ocean is the biggest?", a: "pacific" },
    { q: "Which country is famous for the Great Wall?", a: "china" },
    { q: "What is the capital of Japan?", a: "tokyo" },
    { q: "Which continent is the Sahara Desert located in?", a: "africa" },
    { q: "Which planet is known as the Red Planet?", a: "mars" },
    { q: "What is the largest mammal in the world?", a: "blue whale" },

    // --- Math & Numbers ---
    { q: "2 + 2 = ?", a: "4" },
    { q: "10 × 10 = ?", a: "100" },
    { q: "What is 25 divided by 5?", a: "5" },
    { q: "What is the square root of 64?", a: "8" },
    { q: "What is 12 + 15?", a: "27" },
    { q: "What is 9 × 9?", a: "81" },
    { q: "What is 100 - 45?", a: "55" },

    // --- Science ---
    { q: "What gas do humans need to breathe?", a: "oxygen" },
    { q: "What is H2O commonly known as?", a: "water" },
    { q: "What is the boiling point of water in Celsius?", a: "100" },
    { q: "Which organ pumps blood in the human body?", a: "heart" },
    { q: "Which planet is the largest in our solar system?", a: "jupiter" },
    { q: "What force keeps us on the ground?", a: "gravity" },
    { q: "Which animal lays eggs?", a: "bird" },
    { q: "Which part of the plant conducts photosynthesis?", a: "leaf" },

    // --- Geography & History ---
    { q: "What is the capital of Pakistan?", a: "islamabad" },
    { q: "In which country is the city of London?", a: "england" },
    { q: "How many continents are there?", a: "7" },
    { q: "Which country has the Eiffel Tower?", a: "france" },
    { q: "Who was the first man to walk on the moon?", a: "neil armstrong" }
];


// Copy of questions that will shrink as questions are used
let remainingQuestions = [...questions];

// Function to get a random question
function getRandomQuestion() {
    if (remainingQuestions.length === 0) {
        alert("All questions have been used! Restarting...");
        remainingQuestions = [...questions]; // Reset if finished
    }
    const randomIndex = Math.floor(Math.random() * remainingQuestions.length);
    const question = remainingQuestions[randomIndex];
    remainingQuestions.splice(randomIndex, 1); // Remove used question
    return question;
}

// Loop through all boxes and add click events
boxes.forEach((box) => {
    box.addEventListener('click', () => {
        const currentQuestion = getRandomQuestion();
        const userAnswer = prompt(currentQuestion.q);

        if (userAnswer === null) return; // If user cancels the prompt

        if (userAnswer.trim().toLowerCase() === currentQuestion.a) {
            box.style.backgroundColor = "green";
            box.textContent = "✔️";
            alert("✅ Correct!");
        } else {
            box.style.backgroundColor = "red";
            box.textContent = "❌";
            alert(`❌ Wrong! The correct answer is "${currentQuestion.a}".`);
        }
    });
});

