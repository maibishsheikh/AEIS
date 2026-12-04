import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ArrowRight, CheckCircle, Lightbulb, Plus, Minus } from "lucide-react";

interface AddSubSimProps {
  onComplete: () => void;
}

interface Challenge {
  num1: number;
  num2: number;
  operation: "add" | "subtract";
  instruction: string;
  explanation: string;
}

const challenges: Challenge[] = [
  {
    num1: 34, num2: 25, operation: "add",
    instruction: "Let's add 34 + 25. No regrouping needed!",
    explanation: "34 + 25: Ones: 4 + 5 = 9. Tens: 3 + 2 = 5. Answer: 59!"
  },
  {
    num1: 43, num2: 28, operation: "add",
    instruction: "Now try 43 + 28. Watch what happens to the ones!",
    explanation: "43 + 28: Ones: 3 + 8 = 11. Regroup! 1 one left, carry 1 ten. Tens: 4 + 2 + 1 = 7. Answer: 71!"
  },
  {
    num1: 67, num2: 24, operation: "subtract",
    instruction: "Let's subtract: 67 - 24. Take away blocks!",
    explanation: "67 - 24: Ones: 7 - 4 = 3. Tens: 6 - 2 = 4. Answer: 43!"
  },
  {
    num1: 52, num2: 27, operation: "subtract",
    instruction: "Try 52 - 27. You'll need to borrow!",
    explanation: "52 - 27: Ones: 2 - 7... can't do it! Borrow 1 ten. Now 12 - 7 = 5 ones. Tens: 4 - 2 = 2. Answer: 25!"
  },
];

export default function AddSubSim({ onComplete }: AddSubSimProps) {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [showResult, setShowResult] = useState<"correct" | "incorrect" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [numberLinePos, setNumberLinePos] = useState(0);
  const [showNumberLine, setShowNumberLine] = useState(false);

  const challenge = challenges[challengeIndex];
  const correctAnswer = challenge.operation === "add"
    ? challenge.num1 + challenge.num2
    : challenge.num1 - challenge.num2;

  // Break down the numbers for visualization
  const num1Tens = Math.floor(challenge.num1 / 10);
  const num1Ones = challenge.num1 % 10;
  const num2Tens = Math.floor(challenge.num2 / 10);
  const num2Ones = challenge.num2 % 10;

  const checkAnswer = useCallback(() => {
    const parsed = parseInt(userAnswer);
    if (parsed === correctAnswer) {
      setShowResult("correct");
    } else {
      setShowResult("incorrect");
    }
  }, [userAnswer, correctAnswer]);

  const nextChallenge = useCallback(() => {
    if (challengeIndex < challenges.length - 1) {
      setChallengeIndex(challengeIndex + 1);
      setUserAnswer("");
      setShowResult(null);
      setShowHint(false);
      setShowNumberLine(false);
      setNumberLinePos(0);
    } else {
      setCompleted(true);
      onComplete();
    }
  }, [challengeIndex, onComplete]);

  const reset = useCallback(() => {
    setUserAnswer("");
    setShowResult(null);
    setShowHint(false);
    setNumberLinePos(0);
  }, []);

  if (completed) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">All Challenges Complete!</h3>
        <p className="text-gray-500 mb-6">You can add and subtract with regrouping. Time for the quiz!</p>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div className="flex items-center gap-2 mb-4">
        {challenges.map((_, i) => (
          <div key={i} className={`h-2 flex-1 rounded-full transition-colors ${
            i < challengeIndex ? "bg-emerald-500" : i === challengeIndex ? "bg-emerald-300" : "bg-gray-200"
          }`} />
        ))}
      </div>

      {/* Instruction */}
      <div className="bg-emerald-50 rounded-2xl p-5 mb-6">
        <div className="flex items-start gap-3">
          <Lightbulb size={22} className="text-emerald-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-lg font-bold text-emerald-800">Challenge {challengeIndex + 1} of {challenges.length}</p>
            <p className="text-emerald-700 mt-1">{challenge.instruction}</p>
          </div>
        </div>
      </div>

      {/* Visual representation */}
      <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-5 mb-5">
        {/* The problem */}
        <div className="text-center mb-6">
          <div className="text-4xl font-bold text-gray-800 font-mono tracking-wide">
            {challenge.num1} {challenge.operation === "add" ? "+" : "−"} {challenge.num2} = ?
          </div>
        </div>

        {/* Block visualization */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Number 1 blocks */}
          <div className="bg-blue-50 rounded-xl p-4">
            <p className="text-sm font-bold text-blue-600 mb-2 text-center">{challenge.num1}</p>
            <div className="flex justify-center gap-3">
              <div>
                <div className="flex gap-0.5 mb-1">
                  {Array.from({ length: num1Tens }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="w-3 h-10 rounded bg-blue-400"
                    />
                  ))}
                </div>
                <p className="text-[10px] text-blue-400 text-center">{num1Tens} tens</p>
              </div>
              <div>
                <div className="flex flex-wrap gap-0.5 mb-1 max-w-[60px]">
                  {Array.from({ length: num1Ones }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.05 + 0.2 }}
                      className="w-3 h-3 rounded bg-blue-300"
                    />
                  ))}
                </div>
                <p className="text-[10px] text-blue-400 text-center">{num1Ones} ones</p>
              </div>
            </div>
          </div>

          {/* Number 2 blocks */}
          <div className="bg-purple-50 rounded-xl p-4">
            <p className="text-sm font-bold text-purple-600 mb-2 text-center">{challenge.num2}</p>
            <div className="flex justify-center gap-3">
              <div>
                <div className="flex gap-0.5 mb-1">
                  {Array.from({ length: num2Tens }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.05 + 0.4 }}
                      className="w-3 h-10 rounded bg-purple-400"
                    />
                  ))}
                </div>
                <p className="text-[10px] text-purple-400 text-center">{num2Tens} tens</p>
              </div>
              <div>
                <div className="flex flex-wrap gap-0.5 mb-1 max-w-[60px]">
                  {Array.from({ length: num2Ones }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.05 + 0.6 }}
                      className="w-3 h-3 rounded bg-purple-300"
                    />
                  ))}
                </div>
                <p className="text-[10px] text-purple-400 text-center">{num2Ones} ones</p>
              </div>
            </div>
          </div>
        </div>

        {/* Step-by-step breakdown */}
        <div className="bg-gray-50 rounded-xl p-4 text-sm">
          <p className="font-bold text-gray-600 mb-2">Step by step:</p>
          <div className="space-y-1">
            <p className="text-gray-600">
              <span className="font-mono font-bold">Ones:</span>{" "}
              {challenge.operation === "add"
                ? `${num1Ones} + ${num2Ones} = ${num1Ones + num2Ones}`
                : `${num1Ones} − ${num2Ones}${num1Ones < num2Ones ? " → need to borrow!" : ` = ${num1Ones - num2Ones}`}`}
              {challenge.operation === "add" && num1Ones + num2Ones >= 10 && " → regroup!"}
            </p>
            <p className="text-gray-600">
              <span className="font-mono font-bold">Tens:</span>{" "}
              {challenge.operation === "add"
                ? `${num1Tens} + ${num2Tens}${num1Ones + num2Ones >= 10 ? " + 1 (carry)" : ""} = ?`
                : `${num1Tens}${num1Ones < num2Ones ? " − 1 (borrow)" : ""} − ${num2Tens} = ?`}
            </p>
          </div>
        </div>
      </div>

      {/* Number line toggle */}
      <button
        onClick={() => setShowNumberLine(!showNumberLine)}
        className="mb-4 text-sm text-emerald-600 font-medium hover:underline"
      >
        {showNumberLine ? "Hide" : "Show"} number line helper
      </button>

      {/* Number line */}
      <AnimatePresence>
        {showNumberLine && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-4"
          >
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <p className="text-xs text-gray-400 mb-2">
                Click the arrows to jump on the number line:
              </p>
              <svg viewBox="0 0 500 60" className="w-full">
                {/* Line */}
                <line x1="20" y1="40" x2="480" y2="40" stroke="#d1d5db" strokeWidth="2" />
                {/* Ticks and labels */}
                {Array.from({ length: 11 }).map((_, i) => {
                  const val = Math.max(0, challenge.num1 - 20) + i * (challenge.operation === "add" ? (challenge.num2 + 20) / 10 : (challenge.num2 + 20) / 10);
                  const roundedVal = Math.round(val / 5) * 5;
                  return (
                    <g key={i}>
                      <line x1={20 + i * 46} y1="35" x2={20 + i * 46} y2="45" stroke="#9ca3af" strokeWidth="1.5" />
                      <text x={20 + i * 46} y="55" textAnchor="middle" fill="#9ca3af" fontSize="9">
                        {roundedVal}
                      </text>
                    </g>
                  );
                })}
                {/* Frog position */}
                <motion.g
                  animate={{ x: numberLinePos * 46 }}
                  transition={{ type: "spring" }}
                >
                  <text x="20" y="28" textAnchor="middle" fontSize="20">🐸</text>
                </motion.g>
              </svg>
              <div className="flex justify-center gap-3 mt-2">
                <button
                  onClick={() => setNumberLinePos(Math.max(0, numberLinePos - 1))}
                  className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100"
                >
                  <Minus size={16} />
                </button>
                <span className="py-2 px-3 text-sm font-mono text-gray-600">
                  Position: {numberLinePos}
                </span>
                <button
                  onClick={() => setNumberLinePos(Math.min(10, numberLinePos + 1))}
                  className="p-2 rounded-lg bg-emerald-50 text-emerald-500 hover:bg-emerald-100"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Answer input */}
      <div className="flex gap-3 mb-4">
        <input
          type="number"
          value={userAnswer}
          onChange={(e) => { setUserAnswer(e.target.value); setShowResult(null); }}
          placeholder="Type your answer..."
          className="flex-1 px-5 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-400 focus:outline-none text-2xl font-bold text-center font-mono"
          onKeyDown={(e) => { if (e.key === "Enter") checkAnswer(); }}
        />
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <button onClick={reset} className="flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-gray-200 text-gray-500 font-bold hover:bg-gray-50 transition-all">
          <RotateCcw size={18} /> Reset
        </button>
        {!showHint && !showResult && (
          <button onClick={() => setShowHint(true)} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-yellow-50 text-yellow-700 border-2 border-yellow-200 font-bold hover:bg-yellow-100 transition-all">
            💡 Hint
          </button>
        )}
        {showResult !== "correct" && (
          <button onClick={checkAnswer} disabled={!userAnswer} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 active:scale-[0.98] disabled:opacity-40 transition-all">
            <CheckCircle size={18} /> Check
          </button>
        )}
        {showResult === "correct" && (
          <button onClick={nextChallenge} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 active:scale-[0.98] transition-all">
            <ArrowRight size={18} /> {challengeIndex < challenges.length - 1 ? "Next" : "Finish!"}
          </button>
        )}
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {showHint && showResult !== "correct" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 p-4 rounded-xl bg-yellow-50 border border-yellow-200">
            <p className="text-yellow-800 text-sm">💡 {challenge.explanation}</p>
          </motion.div>
        )}
        {showResult === "correct" && (
          <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="mt-4 p-5 rounded-xl bg-emerald-50 border border-emerald-200">
            <p className="text-emerald-800 font-bold text-lg mb-1">🎉 Correct!</p>
            <p className="text-emerald-700 text-sm">{challenge.explanation}</p>
          </motion.div>
        )}
        {showResult === "incorrect" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200">
            <p className="text-red-800 font-bold mb-1">Not quite! Try again.</p>
            <p className="text-red-700 text-sm">Your answer was {userAnswer}. Look at the blocks and try once more!</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
