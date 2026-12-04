import express from "express";
import cors from "cors";
import { topics } from "./data/topics.js";
import { questions } from "./data/questions.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Get all topics
app.get("/api/topics", (_req, res) => {
  res.json(topics);
});

// Get a specific topic
app.get("/api/topics/:topicId", (req, res) => {
  const topic = topics.find((t) => t.id === req.params.topicId);
  if (!topic) {
    res.status(404).json({ error: "Topic not found" });
    return;
  }
  res.json(topic);
});

// Get questions for a topic
app.get("/api/topics/:topicId/questions", (req, res) => {
  const topicQuestions = questions.filter(
    (q) => q.topicId === req.params.topicId
  );
  // Return questions without correct answers for the client to use in quiz mode
  const safeQuestions = topicQuestions.map(({ correctAnswer, explanation, ...rest }) => ({
    ...rest,
    hasHint: !!rest.hint,
  }));
  res.json(safeQuestions);
});

// Submit quiz answers
app.post("/api/quiz/submit", (req, res) => {
  const { topicId, answers } = req.body as {
    topicId: string;
    answers: { questionId: string; answer: string }[];
  };

  if (!topicId || !answers || !Array.isArray(answers)) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const topicQuestions = questions.filter((q) => q.topicId === topicId);

  const results = answers.map((a) => {
    const question = topicQuestions.find((q) => q.id === a.questionId);
    if (!question) return null;

    const isCorrect =
      a.answer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();

    return {
      questionId: a.questionId,
      isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      studentAnswer: a.answer,
    };
  }).filter(Boolean);

  const correct = results.filter((r) => r!.isCorrect).length;
  const total = results.length;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  res.json({
    topicId,
    correct,
    total,
    percentage,
    results,
  });
});

// Only listen when running locally (not on Vercel)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Math Learning API running on http://localhost:${PORT}`);
  });
}

// Export for Vercel serverless
export default app;
