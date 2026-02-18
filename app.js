//Quiz data, questions and answers for the script to pull from. It is an array, and the indexes of the quiz data are the questions.

const quizData = [
    { 
    question: "Which array method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()"},
    {
    question: "What does the 'this' keyword refer to in JavaScript?",
    options: ["The current function", "The global object", "The object that is executing the current function", "The parent object"],
    answer: "The object that is executing the current function"},
    {
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["String", "Number", "Boolean", "Character"],
    answer: "Character"},
];

//Loading a question by calling the index of the question from the quizData array

let currentQuestionIndex = 0; //The current question is being pulled from index 0 (1st question) from the quizData

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex]; //setting the constant that the currentQuestion is the 1st index from Quiz data
    const optionsContainer = document.getElementById("options"); //setting the constant that optionsContainer is pulling the options from their ID, options from the HTML
    document.getElementById("question").textContent = currentQuestion.question; //telling the HTML 
    optionsContainer.innerHTML = ""; // Clear previous options
    currentQuestion.options.forEach(option => { //the different elements being pulled from the quizData and HTML to create buttons for the answers
        const optionButton = document.createElement("button"); //create constant optionButton that is a created button
        optionButton.textContent = option; //telling the option button to have text pulled from the options in the quizData
        optionButton.addEventListener("click", () => selectOption(currentQuestionIndex)); //telling to listen for a user click to select the current question index as their answer
        optionsContainer.appendChild(optionButton); //add the button to the optionsContainer in the HTML to make it actually visable
        document.getElementById("next-button").disabled = true; //disable next-button until answer is clicked
    });

    const nextButton = document.getElementById("next-button"); //set a constant for the "next-button" to be recalled
    nextButton.textContent = "Next Question" //set the text conten in nextButton to always be Next Question when it is recalled
    if (currentQuestionIndex === quizData.length - 1) { //change nextButton the button to say "Submit Quiz" when it gets to the last question
        nextButton.textContent = "Submit Quiz"
    }
}



loadQuestion();

let score = 0; //setting score to 0 so it can be changed later

function selectOption(questionIndex) { 
    const selectedOption = event.target.textContent; //creating constant selectedOption as the clicked option from the event, with the target being the text content inside the button
    const correctAnswer = quizData[questionIndex].answer; //creating the constant correctAnswer, saying the correct answer is from the quizData, answer section
    const optionsButtons = document.querySelectorAll("#options button");//look through the options
    if (selectedOption === correctAnswer) { //if the selected answer is right, turn it green
        event.target.style.backgroundColor = "lightgreen";
        score++; 
    } else { //if the selected answer is wrong, turn it red, turn the correct answer green
        event.target.style.backgroundColor = "lightcoral";
        optionsButtons.forEach(button => {
            if (button.textContent === correctAnswer) {
                button.style.backgroundColor = "lightgreen";
            }
        });

    } 

    optionsButtons.forEach(button => { //after an answer is selected, turn the rest of the buttons off
        button.disabled = true;});

    document.getElementById("next-button").disabled = false; //after an answer is selected, turn on the "next-button"
}

function nextQuestion(){
    document.getElementById("next-button").addEventListener("click", function() { //when "next-button" is clicked, 
        if (currentQuestionIndex === quizData.length - 1) { //if it's the last question
            endQuiz(); //end the quiz
        } else { //or else
            currentQuestionIndex++; //go to the next question in the quizData array
            loadQuestion();
        }
    });
}

nextQuestion(); //execute nextQuestion

function endQuiz(){ //once you are on the last question, it's time to end the quiz
    if (currentQuestionIndex === quizData.length - 1) { //if it is the last question
    document.getElementById("score-container").classList.remove("hidden"); //show score container
    document.getElementById("quiz-container").classList.add("hidden");//hide quiz container
    document.getElementById("score").textContent = score + " out of " + quizData.length + "!"; //show score out of the number of questions in the quizData array
}
}

function restartQuiz(){ //restart the quiz
    document.getElementById("restart-button").addEventListener("click", function() { //listen for click of "restart-button"
        document.getElementById("score-container").classList.add("hidden"); //hide score container
        document.getElementById("quiz-container").classList.remove("hidden"); //show quiz container
        document.getElementById("next-button").textContent = "Next Question"; //bring back nextQuestion button
        score = 0; //reset score to 0
        currentQuestionIndex = 0; //reset question index to 0 in quizData
        loadQuestion(); //run loadQuestion() again
    })
}

restartQuiz(); //execute restart
