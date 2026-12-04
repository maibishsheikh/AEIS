import { motion } from "framer-motion";
import { Star, TrendingUp, Award } from "lucide-react";
import TopicCard from "../components/TopicCard";
import ProgressBar from "../components/ProgressBar";
import { topics } from "../data/topics";
import { useProgress } from "../hooks/useProgress";

export default function Dashboard() {
  const {
    getTopicBestScore,
    getTopicAttempts,
    isSimulationComplete,
    getOverallProgress,
  } = useProgress();

  const overallProgress = getOverallProgress();
  const totalAttempts = topics.reduce(
    (sum, t) => sum + getTopicAttempts(t.id),
    0
  );
  const completedCount = topics.filter((t) => isSimulationComplete(t.id)).length;

  return (
    <div>
      {/* Welcome section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium mb-4">
          <Star size={16} className="animate-bounce-gentle" />
          Welcome to MathExplorer!
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
          Let's Learn Maths! 🎉
        </h2>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          Choose a topic below and explore maths through fun, interactive
          activities. Learn by playing with blocks, groups and numbers!
        </p>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
      >
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
              <TrendingUp size={20} className="text-indigo-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">
                Overall Progress
              </p>
              <p className="text-2xl font-bold text-gray-800">
                {overallProgress}%
              </p>
            </div>
          </div>
          <ProgressBar
            value={overallProgress}
            color="#6366f1"
            height={8}
            showLabel={false}
          />
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
              <Award size={20} className="text-emerald-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">
                Modules Complete
              </p>
              <p className="text-2xl font-bold text-gray-800">
                {completedCount}
                <span className="text-sm font-normal text-gray-400">
                  {" "}
                  / {topics.length}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
              <Star size={20} className="text-amber-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">
                Quizzes Taken
              </p>
              <p className="text-2xl font-bold text-gray-800">
                {totalAttempts}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Topic cards */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-700 mb-1">
          Learning Modules
        </h3>
        <p className="text-sm text-gray-400">
          Primary 2 Mathematics — interactive simulations and quizzes
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {topics.map((topic, i) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            bestScore={getTopicBestScore(topic.id)}
            attempts={getTopicAttempts(topic.id)}
            simulationComplete={isSimulationComplete(topic.id)}
            index={i}
          />
        ))}
      </div>

      {/* Footer note */}
      <p className="text-center text-xs text-gray-300 pb-6">
        MathExplorer — An interactive learning prototype for Primary 2 Mathematics.
        <br />
        Content is modular and can be extended to cover additional topics.
      </p>
    </div>
  );
}
