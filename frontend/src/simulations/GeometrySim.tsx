import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ArrowRight, CheckCircle, Lightbulb } from "lucide-react";

interface GeometrySimProps {
  onComplete: () => void;
}

type ShapeName = "circle" | "triangle" | "square" | "rectangle" | "pentagon" | "hexagon";

interface ShapeInfo {
  name: ShapeName;
  sides: number;
  corners: number;
  color: string;
  label: string;
}

const shapeData: ShapeInfo[] = [
  { name: "circle", sides: 0, corners: 0, color: "#FF6B6B", label: "Circle" },
  { name: "triangle", sides: 3, corners: 3, color: "#4ECDC4", label: "Triangle" },
  { name: "square", sides: 4, corners: 4, color: "#A78BFA", label: "Square" },
  { name: "rectangle", sides: 4, corners: 4, color: "#FFE66D", label: "Rectangle" },
  { name: "pentagon", sides: 5, corners: 5, color: "#FF9F43", label: "Pentagon" },
  { name: "hexagon", sides: 6, corners: 6, color: "#F472B6", label: "Hexagon" },
];

interface Challenge {
  type: "identify" | "count-sides" | "count-shapes" | "match-properties";
  instruction: string;
  hint: string;
  successMessage: string;
  correctAnswer: string;
  options?: string[];
  shapes?: ShapeName[];
  targetShape?: ShapeName;
  figureShapes?: { shape: ShapeName; count: number }[];
}

const challenges: Challenge[] = [
  {
    type: "identify",
    instruction: "Which shape has 3 sides and 3 corners?",
    hint: "Think of a shape that looks like a mountain or a slice of pizza!",
    successMessage: "That's right! A triangle has 3 sides and 3 corners! 🔺",
    correctAnswer: "Triangle",
    options: ["Circle", "Triangle", "Square", "Rectangle"],
    targetShape: "triangle",
  },
  {
    type: "count-sides",
    instruction: "How many sides does a square have?",
    hint: "A square looks like a window or a chessboard tile. Count each straight edge!",
    successMessage: "Correct! A square has 4 equal sides and 4 corners! ⬜",
    correctAnswer: "4",
    options: ["3", "4", "5", "6"],
    targetShape: "square",
  },
  {
    type: "count-shapes",
    instruction: "How many triangles can you see in this figure?",
    hint: "Look carefully — there are small triangles AND bigger ones made from smaller ones!",
    successMessage: "Well done! There are 5 triangles — 4 small ones and 1 big one made from all of them! 🎉",
    correctAnswer: "5",
    options: ["3", "4", "5", "6"],
    figureShapes: [{ shape: "triangle", count: 5 }],
  },
  {
    type: "identify",
    instruction: "Which shape has NO sides and NO corners?",
    hint: "This shape is perfectly round — like a ball or the sun!",
    successMessage: "Yes! A circle has no straight sides and no corners. It's perfectly round! ⭕",
    correctAnswer: "Circle",
    options: ["Triangle", "Square", "Circle", "Pentagon"],
    targetShape: "circle",
  },
  {
    type: "match-properties",
    instruction: "A rectangle has 4 sides. Which other shape also has exactly 4 sides?",
    hint: "Think about which shapes also have 4 straight edges...",
    successMessage: "Correct! Both a square and a rectangle have 4 sides and 4 corners! A square is actually a special rectangle where all sides are equal! 🟪",
    correctAnswer: "Square",
    options: ["Triangle", "Square", "Pentagon", "Circle"],
    targetShape: "square",
  },
];

function ShapeSVG({ shape, x, y, size, color, animate: shouldAnimate = true }: {
  shape: ShapeName; x: number; y: number; size: number; color: string; animate?: boolean;
}) {
  const half = size / 2;
  const wrapper = (child: React.ReactNode) =>
    shouldAnimate ? (
      <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
        {child}
      </motion.g>
    ) : <g>{child}</g>;

  switch (shape) {
    case "circle":
      return wrapper(<circle cx={x + half} cy={y + half} r={half * 0.9} fill={color} opacity={0.85} stroke={color} strokeWidth={2} />);
    case "triangle":
      return wrapper(
        <polygon
          points={`${x + half},${y + size * 0.08} ${x + size * 0.08},${y + size * 0.92} ${x + size * 0.92},${y + size * 0.92}`}
          fill={color} opacity={0.85} stroke={color} strokeWidth={2}
        />
      );
    case "square":
      return wrapper(
        <rect x={x + size * 0.1} y={y + size * 0.1} width={size * 0.8} height={size * 0.8} fill={color} opacity={0.85} stroke={color} strokeWidth={2} rx={2} />
      );
    case "rectangle":
      return wrapper(
        <rect x={x + size * 0.05} y={y + size * 0.2} width={size * 0.9} height={size * 0.6} fill={color} opacity={0.85} stroke={color} strokeWidth={2} rx={2} />
      );
    case "pentagon": {
      const pts = Array.from({ length: 5 }, (_, i) => {
        const angle = (i * 72 - 90) * (Math.PI / 180);
        return `${x + half + half * 0.85 * Math.cos(angle)},${y + half + half * 0.85 * Math.sin(angle)}`;
      }).join(" ");
      return wrapper(<polygon points={pts} fill={color} opacity={0.85} stroke={color} strokeWidth={2} />);
    }
    case "hexagon": {
      const pts = Array.from({ length: 6 }, (_, i) => {
        const angle = (i * 60 - 90) * (Math.PI / 180);
        return `${x + half + half * 0.85 * Math.cos(angle)},${y + half + half * 0.85 * Math.sin(angle)}`;
      }).join(" ");
      return wrapper(<polygon points={pts} fill={color} opacity={0.85} stroke={color} strokeWidth={2} />);
    }
    default:
      return null;
  }
}

// A compound figure made of 4 small triangles forming 1 large triangle
function TriangleFigure({ x, y, size }: { x: number; y: number; size: number }) {
  const colors = ["#FF6B6B", "#4ECDC4", "#A78BFA", "#FFE66D"];
  const mid = size / 2;
  return (
    <g>
      {/* Top small triangle */}
      <polygon points={`${x + mid},${y} ${x + mid / 2},${y + mid} ${x + mid * 1.5},${y + mid}`} fill={colors[0]} stroke="#fff" strokeWidth={2} opacity={0.8} />
      {/* Bottom-left small triangle */}
      <polygon points={`${x + mid / 2},${y + mid} ${x},${y + size} ${x + mid},${y + size}`} fill={colors[1]} stroke="#fff" strokeWidth={2} opacity={0.8} />
      {/* Bottom-right small triangle */}
      <polygon points={`${x + mid * 1.5},${y + mid} ${x + mid},${y + size} ${x + size},${y + size}`} fill={colors[2]} stroke="#fff" strokeWidth={2} opacity={0.8} />
      {/* Center inverted triangle */}
      <polygon points={`${x + mid / 2},${y + mid} ${x + mid * 1.5},${y + mid} ${x + mid},${y + size}`} fill={colors[3]} stroke="#fff" strokeWidth={2} opacity={0.8} />
      {/* Outline of big triangle */}
      <polygon points={`${x + mid},${y} ${x},${y + size} ${x + size},${y + size}`} fill="none" stroke="#6B7280" strokeWidth={2.5} />
    </g>
  );
}

export default function GeometrySim({ onComplete }: GeometrySimProps) {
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
        <p className="text-gray-500 mb-6">You've mastered shapes and geometry. Time for the quiz!</p>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Challenge progress */}
      <div className="flex items-center gap-2 mb-4">
        {challenges.map((_, i) => (
          <div key={i} className={`h-2 flex-1 rounded-full transition-colors ${
            i < challengeIndex ? "bg-purple-500" : i === challengeIndex ? "bg-purple-300" : "bg-gray-200"
          }`} />
        ))}
      </div>

      {/* Challenge instruction */}
      <div className="bg-purple-50 rounded-2xl p-5 mb-6">
        <div className="flex items-start gap-3">
          <Lightbulb size={22} className="text-purple-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-lg font-bold text-purple-800">Challenge {challengeIndex + 1} of {challenges.length}</p>
            <p className="text-purple-700 mt-1">{challenge.instruction}</p>
          </div>
        </div>
      </div>

      {/* Shape display area */}
      <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-4 mb-4">
        <div className="overflow-x-auto">
          <svg viewBox="0 0 500 200" className="w-full max-w-[500px] mx-auto" style={{ minHeight: 180 }}>
            {/* Show relevant shapes based on challenge type */}
            {challenge.type === "count-shapes" ? (
              <TriangleFigure x={175} y={15} size={150} />
            ) : challenge.targetShape ? (
              <>
                {/* Show all shapes in a row, highlight the target */}
                {shapeData.slice(0, 4).map((s, i) => (
                  <g key={s.name}>
                    <ShapeSVG
                      shape={s.name}
                      x={20 + i * 120}
                      y={30}
                      size={90}
                      color={s.color}
                      animate={true}
                    />
                    <text x={65 + i * 120} y={145} textAnchor="middle" fill="#6B7280" fontSize="12" fontWeight="bold">
                      {s.label}
                    </text>
                    {answered && s.name === challenge.targetShape && (
                      <motion.circle
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        cx={65 + i * 120}
                        cy={75}
                        r={55}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth={3}
                        strokeDasharray="8 4"
                      />
                    )}
                  </g>
                ))}
              </>
            ) : (
              <>
                {shapeData.map((s, i) => (
                  <g key={s.name}>
                    <ShapeSVG
                      shape={s.name}
                      x={10 + (i % 3) * 165}
                      y={10 + Math.floor(i / 3) * 100}
                      size={70}
                      color={s.color}
                    />
                    <text
                      x={45 + (i % 3) * 165}
                      y={90 + Math.floor(i / 3) * 100}
                      textAnchor="middle"
                      fill="#6B7280"
                      fontSize="10"
                      fontWeight="bold"
                    >
                      {s.label}: {s.sides} sides
                    </text>
                  </g>
                ))}
              </>
            )}
          </svg>
        </div>

        {/* Shape properties legend (for identify challenges) */}
        {(challenge.type === "identify" || challenge.type === "match-properties") && !answered && (
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            {shapeData.slice(0, 4).map((s) => (
              <span key={s.name} className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: `${s.color}20`, color: s.color }}>
                {s.label}: {s.sides} sides, {s.corners} corners
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Answer options */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {challenge.options?.map((option) => {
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
                  ? "border-purple-400 bg-purple-50 text-purple-800"
                  : "border-gray-200 hover:border-purple-300 text-gray-700"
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
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-purple-500 text-white font-bold hover:bg-purple-600 active:scale-[0.98] transition-all disabled:opacity-40"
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
