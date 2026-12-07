import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Play, BookOpen, Blocks, PlusCircle, Grid3X3, Shapes, Puzzle } from "lucide-react";
import { topics } from "../data/topics";
import { useProgress } from "../hooks/useProgress";

function TopicIcon({ icon, color }: { icon: string; color: string }) {
  const props = { size: 48, color, strokeWidth: 1.5 };
  switch (icon) {
    case "blocks": return <Blocks {...props} />;
    case "plus-minus": return <PlusCircle {...props} />;
    case "grid": return <Grid3X3 {...props} />;
    case "shapes": return <Shapes {...props} />;
    case "puzzle": return <Puzzle {...props} />;
    default: return <BookOpen {...props} />;
  }
}

export default function ModuleIntro() {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const { isSimulationComplete, getTopicBestScore } = useProgress();

  const topic = topics.find((t) => t.id === topicId);

  if (!topic) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg">Topic not found.</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-6 py-2 bg-indigo-500 text-white rounded-xl"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const simComplete = isSimulationComplete(topic.id);
  const bestScore = getTopicBestScore(topic.id);

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-lg overflow-hidden"
      >
        {/* Header */}
        <div
          className="p-8 text-center"
          style={{
            background: `linear-gradient(135deg, ${topic.color}15, ${topic.color}08)`,
          }}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-24 h-24 rounded-3xl mx-auto mb-4 flex items-center justify-center"
            style={{ backgroundColor: `${topic.color}20` }}
          >
            <TopicIcon icon={topic.icon} color={topic.color} />
          </motion.div>

          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {topic.title}
          </h2>
          <p className="text-gray-500">{topic.description}</p>
        </div>

        <div className="p-8">
          {/* Introduction */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-700 mb-3">
              What you'll learn
            </h3>
            <p className="text-gray-600 leading-relaxed text-[15px]">
              {topic.introduction}
            </p>
          </div>

          {/* Learning objectives */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-700 mb-3">
              Learning Objectives
            </h3>
            <div className="space-y-2">
              {topic.objectives.map((obj, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 p-3 rounded-xl"
                  style={{ backgroundColor: `${topic.color}08` }}
                >
                  <CheckCircle
                    size={18}
                    className="mt-0.5 flex-shrink-0"
                    style={{ color: topic.color }}
                  />
                  <span className="text-sm text-gray-700">{obj}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Status badges */}
          {(simComplete || bestScore !== null) && (
            <div className="flex flex-wrap gap-3 mb-6">
              {simComplete && (
                <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-emerald-50 text-emerald-600">
                  ✓ Simulation completed
                </span>
              )}
              {bestScore !== null && (
                <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-amber-50 text-amber-600">
                  🏆 Best quiz score: {bestScore}%
                </span>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate(`/simulation/${topic.id}`)}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-white text-lg transition-all hover:brightness-110 active:scale-[0.98]"
              style={{ backgroundColor: topic.color }}
            >
              <Play size={22} />
              {simComplete ? "Replay Simulation" : "Start Simulation"}
            </button>

            {simComplete && (
              <button
                onClick={() => navigate(`/quiz/${topic.id}`)}
                className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg transition-all border-2 hover:brightness-95 active:scale-[0.98]"
                style={{
                  borderColor: topic.color,
                  color: topic.color,
                  backgroundColor: `${topic.color}08`,
                }}
              >
                📝 Take Quiz
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
