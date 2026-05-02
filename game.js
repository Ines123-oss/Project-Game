let questions = [
    {
        q: "What does HTML stand for?",
        a: ["Hyper Text Markup Language", "High Text Machine Language", "Home Tool Markup Language"],
        correct: 0
    },
    {
        q: "Which HTML tag is used for a paragraph?",
        a: ["<p>", "<h1>", "<div>"],
        correct: 0
    },
    {
        q: "Which HTML tag inserts an image?",
        a: ["<img>", "<image>", "<pic>"],
        correct: 0
    },
    {
        q: "Which HTML tag creates a hyperlink?",
        a: ["<a>", "<link>", "<href>"],
        correct: 0
    },
    {
        q: "Which HTML tag makes the biggest heading?",
        a: ["<h6>", "<h1>", "<head>"],
        correct: 1
    },
    {
        q: "Which tag creates a line break?",
        a: ["<br>", "<lb>", "<break>"],
        correct: 0
    },
    {
        q: "Which HTML tag creates a button?",
        a: ["<btn>", "<button>", "<inputbutton>"],
        correct: 1
    },
    {
        q: "CSS is mainly used for?",
        a: ["Database", "Design and style", "Saving files"],
        correct: 1
    },
    {
        q: "Which CSS property changes text color?",
        a: ["font-color", "text-color", "color"],
        correct: 2
    },
    {
        q: "Which CSS property changes background color?",
        a: ["background-color", "page-color", "fill"],
        correct: 0
    },
    {
        q: "Which CSS property changes font size?",
        a: ["font-size", "text-size", "size"],
        correct: 0
    },
    {
        q: "Which CSS property makes corners rounded?",
        a: ["round-corner", "border-radius", "corner-style"],
        correct: 1
    },
    {
        q: "Which CSS property adds shadow to a box?",
        a: ["box-shadow", "shadow-box", "border-shadow"],
        correct: 0
    },
    {
        q: "Which CSS property adds space inside an element?",
        a: ["margin", "padding", "space"],
        correct: 1
    },
    {
        q: "Which CSS property adds space outside an element?",
        a: ["margin", "padding", "outside"],
        correct: 0
    },
    {
        q: "JavaScript is used for?",
        a: ["Styling only", "Making pages interactive", "Creating images"],
        correct: 1
    },
    {
        q: "Which JavaScript function shows a popup message?",
        a: ["alert()", "show()", "popup()"],
        correct: 0
    },
    {
        q: "Which event happens when the user clicks?",
        a: ["onhover", "onclick", "onpress"],
        correct: 1
    },
    {
        q: "Which word creates a variable in JavaScript?",
        a: ["var", "make", "build"],
        correct: 0
    },
    {
        q: "Which word can also create variables?",
        a: ["let", "set", "new"],
        correct: 0
    },
    {
        q: "Which symbol checks equality?",
        a: ["=", "==", "=>"],
        correct: 1
    },
    {
        q: "Which loop repeats commands many times?",
        a: ["for", "stop", "check"],
        correct: 0
    },
    {
        q: "Which symbol is used for comments in JavaScript?",
        a: ["//", "##", "<!-- -->"],
        correct: 0
    },
    {
        q: "Which statement is used for conditions?",
        a: ["if", "repeat", "case"],
        correct: 0
    },
    {
        q: "Which function writes in console?",
        a: ["print()", "console.log()", "write()"],
        correct: 1
    }
]

let current = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    document.getElementById("question").innerText = questions[current].q;

    document.getElementById("a0").innerText = questions[current].a[0];
    document.getElementById("a1").innerText = questions[current].a[1];
    document.getElementById("a2").innerText = questions[current].a[2];

    document.getElementById("result").innerText = "";
    answered = false;
}

function answer(i) {
    if(answered) return;

    if (i === questions[current].correct) {
        document.getElementById("result").innerText = "✅ Correct Answer";
        score++;
    } else {
        document.getElementById("result").innerText = "❌ Wrong Answer";
    }

    document.getElementById("score").innerText = "Score: " + score;
    answered = true;
}

function next() {
    if(!answered){
        alert("Please choose an answer first");
        return;
    }

    current++;

    if (current < questions.length) {
        loadQuestion();
    } else {
        document.querySelector(".box").innerHTML =
            "<h1>Quiz Finished</h1><h2>Your Score: " + score + "/" + questions.length + "</h2>";
    }
}

loadQuestion();