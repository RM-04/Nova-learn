export interface MathQuestion {
  num1: number;
  num2: number;
  operation: string;
  operationName: string;
  answer: number;
}

export interface QuizFeedback {
  type: "success" | "error";
  message: string;
  detail: string;
  explanation?: string;
}

export interface ChatMessage {
  type: "user" | "bot";
  text: string;
  timestamp: Date;
}

export interface Badge {
  name: string;
  emoji: string;
  threshold: number;
}

export interface DashboardProps {
  points: number;
  badges: string[];
}

export interface MathQuizProps {
  addPoints: (pts: number) => void;
}

export interface MascotProps {
  studentName: string;
  points: number;
}
