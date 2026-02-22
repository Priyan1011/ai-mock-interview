export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Interview {
  id?: string;
  userId: string;
  role: string;
  type: "Technical" | "Behavioral" | "Mixed";
  techstack: string[];
  level: "Junior" | "Mid" | "Senior";
  questions: string[];
  finalized: boolean;
  createdAt: string;
  coverImage?: string;
}

export interface Feedback {
  id?: string;
  interviewId: string;
  userId: string;
  totalScore: number;
  categoryScores: { name: string; score: number; comment: string }[];
  strengths: string[];
  areasForImprovement: string[];
  finalAssessment: string;
  createdAt: string;
}

export interface SavedMessage {
  role: "user" | "system" | "assistant";
  content: string;
}
