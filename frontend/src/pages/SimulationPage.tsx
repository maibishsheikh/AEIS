import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { topics } from "../data/topics";
import { useProgress } from "../hooks/useProgress";
import PlaceValueSim from "../simulations/PlaceValueSim";
import AddSubSim from "../simulations/AddSubSim";
import MulDivSim from "../simulations/MulDivSim";
import GeometrySim from "../simulations/GeometrySim";
import PatternsSim from "../simulations/PatternsSim";

export default function SimulationPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const { markSimulationComplete, isSimulationComplete } = useProgress();

  const topic = topics.find((t) => t.id === topicId);

  if (!topic) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg">Topic not found.</p>
        <button onClick={() => navigate("/")} className="mt-4 px-6 py-2 bg-indigo-500 text-white rounded-xl">
          Back to Dashboard
        </button>
      </div>
    );
  }

  const handleComplete = () => {
    markSimulationComplete(topic.id);
  };

  const simComplete = isSimulationComplete(topic.id);

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ backgroundColor: `${topic.color}15` }}
          >
            {topic.id === "place-value" ? "🧱" : topic.id === "addition-subtraction" ? "➕" : topic.id === "multiplication-division" ? "✖️" : topic.id === "shapes-geometry" ? "🔷" : "🧩"}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{topic.title}</h2>
            <p className="text-sm text-gray-400">Interactive Simulation</p>
          </div>
        </div>
      </motion.div>

      {/* Simulation container */}
      <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
        {topic.id === "place-value" && <PlaceValueSim onComplete={handleComplete} />}
        {topic.id === "addition-subtraction" && <AddSubSim onComplete={handleComplete} />}
        {topic.id === "multiplication-division" && <MulDivSim onComplete={handleComplete} />}
        {topic.id === "shapes-geometry" && <GeometrySim onComplete={handleComplete} />}
        {topic.id === "patterns-logic" && <PatternsSim onComplete={handleComplete} />}
      </div>

      {/* Post-simulation actions */}
      {simComplete && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-3"
        >
          <button
            onClick={() => navigate(`/quiz/${topic.id}`)}
            className="flex-1 py-4 rounded-xl font-bold text-white text-lg transition-all hover:brightness-110"
            style={{ backgroundColor: topic.color }}
          >
            📝 Take the Quiz
          </button>
          <button
            onClick={() => navigate(`/module/${topic.id}`)}
            className="px-6 py-4 rounded-xl border-2 border-gray-200 text-gray-500 font-bold hover:bg-gray-50 transition-all"
          >
            Back to Module
          </button>
        </motion.div>
      )}
    </div>
  );
}
