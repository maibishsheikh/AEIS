import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { BookOpen, CheckCircle, Trophy, Blocks, PlusCircle, Grid3X3, Shapes, Puzzle } from "lucide-react";
import ProgressBar from "./ProgressBar";

interface TopicCardProps {
  topic: {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string;
    objectives: string[];
  };
  bestScore: number | null;
  attempts: number;
  simulationComplete: boolean;
  index: number;
}

function TopicIcon({ icon, color }: { icon: string; color: string }) {
  const props = { size: 36, color, strokeWidth: 2 };
  switch (icon) {
    case "blocks": return <Blocks {...props} />;
    case "plus-minus": return <PlusCircle {...props} />;
    case "grid": return <Grid3X3 {...props} />;
    case "shapes": return <Shapes {...props} />;
    case "puzzle": return <Puzzle {...props} />;
    default: return <BookOpen {...props} />;
  }
}

export default function TopicCard({ topic, bestScore, attempts, simulationComplete, index }: TopicCardProps) {
  const navigate = useNavigate();
  const isStarted = simulationComplete || attempts > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
      onClick={() => navigate(`/module/${topic.id}`)}
      whileHover={{ y: -4 }}
    >
      {/* Color header strip */}
      <div className="h-2" style={{ backgroundColor: topic.color }} />

      <div className="p-6">
        {/* Icon and status */}
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: `${topic.color}15` }}
          >
            <TopicIcon icon={topic.icon} color={topic.color} />
          </div>
          {simulationComplete && bestScore !== null && (
            <div className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold"
              style={{ backgroundColor: `${topic.color}15`, color: topic.color }}>
              <CheckCircle size={14} />
              Done
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-gray-900">
          {topic.title}
        </h3>

        <p className="text-gray-500 text-sm mb-4 leading-relaxed">
          {topic.description}
        </p>

        {/* Objectives preview */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1.5">
            {topic.objectives.slice(0, 3).map((obj, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded-full"
                style={{ backgroundColor: `${topic.color}10`, color: topic.color }}
              >
                {obj}
              </span>
            ))}
            {topic.objectives.length > 3 && (
              <span className="text-xs px-2 py-1 rounded-full text-gray-400 bg-gray-50">
                +{topic.objectives.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Score / Progress */}
        {bestScore !== null ? (
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Trophy size={16} color={topic.color} />
              <span className="text-sm font-medium text-gray-600">
                Best score: {bestScore}%
              </span>
              <span className="text-xs text-gray-400">({attempts} {attempts === 1 ? 'attempt' : 'attempts'})</span>
            </div>
            <ProgressBar value={bestScore} color={topic.color} height={8} showLabel={false} />
          </div>
        ) : simulationComplete ? (
          <div className="mb-4 text-sm text-gray-500">
            Simulation complete — try the quiz!
          </div>
        ) : null}

        {/* Button */}
        <button
          className="w-full py-3 rounded-xl font-bold text-white text-base transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
          style={{ backgroundColor: topic.color }}
        >
          {isStarted ? "Continue Learning" : "Start Learning"}
        </button>
      </div>
    </motion.div>
  );
}
