const questionBank = [
{
    question:"What is the capital of France?",
    options:["Paris","Rome","Madrid","Berlin"],
    answer:"Paris"
},
{
    question:"Which language runs in a browser?",
    options:["Java","Python","JavaScript","C#"],
    answer:"JavaScript"
},
{
    question:"What does CSS stand for?",
    options:[
        "Computer Style Sheets",
        "Creative Style Sheets",
        "Cascading Style Sheets",
        "Colorful Style Sheets"
    ],
    answer:"Cascading Style Sheets"
},
{
    question:"2 + 2 = ?",
    options:["3","4","5","6"],
    answer:"4"
},
{
    question:"Which planet is known as the Red Planet?",
    options:["Mars","Earth","Venus","Jupiter"],
    answer:"Mars"
},
{
    question:"HTML stands for?",
    options:[
        "HyperText Markup Language",
        "HighText Machine Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language"
    ],
    answer:"HyperText Markup Language"
},
{
    question:"Who painted the Mona Lisa?",
    options:["Van Gogh","Da Vinci","Picasso","Michelangelo"],
    answer:"Da Vinci"
},
{
    question:"Largest ocean on Earth?",
    options:["Atlantic","Indian","Pacific","Arctic"],
    answer:"Pacific"
},
{
    question:"Fastest land animal?",
    options:["Tiger","Lion","Cheetah","Horse"],
    answer:"Cheetah"
},
{
    question:"Which year did World War II end?",
    options:["1943","1944","1945","1946"],
    answer:"1945"
},
{
    question:"Which gas do plants absorb?",
    options:["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"],
    answer:"Carbon Dioxide"
},
{
    question:"Largest mammal?",
    options:["Elephant","Blue Whale","Shark","Giraffe"],
    answer:"Blue Whale"
},
{
    question:"Which country is famous for pizza?",
    options:["France","Italy","USA","Spain"],
    answer:"Italy"
},
{
    question:"How many continents are there?",
    options:["5","6","7","8"],
    answer:"7"
},
{
    question:"Who wrote Hamlet?",
    options:[
        "Charles Dickens",
        "William Shakespeare",
        "Tolstoy",
        "Homer"
    ],
    answer:"William Shakespeare"
},
{
    question:"Closest planet to the Sun is _______?",
    options:["Venus","Mercury","Earth","Mars"],
    answer:"Mercury"
},
{
    question:"Leap year contains?",
    options:["365","366","364","367"],
    answer:"366"
},
{
    question:"H2O is?",
    options:["Salt","Water","Oxygen","Hydrogen"],
    answer:"Water"
},
{
    question:"Largest planet?",
    options:["Earth","Saturn","Jupiter","Neptune"],
    answer:"Jupiter"
},
{
    question:"Measures temperature?",
    options:[
        "Barometer",
        "Thermometer",
        "Altimeter",
        "Speedometer"
    ],
    answer:"Thermometer"
}
];

const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const progressEl = document.getElementById("progress");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");

const finalScoreEl = document.getElementById("final-score");
const gradeEl = document.getElementById("grade");

let questions = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

startBtn.addEventListener("click", startQuiz);

function startQuiz(){

    questions = [...questionBank]
        .sort(() => Math.random() - 0.5)
        .slice(0,10);

    questions.forEach(q=>{
        q.options.sort(() => Math.random() - 0.5);
    });

    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    loadQuestion();
}

function loadQuestion(){

    selectedAnswer = null;

    const q = questions[currentQuestion];

    progressEl.textContent =
        `Question ${currentQuestion+1} / ${questions.length}`;

    questionEl.textContent = q.question;

    answersEl.innerHTML = "";

    q.options.forEach(option => {

        const div = document.createElement("div");

        div.classList.add("option");

        div.textContent = option;

        div.addEventListener("click",()=>{

            document
                .querySelectorAll(".option")
                .forEach(opt=>{
                    opt.classList.remove("selected");
                });

            div.classList.add("selected");

            selectedAnswer = option;
        });

        answersEl.appendChild(div);
    });

    scoreEl.textContent = `Score: ${score}`;
}

nextBtn.addEventListener("click",()=>{

    if(!selectedAnswer){
        alert("Please select an answer.");
        return;
    }

    const correct =
        questions[currentQuestion].answer;

    if(selectedAnswer === correct){
        score++;
    }

    currentQuestion++;

    if(currentQuestion < questions.length){
        loadQuestion();
    }
    else{
        showResult();
    }
});

function showResult(){

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    finalScoreEl.textContent =
        `You scored ${score} / ${questions.length}`;

    let grade = "F";

    if(score >= 9) grade = "A+";
    else if(score >= 8) grade = "A";
    else if(score >= 7) grade = "B";
    else if(score >= 6) grade = "C";

    gradeEl.textContent =
        `Grade: ${grade}`;
}