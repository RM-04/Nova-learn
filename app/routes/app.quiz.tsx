import { useCallback } from "react";
import { useOutletContext } from "react-router";
import MathQuiz from "~/components/MathQuiz";
import type { MathQuestion } from "~/types";

interface AppContext {
  points: number;
  badges: string[];
  addPoints: (pts: number) => void;
}

export default function QuizRoute() {
  const { addPoints } = useOutletContext<AppContext>();

  const handleGetExplanation = useCallback(
    async (question: MathQuestion): Promise<string> => {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      return data.explanation ?? "Continue de t'entra\u00eener, tu vas y arriver !";
    },
    []
  );

  return (
    <MathQuiz
      addPoints={addPoints}
      onGetExplanation={handleGetExplanation}
    />
  );
}
