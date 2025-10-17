// ---------------- QUIZ DATA ----------------
    var quizData = [
        {
            question: "What does JS stand for?",
            choices: ["Java Source", "JavaScript", "Just Script", "Jumbo Script"],
            correctAnswer: "JavaScript"
        },
        {
            question: "Which company developed JavaScript?",
            choices: ["Microsoft", "Netscape", "Google", "Oracle"],
            correctAnswer: "Netscape"
        },
        {
            question: "Which symbol is used for comments in JS?",
            choices: ["//", "/* */", "#", "<!-- -->"],
            correctAnswer: "//"
        },
        {
            question: "What is the output of typeof null?",
            choices: ["null", "object", "undefined", "string"],
            correctAnswer: "object"
        },
        {
            question: "Which method converts JSON to an object?",
            choices: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toObj()"],
            correctAnswer: "JSON.parse()"
        },
        {
            question: "Which keyword is used to declare a variable in JavaScript?",
            choices: ["int", "var", "string", "float"],
            correctAnswer: "var"
        },
        {
            question: "Which HTML tag is used to include JavaScript?",
            choices: ["<script>", "<js>", "<javascript>", "<code>"],
            correctAnswer: "<script>"
        },
        {
            question: "Which method adds a new element to the end of an array?",
            choices: ["push()", "pop()", "shift()", "unshift()"],
            correctAnswer: "push()"
        },
        {
            question: "How do you write 'Hello World' in an alert box?",
            choices: ["alert('Hello World')", "msg('Hello World')", "prompt('Hello World')", "console('Hello World')"],
            correctAnswer: "alert('Hello World')"
        },
        {
            question: "Which operator checks both value and type?",
            choices: ["==", "===", "=", "!="],
            correctAnswer: "==="
        },
        {
            question: "What will be the result of 2 + '2'?",
            choices: ["22", "4", "NaN", "Error"],
            correctAnswer: "22"
        },
        {
            question: "Which keyword is used to exit a loop?",
            choices: ["stop", "exit", "break", "end"],
            correctAnswer: "break"
        },
        {
            question: "Which function is used to print output to the console?",
            choices: ["log()", "console.log()", "print()", "write()"],
            correctAnswer: "console.log()"
        },
        {
            question: "Which scope does the 'let' keyword have?",
            choices: ["Global", "Function", "Block", "None"],
            correctAnswer: "Block"
        },
        {
            question: "What does NaN stand for?",
            choices: ["Null and None", "Not a Number", "Negative a Number", "Name a Number"],
            correctAnswer: "Not a Number"
        },
        {
            question: "Which type of language is JavaScript?",
            choices: ["Compiled", "Interpreted", "Markup", "Machine"],
            correctAnswer: "Interpreted"
        },
        {
            question: "How do you create a function in JavaScript?",
            choices: ["function = myFunc()", "function myFunc()", "create function myFunc()", "def myFunc()"],
            correctAnswer: "function myFunc()"
        },
        {
            question: "How do you call a function named 'test'?",
            choices: ["call test()", "test()", "run test()", "execute test"],
            correctAnswer: "test()"
        },
        {
            question: "Which array method removes the last element?",
            choices: ["push()", "pop()", "shift()", "splice()"],
            correctAnswer: "pop()"
        },
        {
            question: "Which property returns the number of elements in an array?",
            choices: ["count()", "index()", "length", "size()"],
            correctAnswer: "length"
        }
    ];

    // ---------------- ALL ELEMENTS ----------------
    const signupContainer = document.getElementById("signup-container");
    const quizContainer = document.getElementById("quiz-container");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const signupBtn = document.getElementById("signup-btn");
    const greeting = document.getElementById("greeting");
    const questionEl = document.getElementById("question");
    const choicesEl = document.getElementById("choices");
    const nextBtn = document.getElementById("next-btn");
    const resultEl = document.getElementById("result");
    const motivationEl = document.getElementById("motivation");
    const questionNumberEl = document.getElementById("question-number");

    let currentQuestion = 0;
    let score = 0;
    let selectedChoice = null;
    let userName = "";

    // ---------------- SIGNUP FUNCTIONALITY ----------------
    signupBtn.addEventListener("click", () => {
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const password = passwordInput.value.trim();

      if (!name || !email || !password) {
        alert("Please fill all fields!");
        return;
      }

      const userData = { name, email, password };
      localStorage.setItem("quizUser", JSON.stringify(userData));

      userName = name;
      signupContainer.classList.add("hidden");
      quizContainer.classList.remove("hidden");

      greeting.innerText = `Hello, ${userName}! Let's test your JS skills`;
      loadQuestion();
    });

    // ---------------- QUIZ FUNCTIONALITY ----------------
    function loadQuestion() {
      nextBtn.style.display = "none";
      questionNumberEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
      questionEl.textContent = quizData[currentQuestion].question;
      choicesEl.innerHTML = "";

      quizData[currentQuestion].choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.textContent = choice;
        btn.classList.add("choice-btn");
        btn.addEventListener("click", () => selectAnswer(btn, choice));
        choicesEl.appendChild(btn);
      });
    }

    function selectAnswer(button, choice) {
      const buttons = document.querySelectorAll(".choice-btn");
      buttons.forEach(btn => btn.classList.remove("selected"));
      button.classList.add("selected");
      selectedChoice = choice;
      nextBtn.style.display = "inline-block";
    }

    nextBtn.addEventListener("click", () => {
      if (selectedChoice === quizData[currentQuestion].correctAnswer) score++;
      selectedChoice = null;
      currentQuestion++;

      if (currentQuestion < quizData.length) {
        loadQuestion();
      } else {
        showResult();
      }
    });

    function showResult() {
      questionNumberEl.style.display = "none";
      questionEl.style.display = "none";
      choicesEl.style.display = "none";
      nextBtn.style.display = "none";

      resultEl.innerHTML = `${userName}, you scored ${score} out of ${quizData.length}!`;

      if (score >= 15) {
        motivationEl.innerText = "Excellent work! Keep shining";
      } else if (score >= 8) {
        motivationEl.innerText = "Good job! Keep practicing";
      } else {
        motivationEl.innerText = "Don't give up, keep learning!";
      }
    }