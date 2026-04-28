const API_BASE = "http://localhost:3001/api";

const quizElement = document.getElementById("quiz");
const template = document.getElementById("question-template");

async function loadQuestions() {
  const response = await fetch(`${API_BASE}/questions`);

  if (!response.ok) {
    throw new Error("Fragen konnten nicht geladen werden.");
  }

  return response.json();
}

async function checkAnswer(id, selectedIndex) {
  const response = await fetch(`${API_BASE}/check`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ id, selectedIndex })
  });

  if (!response.ok) {
    throw new Error("Antwort konnte nicht geprüft werden.");
  }

  return response.json();
}

function renderQuestion(question) {
  const node = template.content.firstElementChild.cloneNode(true);
  node.querySelector("h2").textContent = `Kategorie: ${question.category}`;
  node.querySelector(".question").textContent = question.question;

  const optionsContainer = node.querySelector(".options");

  question.options.forEach((option, index) => {
    const label = document.createElement("label");
    const radio = document.createElement("input");

    radio.type = "radio";
    radio.name = `question-${question.id}`;
    radio.value = String(index);

    label.append(radio, document.createTextNode(option));
    optionsContainer.append(label);
  });

  node.querySelector(".check-button").addEventListener("click", async () => {
    const selected = node.querySelector("input[type='radio']:checked");
    const resultElement = node.querySelector(".result");

    if (!selected) {
      resultElement.textContent = "Bitte wähle eine Antwort aus.";
      return;
    }

    try {
      const result = await checkAnswer(question.id, Number(selected.value));
      resultElement.textContent = result.explanation;
      resultElement.style.color = result.correct ? "#15803d" : "#dc2626";
    } catch {
      resultElement.textContent = "Fehler bei der Auswertung.";
    }
  });

  quizElement.append(node);
}

async function initialize() {
  try {
    const questions = await loadQuestions();
    questions.forEach(renderQuestion);
  } catch (error) {
    quizElement.textContent = error.message;
  }
}

initialize();
