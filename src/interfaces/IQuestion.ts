export interface IQuestion {
  type: string;
  question: string;
  correct_answer: any;
  answer: any;
  criteria: string;
  score: number;
  reason: string;
  display(): void;
  evaluate(): void;
}

