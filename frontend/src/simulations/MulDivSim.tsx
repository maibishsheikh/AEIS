import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ArrowRight, CheckCircle, Lightbulb } from "lucide-react";

interface MulDivSimProps {
  onComplete: () => void;
}

type Mode = "multiplication" | "division";

interface Challenge {
  mode: Mode;
  instruction: string;
  groups: number;
  perGroup: number;
  total: number;
  explanation: string;
}

const challenges: Challenge[] = [
  {
    mode: "multiplication",
    instruction: "Make 3 groups with 4 apples in each. How many apples in total?",
    groups: 3, perGroup: 4, total: 12,
    explanation: "3 groups of 4: 4 + 4 + 4 = 12. We write this as 3 × 4 = 12!"
  },
  {
    mode: "multiplication",
    instruction: "Make 5 groups with 2 stars in each. What's the total?",
    groups: 5, perGroup: 2, total: 10,
    explanation: "5 groups of 2: 2 + 2 + 2 + 2 + 2 = 10. That's 5 × 2 = 10!"
  },
  {
    mode: "division",
    instruction: "Share 12 apples equally among 3 children. How many does each get?",
    groups: 3, perGroup: 4, total: 12,
    explanation: "12 ÷ 3 = 4. Each child gets 4 apples. Fair sharing!"
  },
  {
    mode: "division",
    instruction: "Put 15 stars into groups of 5. How many groups can you make?",
    groups: 3, perGroup: 5, total: 15,
    explanation: "15 ÷ 5 = 3. We can make 3 groups of 5!"
  },
];

const emojis = ["🍎", "⭐", "🍎", "⭐"];

export default function MulDivSim({ onComplete }: MulDivSimProps) {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [numGroups, setNumGroups] = useState(1);
  const [itemsPerGroup, setItemsPerGroup] = useState(1);
  const [userAnswer, setUserAnswer] = useState("");
  const [showResult, setShowResult] = useState<"correct" | "incorrect" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);
  // For division: distributed items per container
  const [divContainers, setDivContainers] = useState<number[]>([]);

  const challenge = challenges[challengeIndex];
  const emoji = emojis[challengeIndex];
  const totalItems = numGroups * itemsPerGroup;

  // Initialize division containers
  const initDivContainers = useCallback(() => {
    setDivContainers(Array(challenge.groups).fill(0));
  }, [challenge.groups]);

  const addToContainer = (index: number) => {
    const totalDistributed = divContainers.reduce((s, c) => s + c, 0);
    if (totalDistributed < challenge.total) {
      const newContainers = [...divContainers];
      newContainers[index]++;
      setDivContainers(newContainers);
    }
  };

  const removeFromContainer = (index: number) => {
    if (divContainers[index] > 0) {
      const newContainers = [...divContainers];
      newContainers[index]--;
      setDivContainers(newContainers);
    }
  };

  const distributeEvenly = () => {
    const each = Math.floor(challenge.total / challenge.groups);
    setDivContainers(Array(challenge.groups).fill(each));
  };

  const checkAnswer = useCallback(() => {
    const parsed = parseInt(userAnswer);
    let correct: number;
    if (challenge.mode === "multiplication") {
      correct = challenge.total;
    } else {
      correct = challenge.perGroup;
    }
    if (parsed === correct) {
      setShowResult("correct");
    } else {
      setShowResult("incorrect");
    }
  }, [userAnswer, challenge]);

  const nextChallenge = useCallback(() => {
    if (challengeIndex < challenges.length - 1) {
      setChallengeIndex(challengeIndex + 1);
      setUserAnswer("");
      setShowResult(null);
      setShowHint(false);
      setNumGroups(1);
      setItemsPerGroup(1);
      setDivContainers([]);
    } else {
      setCompleted(true);
      onComplete();
    }
  }, [challengeIndex, onComplete]);

  const reset = useCallback(() => {
    setUserAnswer("");
    setShowResult(null);
    setShowHint(false);
    setNumGroups(1);
    setItemsPerGroup(1);
    setDivContainers([]);
  }, []);

  // Initialize division containers when switching to division
  useState(() => {
    if (challenge.mode === "division" && divContainers.length === 0) {
      initDivContainers();
    }
  });

  if (completed) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">All Challenges Complete!</h3>
        <p className="text-gray-500 mb-6">You understand multiplication and division. Time for the quiz!</p>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div className="flex items-center gap-2 mb-4">
        {challenges.map((_, i) => (
          <div key={i} className={`h-2 flex-1 rounded-full transition-colors ${
            i < challengeIndex ? "bg-amber-500" : i === challengeIndex ? "bg-amber-300" : "bg-gray-200"
          }`} />
        ))}
      </div>

      {/* Mode indicator */}
      <div className="flex gap-2 mb-4">
        <span className={`px-3 py-1 rounded-full text-sm font-bold ${
          challenge.mode === "multiplication" ? "bg-amber-100 text-amber-700" : "bg-purple-100 text-purple-700"
        }`}>
          {challenge.mode === "multiplication" ? "✕ Multiplication" : "÷ Division"}
        </span>
      </div>

      {/* Instruction */}
      <div className="bg-amber-50 rounded-2xl p-5 mb-6">
        <div className="flex items-start gap-3">
          <Lightbulb size={22} className="text-amber-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-lg font-bold text-amber-800">Challenge {challengeIndex + 1} of {challenges.length}</p>
            <p className="text-amber-700 mt-1">{challenge.instruction}</p>
          </div>
        </div>
      </div>

      {/* Simulation area */}
      <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-5 mb-5">
        {challenge.mode === "multiplication" ? (
          /* MULTIPLICATION VIEW */
          <div>
            {/* Controls */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-amber-50 rounded-xl p-4 text-center">
                <p className="text-sm font-bold text-amber-600 mb-2">Number of Groups</p>
                <div className="flex items-center justify-center gap-3">
                  <button onClick={() => setNumGroups(Math.max(1, numGroups - 1))} className="w-10 h-10 rounded-full bg-amber-200 text-amber-700 font-bold text-xl hover:bg-amber-300 transition-colors">−</button>
                  <span className="text-3xl font-bold text-amber-700 w-8 text-center">{numGroups}</span>
                  <button onClick={() => setNumGroups(Math.min(10, numGroups + 1))} className="w-10 h-10 rounded-full bg-amber-200 text-amber-700 font-bold text-xl hover:bg-amber-300 transition-colors">+</button>
                </div>
              </div>
              <div className="bg-orange-50 rounded-xl p-4 text-center">
                <p className="text-sm font-bold text-orange-600 mb-2">Items per Group</p>
                <div className="flex items-center justify-center gap-3">
                  <button onClick={() => setItemsPerGroup(Math.max(1, itemsPerGroup - 1))} className="w-10 h-10 rounded-full bg-orange-200 text-orange-700 font-bold text-xl hover:bg-orange-300 transition-colors">−</button>
                  <span className="text-3xl font-bold text-orange-700 w-8 text-center">{itemsPerGroup}</span>
                  <button onClick={() => setItemsPerGroup(Math.min(10, itemsPerGroup + 1))} className="w-10 h-10 rounded-full bg-orange-200 text-orange-700 font-bold text-xl hover:bg-orange-300 transition-colors">+</button>
                </div>
              </div>
            </div>

            {/* Visual groups */}
            <div className="flex flex-wrap justify-center gap-3 mb-4">
              {Array.from({ length: numGroups }).map((_, gi) => (
                <motion.div
                  key={gi}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: gi * 0.1 }}
                  className="bg-amber-50 rounded-xl p-3 border-2 border-amber-200 min-w-[80px]"
                >
                  <div className="flex flex-wrap gap-1 justify-center mb-1">
                    {Array.from({ length: itemsPerGroup }).map((_, ii) => (
                      <motion.span
                        key={ii}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: gi * 0.1 + ii * 0.05 }}
                        className="text-xl"
                      >
                        {emoji}
                      </motion.span>
                    ))}
                  </div>
                  <p className="text-[10px] text-amber-500 text-center">Group {gi + 1}</p>
                </motion.div>
              ))}
            </div>

            {/* Equation display */}
            <div className="text-center space-y-1">
              <p className="text-sm text-gray-500">
                {Array.from({ length: numGroups }).map((_, i) => (
                  <span key={i}>
                    {i > 0 && " + "}{itemsPerGroup}
                  </span>
                ))}
                {" = "}
                <span className="font-bold text-gray-800">{totalItems}</span>
              </p>
              <p className="text-xl font-bold text-gray-800 font-mono">
                {numGroups} × {itemsPerGroup} = {totalItems}
              </p>
            </div>
          </div>
        ) : (
          /* DIVISION VIEW */
          <div>
            {/* Items to distribute */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4 text-center">
              <p className="text-sm font-bold text-gray-600 mb-2">
                {challenge.total} items to share
              </p>
              <div className="flex flex-wrap justify-center gap-1">
                {Array.from({ length: challenge.total }).map((_, i) => {
                  const distributed = divContainers.reduce((s, c) => s + c, 0);
                  const isDistributed = i < distributed;
                  return (
                    <motion.span
                      key={i}
                      className={`text-xl transition-opacity ${isDistributed ? "opacity-30" : "opacity-100"}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      {emoji}
                    </motion.span>
                  );
                })}
              </div>
              <p className="text-xs text-gray-400 mt-2">
                {challenge.total - divContainers.reduce((s, c) => s + c, 0)} left to share
              </p>
            </div>

            {/* Containers */}
            <div className="flex flex-wrap justify-center gap-3 mb-4">
              {(divContainers.length > 0 ? divContainers : Array(challenge.groups).fill(0)).map((count, ci) => (
                <motion.div
                  key={ci}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: ci * 0.1 }}
                  className="bg-purple-50 rounded-xl p-3 border-2 border-purple-200 min-w-[90px] text-center"
                >
                  <p className="text-xs font-bold text-purple-500 mb-2">
                    {challenge.instruction.includes("children") ? `Child ${ci + 1}` : `Group ${ci + 1}`}
                  </p>
                  <div className="flex flex-wrap gap-1 justify-center mb-2 min-h-[30px]">
                    {Array.from({ length: count }).map((_, ii) => (
                      <span key={ii} className="text-lg">{emoji}</span>
                    ))}
                  </div>
                  <div className="flex justify-center gap-1">
                    <button
                      onClick={() => addToContainer(ci)}
                      className="px-2 py-0.5 text-xs rounded bg-purple-200 text-purple-700 hover:bg-purple-300"
                    >+1</button>
                    <button
                      onClick={() => removeFromContainer(ci)}
                      className="px-2 py-0.5 text-xs rounded bg-gray-200 text-gray-600 hover:bg-gray-300"
                    >−1</button>
                  </div>
                  <p className="text-sm font-bold text-purple-700 mt-1">{count}</p>
                </motion.div>
              ))}
            </div>

            {/* Auto-distribute button */}
            <div className="text-center mb-3">
              <button
                onClick={distributeEvenly}
                className="px-4 py-2 rounded-xl bg-purple-100 text-purple-600 font-bold text-sm hover:bg-purple-200 transition-colors"
              >
                Share Equally ✨
              </button>
            </div>

            {/* Check if equal */}
            {divContainers.length > 0 && divContainers.reduce((s, c) => s + c, 0) === challenge.total && (
              <div className="text-center">
                {divContainers.every(c => c === divContainers[0]) ? (
                  <p className="text-sm text-emerald-600 font-bold">✓ Equal shares! Each has {divContainers[0]}</p>
                ) : (
                  <p className="text-sm text-red-500 font-bold">✗ Not equal yet. Try again!</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Answer input */}
      <div className="mb-4">
        <label className="text-sm font-bold text-gray-600 mb-1 block">
          {challenge.mode === "multiplication"
            ? "How many items in total?"
            : challenge.instruction.includes("each") ? "How many does each get?" : "How many groups?"}
        </label>
        <input
          type="number"
          value={userAnswer}
          onChange={(e) => { setUserAnswer(e.target.value); setShowResult(null); }}
          placeholder="Type your answer..."
          className="w-full px-5 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-400 focus:outline-none text-2xl font-bold text-center font-mono"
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
          <button onClick={checkAnswer} disabled={!userAnswer} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 text-white font-bold hover:bg-amber-600 active:scale-[0.98] disabled:opacity-40 transition-all">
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
            <p className="text-red-800 font-bold mb-1">Not quite!</p>
            <p className="text-red-700 text-sm">Try using the {challenge.mode === "multiplication" ? "groups" : "containers"} above to help you figure it out!</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
