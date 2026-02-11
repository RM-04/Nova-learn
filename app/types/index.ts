export interface Topic {
  id: string;
  name: string;
  icon: string;
  gradient: string;
}

export interface Question {
  text: string;
  choices: string[];
  correctIndex: number;
  topic: string;
  hint: string;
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

export interface MascotProps {
  studentName: string;
  points: number;
}
