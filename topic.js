const topics = {
  html: {
    title: "HTML",
    text: "HTML is used to structure web pages.",
    code: "<h1>Hello</h1>",
     pdf: "pdfs/HTML5.pdf",
    quiz: [

      { q: "What does HTML do?",
      options: ["Style", "Structure", "Run code"],
      answer: "Structure"},
      

  {q: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Machine Language"],
    answer: "Hyper Text Markup Language"},

    {q: "Which tag is used for the largest heading?",
    options: ["<h6>", "<h1>", "<head>"],
    answer: "<h1>"},

  {q: "Which tag creates a link?",
    options: ["<link>", "<a>", "<href>"],
    answer: "<a>"},

  {q: "What does break do?",
    options: ["Bold text", "Break line", "Create button"],
    answer: "Break line"},
  
    {q: "Which tag is used for images?",
    options: ["<img>", "<image>", "<pic>"],
    answer: "<img>"}
]
    
  },

  css: {
    title: "CSS",
    text: "CSS styles your website.",
    code: "body { color: white; }",
    pdf: "pdfs/CSS.pdf",
    quiz: [

      {q: "What is CSS used for?",
      options: ["Structure", "Styling", "Database"],
      answer: "Styling"},
      
  {q: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Computer Style System", "Creative Style Sheet"],
    answer: "Cascading Style Sheets"},

  {q: "Which property changes text color?",
    options: ["font-color", "color", "text-color"],
    answer: "color"},
  
  {q: "Which symbol is used for ID selector?",
    options: [".", "#", "*"],
    answer: "#"},

  {q: "Which property changes background color?",
    options: ["bg-color", "background-color", "color-bg"],
    answer: "background-color"},

  {q: "Which is used to make text bold?",
    options: ["font-weight", "text-style", "bold-text"],
    answer: "font-weight"}

]
  
  },

  javascript: {
    title: "JavaScript",
    text: "JavaScript adds interactivity.",
    code: "alert('Hello');",
    pdf: "pdfs/JavaScript.pdf",
    quiz: [
      { q: "What does JavaScript do?",
      options: ["Style", "Structure", "Interactivity"],
      answer: "Interactivity"},

  { q: "Which of these is a list?",
  options: ["(1,2,3)", "[1,2,3]", "{1,2,3}"],
  answer: "[1,2,3]"},

  {q: "Which loop repeats a block of code?",
  options: ["if", "for", "def"],
  answer: "for"},

  {
  q: "Which keyword is used for conditions?",
  options: ["loop", "if", "run"],
  answer: "if"
},

{
  q: "Which function gets user input?",
  options: ["input()", "get()", "read()"],
  answer: "input()"
},

{
    q: "Which keyword is used to declare a variable?",
    options: ["var", "define", "int"],
    answer: "var"
  },
  {
    q: "What does console.log do?",
    options: ["Shows output in console", "Creates alert", "Deletes data"],
    answer: "Shows output in console"
  },
  {
    q: "Which symbol is used for comments?",
    options: ["//", "<!-- -->", "**"],
    answer: "//"
  },
  {
    q: "What is JavaScript mainly used for?",
    options: ["Styling pages", "Structure pages", "Make pages interactive"],
    answer: "Make pages interactive"
  },
  {
    q: "Which function shows a popup?",
    options: ["alert()", "popup()", "show()"],
    answer: "alert()"
  }
    ]
  },

  python: {
    title: "Python",
    text: "Python is used for AI and automation.",
    code: "print('Hello')",
    pdf: "pdfs/Python.pdf",
    quiz: [
      {
  q: "What does print() do in Python?",
  options: ["Takes input", "Displays output", "Runs loop"],
  answer: "Displays output"
},

{
  q: "How do you create a variable in Python?",
  options: ["var x = 5", "x = 5", "int x = 5"],
  answer: "x = 5"
},

{
  q: "How do you define a function in Python?",
  options: ["function myFunc()", "def myFunc()", "func myFunc()"],
  answer: "def myFunc()"
}
    ]
      
  },

  error: {
    title: "Errors",
    text: "Errors are problems in code.",
    code: "print('Hello')",
    quiz: [
      {q: "What is a syntax error?",
      options: ["Wrong logic", "Wrong structure", "No output"],
      answer: "Wrong structure"},

      {
  q: "What causes an IndentationError?",
  options: ["Wrong spacing", "Wrong variable", "Wrong type"],
  answer: "Wrong spacing"
},

{
  q: "What is debugging?",
  options: ["Writing code", "Fixing errors", "Deleting files"],
  answer: "Fixing errors"
}
    ]
  }
};


function showTopic(topic) {
  currentTopic = topic;
  currentIndex = 0;
  score = 0;

  loadQuestion();
}

 function loadQuestion() {
  let t = topics[currentTopic];

  if (currentIndex >= t.quiz.length) {
    document.getElementById("topicContent").innerHTML = `
      <h2>${t.title}</h2>
      <h3>🎉 Quiz Finished!</h3>
      <p>Your Score: ${score} / ${t.quiz.length}</p>
      <button onclick="showTopic(currentTopic)">🔄 Restart Quiz</button>
        <button onclick="printResult()">🖨️ Print Result</button>
      
    `;
    return;
  }

  let currentQuiz = t.quiz[currentIndex];

  document.getElementById("topicContent").innerHTML = `
    <h2>${t.title}</h2>
    <p>${t.text}</p>
    <pre>${t.code}</pre>

 <a href="${t.pdf}" target="_blank" class="pdf-btn">
    📄 Read Full Book (PDF)
  </a>


    <h3>🧠 Quiz</h3>
    <p>${currentQuiz.q}</p>
    <div id="quizOptions"></div>
    <p id="quizResult"></p>
  `;

  let optionsDiv = document.getElementById("quizOptions");

  currentQuiz.options.forEach(option => {
    let btn = document.createElement("button");
    btn.innerText = option;
    btn.classList.add("quiz-btn");

    btn.onclick = function () {
      let resultText;

      if (option === currentQuiz.answer) {
        resultText = "✅ Correct!";
        score++;
      } else {
        resultText = "❌ Wrong!";
      }

      document.getElementById("quizResult").innerHTML = `
        <p>${resultText}</p>
        <p>Score: ${score}</p>
        <button onclick="nextQuestion()">➡️ Next Question</button>

      `;
    };

    optionsDiv.appendChild(btn);
  });
}


function nextQuestion() {
  currentIndex++;
  loadQuestion();
}


 function printResult() {
  let content = document.getElementById("topicContent").innerHTML;

  let printWindow = window.open('', '', 'width=800,height=600');
  
  printWindow.document.write(`
    <html>
    <head>
      <style>
        body {
          font-family: Arial;
          padding: 20px;
          text-align: center;
        }
        h2 { color: #7b61ff; }
        button { display: none; }
      </style>
    </head>
    <body>
      <h2>DevHelper Quiz Result</h2>
      ${content}
    </body>
    </html>
  `);

  printWindow.document.close();
  printWindow.print();
}




