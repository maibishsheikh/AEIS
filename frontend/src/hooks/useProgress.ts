import { useState, useEffect, useCallback } from "react";
import type { QuizResult, StudentProgress } from "../data/topics";

const STORAGE_KEY = "math-learning-progress";

const defaultProgress: StudentProgress = {
  completedSimulations: [],
  quizResults: [],
};

export function useProgress() {
  const [progress, setProgress] = useState<StudentProgress>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultProgress;
    } catch {
      return defaultProgress;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const markSimulationComplete = useCallback((topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedSimulations: prev.completedSimulations.includes(topicId)
        ? prev.completedSimulations
        : [...prev.completedSimulations, topicId],
    }));
  }, []);

  const saveQuizResult = useCallback((result: QuizResult) => {
    setProgress((prev) => ({
      ...prev,
      quizResults: [...prev.quizResults, result],
    }));
  }, []);

  const getTopicBestScore = useCallback(
    (topicId: string): number | null => {
      const topicResults = progress.quizResults.filter(
        (r) => r.topicId === topicId
      );
      if (topicResults.length === 0) return null;
      return Math.max(...topicResults.map((r) => r.percentage));
    },
    [progress.quizResults]
  );

  const getTopicAttempts = useCallback(
    (topicId: string): number => {
      return progress.quizResults.filter((r) => r.topicId === topicId).length;
    },
    [progress.quizResults]
  );

  const isSimulationComplete = useCallback(
    (topicId: string): boolean => {
      return progress.completedSimulations.includes(topicId);
    },
    [progress.completedSimulations]
  );

  const getOverallProgress = useCallback((): number => {
    const totalModules = 5;
    const completedModules = progress.completedSimulations.length;
    const quizzedModules = new Set(
      progress.quizResults.map((r) => r.topicId)
    ).size;
    // Weight: 50% simulations, 50% quizzes
    return Math.round(
      ((completedModules / totalModules) * 50 +
        (quizzedModules / totalModules) * 50)
    );
  }, [progress]);

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    progress,
    markSimulationComplete,
    saveQuizResult,
    getTopicBestScore,
    getTopicAttempts,
    isSimulationComplete,
    getOverallProgress,
    resetProgress,
  };
}
