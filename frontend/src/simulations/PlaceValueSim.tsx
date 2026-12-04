import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ArrowRight, CheckCircle, Lightbulb } from "lucide-react";

interface PlaceValueSimProps {
  onComplete: () => void;
}

interface Challenge {
  instruction: string;
  targetNumber: number;
  hint: string;
  successMessage: string;
}

const challenges: Challenge[] = [
  {
    instruction: "Can you represent the number 243?",
    targetNumber: 243,
    hint: "You need 2 hundreds, 4 tens, and 3 ones!",
    successMessage: "Fantastic! You built 243 using 2 hundreds, 4 tens and 3 ones!",
  },
  {
    instruction: "Now try building the number 150!",
    targetNumber: 150,
    hint: "You need 1 hundred and 5 tens. No ones needed!",
    successMessage: "Great job! 150 = 1 hundred + 5 tens + 0 ones!",
  },
  {
    instruction: "Build the number 307. Notice something special?",
    targetNumber: 307,
    hint: "3 hundreds and 7 ones. The tens place is empty — it has 0 tens!",
    successMessage: "Well done! 307 has 0 in the tens place. That's perfectly fine!",
  },
  {
    instruction: "What happens when you add one more ten to 290?",
    targetNumber: 300,
    hint: "290 + 10 = 300. When tens reach 10, they regroup into 1 hundred!",
    successMessage: "Amazing! 290 + 10 = 300. The 10 tens became 1 more hundred!",
  },
];

// SVG block components
function HundredBlock({ x, y, onClick }: { x: number; y: number; onClick?: () => void }) {
  return (
    <motion.g
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0 }}
      transition={{ type: "spring", stiffness: 300 }}
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      <rect x={x} y={y} width={50} height={50} rx={4} fill="#818cf8" stroke="#6366f1" strokeWidth={1.5} />
      {/* Grid lines */}
      {[1,2,3,4,5,6,7,8,9].map(i => (
        <line key={`h${i}`} x1={x + i*5} y1={y} x2={x + i*5} y2={y+50} stroke="#6366f1" strokeWidth={0.3} opacity={0.5} />
      ))}
      {[1,2,3,4,5,6,7,8,9].map(i => (
        <line key={`v${i}`} x1={x} y1={y + i*5} x2={x+50} y2={y + i*5} stroke="#6366f1" strokeWidth={0.3} opacity={0.5} />
      ))}
      <text x={x+25} y={y+30} textAnchor="middle" fill="white" fontSize={14} fontWeight="bold">100</text>
    </motion.g>
  );
}

function TenBlock({ x, y, onClick }: { x: number; y: number; onClick?: () => void }) {
  return (
    <motion.g
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0 }}
      transition={{ type: "spring", stiffness: 300 }}
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      <rect x={x} y={y} width={14} height={50} rx={3} fill="#34d399" stroke="#10b981" strokeWidth={1.5} />
      {[1,2,3,4,5,6,7,8,9].map(i => (
        <line key={i} x1={x} y1={y + i*5} x2={x+14} y2={y + i*5} stroke="#10b981" strokeWidth={0.3} opacity={0.5} />
      ))}
      <text x={x+7} y={y+30} textAnchor="middle" fill="white" fontSize={8} fontWeight="bold">10</text>
    </motion.g>
  );
}

function OneBlock({ x, y, onClick }: { x: number; y: number; onClick?: () => void }) {
  return (
    <motion.g
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0 }}
      transition={{ type: "spring", stiffness: 300 }}
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      <rect x={x} y={y} width={14} height={14} rx={3} fill="#fbbf24" stroke="#f59e0b" strokeWidth={1.5} />
      <text x={x+7} y={y+11} textAnchor="middle" fill="white" fontSize={7} fontWeight="bold">1</text>
    </motion.g>
  );
}

export default function PlaceValueSim({ onComplete }: PlaceValueSimProps) {
  const [hundreds, setHundreds] = useState(0);
  const [tens, setTens] = useState(0);
  const [ones, setOnes] = useState(0);
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [completed, setCompleted] = useState(false);

  const totalValue = hundreds * 100 + tens * 10 + ones;
  const challenge = challenges[challengeIndex];

  const reset = useCallback(() => {
    setHundreds(0);
    setTens(0);
    setOnes(0);
    setShowHint(false);
    setShowSuccess(false);
  }, []);

  const checkAnswer = useCallback(() => {
    if (totalValue === challenge.targetNumber) {
      setShowSuccess(true);
    }
  }, [totalValue, challenge]);

  const nextChallenge = useCallback(() => {
    if (challengeIndex < challenges.length - 1) {
      setChallengeIndex(challengeIndex + 1);
      reset();
    } else {
      setCompleted(true);
      onComplete();
    }
  }, [challengeIndex, reset, onComplete]);

  // Auto-regroup: 10 ones → 1 ten
  const addOne = () => {
    if (ones < 9) {
      setOnes(ones + 1);
    } else {
      setOnes(0);
      if (tens < 9) {
        setTens(tens + 1);
      } else {
        setTens(0);
        setHundreds(hundreds + 1);
      }
    }
  };

  const addTen = () => {
    if (tens < 9) {
      setTens(tens + 1);
    } else {
      setTens(0);
      setHundreds(hundreds + 1);
    }
  };

  const addHundred = () => {
    if (hundreds < 9) {
      setHundreds(hundreds + 1);
    }
  };

  const removeOne = () => { if (ones > 0) setOnes(ones - 1); };
  const removeTen = () => { if (tens > 0) setTens(tens - 1); };
  const removeHundred = () => { if (hundreds > 0) setHundreds(hundreds - 1); };

  if (completed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-10"
      >
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">All Challenges Complete!</h3>
        <p className="text-gray-500 mb-6">
          You've mastered place value with hundreds, tens and ones. Time for the quiz!
        </p>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Challenge progress */}
      <div className="flex items-center gap-2 mb-4">
        {challenges.map((_, i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full transition-colors ${
              i < challengeIndex
                ? "bg-indigo-500"
                : i === challengeIndex
                ? "bg-indigo-300"
                : "bg-gray-200"
            }`}
          />
        ))}
      </div>

      {/* Challenge instruction */}
      <div className="bg-indigo-50 rounded-2xl p-5 mb-6">
        <div className="flex items-start gap-3">
          <Lightbulb size={22} className="text-indigo-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-lg font-bold text-indigo-800">
              Challenge {challengeIndex + 1} of {challenges.length}
            </p>
            <p className="text-indigo-700 mt-1">{challenge.instruction}</p>
          </div>
        </div>
      </div>

      {/* Block workspace */}
      <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-4 mb-4">
        {/* Number display */}
        <div className="text-center mb-4">
          <motion.div
            key={totalValue}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="inline-block"
          >
            <span className="text-5xl font-bold tracking-wider">
              <span className="text-indigo-500">{hundreds}</span>
              <span className="text-emerald-500">{tens}</span>
              <span className="text-amber-500">{ones}</span>
            </span>
          </motion.div>
          <div className="flex justify-center gap-6 mt-1 text-xs text-gray-400">
            <span>Hundreds</span>
            <span>Tens</span>
            <span>Ones</span>
          </div>
        </div>

        {/* SVG Workspace */}
        <div className="overflow-x-auto">
          <svg viewBox="0 0 500 140" className="w-full max-w-[500px] mx-auto" style={{ minHeight: 140 }}>
            {/* Column labels */}
            <text x="80" y="15" textAnchor="middle" fill="#6366f1" fontSize="12" fontWeight="bold">Hundreds</text>
            <text x="250" y="15" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="bold">Tens</text>
            <text x="420" y="15" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="bold">Ones</text>

            {/* Column separators */}
            <line x1="165" y1="5" x2="165" y2="135" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="4" />
            <line x1="335" y1="5" x2="335" y2="135" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="4" />

            {/* Render blocks */}
            <AnimatePresence>
              {Array.from({ length: hundreds }).map((_, i) => (
                <HundredBlock
                  key={`h-${i}`}
                  x={10 + (i % 3) * 55}
                  y={25 + Math.floor(i / 3) * 55}
                  onClick={removeHundred}
                />
              ))}
              {Array.from({ length: tens }).map((_, i) => (
                <TenBlock
                  key={`t-${i}`}
                  x={175 + (i % 9) * 17}
                  y={25 + Math.floor(i / 9) * 55}
                  onClick={removeTen}
                />
              ))}
              {Array.from({ length: ones }).map((_, i) => (
                <OneBlock
                  key={`o-${i}`}
                  x={345 + (i % 5) * 17}
                  y={25 + Math.floor(i / 5) * 17}
                  onClick={removeOne}
                />
              ))}
            </AnimatePresence>
          </svg>
        </div>

        {/* Place value breakdown */}
        <div className="flex justify-center gap-2 mt-3 text-sm">
          <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-600 font-mono font-bold">
            {hundreds} × 100 = {hundreds * 100}
          </span>
          <span className="text-gray-300">+</span>
          <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-600 font-mono font-bold">
            {tens} × 10 = {tens * 10}
          </span>
          <span className="text-gray-300">+</span>
          <span className="px-3 py-1 rounded-lg bg-amber-50 text-amber-600 font-mono font-bold">
            {ones} × 1 = {ones}
          </span>
          <span className="text-gray-300">=</span>
          <span className="px-3 py-1 rounded-lg bg-gray-100 text-gray-800 font-mono font-bold">
            {totalValue}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="flex flex-col gap-2">
          <button
            onClick={addHundred}
            className="py-3 rounded-xl bg-indigo-500 text-white font-bold hover:bg-indigo-600 active:scale-95 transition-all text-sm"
          >
            + Hundred
          </button>
          <button
            onClick={removeHundred}
            disabled={hundreds === 0}
            className="py-2 rounded-xl border-2 border-indigo-200 text-indigo-500 font-bold hover:bg-indigo-50 disabled:opacity-30 transition-all text-sm"
          >
            − Hundred
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={addTen}
            className="py-3 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 active:scale-95 transition-all text-sm"
          >
            + Ten
          </button>
          <button
            onClick={removeTen}
            disabled={tens === 0}
            className="py-2 rounded-xl border-2 border-emerald-200 text-emerald-500 font-bold hover:bg-emerald-50 disabled:opacity-30 transition-all text-sm"
          >
            − Ten
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={addOne}
            className="py-3 rounded-xl bg-amber-500 text-white font-bold hover:bg-amber-600 active:scale-95 transition-all text-sm"
          >
            + One
          </button>
          <button
            onClick={removeOne}
            disabled={ones === 0}
            className="py-2 rounded-xl border-2 border-amber-200 text-amber-500 font-bold hover:bg-amber-50 disabled:opacity-30 transition-all text-sm"
          >
            − One
          </button>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
        <button
          onClick={reset}
          className="flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-gray-200 text-gray-500 font-bold hover:bg-gray-50 transition-all"
        >
          <RotateCcw size={18} /> Reset
        </button>

        {!showHint && !showSuccess && (
          <button
            onClick={() => setShowHint(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-yellow-50 text-yellow-700 border-2 border-yellow-200 font-bold hover:bg-yellow-100 transition-all"
          >
            💡 Hint
          </button>
        )}

        {!showSuccess && (
          <button
            onClick={checkAnswer}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-500 text-white font-bold hover:bg-indigo-600 active:scale-[0.98] transition-all"
          >
            <CheckCircle size={18} /> Check Answer
          </button>
        )}

        {showSuccess && (
          <button
            onClick={nextChallenge}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 active:scale-[0.98] transition-all"
          >
            <ArrowRight size={18} />
            {challengeIndex < challenges.length - 1 ? "Next Challenge" : "Finish!"}
          </button>
        )}
      </div>

      {/* Hint */}
      <AnimatePresence>
        {showHint && !showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 p-4 rounded-xl bg-yellow-50 border border-yellow-200"
          >
            <p className="text-yellow-800 text-sm">💡 {challenge.hint}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success message */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            className="mt-4 p-5 rounded-xl bg-emerald-50 border border-emerald-200"
          >
            <p className="text-emerald-800 font-bold text-lg mb-1">🎉 Correct!</p>
            <p className="text-emerald-700 text-sm">{challenge.successMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Incorrect feedback */}
      <AnimatePresence>
        {!showSuccess && totalValue > 0 && totalValue !== challenge.targetNumber && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-center text-sm text-gray-400"
          >
            Your number: {totalValue} — Target: {challenge.targetNumber}
            {totalValue < challenge.targetNumber ? " (need more!)" : " (too many!)"}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
