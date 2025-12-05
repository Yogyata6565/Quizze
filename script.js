const questionEl = document.querySelector(".que");
const options = document.querySelectorAll("input[name='ans']");
const labels = document.querySelectorAll(".option label");
const submitBtn = document.getElementById("sub-btn");
const progressFill = document.querySelector(".progress-fill");
const bgMusic = document.getElementById("bg-music");

window.addEventListener("click", () => {
  bgMusic.play().catch(() => {
    console.log("Autoplay blocked.");
  });
}, { once: true });

const questions = [
  {
    question: "What does HTML stand for?",
    a: "Hyper Text Markup Language",
    b: "Cascading Style Sheets",
    c: "Hyper Link and Text Markup Language",
    d: "Home Tool Markup Language",
    correct: "a"
  },

  {
    question: "What is the difference between <div> and <section>?",
    a: "<div> is semantic, <section> is not",
    b: "<section> is semantic, <div> is not",
    c: "Both are semantic",
    d: "Both are non-semantic",
    correct: "b"
  },

  {
    question: "What does <a> tag represent?",
    a: "Anchor",
    b: "Article",
    c: "Alert",
    d: "Audio",
    correct: "a"
  },

   {
    question: "What tag is used for inserting an image?",
    a: "<image>",
    b: "<img>",
    c: "<pic>",
    d: "<src>",
    correct: "b"
  },
   
  {
    question: "What does z-index control?",
    a: "Font size",
    b: "Background color",
    c: "Element stacking order",
    d: "Flex-order",
    correct: "c"
  },

    {
    question: "Which CSS property is used for smooth scrolling?",
    a: "Scroll-behavior",
    b: "Scroll-smooth",
    c: "Scroll-animation",
    d: "Scroll-style",
    correct: "a"
  },

    {
    question: "What does position: sticky do?",
    a: "Element is fixed relative to viewport",
    b: "Elements always Scrolls",
    c: "Element disappears on scroll",
    d: "Elements Scrolls normally until a defined offset, then sticks",
    correct: "d"
  },

    {
    question: "Which CSS property allows you to control grid gaps?",
    a: "Grid-gap",
    b: "Gap",
    c: "Grid-spacing",
    d: "Both a and b",
    correct: "d"
  },

  {
    question: "What is the difference between em and rem units?",
    a: "em is relative to parent, rem is relative to root",
    b: "em is absolute, rem is relative",
    c: "Both are relative to viewport",
    d: "None of the above",
    correct: "a"
  },
  
  {
    question: "What does JS stand for?",
    a: "Java Source",
    b: "Java Script",
    c: "Java Sequence",
    d: "Just Another Script",
    correct: "b"
  },

   {
    question: "Which method creates a new array with all elements that pass a test?",
    a: "map()",
    b: "reduce()",
    c: "filter()",
    d: "forEach()",
    correct: "b"
  },

  {
    question: "What is the difference between == and === in JS?",
    a: "== checks type, === checks value",
    b: "== checks value, === checks value and type",
    c: "Both check value",
    d: "Both check type",
    correct: "b"
  },

  {
    question: "Which JS method executes a function after a delay?",
    a: "setInterval()",
    b: "Delay()",
    c: "SetTimeout()",
    d: "Timeout()",
    correct: "c"
  },

  {
    question: "How do you create a new object without using a class?",
    a: "using{}",
    b: "Using new Object()",
    c: "Using Object.create()",
    d: "All of the above",
    correct: "d"
  },

];

let currentQue = 0;
let score = 0;

// Load first question
loadQuestion();

function loadQuestion() {
  const q = questions[currentQue];
  questionEl.textContent = q.question;
  labels[0].textContent = q.a;
  labels[1].textContent = q.b;
  labels[2].textContent = q.c;
  labels[3].textContent = q.d;
  options.forEach(opt => opt.checked = false);

let progress = ((currentQue / questions.length)) * 100;
progressFill.style.width = progress + "%"; 

}

// Get selected answer
function getSelected() {
  let answer;
  options.forEach(opt => {
    if (opt.checked) {
      answer = opt.value;
    }
  });
  return answer;
}

// On Submit
submitBtn.addEventListener("click", () => {
  const answer = getSelected();
  if (!answer) {
    alert("Please select an answer!");
    return;
  }

  if (answer === questions[currentQue].correct) {
    score++;
  }

  currentQue++;

  if (currentQue < questions.length) {
    loadQuestion();
  } else {
    document.querySelector(".container").innerHTML = `
  <h2 class="score-text">Your Score: ${score} / ${questions.length}</h2>
  <button onclick="location.reload()">Play Again</button>
`;
}
});
