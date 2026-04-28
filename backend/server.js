import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const questions = [
  {
    id: 1,
    category: "Netzwerke",
    question: "Welche Aufgabe hat ein DHCP-Server?",
    options: [
      "Verschlüsselt den Netzwerkverkehr",
      "Vergibt automatisch IP-Adressen",
      "Prüft Benutzerpasswörter",
      "Filtert E-Mail-Spam"
    ],
    answerIndex: 1
  },
  {
    id: 2,
    category: "Betriebssysteme",
    question: "Was ist eine Hauptaufgabe des Kernels?",
    options: [
      "Design der Benutzeroberfläche",
      "Verwaltung von Hardware-Ressourcen",
      "Erstellung von Backups",
      "Programmierung von Webseiten"
    ],
    answerIndex: 1
  },
  {
    id: 3,
    category: "IT-Sicherheit",
    question: "Wofür steht die Abkürzung VPN?",
    options: [
      "Virtual Private Network",
      "Verified Protocol Node",
      "Visual Packet Network",
      "Virtual Public Namespace"
    ],
    answerIndex: 0
  }
];

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/questions", (_req, res) => {
  const safeQuestions = questions.map(({ answerIndex, ...question }) => question);
  res.json(safeQuestions);
});

app.post("/api/check", (req, res) => {
  const { id, selectedIndex } = req.body;
  const match = questions.find((q) => q.id === id);

  if (!match) {
    return res.status(404).json({ error: "Frage nicht gefunden." });
  }

  const correct = match.answerIndex === selectedIndex;
  return res.json({
    correct,
    correctAnswerIndex: match.answerIndex,
    explanation: correct
      ? "Richtig!"
      : `Leider falsch. Richtige Antwort: ${match.options[match.answerIndex]}`
  });
});

app.listen(port, () => {
  console.log(`Backend läuft auf http://localhost:${port}`);
});
