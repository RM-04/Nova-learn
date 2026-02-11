import { useCallback } from "react";
import { useOutletContext } from "react-router";
import Mascot from "~/components/Mascot";

interface AppContext {
  points: number;
  badges: string[];
  addPoints: (pts: number) => void;
}

export default function ChatRoute() {
  const { points } = useOutletContext<AppContext>();

  const handleSendMessage = useCallback(
    async (message: string): Promise<string> => {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, points }),
      });
      const data = await res.json();
      return data.reply ?? "Je n'ai pas pu r\u00e9pondre.";
    },
    [points]
  );

  return (
    <Mascot
      studentName={"\u00c9l\u00e8ve"}
      points={points}
      onSendMessage={handleSendMessage}
    />
  );
}
