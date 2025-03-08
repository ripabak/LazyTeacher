export interface IQuestion {
  question: string;
  correct_answer: any;
  type: string;
  display(): void;
  checkAnswer(answer: any): boolean;
}
