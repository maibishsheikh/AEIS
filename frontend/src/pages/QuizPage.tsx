import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, CheckCircle, XCircle, HelpCircle } from "lucide-react";
import { topics, questions } from "../data/topics";
import { useProgress } from "../hooks/useProgress";
import ProgressBar from "../components/ProgressBar";

export default function QuizPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const { saveQuizResult } = useProgress();

  const topic = topics.find((t) => t.id === topicId);
  const topicQuestions = questions.filter((q) => q.topicId === topicId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [answered, setAnswered] = useState(false);
  const [results, setResults] = useState<{
    questionId: string;
    isCorrect: boolean;
    correctAnswer: string;
    explanation: string;
    studentAnswer: string;
  }[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  if (!topic || topicQuestions.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg">Quiz not found.</p>
        <button onClick={() => navigate("/")} className="mt-4 px-6 py-2 bg-indigo-500 text-white rounded-xl">
          Back to Dashboard
        </button>
      </div>
    );
  }

  const question = topicQuestions[currentIndex];
  const isCorrect = selectedAnswer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();

  const submitAnswer = useCallback(() => {
    if (!selectedAnswer) return;
    setAnswered(true);
    setResults((prev) => [
      ...prev,
      {
        questionId: question.id,
        isCorrect: selectedAnswer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase(),
        correctAnswer: question.correctAnswer,
        explanation: question.explanation,
        studentAnswer: selectedAnswer,
      },
    ]);
  }, [selectedAnswer, question]);

  const nextQuestion = useCallback(() => {
    if (currentIndex < topicQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer("");
      setAnswered(false);
      setShowHint(false);
    } else {
      // Quiz complete — save results
      const finalResults = [
        ...results,
      ];
      const correct = finalResults.filter((r) => r.isCorrect).length;
      const total = finalResults.length;
      const percentage = Math.round((correct / total) * 100);

      saveQuizResult({
        topicId: topicId!,
        correct,
        total,
        percentage,
        date: new Date().toISOString(),
        results: finalResults,
      });

      setFinished(true);
    }
  }, [currentIndex, topicQuestions.length, results, saveQuizResult, topicId]);

  // Results screen
  if (finished) {
    const correct = results.filter((r) => r.isCorrect).length;
    const total = results.length;
    const percentage = Math.round((correct / total) * 100);
    const grade =
      percentage >= 80 ? { emoji: "🌟", text: "Excellent!", color: "#10b981" } :
      percentage >= 60 ? { emoji: "👍", text: "Good job!", color: "#f59e0b" } :
      percentage >= 40 ? { emoji: "💪", text: "Keep practising!", color: "#f97316" } :
      { emoji: "📚", text: "Let's review!", color: "#ef4444" };

    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-lg p-8 text-center"
        >
          <div className="text-6xl mb-4">{grade.emoji}</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">{grade.text}</h2>
          <p className="text-gray-500 mb-6">You completed the {topic.title} quiz</p>

          {/* Score circle */}
          <div className="relative w-32 h-32 mx-auto mb-6">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#f3f4f6" strokeWidth="8" />
              <motion.circle
                cx="50" cy="50" r="42"
                fill="none"
                stroke={grade.color}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 42}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - percentage / 100) }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-bold" style={{ color: grade.color }}>
                {percentage}%
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-emerald-50 rounded-xl p-3">
              <p className="text-2xl font-bold text-emerald-600">{correct}</p>
              <p className="text-xs text-emerald-500">Correct</p>
            </div>
            <div className="bg-red-50 rounded-xl p-3">
              <p className="text-2xl font-bold text-red-500">{total - correct}</p>
              <p className="text-xs text-red-400">Incorrect</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-3">
              <p className="text-2xl font-bold text-blue-600">{total}</p>
              <p className="text-xs text-blue-500">Total</p>
            </div>
          </div>

          {/* Results detail */}
          <div className="text-left mb-6">
            <h3 className="text-lg font-bold text-gray-700 mb-3">Question Review</h3>
            <div className="space-y-3">
              {results.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`p-4 rounded-xl border ${
                    r.isCorrect ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {r.isCorrect ? (
                      <CheckCircle size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                    ) : (
                      <XCircle size={18} className="text-red-500 mt-0.5 flex-shrink-0" />
                    )}
                    <div>
                      <p className="text-sm font-bold text-gray-700">
                        Q{i + 1}: {topicQuestions[i]?.question}
                      </p>
                      {!r.isCorrect && (
                        <p className="text-xs text-red-500 mt-1">
                          Your answer: {r.studentAnswer} — Correct: {r.correctAnswer}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 mt-1">{r.explanation}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Encouraging message */}
          <div className="bg-indigo-50 rounded-xl p-4 mb-6 text-left">
            <p className="text-sm text-indigo-700">
              {percentage >= 80
                ? "Amazing work! You've really understood this topic. Keep up the great learning!"
                : percentage >= 60
                ? "Good progress! Review the questions you got wrong and try again to improve your score."
                : "Don't worry — everyone learns at their own pace. Go back to the simulation to practise more, then try the quiz again!"}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                setCurrentIndex(0);
                setSelectedAnswer("");
                setAnswered(false);
                setShowHint(false);
                setResults([]);
                setFinished(false);
              }}
              className="flex-1 py-3 rounded-xl font-bold border-2 transition-all hover:brightness-95"
              style={{ borderColor: topic.color, color: topic.color }}
            >
              🔄 Retry Quiz
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex-1 py-3 rounded-xl font-bold text-white transition-all hover:brightness-110"
              style={{ backgroundColor: topic.color }}
            >
              🏠 Dashboard
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-gray-800">{topic.title} Quiz</h2>
          <span className="text-sm font-medium text-gray-400">
            {currentIndex + 1} / {topicQuestions.length}
          </span>
        </div>
        <ProgressBar
          value={currentIndex + 1}
          max={topicQuestions.length}
          color={topic.color}
          height={6}
          showLabel={false}
        />
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="bg-white rounded-3xl shadow-lg p-6 mb-4"
        >
          {/* Difficulty badge */}
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${
            question.difficulty === "easy" ? "bg-green-100 text-green-700" :
            question.difficulty === "medium" ? "bg-amber-100 text-amber-700" :
            "bg-red-100 text-red-700"
          }`}>
            {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
          </span>

          {/* Question */}
          <h3 className="text-lg font-bold text-gray-800 mb-6">
            {question.question}
          </h3>

          {/* Answer area */}
          {question.type === "multiple-choice" || question.type === "fill-in-blank" ? (
            <div className="space-y-3">
              {question.options?.map((option, i) => {
                const isSelected = selectedAnswer === option;
                const isCorrectOption = answered && option === question.correctAnswer;
                const isWrongSelection = answered && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={i}
                    whileTap={!answered ? { scale: 0.98 } : {}}
                    onClick={() => { if (!answered) setSelectedAnswer(option); }}
                    disabled={answered}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all font-medium ${
                      isCorrectOption
                        ? "border-emerald-400 bg-emerald-50 text-emerald-800"
                        : isWrongSelection
                        ? "border-red-400 bg-red-50 text-red-800"
                        : isSelected
                        ? "border-indigo-400 bg-indigo-50 text-indigo-800"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                        isCorrectOption
                          ? "border-emerald-400 bg-emerald-500 text-white"
                          : isWrongSelection
                          ? "border-red-400 bg-red-500 text-white"
                          : isSelected
                          ? "border-indigo-400 bg-indigo-500 text-white"
                          : "border-gray-300 text-gray-400"
                      }`}>
                        {isCorrectOption ? "✓" : isWrongSelection ? "✗" : String.fromCharCode(65 + i)}
                      </div>
                      {option}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          ) : (
            /* Numeric input */
            <div>
              <input
                type="number"
                value={selectedAnswer}
                onChange={(e) => { if (!answered) setSelectedAnswer(e.target.value); }}
                disabled={answered}
                placeholder="Type your answer..."
                className={`w-full px-5 py-4 rounded-xl border-2 text-2xl font-bold text-center font-mono transition-colors ${
                  answered && isCorrect
                    ? "border-emerald-400 bg-emerald-50"
                    : answered && !isCorrect
                    ? "border-red-400 bg-red-50"
                    : "border-gray-200 focus:border-indigo-400 focus:outline-none"
                }`}
                onKeyDown={(e) => { if (e.key === "Enter" && !answered) submitAnswer(); }}
              />
              {answered && !isCorrect && (
                <p className="text-sm text-red-500 mt-2 text-center">
                  Correct answer: <span className="font-bold">{question.correctAnswer}</span>
                </p>
              )}
            </div>
          )}

          {/* Explanation (shown after answering) */}
          <AnimatePresence>
            {answered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-5 p-4 rounded-xl ${
                  isCorrect ? "bg-emerald-50 border border-emerald-200" : "bg-amber-50 border border-amber-200"
                }`}
              >
                <p className={`font-bold text-sm mb-1 ${isCorrect ? "text-emerald-700" : "text-amber-700"}`}>
                  {isCorrect ? "🎉 Excellent!" : "💡 Here's how it works:"}
                </p>
                <p className={`text-sm ${isCorrect ? "text-emerald-600" : "text-amber-600"}`}>
                  {question.explanation}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="flex gap-3">
        {!answered && question.hint && !showHint && (
          <button
            onClick={() => setShowHint(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-yellow-50 text-yellow-700 border-2 border-yellow-200 font-bold hover:bg-yellow-100 transition-all"
          >
            <HelpCircle size={18} /> Hint
          </button>
        )}

        {!answered ? (
          <button
            onClick={submitAnswer}
            disabled={!selectedAnswer}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-40"
            style={{ backgroundColor: topic.color }}
          >
            <CheckCircle size={18} /> Submit Answer
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white transition-all hover:brightness-110 active:scale-[0.98]"
            style={{ backgroundColor: topic.color }}
          >
            {currentIndex < topicQuestions.length - 1 ? (
              <>Next Question <ChevronRight size={18} /></>
            ) : (
              <>See Results 🏆</>
            )}
          </button>
        )}
      </div>

      {/* Hint */}
      <AnimatePresence>
        {showHint && !answered && question.hint && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 p-4 rounded-xl bg-yellow-50 border border-yellow-200"
          >
            <p className="text-yellow-800 text-sm">💡 {question.hint}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
