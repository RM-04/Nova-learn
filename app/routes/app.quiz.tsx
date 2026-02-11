import { useCallback } from "react";
import { useOutletContext } from "react-router";
import Quiz from "~/components/Quiz";
import type { Question } from "~/types";

interface AppContext {
  points: number;
  badges: string[];
  addPoints: (pts: number) => void;
}

export default function QuizRoute() {
  const { addPoints } = useOutletContext<AppContext>();

  const handleFetchQuestion = useCallback(
    async (topic: string): Promise<Question> => {
      const res = await fetch("/api/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      return data.question;
    },
    []
  );

  const handleAskHint = useCallback(
    async (question: string, topic: string, message: string): Promise<string> => {
      const res = await fetch("/api/hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, topic, message }),
      });
      const data = await res.json();
      return data.reply ?? "Je n'ai pas pu répondre.";
    },
    []
  );

  return (
    <Quiz
      addPoints={addPoints}
      onFetchQuestion={handleFetchQuestion}
      onAskHint={handleAskHint}
    />
  );
}
