export enum Difficulty {
  Beginner = "初级",
  Intermediate = "中级",
  Advanced = "高级"
}

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  sentence: string; // Use "______" for blanks
  options: Option[];
  correctAnswerId: string;
  explanation: {
    correctAnswer: string;
    rule: string;
    example: string;
    commonMistakes: string;
  };
  difficulty: Difficulty;
  category: string;
}

export interface UserAnswer {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
}
