
  // script.js

const users = {
  student1: "9211",
  student2: "1234"
};

// Login function (ALLOW ANY INPUT)
function loginUser() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  // OPTIONAL: you can even remove this check if you want empty inputs to work
  if (username !== "" && password !== "") {
    localStorage.setItem("username", username || "Guest");
    window.location.href = "dashboard.html";
    return false;
  } else {
    errorMsg.textContent = "Please enter username and password";
    return false;
  }
}

  // Greeting based on time (used in dashboard)
  window.addEventListener("DOMContentLoaded", () => {
    const name = localStorage.getItem("username");
    const time = new Date().getHours();
    const greeting = time < 12 ? "Good Morning" :
                     time < 18 ? "Good Afternoon" : "Good Evening";
  
    const display = document.getElementById("userDisplay");
    if (display) display.innerText = `${greeting}, ${name}!`;
  });
  
  // Advanced Quiz System
  const questions = [
    { q: "What is 2 + 2?", a: "4" },
    { q: "Capital of France?", a: "Paris" },
    { q: "HTML stands for?", a: "HyperText Markup Language" }
  ];
  
  let currentQuestion = 0;
  let score = 0;
  
  function loadQuestion() {
    const qBox = document.getElementById("question");
    const feedback = document.getElementById("feedback");
    feedback.innerText = "";
    if (currentQuestion < questions.length) {
      qBox.innerText = questions[currentQuestion].q;
    } else {
      qBox.innerText = `Quiz Completed! Your score: ${score}/${questions.length}`;
      document.getElementById("answer").style.display = "none";
      document.querySelector("button").style.display = "none";
    }
  }
  
  function checkAnswer() {
    const answer = document.getElementById("answer").value.trim();
    const correct = questions[currentQuestion].a;
  
    const feedback = document.getElementById("feedback");
    if (answer.toLowerCase() === correct.toLowerCase()) {
      score++;
      feedback.innerText = "Correct!";
      feedback.style.color = "green";
    } else {
      feedback.innerText = `Wrong! Correct answer is: ${correct}`;
      feedback.style.color = "red";
    }
  
    currentQuestion++;
    document.getElementById("answer").value = "";
    setTimeout(loadQuestion, 1500);
  }
  
  window.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("question")) {
      loadQuestion();
    }
  });
  
  // Notes filter (search feature)
  function filterNotes() {
    const input = document.getElementById("noteSearch").value.toLowerCase();
    const notes = document.querySelectorAll(".note-item");
  
    notes.forEach(note => {
      const text = note.innerText.toLowerCase();
      note.style.display = text.includes(input) ? "block" : "none";
    });
  }
  
  // Timetable filter
  function filterTimetable() {
    const day = document.getElementById("daySelect").value;
    const rows = document.querySelectorAll(".tt-row");
  
    rows.forEach(row => {
      const rowDay = row.getAttribute("data-day");
      row.style.display = day === "all" || rowDay === day ? "block" : "none";
    });
  }
  