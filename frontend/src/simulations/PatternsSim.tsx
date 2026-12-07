import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ArrowRight, CheckCircle, Lightbulb } from "lucide-react";

interface PatternsSimProps {
  onComplete: () => void;
}

interface Challenge {
  type: "number-pattern" | "shape-pattern" | "odd-one-out" | "logic-puzzle";
  instruction: string;
  hint: string;
  successMessage: string;
  correctAnswer: string;
  options: string[];
  display: string[];
  displayType?: "numbers" | "shapes" | "colors";
}

type ShapeType = "circle" | "triangle" | "square" | "star";

const shapeColors: Record<ShapeType, string> = {
  circle: "#FF6B6B",
  triangle: "#4ECDC4",
  square: "#A78BFA",
  star: "#FFE66D",
};

const challenges: Challenge[] = [
  {
    type: "number-pattern",
    instruction: "What number comes next? Look at how the numbers change!",
    hint: "Each number goes up by the same amount. What is being added each time?",
    successMessage: "The pattern adds 3 each time: 2, 5, 8, 11, 14! Great pattern spotting! 🌟",
    correctAnswer: "14",
    options: ["12", "13", "14", "15"],
    display: ["2", "5", "8", "11", "?"],
    displayType: "numbers",
  },
  {
    type: "shape-pattern",
    instruction: "Which shape comes next in this pattern?",
    hint: "The pattern repeats: circle, triangle, square, circle, triangle, square... What's next?",
    successMessage: "The pattern is: ⭕🔺⬜ repeating! So after square comes circle again! 🎉",
    correctAnswer: "Circle",
    options: ["Circle", "Triangle", "Square", "Star"],
    display: ["circle", "triangle", "square", "circle", "triangle", "square", "?"],
    displayType: "shapes",
  },
  {
    type: "odd-one-out",
    instruction: "Which number does NOT belong in this pattern?",
    hint: "The pattern counts down by 2. Which number breaks this rule?",
    successMessage: "The pattern is: 20, 18, 16, 14, 12, 10. The number 15 doesn't fit because it breaks the 'subtract 2' pattern! 🔍",
    correctAnswer: "15",
    options: ["18", "15", "14", "10"],
    display: ["20", "18", "16", "15", "14", "12", "10"],
    displayType: "numbers",
  },
  {
    type: "number-pattern",
    instruction: "Study the pattern. What are the missing numbers?",
    hint: "Look at the pattern: it goes 1, 2, 4, 7... How much is added each time? 1, then 2, then 3...",
    successMessage: "The differences grow: +1, +2, +3, +4, +5. So after 7 comes 11 (7+4), then 16 (11+5)! 🧠",
    correctAnswer: "11, 16",
    options: ["10, 15", "11, 16", "12, 17", "11, 15"],
    display: ["1", "2", "4", "7", "?", "?"],
    displayType: "numbers",
  },
  {
    type: "logic-puzzle",
    instruction: "Emma is 3 years old. Anna is 6 years old. Peter is older than Emma but younger than Anna. How old could Peter be?",
    hint: "Peter must be between 3 and 6. Which age is more than 3 but less than 6?",
    successMessage: "Peter is between 3 and 6 years old, so he could be 4 or 5. The answer is 4 years old! 🎂",
    correctAnswer: "4 years old",
    options: ["2 years old", "3 years old", "4 years old", "6 years old"],
    display: ["Emma: 3", "Anna: 6", "Peter: ?"],
    displayType: "numbers",
  },
];

function ShapeIcon({ shape, size, x, y }: { shape: string; size: number; x: number; y: number }) {
  const half = size / 2;
  const color = shapeColors[shape as ShapeType] || "#6B7280";

  switch (shape) {
    case "circle":
      return <circle cx={x + half} cy={y + half} r={half * 0.85} fill={color} stroke="#fff" strokeWidth={2} />;
    case "triangle":
      return <polygon points={`${x + half},${y + 3} ${x + 3},${y + size - 3} ${x + size - 3},${y + size - 3}`} fill={color} stroke="#fff" strokeWidth={2} />;
    case "square":
      return <rect x={x + 4} y={y + 4} width={size - 8} height={size - 8} fill={color} stroke="#fff" strokeWidth={2} rx={2} />;
    case "star": {
      const pts = Array.from({ length: 10 }, (_, i) => {
        const angle = (i * 36 - 90) * (Math.PI / 180);
        const r = i % 2 === 0 ? half * 0.85 : half * 0.4;
        return `${x + half + r * Math.cos(angle)},${y + half + r * Math.sin(angle)}`;
      }).join(" ");
      return <polygon points={pts} fill={color} stroke="#fff" strokeWidth={2} />;
    }
    default:
      return <circle cx={x + half} cy={y + half} r={half * 0.85} fill="#ccc" />;
  }
}

export default function PatternsSim({ onComplete }: PatternsSimProps) {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  const challenge = challenges[challengeIndex];
  const isCorrect = selectedAnswer === challenge.correctAnswer;

  const reset = useCallback(() => {
    setSelectedAnswer("");
    setAnswered(false);
    setShowHint(false);
  }, []);

  const checkAnswer = useCallback(() => {
    if (!selectedAnswer) return;
    setAnswered(true);
  }, [selectedAnswer]);

  const nextChallenge = useCallback(() => {
    if (challengeIndex < challenges.length - 1) {
      setChallengeIndex(challengeIndex + 1);
      reset();
    } else {
      setCompleted(true);
      onComplete();
    }
  }, [challengeIndex, reset, onComplete]);

  if (completed) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">All Challenges Complete!</h3>
        <p className="text-gray-500 mb-6">You're a pattern and logic master. Time for the quiz!</p>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Challenge progress */}
      <div className="flex items-center gap-2 mb-4">
        {challenges.map((_, i) => (
          <div key={i} className={`h-2 flex-1 rounded-full transition-colors ${
            i < challengeIndex ? "bg-orange-500" : i === challengeIndex ? "bg-orange-300" : "bg-gray-200"
          }`} />
        ))}
      </div>

      {/* Challenge instruction */}
      <div className="bg-orange-50 rounded-2xl p-5 mb-6">
        <div className="flex items-start gap-3">
          <Lightbulb size={22} className="text-orange-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-lg font-bold text-orange-800">Challenge {challengeIndex + 1} of {challenges.length}</p>
            <p className="text-orange-700 mt-1">{challenge.instruction}</p>
          </div>
        </div>
      </div>

      {/* Pattern display */}
      <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-4 mb-4">
        <div className="overflow-x-auto">
          {challenge.displayType === "shapes" ? (
            <svg viewBox="0 0 500 80" className="w-full max-w-[500px] mx-auto" style={{ minHeight: 80 }}>
              {challenge.display.map((item, i) => {
                const x = 15 + i * 68;
                if (item === "?") {
                  return (
                    <g key={i}>
                      <rect x={x} y={10} width={55} height={55} rx={12} fill="#F3F4F6" stroke="#D1D5DB" strokeWidth={2} strokeDasharray="6 3" />
                      <text x={x + 27.5} y={45} textAnchor="middle" fill="#9CA3AF" fontSize="24" fontWeight="bold">?</text>
                    </g>
                  );
                }
                return (
                  <motion.g key={i} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.1 }}>
                    <ShapeIcon shape={item} size={55} x={x} y={10} />
                  </motion.g>
                );
              })}
            </svg>
          ) : (
            <div className="flex items-center justify-center gap-2 flex-wrap py-4">
              {challenge.display.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex items-center justify-center rounded-xl font-bold text-xl min-w-[52px] h-[52px] px-3 ${
                    item === "?"
                      ? "bg-gray-100 border-2 border-dashed border-gray-300 text-gray-400"
                      : challenge.type === "odd-one-out" && answered && item === challenge.correctAnswer
                      ? "bg-red-100 border-2 border-red-400 text-red-700"
                      : "bg-gradient-to-br from-orange-100 to-amber-100 border-2 border-orange-200 text-orange-800"
                  }`}
                >
                  {item}
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Show pattern arrows for number patterns */}
        {challenge.type === "number-pattern" && !answered && challenge.display.length > 2 && (
          <div className="flex items-center justify-center gap-6 mt-2 text-xs text-gray-400">
            {challenge.display.slice(0, -1).map((_, i) => {
              if (i >= challenge.display.length - 2) return null;
              const a = parseInt(challenge.display[i]);
              const b = parseInt(challenge.display[i + 1]);
              if (isNaN(a) || isNaN(b)) return null;
              return (
                <span key={i} className="px-2 py-0.5 bg-orange-50 rounded-full text-orange-400 font-medium">
                  +{b - a}
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Answer options */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {challenge.options.map((option) => {
          const isSelected = selectedAnswer === option;
          const isCorrectOption = answered && option === challenge.correctAnswer;
          const isWrongSelection = answered && isSelected && !isCorrect;

          return (
            <motion.button
              key={option}
              whileTap={!answered ? { scale: 0.95 } : {}}
              onClick={() => { if (!answered) setSelectedAnswer(option); }}
              disabled={answered}
              className={`p-4 rounded-xl border-2 font-bold text-lg text-center transition-all ${
                isCorrectOption
                  ? "border-emerald-400 bg-emerald-50 text-emerald-800"
                  : isWrongSelection
                  ? "border-red-400 bg-red-50 text-red-800"
                  : isSelected
                  ? "border-orange-400 bg-orange-50 text-orange-800"
                  : "border-gray-200 hover:border-orange-300 text-gray-700"
              }`}
            >
              {isCorrectOption ? "✓ " : isWrongSelection ? "✗ " : ""}{option}
            </motion.button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <button onClick={reset} className="flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-gray-200 text-gray-500 font-bold hover:bg-gray-50 transition-all">
          <RotateCcw size={18} /> Reset
        </button>

        {!showHint && !answered && (
          <button onClick={() => setShowHint(true)} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-yellow-50 text-yellow-700 border-2 border-yellow-200 font-bold hover:bg-yellow-100 transition-all">
            💡 Hint
          </button>
        )}

        {!answered ? (
          <button
            onClick={checkAnswer}
            disabled={!selectedAnswer}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600 active:scale-[0.98] transition-all disabled:opacity-40"
          >
            <CheckCircle size={18} /> Check Answer
          </button>
        ) : (
          <button
            onClick={nextChallenge}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 active:scale-[0.98] transition-all"
          >
            <ArrowRight size={18} /> {challengeIndex < challenges.length - 1 ? "Next Challenge" : "Finish!"}
          </button>
        )}
      </div>

      {/* Hint */}
      <AnimatePresence>
        {showHint && !answered && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 p-4 rounded-xl bg-yellow-50 border border-yellow-200">
            <p className="text-yellow-800 text-sm">💡 {challenge.hint}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success / Incorrect */}
      <AnimatePresence>
        {answered && isCorrect && (
          <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="mt-4 p-5 rounded-xl bg-emerald-50 border border-emerald-200">
            <p className="text-emerald-800 font-bold text-lg mb-1">🎉 Correct!</p>
            <p className="text-emerald-700 text-sm">{challenge.successMessage}</p>
          </motion.div>
        )}
        {answered && !isCorrect && (
          <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="mt-4 p-5 rounded-xl bg-red-50 border border-red-200">
            <p className="text-red-800 font-bold text-lg mb-1">Not quite!</p>
            <p className="text-red-700 text-sm">The correct answer is <strong>{challenge.correctAnswer}</strong>. {challenge.successMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
