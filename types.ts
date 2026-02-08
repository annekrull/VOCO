
export interface Question {
  id: string;
  points: number;
  question: string;
  answer: string;
  isAnswered: boolean;
  difficulty: string;
  isHobe?: boolean;
}

export interface Category {
  id: string;
  title: string;
  questions: Question[];
}

export interface GameState {
  score: number;
  categories: Category[];
  activeQuestion: { categoryId: string; questionId: string; wager?: number } | null;
  isFinished: boolean;
}
